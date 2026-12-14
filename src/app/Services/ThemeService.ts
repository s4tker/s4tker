import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';
import { Theme } from '../Models';

const StorageKey = 's4tker.theme-choice';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly Document = inject(DOCUMENT);
  private readonly Media = this.Document.defaultView?.matchMedia('(prefers-color-scheme: dark)');

  // solo hay eleccion guardada si el usuario toco el boton, si no se sigue al sistema
  private readonly Saved = this.ReadSaved();
  readonly Current = signal<Theme>(this.Saved ?? this.SystemTheme());

  constructor() {
    effect(() => {
      this.Document.documentElement.dataset['theme'] = this.Current();
    });

    // si cambia el tema del sistema y no hay eleccion propia, la pagina cambia sola
    this.Media?.addEventListener('change', () => {
      if (!this.ReadSaved()) this.Current.set(this.SystemTheme());
    });
  }

  // Origin: centro del boton, desde ahi crece el circulo del tema nuevo
  Toggle(Origin?: { X: number; Y: number }): void {
    const Next: Theme = this.Current() === 'Dark' ? 'Light' : 'Dark';
    const Root = this.Document.documentElement;
    const Apply = () => {
      // se aplica en el acto para que la transicion capture el tema nuevo
      Root.dataset['theme'] = Next;
      this.Current.set(Next);
    };

    const Doc = this.Document as Document & {
      startViewTransition?: (Update: () => void) => { finished: Promise<void> };
    };
    const Calm = this.Document.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!Doc.startViewTransition || Calm) {
      Apply();
    } else {
      const View = this.Document.defaultView;
      const X = Origin?.X ?? View?.innerWidth ?? 0;
      const Y = Origin?.Y ?? 0;
      // radio hasta la esquina mas lejana, asi el circulo tapa toda la pantalla
      const Radius = Math.hypot(
        Math.max(X, (View?.innerWidth ?? 0) - X),
        Math.max(Y, (View?.innerHeight ?? 0) - Y),
      );
      Root.style.setProperty('--RevealX', `${X}px`);
      Root.style.setProperty('--RevealY', `${Y}px`);
      Root.style.setProperty('--RevealR', `${Radius}px`);
      Root.classList.add('IsThemeSwitch');
      Doc.startViewTransition(Apply).finished.finally(() => Root.classList.remove('IsThemeSwitch'));
    }

    try {
      // si vuelve a coincidir con el sistema se borra, asi sigue detectando solo
      if (Next === this.SystemTheme()) localStorage.removeItem(StorageKey);
      else localStorage.setItem(StorageKey, Next);
    } catch {
      // modo privado o storage bloqueado, no pasa nada
    }
  }

  private SystemTheme(): Theme {
    return this.Media?.matches ? 'Dark' : 'Light';
  }

  private ReadSaved(): Theme | null {
    try {
      const Value = localStorage.getItem(StorageKey);
      return Value === 'Light' || Value === 'Dark' ? Value : null;
    } catch {
      return null;
    }
  }
}
