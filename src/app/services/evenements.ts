import { Injectable, signal } from '@angular/core';

import { Evenement } from '../modeles/evenement';
import { EVENEMENTS } from '../donnees/evenements';

@Injectable({
  providedIn: 'root'
})
export class EvenementsService {

  // 1. Store all events in a signal
  private evenementsSignal = signal<Evenement[]>(EVENEMENTS);

  // 2. Expose the signal as read-only
  readonly evenements = this.evenementsSignal.asReadonly();

  // 3. Retrieve an event using its ID
  getById(id: number): Evenement | undefined {
    return this.evenementsSignal().find(
      evenement => evenement.id === id
    );
  }

  // 4. Calculate the remaining places
  getPlacesRestantes(evenement: Evenement): number {
    return evenement.capacite - evenement.placesReservees;
  }

  // 5. Reserve places
  reserverPlaces(id: number, nombre: number): boolean {

    const evenement = this.getById(id);

    if (!evenement) {
      return false;
    }

    const placesRestantes = this.getPlacesRestantes(evenement);

    if (nombre <= 0 || nombre > placesRestantes) {
      return false;
    }

    this.evenementsSignal.update(evenements =>
      evenements.map(e =>
        e.id === id
          ? { ...e, placesReservees: e.placesReservees + nombre }
          : e
      )
    );

    return true;
  }

  // 6. Release places when a reservation is cancelled
  libererPlaces(id: number, nombre: number): void {

    this.evenementsSignal.update(evenements =>
      evenements.map(e =>
        e.id === id
          ? {
              ...e,
              placesReservees: Math.max(0,e.placesReservees - nombre)
            }
          : e
      )
    );
  }

  // 7. Add a new event
  ajouterEvenement(
    nouvelEvenement: Omit<Evenement, 'id'>// !insert id (self generated)
  ): Evenement {

    const nouveau: Evenement = {
      ...nouvelEvenement,
      id: Math.max(
        0,
        ...this.evenementsSignal().map(e => e.id)
      ) + 1
    };

    this.evenementsSignal.update(evenements => [
      ...evenements,
      nouveau
    ]);

    return nouveau;
  }
}