import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  LucideAtSign,
  LucideBriefcase,
  LucideCodeXml,
  LucideDynamicIcon,
  LucideFolderGit2,
  LucideHouse,
  LucideIcon,
} from '@lucide/angular';
import { NavIcon, NavItem } from '../../Models';

@Component({
  selector: 'app-nav-list',
  imports: [RouterLink, RouterLinkActive, LucideDynamicIcon],
  templateUrl: './NavList.html',
  styleUrl: './NavList.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavList {
  readonly Items = input.required<readonly NavItem[]>();
  readonly Navigate = output<string>();

  protected readonly Icons: Record<NavIcon, LucideIcon> = {
    Home: LucideHouse,
    Briefcase: LucideBriefcase,
    Code: LucideCodeXml,
    Folder: LucideFolderGit2,
    AtSign: LucideAtSign,
  };
}
