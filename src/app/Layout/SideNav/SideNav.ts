import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Experience, Navigation, Site } from '../../Config';
import { NavList } from '../../Shared/NavList/NavList';
import { Prompt } from '../../Shared/Prompt/Prompt';

@Component({
  selector: 'app-side-nav',
  imports: [RouterLink, NavList, Prompt],
  templateUrl: './SideNav.html',
  styleUrl: './SideNav.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SideNav {
  protected readonly Items = Navigation;
  protected readonly Site = Site;
  protected readonly Current = Experience.find((Entry) => Entry.Status === 'active');
}
