import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionFrame } from '../../Shared/SectionFrame/SectionFrame';

@Component({
  selector: 'app-projects-section',
  imports: [SectionFrame],
  templateUrl: './Projects.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsSection {}
