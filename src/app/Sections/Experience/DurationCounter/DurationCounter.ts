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

@Component({
  selector: 'app-duration-counter',
  templateUrl: './DurationCounter.html',
  styleUrl: './DurationCounter.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DurationCounter {
  readonly Entry = input.required<ExperienceEntry>();

  private readonly Now = signal(new Date());

  protected readonly IsActive = computed(() => this.Entry().Status === 'active');

  // con stop se usa la fecha final; si falta, se queda en la fecha de inicio
  protected readonly Units = computed(() => {
    const Entry = this.Entry();
    const Start = new Date(Entry.Start);
    const End = this.IsActive() ? this.Now() : new Date(Entry.End ?? Entry.Start);
    const D = CalcDuration(Start, End);
    return [
      { Label: 'years', Value: D.Years },
      { Label: 'months', Value: D.Months },
      { Label: 'days', Value: D.Days },
      { Label: 'hours', Value: D.Hours },
      { Label: 'min', Value: D.Minutes },
      { Label: 'sec', Value: D.Seconds },
    ];
  });

  // texto para lectores de pantalla, sin los segundos para no saturar
  protected readonly Spoken = computed(() =>
    this.Units()
      .slice(0, 5)
      .map((U) => `${U.Value} ${U.Label}`)
      .join(', '),
  );

  constructor() {
    const Timer = setInterval(() => {
      if (this.IsActive()) this.Now.set(new Date());
    }, 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(Timer));
  }

  protected Pad(Value: number): string {
    return String(Value).padStart(2, '0');
  }
}
