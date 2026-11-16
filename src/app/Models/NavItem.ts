export type NavIcon = 'Home' | 'Briefcase' | 'Code' | 'Folder' | 'AtSign';

export interface NavItem {
  // ruta del router, '' es home
  readonly Path: string;
  readonly Label: string;
  readonly Icon: NavIcon;
}
