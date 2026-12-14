import { Localized } from './Localized';
import { SocialLink } from './SocialLink';

// active: el contador sigue corriendo. stop: se congela en End
export type ExperienceStatus = 'active' | 'stop';

// logo en capas para armarlo con animacion: pieza de color, piezas claras y el nombre
export interface CompanyLogo {
  readonly Accent: string;
  readonly Base: string;
  readonly Word: string;
}

export interface ExperienceEntry {
  readonly Company: string;
  readonly CompanyFull: string;
  // pagina de la empresa, si existe el nombre sale como link
  readonly CompanyUrl?: string;
  // redes de la empresa, salen como pastillas en la tarjeta
  readonly CompanyLinks?: readonly SocialLink[];
  // va sobre una placa oscura porque el logo es claro
  readonly Logo?: CompanyLogo;
  readonly Role: Localized;
  readonly Location?: Localized;
  // iso con zona horaria, ej. 2026-08-17T00:00:00-05:00
  readonly Start: string;
  readonly Status: ExperienceStatus;
  // solo se usa con status stop
  readonly End?: string;
  // actividades reales, se van agregando con el tiempo
  readonly Activities: readonly Localized[];
}
