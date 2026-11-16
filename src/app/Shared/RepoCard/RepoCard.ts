import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { LucideArrowUpRight, LucideGitFork, LucideStar } from '@lucide/angular';
import { Repository } from '../../Models';

@Component({
  selector: 'app-repo-card',
  imports: [DatePipe, LucideArrowUpRight, LucideGitFork, LucideStar],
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
}
