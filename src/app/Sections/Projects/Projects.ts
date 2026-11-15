import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LucideArrowUpRight } from '@lucide/angular';
import { Projects } from '../../Config';
import { ProjectStatus } from '../../Models';
import { BrandIcon } from '../../Shared/BrandIcon/BrandIcon';
import { SectionFrame } from '../../Shared/SectionFrame/SectionFrame';

@Component({
  selector: 'app-projects-section',
  imports: [SectionFrame, BrandIcon, LucideArrowUpRight],
  templateUrl: './Projects.html',
  styleUrl: './Projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsSection {
  protected readonly Items = Projects;
  protected readonly StatusText: Record<ProjectStatus, string> = {
    Published: 'Published',
    InProgress: 'In progress',
    ComingSoon: 'Coming soon',
  };
}
