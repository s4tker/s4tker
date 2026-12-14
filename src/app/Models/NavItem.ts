export type NavIcon = 'Home' | 'Briefcase' | 'Code' | 'Folder' | 'AtSign';

import { Localized } from './Localized';

export interface NavItem {
  // ruta del router, '' es home
  readonly Path: string;
  readonly Label: Localized;
  readonly Icon: NavIcon;
}
