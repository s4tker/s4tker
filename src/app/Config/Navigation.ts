import { NavItem } from '../Models';

// el orden de aqui es el orden de las secciones en la pagina
export const Navigation: readonly NavItem[] = [
  { Id: 'home', Label: 'Home', Icon: 'Home' },
  { Id: 'about', Label: 'About', Icon: 'User' },
  { Id: 'experience', Label: 'Experience', Icon: 'Briefcase' },
  { Id: 'skills', Label: 'Skills', Icon: 'Code' },
  { Id: 'projects', Label: 'Projects', Icon: 'Folder' },
  { Id: 'certifications', Label: 'Certifications', Icon: 'Award' },
  { Id: 'contact', Label: 'Contact', Icon: 'Mail' },
];
