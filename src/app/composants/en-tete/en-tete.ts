import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { SessionService } from '../../services/session';
@Component({
  selector: 'app-en-tete',
  standalone: true,
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './en-tete.html',
  styleUrl: './en-tete.css'
})
export class EnTete {
// Gives access to the current session
readonly session = inject(SessionService);

private router = inject(Router);

// Disconnects the user and returns to the events list
deconnecter(): void {
  this.session.deconnecter();
  this.router.navigateByUrl('/evenements');
}
}