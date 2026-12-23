
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { EvenementsService } from '../../services/evenements';
import { ReservationsService } from '../../services/reservations';
import { SessionService } from '../../services/session';

import { Reservation } from '../../modeles/reservation';

@Component({
  selector: 'app-reservation',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css'
})
export class ReservationComponent {

  // Access the services and routing information
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  private evenementsService = inject(EvenementsService);
  private reservationsService = inject(ReservationsService);
  private sessionService = inject(SessionService);

  // Get the connected user
  utilisateur = this.sessionService.utilisateur;

  // Get the event ID from the URL
  idEvenement = Number(this.route.snapshot.paramMap.get('id'));

  // Get the selected event
  evenement = this.evenementsService.getById(this.idEvenement);

  // Calculate the remaining places
  placesRestantes = this.evenement
    ? this.evenementsService.getPlacesRestantes(this.evenement)
    : 0;

  // Display a message after submitting the form
  message = '';

  // Reactive reservation form
  formulaire = new FormGroup({

    nbPlaces: new FormControl(1, [
      Validators.required,
      Validators.min(1),
      Validators.max(this.placesRestantes)
    ]),

    telephone: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[0-9]{8}$/)
    ])

  });

  // Submit the reservation
  reserver(): void {

    const utilisateur = this.utilisateur();

    if (!this.evenement || !utilisateur) {
      this.message = 'Impossible de réaliser la réservation.';
      return;
    }
    // Check whether the event has already finished
if (this.evenement.date < new Date()) {
  this.message = 'Impossible de réserver un événement terminé.';
  return;
}

    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    // Check whether the student already reserved this event
    if (
      this.reservationsService.estDejaInscrit(
        this.idEvenement,
        utilisateur.email
      )
    ) {
      this.message = 'Vous avez déjà réservé cet événement.';
      return;
    }

    const nombre = this.formulaire.value.nbPlaces!;

    // Create the reservation
    const nouvelleReservation = {
      evenementId: this.idEvenement,
      email: utilisateur.email,
      nbPlaces: nombre,
      telephone: this.formulaire.value.telephone!,
      dateReservation: new Date().toISOString()
    };

    // Save the reservation
    this.reservationsService.ajouterReservation(nouvelleReservation);

    // Return to the event details
    this.router.navigate(['/evenements', this.idEvenement]);

  }

}