import { Component, inject, signal } from '@angular/core';

import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';

import { EvenementsService } from '../../services/evenements';

import { FormsModule } from '@angular/forms';
import { RechercheEvenementsPipe } from '../../pipes/recherche-evenements-pipe';
import { FiltreCategoriePipe } from '../../pipes/filtre-categorie-pipe';
import { FiltreClubPipe } from '../../pipes/filtre-club-pipe';
import { TriEvenementsPipe } from '../../pipes/tri-evenements-pipe';
@Component({
  selector: 'app-liste',
  standalone: true,
  imports: [CarteEvenement,
    FormsModule,
  RechercheEvenementsPipe,
  FiltreCategoriePipe,
  FiltreClubPipe,
  TriEvenementsPipe
  ],
  templateUrl: './liste.html',
  styleUrl: './liste.css'
})
export class Liste {
  
recherche = '';

categorieSelectionnee = 'tous';

clubSelectionne = 'tous';

triSelectionne = 'date';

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