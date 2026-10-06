# Quai Antique - ECF STUDI

Restaurant gastronomique du Chef Arnaud Michant - Chambéry.
Site vitrine et de réservation - Projet ECF Graduate Développeur Web et Web Mobile.

## Description
Site vitrine pour la présentation du restaurant, ses menus et sa galerie, avec système de réservation.

## Maquettage
- Wireframes à la main (basse fidélité)
- Zoning réalisé sur diagrams.net
- Dossier : `docs/Dossier_Maquettage_Quai_Antique.pdf` et `docs/use-case-quai-antique.pdf`

## Charte graphique
- **Titres :** Montserrat
- **Textes :** Hind Madurai
- **Couleurs :** #392C1E (marron), #906427 (or), #B6AC97 (beige), #8B2D3B (rouge)

## Stack technique
- Front : HTML5 / SCSS / Bootstrap 5 / JavaScript
- Router : Vanilla JS SPA
- Gestion de projet : Git / GitHub

## Pages
- Home
- Nos menus / Carte
- Galerie
- Contact / Réservation
- Connexion / Inscription

## Installation
1. Cloner le repo : `git clone ...`
2. `npm install`
3. Lancer Live Sass Compiler (Watching...) + Live Server sur `index.html`

## Corrections effectuées - 06/10/2025

**1. Fix Hero affiché sur toutes les pages**
Déplacement du bloc `hero-scene` de `index.html` vers les pages concernées (`home.html`, `signin.html`).

**2. Fix Galerie : boutons Edit / Delete au hover**
Refactor SCSS : imbrication corrigée dans `.gallery-item` + gestion du hover + recompilation CSS. Suppression de l'ancien bloc `.image-card`.

## Travail du jour - 07/10/2025

**3. Modales Galerie**
Ajout de 2 modales Bootstrap 5 :
- `#EditionPhotoModal` : ajout / édition d'une photo
- `#DeletePhotoModal` : confirmation de suppression
- Ajout du bouton "Ajouter une photo"

**4. Partie JS**
Mise en place de `js/galerie.js` pour rendre la galerie dynamique (ajout, édition, suppression côté front).

Projet Front stable et fonctionnel.

## Auteur
Mane Evionda - DWWM STUDI