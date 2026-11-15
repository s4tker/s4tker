import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LucideDynamicIcon, LucideLayers, LucideServer, LucideShieldCheck } from '@lucide/angular';
import { AboutFocus, AboutText } from '../../Config';
import { SectionFrame } from '../../Shared/SectionFrame/SectionFrame';

@Component({
  selector: 'app-about-section',
  imports: [SectionFrame, LucideDynamicIcon],
  templateUrl: './About.html',
  styleUrl: './About.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutSection {
  protected readonly Text = AboutText;
  protected readonly Focus = AboutFocus;
  protected readonly Icons = { Server: LucideServer, Layers: LucideLayers, ShieldCheck: LucideShieldCheck };
}
