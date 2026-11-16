import { NavItem } from '../Models';

// cada item es una vista propia con su ruta
export const Navigation: readonly NavItem[] = [
  { Path: '', Label: 'Home', Icon: 'Home' },
  { Path: 'experience', Label: 'Experience', Icon: 'Briefcase' },
  { Path: 'skills', Label: 'Skills', Icon: 'Code' },
];
