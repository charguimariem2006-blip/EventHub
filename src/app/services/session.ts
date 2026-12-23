import { Injectable, signal, computed } from '@angular/core';

import { Utilisateur } from '../modeles/utilisateur';

@Injectable({
  providedIn: 'root'
})
export class SessionService {

  private utilisateurSignal = signal<Utilisateur | null>(null);

  readonly utilisateur = this.utilisateurSignal.asReadonly();


  // 3. Check whether someone is connected
  readonly estConnecte = computed(
    () => this.utilisateurSignal() !== null
  );


  readonly estOrganisateur = computed(
    () => this.utilisateurSignal()?.role === 'organisateur'
  );


  // 5. Login
  connecter(email: string, motDePasse: string): boolean {

    // Student account
    if ( email === 'etudiant@iset.tn' && motDePasse === 'etudiant123') {

      // Store the connected student
      this.utilisateurSignal.set({
        email: 'etudiant@iset.tn',
        nom: 'Étudiant ISET',
        role: 'etudiant'
      });

      return true;
    }


    // Organizer account
    if (
      email === 'club@iset.tn' &&
      motDePasse === 'club123'
    ) {

      // Store the connected organizer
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