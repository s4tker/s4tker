import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LucideRefreshCw } from '@lucide/angular';
import { Ui } from '../../Config';
import { GitHubService } from '../../Services';
import { BrandIcon } from '../../Shared/BrandIcon/BrandIcon';
import { RepoCard } from '../../Shared/RepoCard/RepoCard';
import { SectionFrame } from '../../Shared/SectionFrame/SectionFrame';
import { Translate } from '../../Shared/Translate/Translate';

@Component({
  selector: 'app-projects-section',
  imports: [SectionFrame, RepoCard, BrandIcon, Translate, LucideRefreshCw],
  templateUrl: './Projects.html',
  styleUrl: './Projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsSection {
  protected readonly GitHub = inject(GitHubService);
  protected readonly Ui = Ui;
  protected readonly Skeletons = [1, 2, 3, 4];

  constructor() {
    this.GitHub.Load();
  }
}
