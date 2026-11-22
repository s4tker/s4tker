import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  LucideArrowUpRight,
  LucideCalendarDays,
  LucideCheck,
  LucideMapPin,
  LucideSparkles,
} from '@lucide/angular';
import { Experience } from '../../Config';
import { SectionFrame } from '../../Shared/SectionFrame/SectionFrame';
import { DurationCounter } from './DurationCounter/DurationCounter';

@Component({
  selector: 'app-experience-section',
  imports: [
    SectionFrame,
    DurationCounter,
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
  private readonly DateFormat = new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  protected FormatDate(Value: string): string {
    return this.DateFormat.format(new Date(Value));
  }
}
