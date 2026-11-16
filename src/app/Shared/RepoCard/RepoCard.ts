import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import {
  LucideArrowUpRight,
  LucideCalendar,
  LucideCalendarClock,
  LucideGitFork,
  LucideGlobe,
  LucideStar,
} from '@lucide/angular';
import { Repository } from '../../Models';
import { GitHubService } from '../../Services';
import { BrandIcon } from '../BrandIcon/BrandIcon';
import { PreviewPanel } from '../PreviewPanel/PreviewPanel';
import { FallbackColor, LanguageColors } from './LanguageColors';

@Component({
  selector: 'app-repo-card',
  imports: [
    DatePipe,
    DecimalPipe,
    BrandIcon,
    PreviewPanel,
    LucideArrowUpRight,
    LucideCalendar,
    LucideCalendarClock,
    LucideGitFork,
    LucideGlobe,
    LucideStar,
  ],
  templateUrl: './RepoCard.html',
  styleUrl: './RepoCard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(mouseenter)': 'HoverIn()',
    '(mouseleave)': 'Panel().HoverOut()',
  },
})
export class RepoCard {
  readonly Repo = input.required<Repository>();
  private readonly GitHub = inject(GitHubService);

  // nombres tipo my-cool-api se leen mejor separados
  protected readonly Title = computed(() => this.Repo().Name.replace(/[-_]+/g, ' '));
  protected readonly Text = computed(
    () => this.Repo().Description || 'No description yet, check the repository for details.',
  );
  protected readonly MainColor = computed(() => this.ColorOf(this.Repo().Language));
  // undefined mientras carga, lista vacia si no hay o fallo
  protected readonly Languages = computed(() => this.GitHub.Languages()[this.Repo().Name]);

  protected readonly Panel = viewChild.required(PreviewPanel);
  private readonly Trigger = viewChild.required<ElementRef<HTMLElement>>('Trigger');

  protected ColorOf(Name: string): string {
    return LanguageColors[Name] ?? FallbackColor;
  }

  protected HoverIn(): void {
    this.GitHub.LoadLanguages(this.Repo().Name);
    this.Panel().HoverIn(this.Trigger().nativeElement);
  }

  protected Open(): void {
    this.GitHub.LoadLanguages(this.Repo().Name);
    this.Panel().Show();
  }
}
