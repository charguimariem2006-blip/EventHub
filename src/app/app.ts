import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EnTete } from './composants/en-tete/en-tete';
import { PiedPage } from './composants/pied-page/pied-page';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { SessionService } from './services/session';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    EnTete,
    PiedPage
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
  
})
export class App {
// Gives access to the current session
readonly session = inject(SessionService);

private router = inject(Router);

// Disconnects the user and returns to the events list
deconnecter(): void {
  this.session.deconnecter();
  this.router.navigateByUrl('/evenements');
}
}