import { Localized, Translatable } from './Localized';

export interface SkillGroup {
  readonly Name: Localized;
  // tambien define el tamaño del bloque en el bento
  readonly Icon: 'Server' | 'Layout' | 'Database' | 'Shield' | 'Wrench';
  // nombres de tecnologias van tal cual, las practicas con traduccion
  readonly Items: readonly Translatable[];
}
