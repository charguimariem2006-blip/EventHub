import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SessionService } from '../services/session';

export const organisateurGuard: CanActivateFn = (route, state) => {

  const session = inject(SessionService);
  const router = inject(Router);

  // Redirect visitors who are not connected to login.
  if (!session.estConnecte()) {
    return router.createUrlTree(['/connexion'], {
      queryParams: {
        retour: state.url
      }
    });
  }

  // Only organizers can access this page.
  if (session.estOrganisateur()) {
    return true;
  }

  // Students are redirected to the events list.
  return router.createUrlTree(['/evenements']);
}; 