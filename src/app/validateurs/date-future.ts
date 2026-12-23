import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// Vérifie que la date saisie est dans le futur
export function dateFuture(): ValidatorFn {

  return (control: AbstractControl): ValidationErrors | null => {

    const valeur = control.value;

    // Aucune date saisie
    if (!valeur) {
      return null;
    }

    const dateSaisie = new Date(valeur);

    // Vérifie si la date est invalide
    if (isNaN(dateSaisie.getTime())) {
      return { dateInvalide: true };
    }

    // Refuse les dates passées ou égales à maintenant
    if (dateSaisie <= new Date()) {
      return { dateFuture: true };
    }

    return null;
  };
}