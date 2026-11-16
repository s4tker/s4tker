import { ChangeDetectionStrategy, Component, computed, input, viewChild } from '@angular/core';
import { DatePipe } from '@angular/common';
import {
  LucideArrowUpRight,
  LucideCalendar,
  LucideCode,
  LucideGitFork,
  LucideGlobe,
  LucideStar,
} from '@lucide/angular';
import { Repository } from '../../Models';
import { BrandIcon } from '../BrandIcon/BrandIcon';
import { PreviewPanel } from '../PreviewPanel/PreviewPanel';

@Component({
  selector: 'app-repo-card',
  imports: [
    DatePipe,
    BrandIcon,
    PreviewPanel,
    LucideArrowUpRight,
    LucideCalendar,
    LucideCode,
    LucideGitFork,
    LucideGlobe,
    LucideStar,
  ],
  templateUrl: './RepoCard.html',
  styleUrl: './RepoCard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RepoCard {
  readonly Repo = input.required<Repository>();
  // nombres tipo my-cool-api se leen mejor separados
  protected readonly Title = computed(() => this.Repo().Name.replace(/[-_]+/g, ' '));
  protected readonly Text = computed(
    () => this.Repo().Description || 'No description yet, check the repository for details.',
  );
  private readonly Panel = viewChild.required(PreviewPanel);

  protected Open(): void {
    this.Panel().Show();
  }
}
