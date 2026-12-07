import { Routes } from '@angular/router';
import { AuthGuard } from './guards/admin-auth-guard-guard';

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
    canActivate: [AuthGuard],
    canActivateChild: [AuthGuard],
    loadComponent: () => import('./admin/home/home').then(m => m.Home),
    children: [
      // Aquí irás agregando las vistas internas:
      // { path: '', loadComponent: () => ... },
      // { path: 'ordenes', loadComponent: () => ... },
      // { path: 'mensajes', loadComponent: () => ... },
      // { path: 'perfil', loadComponent: () => ... },
      // { path: 'ajustes', loadComponent: () => ... },
    ]
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];