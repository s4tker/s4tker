import { Routes } from '@angular/router';

export const AppRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./Pages/Portfolio/Portfolio').then((M) => M.PortfolioPage),
  },
  // cualquier ruta desconocida vuelve al inicio (gh pages sirve 404.html = index.html)
  { path: '**', redirectTo: '' },
];
