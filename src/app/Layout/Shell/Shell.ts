import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Site } from '../../Config';
import { Footer } from '../Footer/Footer';
import { SideNav } from '../SideNav/SideNav';
import { TopBar } from '../TopBar/TopBar';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, SideNav, TopBar, Footer],
  templateUrl: './Shell.html',
  styleUrl: './Shell.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Shell {
  protected readonly Site = Site;
}
