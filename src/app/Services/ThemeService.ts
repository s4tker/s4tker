import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';
import { Theme } from '../Models';

const StorageKey = 's4tker.theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly Document = inject(DOCUMENT);

  // el script inline del index.html ya puso data-theme antes de arrancar, partimos de ahi
  readonly Current = signal<Theme>(this.ReadInitial());

  constructor() {
    effect(() => {
      const Value = this.Current();
      this.Document.documentElement.dataset['theme'] = Value;
      try {
        localStorage.setItem(StorageKey, Value);
      } catch {
        // modo privado o storage bloqueado, no pasa nada
      }
    });
  }

  Toggle(): void {
    this.Current.update((Value) => (Value === 'Dark' ? 'Light' : 'Dark'));
  }

  private ReadInitial(): Theme {
    const FromDom = this.Document.documentElement.dataset['theme'];
    if (FromDom === 'Light' || FromDom === 'Dark') return FromDom;
    const PrefersDark = this.Document.defaultView?.matchMedia(
      '(prefers-color-scheme: dark)',
    ).matches;
    return PrefersDark ? 'Dark' : 'Light';
  }
}
