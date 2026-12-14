import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { LucideArrowUpRight, LucideCheck, LucideCopy, LucideLink } from '@lucide/angular';
import { Site, Ui } from '../../Config';
import { SocialLink } from '../../Models';
import { GitHubService, LanguageService } from '../../Services';
import { BrandIcon } from '../BrandIcon/BrandIcon';
import { PreviewPanel } from '../PreviewPanel/PreviewPanel';
import { Translate } from '../Translate/Translate';

import { Live } from '../Live/Live';

@Component({
  selector: 'app-social-card',
  imports: [
    Live,
    DecimalPipe,
    BrandIcon,
    PreviewPanel,
    Translate,
    LucideArrowUpRight,
    LucideCopy,
    LucideCheck,
    LucideLink,
  ],
  templateUrl: './SocialCard.html',
  styleUrl: './SocialCard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // el color de cada red sale de este atributo en el scss
  host: { '[attr.data-brand]': 'Link().Network' },
})
export class SocialCard {
  readonly Link = input.required<SocialLink>();
  readonly Blurb = input('');
  // tamaño del bloque en el bento de redes
  readonly Size = input<'Large' | 'Wide' | 'Small'>('Small');

  protected readonly Site = Site;
  protected readonly Ui = Ui;
  protected readonly Locale = inject(LanguageService).Locale;
  protected readonly Copied = signal(false);
  private readonly GitHub = inject(GitHubService);
  protected readonly IsGitHub = computed(() => this.Link().Network === 'GitHub');
  // solo github tiene api publica, el resto es una vista previa armada con los datos propios
  protected readonly Profile = this.GitHub.Profile;
  // github en vivo desde la api, las demas lo que diga la config
  protected readonly Followers = computed(() =>
    this.IsGitHub() ? this.Profile()?.Followers : this.Link().Followers,
  );
  protected readonly CleanUrl = computed(() =>
    this.Link()
      .Url.replace(/^mailto:|^https?:\/\/(www\.)?/g, '')
      .replace(/\/$/, ''),
  );

  protected readonly Panel = viewChild.required(PreviewPanel);

  protected Open(): void {
    this.Prepare();
    this.Panel().Show();
  }

  protected Copy(): void {
    navigator.clipboard
      ?.writeText(this.Link().Handle)
      .then(() => this.Copied.set(true))
      .catch(() => {});
  }

  private Prepare(): void {
    this.Copied.set(false);
    if (this.IsGitHub()) this.GitHub.LoadProfile();
  }
}
