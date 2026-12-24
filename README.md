# EventHub 🎓

### Plateforme de gestion et de réservation des événements des clubs étudiants

EventHub est une application web développée avec Angular dans le cadre de l’évaluation pratique du module **Framework côté client** à l’ISET Radès.

La plateforme permet aux étudiants de découvrir les événements organisés par les clubs étudiants, de consulter leurs détails, d'effectuer des réservations et de gérer leur participation. Elle permet également aux organisateurs de créer et de publier de nouveaux événements.

---

## 1. Objectifs du projet

L'objectif principal d'EventHub est de fournir une plateforme centralisée pour la gestion des événements des clubs étudiants et de simplifier le processus de réservation.

L'application prend en charge deux types d'utilisateurs :

- **Étudiant :** Consulter les événements, effectuer des réservations et gérer ses réservations personnelles.
- **Organisateur :** Créer et publier de nouveaux événements.

---

## 2. Fonctionnalités principales

### EF-01 — Structure de l'application

- En-tête et menu de navigation.
- Pied de page.
- Structure cohérente de l'application.

### EF-02 — Liste des événements

- Affichage des événements disponibles.
- Cartes présentant les événements.
- Catégories des événements.
- Gestion des événements favoris.

### EF-03 — Recherche et filtrage

- Recherche d'événements.
- Filtrage par catégorie.
- Filtrage par club.
- Tri des événements.

### EF-04 — Détails d'un événement

- Affichage des informations complètes de l'événement.
- Affichage du nombre de places disponibles.
- Accès à la fonctionnalité de réservation.

### EF-05 — Authentification et autorisation

- Fonctionnalité de connexion.
- Gestion des sessions.
- Gestion des rôles étudiant et organisateur.
- Protection des routes à l'aide des Guards Angular.

### EF-06 — Formulaire de réservation

- Utilisation des formulaires réactifs.
- Validation des champs du formulaire.
- Utilisation de validateurs personnalisés.

### EF-07 — Gestion des réservations

- Affichage des réservations personnelles.
- Annulation des réservations.
- Mise à jour du nombre de places disponibles.

### EF-08 — Création d'événements

- Création d'événements réservée aux organisateurs.
- Validation du formulaire réactif.
- Validation personnalisée de la date.

### EF-09 — Page introuvable

- Création d'une page d'erreur 404 personnalisée.
- Gestion des routes inexistantes.

---

## 3. Technologies utilisées

- Angular 22
- TypeScript
- HTML5
- CSS3
- Angular Router
- Angular Signals
- Reactive Forms
- Git et GitHub
- Local Storage du navigateur

---

## 4. Installation et exécution

### Prérequis

Assurez-vous que les outils suivants sont installés :

- Node.js
- npm
- Angular CLI
- Git

### Cloner le dépôt

```bash
git clone https://github.com/charguimariem2006-blip/EventHub.git
```

### Accéder au répertoire du projet

```bash
cd EventHub
```

### Installer les dépendances

```bash
npm install
```

### Lancer le serveur de développement

```bash
ng serve
```

Ouvrez ensuite votre navigateur et accédez à l'adresse suivante :

```text
http://localhost:4200/
```

---

## 5. Rôles des utilisateurs

EventHub propose deux rôles de démonstration.

### Étudiant

Les étudiants peuvent :

- Consulter les événements disponibles.
- Rechercher et filtrer les événements.
- Consulter les détails des événements.
- Effectuer des réservations.
- Consulter leurs réservations personnelles.
- Annuler leurs réservations.

### Organisateur

Les organisateurs peuvent :

- Consulter les événements disponibles.
- Consulter les détails des événements.
- Créer de nouveaux événements.

L'accès aux pages protégées est contrôlé à l'aide des Guards de routage Angular.

---

## 6. Stockage des données

L'application utilise le Local Storage du navigateur afin de conserver les données entre les actualisations de la page.

Les clés de stockage suivantes sont utilisées :

- `eventhub-session`
- `eventhub-evenements`
- `eventhub-reservations`

---

## 7. Structure du projet

```text
src/
└── app/
    ├── composants/
    ├── donnees/
    ├── guards/
    ├── modeles/
    ├── pages/
    ├── pipes/
    ├── services/
    └── validateurs/
```

Le projet adopte l'architecture Angular basée sur les composants autonomes (*Standalone Components*).

---

## 8. Informations académiques

**Établissement :** ISET Radès

**Département :** Technologies de l'Informatique

**Spécialité :** Développement des Systèmes d'Information (DSI)

**Niveau :** L2 DSI1

**Projet :** Mini-projet EventHub

**Module :** Framework côté client

---

## 9. Auteure

Projet réalisé individuellement par **Chargui Mariem** dans le cadre d'un projet académique à l'ISET Radès.

---

## 10. Licence

Ce projet a été développé à des fins pédagogiques.