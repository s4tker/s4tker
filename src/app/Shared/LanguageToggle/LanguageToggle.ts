import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Ui } from '../../Config';
import { LanguageService } from '../../Services';
import { Translate } from '../Translate/Translate';

// boton EN / ES, la pastilla se desliza hacia el idioma activo
@Component({
  selector: 'app-language-toggle',
  imports: [Translate],
  template: `
    <button
      type="button"
      class="LanguageToggle"
      [class.IsEs]="Language.Current() === 'Es'"
      [attr.aria-label]="Ui.SwitchLanguage | T"
      (click)="Language.Toggle()"
    >
      <span class="Thumb" aria-hidden="true"></span>
      <span class="Option" [class.IsOn]="Language.Current() === 'En'">EN</span>
      <span class="Option" [class.IsOn]="Language.Current() === 'Es'">ES</span>
    </button>
  `,
  styleUrl: './LanguageToggle.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageToggle {
  protected readonly Language = inject(LanguageService);
  protected readonly Ui = Ui;
}
