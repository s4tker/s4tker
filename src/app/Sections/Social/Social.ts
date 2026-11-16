import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LucideArrowUpRight } from '@lucide/angular';
import { Social } from '../../Config';
import { SocialNetwork } from '../../Models';
import { BrandIcon } from '../../Shared/BrandIcon/BrandIcon';
import { SectionFrame } from '../../Shared/SectionFrame/SectionFrame';

@Component({
  selector: 'app-social-section',
  imports: [SectionFrame, BrandIcon, LucideArrowUpRight],
  templateUrl: './Social.html',
  styleUrl: './Social.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SocialSection {
  protected readonly Links = Social;

  // una linea corta de que hay en cada red
  protected readonly Blurbs: Record<SocialNetwork, string> = {
    GitHub: 'Code, side projects and open source.',
    LinkedIn: 'Professional profile and experience.',
    Telegram: 'Fastest way to reach me directly.',
    X: 'Short thoughts on dev and security.',
    Instagram: 'Behind the scenes and everyday stuff.',
    TikTok: 'Short videos about code and setup.',
    Email: 'For work, collaborations or questions.',
  };
}
