import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SessionService } from '../services/session';

export const authGuard: CanActivateFn = (route, state) => {

  const session = inject(SessionService);
  const router = inject(Router);

  // Allow access if the user is connected.
  if (session.estConnecte()) {
    return true;
  }

  // Otherwise, redirect to login and remember the requested URL.
  return router.createUrlTree(['/connexion'], {
    queryParams: {
      retour: state.url
    }
  });
};