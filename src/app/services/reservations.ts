import { Injectable, inject, signal } from '@angular/core';

import { Reservation } from '../modeles/reservation';
import { EvenementsService } from './evenements';

@Injectable({
  providedIn: 'root'
})
export class ReservationsService {

  private evenementsService = inject(EvenementsService);

  private reservationsSignal = signal<Reservation[]>([]);

  readonly reservations = this.reservationsSignal.asReadonly();

  // 1. Get reservations belonging to a user
  getByEmail(email: string): Reservation[] {
    return this.reservationsSignal().filter(
      reservation => reservation.email === email
    );
  }

  // 2. Check whether a user already reserved an event
  estDejaInscrit(evenementId: number, email: string): boolean {
    return this.reservationsSignal().some(
      reservation =>
        reservation.evenementId === evenementId &&
        reservation.email === email
    );
  }

  // 3. Add a reservation
  ajouterReservation(
    nouvelleReservation: Omit<Reservation, 'id' | 'dateReservation'>
  ): boolean {

    const reservationExiste = this.estDejaInscrit(
      nouvelleReservation.evenementId,
      nouvelleReservation.email
    );

    if (reservationExiste) {
      return false;
    }

    const succes = this.evenementsService.reserverPlaces(
      nouvelleReservation.evenementId,
      nouvelleReservation.nbPlaces
    );

    if (!succes) {
      return false;
    }

    const reservation: Reservation = {
      ...nouvelleReservation,
      id: Math.max(
        0,
        ...this.reservationsSignal().map(r => r.id)
      ) + 1,
      dateReservation: new Date()
    };

    this.reservationsSignal.update(reservations => [
      ...reservations,
      reservation
    ]);

    return true;
  }

  // 4. Cancel a reservation
  annulerReservation(id: number): boolean {

    const reservation = this.reservationsSignal().find(
      r => r.id === id
    );

    if (!reservation) {
      return false;
    }

    this.evenementsService.libererPlaces(
      reservation.evenementId,
      reservation.nbPlaces
    );

    this.reservationsSignal.update(reservations =>
      reservations.filter(r => r.id !== id)
    );

    return true;
  }
}