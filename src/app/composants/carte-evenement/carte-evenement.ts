import { Component, input, output, computed } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Evenement } from '../../modeles/evenement';
import { RouterLink } from '@angular/router';
import { EtatPlacesPipe } from '../../pipes/etat-places-pipe';
@Component({
  selector: 'app-carte-evenement',
  standalone: true,
  imports: [DatePipe,RouterLink,EtatPlacesPipe],
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css'
})
export class CarteEvenement {

  evenement = input.required<Evenement>();

  estFavori = input<boolean>(false);

  favoriChange = output<number>();

  placesRestantes = computed(() =>
    this.evenement().capacite - this.evenement().placesReservees
  );

  estTermine = computed(() =>
    this.evenement().date < new Date()
  );

  basculerFavori(): void {
    this.favoriChange.emit(this.evenement().id);
  }

}