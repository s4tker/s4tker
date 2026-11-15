import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Navigation } from '../../Config';
import { ScrollSpyService } from '../../Services';
import { NavList } from '../../Shared/NavList/NavList';
import { Prompt } from '../../Shared/Prompt/Prompt';
import { ThemeToggle } from '../../Shared/ThemeToggle/ThemeToggle';

@Component({
  selector: 'app-side-nav',
  imports: [NavList, Prompt, ThemeToggle],
  templateUrl: './SideNav.html',
  styleUrl: './SideNav.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SideNav {
  protected readonly Items = Navigation;
  protected readonly Spy = inject(ScrollSpyService);
}
