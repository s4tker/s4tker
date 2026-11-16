import { ChangeDetectionStrategy, Component, input, signal, viewChild } from '@angular/core';
import { LucideArrowUpRight, LucideCheck, LucideCopy } from '@lucide/angular';
import { SocialLink } from '../../Models';
import { BrandIcon } from '../BrandIcon/BrandIcon';
import { PreviewPanel } from '../PreviewPanel/PreviewPanel';

@Component({
  selector: 'app-social-card',
  imports: [BrandIcon, PreviewPanel, LucideArrowUpRight, LucideCopy, LucideCheck],
  templateUrl: './SocialCard.html',
  styleUrl: './SocialCard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // el color de la marca sale de este atributo en el scss
  host: { '[attr.data-network]': 'Link().Network' },
})
export class SocialCard {
  readonly Link = input.required<SocialLink>();
  readonly Blurb = input('');

  protected readonly Copied = signal(false);
  private readonly Panel = viewChild.required(PreviewPanel);

  protected Open(): void {
    this.Copied.set(false);
    this.Panel().Show();
  }

  protected Copy(): void {
    navigator.clipboard
      ?.writeText(this.Link().Handle)
      .then(() => this.Copied.set(true))
      .catch(() => {});
  }
}
