import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LucideArrowUpRight, LucideCalendarDays, LucideMapPin } from '@lucide/angular';
import { Experience, Participations, Ui } from '../../Config';
import { LanguageService } from '../../Services';
import { BrandIcon } from '../../Shared/BrandIcon/BrandIcon';
import { SectionFrame } from '../../Shared/SectionFrame/SectionFrame';
import { Translate } from '../../Shared/Translate/Translate';
import { DurationCounter } from './DurationCounter/DurationCounter';

import { Live } from '../../Shared/Live/Live';

@Component({
  selector: 'app-experience-section',
  imports: [
    Live,
    SectionFrame,
    DurationCounter,
    BrandIcon,
    Translate,
    LucideArrowUpRight,
    LucideCalendarDays,
    LucideMapPin,
  ],
  templateUrl: './Experience.html',
  styleUrl: './Experience.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceSection {
  protected readonly Entries = Experience;
  protected readonly Participations = Participations;
  protected readonly Ui = Ui;
  private readonly Language = inject(LanguageService);

  // mes y año en el idioma actual, ej. August 2026 / Agosto de 2026
  protected FormatDate(Value: string): string {
    const Text = new Intl.DateTimeFormat(this.Language.Locale(), {
      month: 'long',
      year: 'numeric',
      timeZone: 'America/Lima',
    }).format(new Date(Value));
    return Text.charAt(0).toUpperCase() + Text.slice(1);
  }
}
