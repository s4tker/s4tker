export type Language = 'En' | 'Es';

// texto en los dos idiomas del sitio
export interface Localized {
  readonly En: string;
  readonly Es: string;
}

// lo que se puede traducir: un texto doble o uno igual en ambos idiomas (nombres propios)
export type Translatable = Localized | string;
