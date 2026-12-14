import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { Site, Social } from '../../Config';
import { BrandIcon } from '../../Shared/BrandIcon/BrandIcon';
import { NeuralBackground } from '../../Shared/NeuralBackground/NeuralBackground';
import { ParticleWord } from '../../Shared/ParticleWord/ParticleWord';
import { ThemeToggle } from '../../Shared/ThemeToggle/ThemeToggle';

const StorageKey = 's4tker.language';

const Texts = {
  es: {
    Title: 'Estoy actualizando mi portafolio',
    Body: 'Estoy reescribiendo los textos y cambiando varias secciones, así que por ahora el sitio completo no está disponible. Mientras tanto, puedes ver mi código en GitHub o escribirme por correo.',
    Email: 'Correo',
    Switch: 'Switch to English',
    Other: 'EN',
  },
  en: {
    Title: "I'm updating my portfolio",
    Body: "I'm rewriting the text and changing several sections, so the full site isn't available for now. In the meantime, you can look at my code on GitHub or write to me by email.",
    Email: 'Email',
    Switch: 'Cambiar a español',
    Other: 'ES',
  },
} as const;

type Lang = keyof typeof Texts;

// pantalla que se publica mientras el portafolio se actualiza (ver Config/Updating.ts)
@Component({
  selector: 'app-updating',
  imports: [BrandIcon, NeuralBackground, ParticleWord, ThemeToggle],
  templateUrl: './Updating.html',
  styleUrl: './Updating.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Updating {
  private readonly Document = inject(DOCUMENT);

  protected readonly User = Site.User;
  protected readonly Links = Social.filter((Link) =>
    ['GitHub', 'LinkedIn', 'Email'].includes(Link.Network),
  );
  protected readonly Language = signal<Lang>(this.FirstLanguage());
  protected readonly Text = computed(() => Texts[this.Language()]);

  constructor() {
    effect(() => {
      this.Document.documentElement.lang = this.Language();
    });
  }

  protected SwitchLanguage(): void {
    const Next: Lang = this.Language() === 'es' ? 'en' : 'es';
    this.Language.set(Next);
    try {
      localStorage.setItem(StorageKey, Next === 'es' ? 'Es' : 'En');
    } catch {
      // modo privado o storage bloqueado, no pasa nada
    }
  }

  // primero lo que ya eligio el visitante, si no el idioma del navegador
  private FirstLanguage(): Lang {
    try {
      const Saved = localStorage.getItem(StorageKey);
      if (Saved === 'Es') return 'es';
      if (Saved === 'En') return 'en';
    } catch {
      // sin storage se usa el del navegador
    }
    return navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en';
  }
}
