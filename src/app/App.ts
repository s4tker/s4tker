import { ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, DOCUMENT, inject } from '@angular/core';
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

  constructor() {
    // el router no respeta scroll-padding, asi que le pasamos el mismo valor a mano
    const Root = inject(DOCUMENT).documentElement;
    inject(ViewportScroller).setOffset(() => [0, parseFloat(getComputedStyle(Root).scrollPaddingTop) || 0]);
  }
}
