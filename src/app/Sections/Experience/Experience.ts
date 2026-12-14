import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  LucideArrowUpRight,
  LucideCalendarDays,
  LucideCheck,
  LucideMapPin,
  LucideSparkles,
} from '@lucide/angular';
import { Experience, Ui } from '../../Config';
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
    LucideCheck,
    LucideMapPin,
    LucideSparkles,
  ],
  templateUrl: './Experience.html',
  styleUrl: './Experience.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceSection {
  protected readonly Entries = Experience;
  protected readonly Ui = Ui;
  private readonly Language = inject(LanguageService);

  // fecha larga en el idioma actual, ej. August 17, 2026 / 17 de agosto de 2026
  protected FormatDate(Value: string): string {
    return new Intl.DateTimeFormat(this.Language.Locale(), {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(Value));
  }
}
