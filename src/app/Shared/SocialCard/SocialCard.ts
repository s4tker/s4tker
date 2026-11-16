import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { LucideArrowUpRight, LucideCheck, LucideCopy } from '@lucide/angular';
import { Site } from '../../Config';
import { SocialLink } from '../../Models';
import { GitHubService } from '../../Services';
import { BrandIcon } from '../BrandIcon/BrandIcon';
import { PreviewPanel } from '../PreviewPanel/PreviewPanel';

@Component({
  selector: 'app-social-card',
  imports: [BrandIcon, PreviewPanel, LucideArrowUpRight, LucideCopy, LucideCheck],
  templateUrl: './SocialCard.html',
  styleUrl: './SocialCard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // el color de la marca sale de este atributo en el scss
  host: {
    '[attr.data-network]': 'Link().Network',
    '(mouseenter)': 'HoverIn()',
    '(mouseleave)': 'Panel().HoverOut()',
  },
})
export class SocialCard {
  readonly Link = input.required<SocialLink>();
  readonly Blurb = input('');

  protected readonly Site = Site;
  protected readonly Copied = signal(false);
  private readonly GitHub = inject(GitHubService);
  protected readonly IsGitHub = computed(() => this.Link().Network === 'GitHub');
  // solo github tiene api publica, el resto es una vista previa armada con los datos propios
  protected readonly Profile = this.GitHub.Profile;
  protected readonly CleanUrl = computed(() =>
    this.Link()
      .Url.replace(/^mailto:|^https?:\/\/(www\.)?/g, '')
      .replace(/\/$/, ''),
  );

  protected readonly Panel = viewChild.required(PreviewPanel);
  private readonly Trigger = viewChild.required<ElementRef<HTMLElement>>('Trigger');

  protected HoverIn(): void {
    this.Prepare();
    this.Panel().HoverIn(this.Trigger().nativeElement);
  }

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
