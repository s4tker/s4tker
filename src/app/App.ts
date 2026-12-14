import { ChangeDetectionStrategy, Component, inject, isDevMode } from '@angular/core';
import { IsUpdating } from './Config/Updating';
import { Shell } from './Layout/Shell/Shell';
import { Updating } from './Layout/Updating/Updating';
import { LanguageService, ThemeService } from './Services';

@Component({
  selector: 'app-root',
  imports: [Shell, Updating],
  template: `
    @if (ShowUpdating) {
      <app-updating />
    } @else {
      <app-shell />
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly ShowUpdating = IsUpdating && !isDevMode();

  // se instancia aqui para que el tema quede sincronizado desde el arranque
  private readonly Theme = inject(ThemeService);
  private readonly Language = inject(LanguageService);
}
