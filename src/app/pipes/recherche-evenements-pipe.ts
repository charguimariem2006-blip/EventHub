import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({
  name: 'rechercheEvenements',
  standalone: true
})
export class RechercheEvenementsPipe implements PipeTransform {

  transform(evenements: Evenement[], recherche: string): Evenement[] {

    if (!recherche) {
      return evenements;
    }

    const terme = recherche.toLowerCase().trim();

    return evenements.filter(evenement =>
      evenement.titre.toLowerCase().includes(terme)
    );
  }
}
