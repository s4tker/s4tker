// active: el contador sigue corriendo. stop: se congela en End
export type ExperienceStatus = 'active' | 'stop';

export interface ExperienceEntry {
  readonly Company: string;
  readonly CompanyFull: string;
  readonly Role: string;
  readonly Location?: string;
  // iso con zona horaria, ej. 2026-08-17T00:00:00-05:00
  readonly Start: string;
  readonly Status: ExperienceStatus;
  // solo se usa con status stop
  readonly End?: string;
  // actividades reales, se van agregando con el tiempo
  readonly Activities: readonly string[];
}
