import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login').then(m => m.Login)
  },
  {
    path: 'admin',
    loadComponent: () => import('./admin/home/home').then(m => m.Home)
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];