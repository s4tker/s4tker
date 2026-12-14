import { Routes } from '@angular/router';

// una vista por ruta, cada una se carga aparte
export const AppRoutes: Routes = [
  {
    path: '',
    data: {
      Title: { En: 's4tker · Software Developer', Es: 's4tker · Desarrollador de software' },
    },
    loadComponent: () => import('./Sections/Home/Home').then((M) => M.HomeSection),
  },
  {
    path: 'experience',
    data: { Title: { En: 'Experience · s4tker', Es: 'Experiencia · s4tker' } },
    loadComponent: () =>
      import('./Sections/Experience/Experience').then((M) => M.ExperienceSection),
  },
  {
    path: 'skills',
    data: { Title: { En: 'Technologies · s4tker', Es: 'Tecnologías · s4tker' } },
    loadComponent: () => import('./Sections/Skills/Skills').then((M) => M.SkillsSection),
  },
  {
    path: 'projects',
    data: { Title: { En: 'Projects · s4tker', Es: 'Proyectos · s4tker' } },
    loadComponent: () => import('./Sections/Projects/Projects').then((M) => M.ProjectsSection),
  },
  {
    path: 'social',
    data: { Title: { En: 'Contact · s4tker', Es: 'Contacto · s4tker' } },
    loadComponent: () => import('./Sections/Social/Social').then((M) => M.SocialSection),
  },
  // cualquier ruta desconocida vuelve al inicio (gh pages sirve 404.html = index.html)
  { path: '**', redirectTo: '' },
];
