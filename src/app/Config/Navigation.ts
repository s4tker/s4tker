import { NavItem } from '../Models';

// cada item es una vista propia con su ruta
export const Navigation: readonly NavItem[] = [
  { Path: '', Label: { En: 'Home', Es: 'Inicio' }, Icon: 'Home' },
  { Path: 'experience', Label: { En: 'Experience', Es: 'Experiencia' }, Icon: 'Briefcase' },
  { Path: 'projects', Label: { En: 'Projects', Es: 'Proyectos' }, Icon: 'Folder' },
  { Path: 'skills', Label: { En: 'Technologies', Es: 'Tecnologías' }, Icon: 'Code' },
  { Path: 'social', Label: { En: 'Contact', Es: 'Contacto' }, Icon: 'AtSign' },
];
