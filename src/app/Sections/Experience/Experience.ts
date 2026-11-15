import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionFrame } from '../../Shared/SectionFrame/SectionFrame';

@Component({
  selector: 'app-experience-section',
  imports: [SectionFrame],
  templateUrl: './Experience.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceSection {}
