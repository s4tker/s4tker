import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAppWindow,
  LucideArrowRight,
  LucideDynamicIcon,
  LucideServer,
  LucideShieldCheck,
} from '@lucide/angular';
import { AboutFocus, AboutText, Experience, Site, Social, Ui } from '../../Config';
import { GitHubService, LanguageService } from '../../Services';
import { BrandIcon } from '../../Shared/BrandIcon/BrandIcon';
import { RepoCard } from '../../Shared/RepoCard/RepoCard';
import { Translate } from '../../Shared/Translate/Translate';
import { Terminal } from './Terminal/Terminal';

import { Live } from '../../Shared/Live/Live';

@Component({
  selector: 'app-home-section',
  imports: [
    Live,
    RouterLink,
    BrandIcon,
    Terminal,
    RepoCard,
    Translate,
    LucideDynamicIcon,
    LucideArrowRight,
  ],
  templateUrl: './Home.html',
  styleUrl: './Home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeSection {
  protected readonly Site = Site;
  protected readonly Ui = Ui;
  protected readonly Social = Social;
  private readonly Language = inject(LanguageService);
  // guion que no corta, asi full-stack no se parte en dos lineas
  protected readonly RoleText = computed(() =>
    this.Language.T(Site.Role).replaceAll('-', '\u2011'),
  );
  protected readonly Text = AboutText;
  protected readonly Focus = AboutFocus;
  protected readonly Icons = {
    Server: LucideServer,
    Window: LucideAppWindow,
    ShieldCheck: LucideShieldCheck,
  };
  protected readonly Current = Experience.find((Entry) => Entry.Status === 'active');
  protected readonly GitHub = Social.find((Link) => Link.Network === 'GitHub');
  protected readonly GitHubRepos = inject(GitHubService);
  protected readonly Latest = computed(() => this.GitHubRepos.Repos().slice(0, 3));

  constructor() {
    this.GitHubRepos.Load();
  }
}
