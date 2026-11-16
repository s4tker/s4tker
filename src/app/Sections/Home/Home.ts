import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAppWindow,
  LucideArrowRight,
  LucideDynamicIcon,
  LucideServer,
  LucideShieldCheck,
} from '@lucide/angular';
import { AboutFocus, AboutText, Experience, Site, Social } from '../../Config';
import { GitHubService } from '../../Services';
import { BrandIcon } from '../../Shared/BrandIcon/BrandIcon';
import { RepoCard } from '../../Shared/RepoCard/RepoCard';
import { Terminal } from './Terminal/Terminal';

@Component({
  selector: 'app-home-section',
  imports: [RouterLink, BrandIcon, Terminal, RepoCard, LucideDynamicIcon, LucideArrowRight],
  templateUrl: './Home.html',
  styleUrl: './Home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeSection {
  protected readonly Site = Site;
  protected readonly Social = Social;
  // guion que no corta, asi full-stack no se parte en dos lineas
  protected readonly RoleText = Site.Role.replaceAll('-', '\u2011');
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
