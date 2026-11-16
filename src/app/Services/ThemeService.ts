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

  Toggle(): void {
    const Next: Theme = this.Current() === 'Dark' ? 'Light' : 'Dark';
    this.Current.set(Next);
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
