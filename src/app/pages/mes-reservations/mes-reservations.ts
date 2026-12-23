import { Component, inject, computed } from '@angular/core';

import { SessionService } from '../../services/session';

import { ReservationsService } from '../../services/reservations';

import { EvenementsService } from '../../services/evenements';

import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-mes-reservations',
  standalone: true,
  imports: [DatePipe,RouterLink],
  templateUrl: './mes-reservations.html',
  styleUrl: './mes-reservations.css'
})
export class MesReservations {

  // Access the services
  private sessionService = inject(SessionService);

  private reservationsService = inject(ReservationsService);

  protected evenementsService = inject(EvenementsService);

  // Get the reservations of the connected user
  readonly mesReservations = computed(() => {

    const utilisateur = this.sessionService.utilisateur();

    if (!utilisateur) {
      return [];
    }

    return this.reservationsService.getByEmail(utilisateur.email);

  });

  // Cancel a reservation
  annulerReservation(id: number): void {

    this.reservationsService.annulerReservation(id);

  }

}