import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./pages/homePage/homePage')
  },

  {
    path: 'event-page/:id',
    loadComponent: () => import('./pages/eventPage/eventPage')
  },

  {
    path: '**',
    redirectTo: 'home',
  }
];
