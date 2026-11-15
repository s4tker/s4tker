import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAward,
  LucideBriefcase,
  LucideCodeXml,
  LucideDynamicIcon,
  LucideFolderGit2,
  LucideHouse,
  LucideIcon,
  LucideMail,
  LucideUser,
} from '@lucide/angular';
import { NavIcon, NavItem } from '../../Models';

@Component({
  selector: 'app-nav-list',
  imports: [RouterLink, LucideDynamicIcon],
  templateUrl: './NavList.html',
  styleUrl: './NavList.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavList {
  readonly Items = input.required<readonly NavItem[]>();
  readonly ActiveId = input<string>('');
  readonly Navigate = output<string>();

  protected readonly Icons: Record<NavIcon, LucideIcon> = {
    Home: LucideHouse,
    User: LucideUser,
    Briefcase: LucideBriefcase,
    Code: LucideCodeXml,
    Folder: LucideFolderGit2,
    Award: LucideAward,
    Mail: LucideMail,
  };
}
