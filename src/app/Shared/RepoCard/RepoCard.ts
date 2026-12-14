import {
  ChangeDetectionStrategy,
  Component,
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
import { Ui } from '../../Config';
import { GitHubService, LanguageService } from '../../Services';
import { BrandIcon } from '../BrandIcon/BrandIcon';
import { PreviewPanel } from '../PreviewPanel/PreviewPanel';
import { Translate } from '../Translate/Translate';
import { FallbackColor, LanguageColors } from './LanguageColors';

import { Live } from '../Live/Live';

@Component({
  selector: 'app-repo-card',
  imports: [
    Live,
    DatePipe,
    DecimalPipe,
    BrandIcon,
    PreviewPanel,
    Translate,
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
})
export class RepoCard {
  readonly Repo = input.required<Repository>();
  private readonly GitHub = inject(GitHubService);

  // nombres tipo my-cool-api se leen mejor separados
  protected readonly Title = computed(() => this.Repo().Name.replace(/[-_]+/g, ' '));
  protected readonly Ui = Ui;
  private readonly Language = inject(LanguageService);
  protected readonly Locale = this.Language.Locale;
  protected readonly Text = computed(
    () => this.Repo().Description || this.Language.T(Ui.NoDescription),
  );
  protected readonly MainColor = computed(() => this.ColorOf(this.Repo().Language));
  // undefined mientras carga, lista vacia si no hay o fallo
  protected readonly Languages = computed(() => this.GitHub.Languages()[this.Repo().Name]);

  protected readonly Panel = viewChild.required(PreviewPanel);

  protected ColorOf(Name: string): string {
    return LanguageColors[Name] ?? FallbackColor;
  }

  protected Open(): void {
    this.GitHub.LoadLanguages(this.Repo().Name);
    this.Panel().Show();
  }
}
