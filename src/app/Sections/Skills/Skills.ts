import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionFrame } from '../../Shared/SectionFrame/SectionFrame';

@Component({
  selector: 'app-skills-section',
  imports: [SectionFrame],
  templateUrl: './Skills.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsSection {}
