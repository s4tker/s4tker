import { Routes } from '@angular/router';

// una vista por ruta, cada una se carga aparte
export const AppRoutes: Routes = [
  {
    path: '',
    title: 's4tker · Software Developer',
    loadComponent: () => import('./Sections/Home/Home').then((M) => M.HomeSection),
  },
  {
    path: 'experience',
    title: 'Experience · s4tker',
    loadComponent: () =>
      import('./Sections/Experience/Experience').then((M) => M.ExperienceSection),
  },
  {
    path: 'skills',
    title: 'Skills · s4tker',
    loadComponent: () => import('./Sections/Skills/Skills').then((M) => M.SkillsSection),
  },
  // cualquier ruta desconocida vuelve al inicio (gh pages sirve 404.html = index.html)
  { path: '**', redirectTo: '' },
];
