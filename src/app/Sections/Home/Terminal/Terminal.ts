import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Site } from '../../../Config';

interface TermLine {
  readonly Command?: string;
  readonly Output?: string;
}

@Component({
  selector: 'app-terminal',
  templateUrl: './Terminal.html',
  styleUrl: './Terminal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Terminal {
  protected readonly Site = Site;

  // sale de config, nada inventado
  protected readonly Lines: readonly TermLine[] = [
    { Command: 'whoami' },
    { Output: Site.User },
    { Command: 'cat focus.txt' },
    ...Site.Focus.map((Item) => ({ Output: Item.toLowerCase() })),
    { Command: 'cat /etc/hostname' },
    { Output: Site.Host },
    { Command: 'echo $EDITOR' },
    { Output: 'nvim' },
  ];
}
