import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home.component').then(c => c.HomeComponent) },
  { path: 'servicios', loadComponent: () => import('./pages/services/services.component').then(c => c.ServicesComponent) },
  { path: '**', redirectTo: '' }
];
