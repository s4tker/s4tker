import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavItem } from '../../Models';

@Component({
  selector: 'app-nav-list',
  imports: [RouterLink],
  templateUrl: './NavList.html',
  styleUrl: './NavList.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavList {
  readonly Items = input.required<readonly NavItem[]>();
  readonly ActiveId = input<string>('');
  readonly Navigate = output<string>();
}
