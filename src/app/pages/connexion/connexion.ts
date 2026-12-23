import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SessionService } from '../../services/session';

@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css'
})
export class Connexion {

  private fb = inject(FormBuilder);
  private session = inject(SessionService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  // Creates the login form and its validation rules.
  formulaire = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    motDePasse: ['', Validators.required]
  });

  erreur = '';

  // Checks the form and attempts to connect the user.
  seConnecter(): void {

    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const email = this.formulaire.value.email!;
    const motDePasse = this.formulaire.value.motDePasse!;

    const succes = this.session.connecter(email, motDePasse);

    if (succes) {

      // Return to the requested page, or the events list by default.
      const retour = this.route.snapshot.queryParamMap.get('retour');

      this.router.navigateByUrl(retour || '/evenements');

    } else {
      this.erreur = 'Email ou mot de passe incorrect.';
    }
  }
}