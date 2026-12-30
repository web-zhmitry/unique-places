import { Routes } from '@angular/router';
import { authGuard } from './shareds/guards/auth-guard';
import { guestGuard } from './shareds/guards/guest-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/layout/layout').then((m) => m.Layout),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'places', pathMatch: 'full' },
      {
        path: 'places',
        loadComponent: () => import('./pages/places/places').then((m) => m.Places),
      },
      {
        path: 'favorites',
        loadComponent: () => import('./pages/favorites/favorites').then((m) => m.Favorites),
      },
      {
        path: '404',
        loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
      },
      {
        path: 'map',
        loadComponent: () => import('./pages/map/map').then((m) => m.Map),
      },
    ],
  },
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: '**',
    redirectTo: '404',
  },
];
