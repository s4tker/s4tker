import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Shell } from './Layout/Shell/Shell';
import { ThemeService } from './Services';

@Component({
  selector: 'app-root',
  imports: [Shell],
  template: '<app-shell />',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  // se instancia aqui para que el tema quede sincronizado desde el arranque
  private readonly Theme = inject(ThemeService);
}
