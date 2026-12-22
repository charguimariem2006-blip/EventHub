import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({
  name: 'filtreCategorie',
  standalone: true
})
export class FiltreCategoriePipe implements PipeTransform {

  transform(evenements: Evenement[], categorie: string): Evenement[] {

    if (!categorie || categorie === 'tous') {
      return evenements;
    }

    return evenements.filter(evenement =>
      evenement.categorie === categorie
    );
  }
}