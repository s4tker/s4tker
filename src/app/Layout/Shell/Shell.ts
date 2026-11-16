import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThemeToggle } from '../../Shared/ThemeToggle/ThemeToggle';
import { Footer } from '../Footer/Footer';
import { SideNav } from '../SideNav/SideNav';
import { TopBar } from '../TopBar/TopBar';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, SideNav, TopBar, Footer, ThemeToggle],
  templateUrl: './Shell.html',
  styleUrl: './Shell.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Shell {}
