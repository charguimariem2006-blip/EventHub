import { Component, inject, signal } from '@angular/core';

import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';

import { EvenementsService } from '../../services/evenements';

@Component({
  selector: 'app-liste',
  standalone: true,
  imports: [CarteEvenement],
  templateUrl: './liste.html',
  styleUrl: './liste.css'
})
export class Liste {

  private evenementsService = inject(EvenementsService);

  evenements = this.evenementsService.evenements;

  favoris = signal<number[]>([]);

  basculerFavori(id: number): void {

    this.favoris.update(favoris => {

      if (favoris.includes(id)) {
        return favoris.filter(favoriId => favoriId !== id);
      }

      return [...favoris, id];

    });

  }

}