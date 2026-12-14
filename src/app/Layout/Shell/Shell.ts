import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navigation, Ui } from '../../Config';
import { LanguageToggle } from '../../Shared/LanguageToggle/LanguageToggle';
import { NavList } from '../../Shared/NavList/NavList';
import { PageArrows } from '../../Shared/PageArrows/PageArrows';
import { NeuralBackground } from '../../Shared/NeuralBackground/NeuralBackground';
import { Prompt } from '../../Shared/Prompt/Prompt';
import { ThemeToggle } from '../../Shared/ThemeToggle/ThemeToggle';
import { Translate } from '../../Shared/Translate/Translate';
import { Footer } from '../Footer/Footer';
import { TopBar } from '../TopBar/TopBar';

@Component({
  selector: 'app-shell',
  imports: [
    RouterOutlet,
    TopBar,
    Footer,
    Prompt,
    NavList,
    ThemeToggle,
    LanguageToggle,
    NeuralBackground,
    PageArrows,
    Translate,
  ],
  templateUrl: './Shell.html',
  styleUrl: './Shell.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Shell {
  protected readonly Ui = Ui;
  protected readonly Items = Navigation;
}
