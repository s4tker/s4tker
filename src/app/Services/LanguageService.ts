import { DOCUMENT, Injectable, computed, effect, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Language, Translatable } from '../Models';

const StorageKey = 's4tker.language';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly Document = inject(DOCUMENT);
  private readonly PageTitle = inject(Title);

  // sin eleccion guardada se usa el idioma del navegador
  readonly Current = signal<Language>(this.ReadSaved() ?? this.BrowserLanguage());
  // locale para fechas y numeros
  readonly Locale = computed(() => (this.Current() === 'Es' ? 'es' : 'en'));
  // titulo de la pestaña de la ruta actual, se traduce solo al cambiar idioma
  readonly RouteTitle = signal<Translatable>('s4tker');

  constructor() {
    effect(() => {
      this.Document.documentElement.lang = this.Locale();
      this.PageTitle.setTitle(this.T(this.RouteTitle()));
    });
  }

  T(Text: Translatable): string {
    return typeof Text === 'string' ? Text : Text[this.Current()];
  }

  Toggle(): void {
    const Next: Language = this.Current() === 'Es' ? 'En' : 'Es';
    this.Current.set(Next);
    try {
      localStorage.setItem(StorageKey, Next);
    } catch {
      // modo privado o storage bloqueado, no pasa nada
    }
  }

  private BrowserLanguage(): Language {
    return this.Document.defaultView?.navigator.language.toLowerCase().startsWith('es')
      ? 'Es'
      : 'En';
  }

  private ReadSaved(): Language | null {
    try {
      const Value = localStorage.getItem(StorageKey);
      return Value === 'En' || Value === 'Es' ? Value : null;
    } catch {
      return null;
    }
  }
}
