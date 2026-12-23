import { Component, inject, computed } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EvenementsService } from '../../services/evenements';
import { DatePipe } from '@angular/common';
import { EtatPlacesPipe } from '../../pipes/etat-places-pipe';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-details-evenement',
  standalone: true,
  imports: [DatePipe,EtatPlacesPipe,RouterLink],
  templateUrl: './details-evenement.html',
  styleUrl: './details-evenement.css'
})
export class DetailsEvenement {

  private route = inject(ActivatedRoute);

  private evenementsService = inject(EvenementsService);

  id = Number(this.route.snapshot.paramMap.get('id'));

  evenement = computed(() =>
    this.evenementsService.getById(this.id)
  );

  placesRestantes = computed(() => {
    const evenement = this.evenement();

    if (!evenement) {
      return 0;
    }

    return this.evenementsService.getPlacesRestantes(evenement);
  });

  estTermine = computed(() => {
  const evenement = this.evenement();
  return evenement !== undefined && evenement.date < new Date();
});
}