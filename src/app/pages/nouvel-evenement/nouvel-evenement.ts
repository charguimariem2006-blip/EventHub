import { Component, inject } from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

import { Router } from '@angular/router';

import { EvenementsService } from '../../services/evenements';

import { Categorie } from '../../modeles/evenement';

import { dateFuture } from '../../validateurs/date-future';


@Component({
  selector: 'app-nouvel-evenement',
  imports: [ReactiveFormsModule],
  templateUrl: './nouvel-evenement.html',
  styleUrl: './nouvel-evenement.css'
})

export class NouvelEvenement {

  // Inject the events service
  private evenementsService = inject(EvenementsService);

  // Inject the router
  private router = inject(Router);

  // Categories available for an event
  categories: Categorie[] = [
    'atelier',
    'conference',
    'competition',
    'sortie'
  ];

  // Reactive form
  formulaire = new FormGroup({

    titre: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(60)
    ]),

    description: new FormControl('', [
      Validators.required,
      Validators.minLength(20)
    ]),

    categorie: new FormControl<Categorie>('atelier', [
      Validators.required
    ]),

    club: new FormControl('', [
      Validators.required
    ]),

    lieu: new FormControl('', [
      Validators.required
    ]),

    date: new FormControl('', [
      Validators.required,
      dateFuture()
    ]),

    capacite: new FormControl(5, [
      Validators.required,
      Validators.min(5),
      Validators.pattern('^[0-9]+$')
    ]),

    gratuit: new FormControl(false)

  });


// Publish the event
publier(): void {

  // Stop if the form is invalid
  if (this.formulaire.invalid) {
    this.formulaire.markAllAsTouched();
    return;
  }

  const valeurs = this.formulaire.getRawValue();

  // Create the event through the service
  const nouvelEvenement = this.evenementsService.ajouterEvenement({

    titre: valeurs.titre ?? '',

    description: valeurs.description ?? '',

    categorie: valeurs.categorie ?? 'atelier',

    club: valeurs.club ?? '',

    lieu: valeurs.lieu ?? '',

    date: new Date(valeurs.date ?? ''),

    capacite: Number(valeurs.capacite),

    gratuit: valeurs.gratuit ?? false

  });

  // Redirect to the new event details
  this.router.navigate(['/evenements', nouvelEvenement.id]);

}

}