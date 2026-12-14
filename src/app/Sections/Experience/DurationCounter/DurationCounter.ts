import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { ExperienceEntry } from '../../../Models';
import { CalcDuration } from '../../../Utils/Duration';
import { Ui } from '../../../Config';
import { LanguageService } from '../../../Services';
import { Translate } from '../../../Shared/Translate/Translate';

@Component({
  selector: 'app-duration-counter',
  imports: [Translate],
  templateUrl: './DurationCounter.html',
  styleUrl: './DurationCounter.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DurationCounter {
  readonly Entry = input.required<ExperienceEntry>();

  protected readonly Ui = Ui;
  private readonly Language = inject(LanguageService);
  private readonly Now = signal(new Date());

  protected readonly IsActive = computed(() => this.Entry().Status === 'active');

  // con stop se usa la fecha final; si falta, se queda en la fecha de inicio
  protected readonly Units = computed(() => {
    const Entry = this.Entry();
    const Start = new Date(Entry.Start);
    const End = this.IsActive() ? this.Now() : new Date(Entry.End ?? Entry.Start);
    const D = CalcDuration(Start, End);
    return [
      { Label: Ui.Years, Value: D.Years },
      { Label: Ui.Months, Value: D.Months },
      { Label: Ui.Days, Value: D.Days },
    ];
  });

  // texto para lectores de pantalla
  protected readonly Spoken = computed(() =>
    this.Units()
      .map((U) => `${U.Value} ${this.Language.T(U.Label)}`)
      .join(', '),
  );

  // con dias basta revisar cada minuto para pasar la medianoche
  constructor() {
    const Timer = setInterval(() => {
      if (this.IsActive()) this.Now.set(new Date());
    }, 60000);
    inject(DestroyRef).onDestroy(() => clearInterval(Timer));
  }

  protected Pad(Value: number): string {
    return String(Value).padStart(2, '0');
  }
}
