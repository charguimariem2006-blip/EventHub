import { Routes } from '@angular/router';
import { Liste } from './pages/liste/liste';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'evenements',
    pathMatch: 'full'
  },

  {
    path: 'evenements',
    component: Liste
  },

  {
    path: 'evenements/:id',
    loadComponent: () =>
      import('./pages/details-evenement/details-evenement')
        .then(m => m.DetailsEvenement)
  },

  {
    path: 'connexion',
    loadComponent: () =>
      import('./pages/connexion/connexion')
        .then(m => m.Connexion),
    title: 'Connexion'
  }

];