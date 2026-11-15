import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  LucideAppWindow,
  LucideDatabase,
  LucideDynamicIcon,
  LucideServer,
  LucideShield,
  LucideWrench,
} from '@lucide/angular';
import { Skills } from '../../Config';
import { SectionFrame } from '../../Shared/SectionFrame/SectionFrame';

@Component({
  selector: 'app-skills-section',
  imports: [SectionFrame, LucideDynamicIcon],
  templateUrl: './Skills.html',
  styleUrl: './Skills.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsSection {
  protected readonly Groups = Skills;
  protected readonly Icons = {
    Server: LucideServer,
    Layout: LucideAppWindow,
    Database: LucideDatabase,
    Shield: LucideShield,
    Wrench: LucideWrench,
  };
}
