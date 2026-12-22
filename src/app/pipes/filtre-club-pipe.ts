import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({
  name: 'filtreClub',
  standalone: true
})
export class FiltreClubPipe implements PipeTransform {

  transform(evenements: Evenement[], club: string): Evenement[] {

    if (!club || club === 'tous') {
      return evenements;
    }

    return evenements.filter(evenement =>
      evenement.club === club
    );
  }
}