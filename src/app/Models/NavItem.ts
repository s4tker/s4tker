export type NavIcon = 'Home' | 'Briefcase' | 'Code';

export interface NavItem {
  // ruta del router, '' es home
  readonly Path: string;
  readonly Label: string;
  readonly Icon: NavIcon;
}
