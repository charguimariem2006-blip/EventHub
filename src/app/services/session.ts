import { Injectable, computed, signal } from '@angular/core';

import { Utilisateur } from '../modeles/utilisateur';

@Injectable({
  providedIn: 'root'
})
export class SessionService {

  // 1. Store the connected user
  private utilisateurSignal = signal<Utilisateur | null>(null);

  // 2. Expose the user as read-only
  readonly utilisateur = this.utilisateurSignal.asReadonly();

  // 3. Check whether someone is connected
  readonly estConnecte = computed(
    () => this.utilisateurSignal() !== null
  );

  // 4. Check whether the connected user is an organizer
  readonly estOrganisateur = computed(
    () => this.utilisateurSignal()?.role === 'organisateur'
  );

  // 5. Login
  connecter(email: string, motDePasse: string): boolean {

    if (
      email === 'etudiant@iset.tn' &&
      motDePasse === 'etudiant123'
    ) {
      this.utilisateurSignal.set({
        email: 'etudiant@iset.tn',
        nom: 'Étudiant ISET',
        role: 'etudiant'
      });

      return true;
    }

    if (
      email === 'club@iset.tn' &&
      motDePasse === 'club123'
    ) {
      this.utilisateurSignal.set({
        email: 'club@iset.tn',
        nom: 'Club ISET',
        role: 'organisateur'
      });

      return true;
    }

    return false;
  }

  // 6. Logout
  deconnecter(): void {
    this.utilisateurSignal.set(null);
  }
}