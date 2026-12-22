import { Evenement } from '../modeles/evenement';

export const EVENEMENTS: Evenement[] = [
  {
    id: 1,
    titre: 'Initiation à la robotique',
    description: 'Un atelier pratique pour découvrir la robotique et construire un premier robot.',
    categorie: 'atelier',
    club: 'Club Robotique',
    date: new Date('2027-01-10T09:00:00'),
    lieu: 'Salle informatique A',
    capacite: 30,
    placesReservees: 18,
    gratuit: true
  },
  {
    id: 2,
    titre: 'Conférence sur l’intelligence artificielle',
    description: 'Une conférence pour découvrir les applications et les perspectives de l’intelligence artificielle.',
    categorie: 'conference',
    club: 'Club Informatique',
    date: new Date('2027-01-15T14:00:00'),
    lieu: 'Amphithéâtre',
    capacite: 100,
    placesReservees: 100,
    gratuit: true
  },
  {
    id: 3,
    titre: 'Tournoi de basketball',
    description: 'Un tournoi sportif entre les étudiants de l’établissement.',
    categorie: 'competition',
    club: 'Club Sportif',
    date: new Date('2027-01-20T10:00:00'),
    lieu: 'Terrain de basketball',
    capacite: 20,
    placesReservees: 19,
    gratuit: true
  },
  {
    id: 4,
    titre: 'Sortie à Sidi Bou Said',
    description: 'Une journée de découverte et de détente à Sidi Bou Said.',
    categorie: 'sortie',
    club: 'Club Culturel',
    date: new Date('2027-02-05T08:00:00'),
    lieu: 'Sidi Bou Said',
    capacite: 40,
    placesReservees: 12,
    gratuit: false
  },
  {
    id: 5,
    titre: 'Atelier Angular 22',
    description: 'Apprenez à créer une application web avec Angular et TypeScript.',
    categorie: 'atelier',
    club: 'Club Informatique',
    date: new Date('2027-02-12T13:00:00'),
    lieu: 'Laboratoire 2',
    capacite: 25,
    placesReservees: 10,
    gratuit: true
  },
  {
    id: 6,
    titre: 'Compétition de programmation',
    description: 'Un challenge de programmation pour tester vos compétences en algorithmique.',
    categorie: 'competition',
    club: 'Club Informatique',
    date: new Date('2027-02-18T09:00:00'),
    lieu: 'Salle informatique B',
    capacite: 50,
    placesReservees: 25,
    gratuit: false
  },
  {
    id: 7,
    titre: 'Conférence entrepreneuriat',
    description: 'Découvrez les bases de la création de projets et de startups.',
    categorie: 'conference',
    club: 'Club Enactus',
    date: new Date('2026-11-15T14:00:00'),
    lieu: 'Amphithéâtre',
    capacite: 80,
    placesReservees: 65,
    gratuit: true
  },
  {
    id: 8,
    titre: 'Sortie découverte',
    description: 'Une sortie culturelle organisée par les clubs étudiants.',
    categorie: 'sortie',
    club: 'Club Culturel',
    date: new Date('2027-03-01T09:00:00'),
    lieu: 'Tunis',
    capacite: 35,
    placesReservees: 5,
    gratuit: false
  }
];