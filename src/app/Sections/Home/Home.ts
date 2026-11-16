import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAppWindow,
  LucideDynamicIcon,
  LucideServer,
  LucideShieldCheck,
} from '@lucide/angular';
import { AboutFocus, AboutText, Experience, Site, Social } from '../../Config';
import { BrandIcon } from '../../Shared/BrandIcon/BrandIcon';
import { Terminal } from './Terminal/Terminal';

@Component({
  selector: 'app-home-section',
  imports: [RouterLink, BrandIcon, Terminal, LucideDynamicIcon],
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
}
