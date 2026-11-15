import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Experience, Site, Social } from '../../Config';
import { BrandIcon } from '../../Shared/BrandIcon/BrandIcon';
import { Terminal } from './Terminal/Terminal';

@Component({
  selector: 'app-home-section',
  imports: [RouterLink, BrandIcon, Terminal],
  templateUrl: './Home.html',
  styleUrl: './Home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeSection {
  protected readonly Site = Site;
  protected readonly Social = Social;
  protected readonly Current = Experience.find((Entry) => Entry.Status === 'active');
  protected readonly GitHub = Social.find((Link) => Link.Network === 'GitHub');
}
