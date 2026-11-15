export type NavIcon = 'Home' | 'User' | 'Briefcase' | 'Code' | 'Folder' | 'Award' | 'Mail';

export interface NavItem {
  // id del section en el dom, tambien se usa como fragment de la url
  readonly Id: string;
  readonly Label: string;
  readonly Icon: NavIcon;
}
