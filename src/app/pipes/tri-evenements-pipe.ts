import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({
  name: 'triEvenements',
  standalone: true
})
export class TriEvenementsPipe implements PipeTransform {

  transform(evenements: Evenement[], critere: string): Evenement[] {

    if (!critere) {
      return evenements;
    }

    const resultat = [...evenements];

    switch (critere) {

      case 'date':
        return resultat.sort(
          (a, b) => a.date.getTime() - b.date.getTime()
        );

      case 'dateDesc':
        return resultat.sort(
          (a, b) => b.date.getTime() - a.date.getTime()
        );

      case 'places':
        return resultat.sort(
          (a, b) =>
            (a.capacite - a.placesReservees) -
            (b.capacite - b.placesReservees)
        );

      default:
        return resultat;
    }
  }
}