import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Site, Ui } from '../../../Config';
import { LanguageService } from '../../../Services';
import { Translate } from '../../../Shared/Translate/Translate';

interface TermLine {
  readonly Command?: string;
  readonly Output?: string;
}

@Component({
  selector: 'app-terminal',
  imports: [Translate],
  templateUrl: './Terminal.html',
  styleUrl: './Terminal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Terminal {
  protected readonly Site = Site;
  protected readonly Ui = Ui;
  private readonly Language = inject(LanguageService);

  // sale de config, nada inventado; el foco cambia con el idioma
  protected readonly Lines = computed<readonly TermLine[]>(() => [
    { Command: 'whoami' },
    { Output: Site.User },
    { Command: 'cat focus.txt' },
    ...Site.Focus.map((Item) => ({ Output: this.Language.T(Item).toLowerCase() })),
    { Command: 'cat /etc/hostname' },
    { Output: Site.Host },
    { Command: 'echo $EDITOR' },
    { Output: 'nvim' },
  ]);
}
