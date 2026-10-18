# Quai Antique - ECF STUDI

Restaurant gastronomique du Chef Arnaud Michant - Chambéry.
Site vitrine et de réservation - Projet ECF Graduate Développeur Web et Web Mobile.

## Description
Site vitrine pour la présentation du restaurant, ses menus et sa galerie, avec système de réservation.

## Maquettage
- Wireframes à la main (basse fidélité)
- Zoning réalisé sur diagrams.net
- Dossier : docs/Dossier_Maquettage_Quai_Antique.pdf et docs/use-case-quai-antique.pdf

## Charte graphique
- Titres : Montserrat
- Textes : Hind Madurai
- Couleurs : #392C1E (marron), #906427 (or), #B6AC97 (beige), #BB2D3B (rouge)

## Stack technique
- Front : HTML / SCSS / Bootstrap 5 / JavaScript
- Router : Vanilla JS SPA
- Gestion de projet : Git / GitHub

## Pages
- Home
- Nos menus / Carte
- Galerie
- Contact / Réservation
- Connexion / Inscription

## 06/10/2026 - Stabilisation Front
1. Fix Hero affiché sur toutes les pages
Déplacement du bloc hero-scene de index.html vers les pages concernées (home.html, signin.html).
2. Fix Galerie : boutons Edit / Delete au hover
Refactor SCSS : imbrication corrigée dans .gallery-item + gestion du hover + recompilation CSS. Suppression de l'ancien bloc .img-card.

## 07/10/2026 - Galerie dynamique
Modales Galerie
- Intégration de 2 modales Bootstrap 5 :
  - EditionPhotoModal : création / édition d'une photo
  - DeletePhotoModal : confirmation de suppression
- Ajout du bouton "Ajouter une photo"
Logique Front
- Implémentation de js/galerie.js : rendu dynamique de la galerie (ajout, édition, suppression côté front)
Projet Front stable et fonctionnel.

## 08/10/2026 - Correctifs UI & Gestion
Navigation
- Fix header : suppression des caractères parasites affichés sur toutes les pages
- Fix CTA principal : le bouton Réserver du hero pointait vers /reserver (404), corrigé vers /allResa
- Harmonisation des liens Réserver sur l'ensemble du site
Espace client
- Page Vos réservations : affichage de la liste des réservations avec détails
Espace administration
- Page admin/carte : interface de gestion des plats
- Page admin/reservations : visualisation de toutes les réservations avec actions
Intégration UI terminée

## 09/10/2026 - Formulaire d'inscription fonctionnel
- Fix router.js : chargement dynamique du JS de page (pathJS) via injection de module
- Implémentation complète de la validation dans js/auth/signup.js
- Ajout des regex email et password avec feedback Bootstrap is-valid / is-invalid
- Gestion de l'état du bouton btn-validation-inscription via validateForm()

## 10/10/2026 - Gestion connexion et rôles
- Fix route.js : harmonisation titre (avant title), correction this.titre = titre
- Fix index.html : ordre de chargement, bootstrap.bundle.min.js avant Router/router.js
- Fix router.js : correction undefined - Quai Antique -> home - Quai Antique via route.titre
Auth / Connexion
- Implémentation de getCookie / setCookie / eraseCookie
- Fonctions getToken / setToken / getRole / setRole / isConnected
- Gestion btnDeconnexion : suppression cookies + redirection /
Affichage selon rôles
- Implémentation showAndHideElementsForRoles() avec data-show
- Gestion disconnected / connected / admin / client avec d-none
Routage
- Fix fetchHTML() + normalizePath() pour éviter page grise vide sur 127.0.0.1:5500
Projet Front stable et fonctionnel.

## Fonctionnalités (partie front)
- Pages publiques : accueil, galerie, carte, contact
- Inscription et connexion avec validation des champs
- Menu qui change selon le rôle (visiteur, client, admin, leader)
- Espace administrateur : ajouter, modifier et supprimer un plat de la carte
- Déconnexion

## Lancer le projet
1. Ouvrir le dossier dans VS Code
2. Dans le terminal : npm install
3. Lancer : npx live-server --entry-file=index.html --port=5500
4. Ouvrir http://127.0.0.1:5500

## Comptes de test
Le back-end n'est pas encore développé : la connexion est simulée avec le localStorage.

| Rôle   | Email           | Mot de passe |
|--------|-----------------|--------------|
| Client | test@email.fr   | 123          |
| Admin  | admin@email.fr  | 123          |

## Limites actuelles
- Pas de back-end : les comptes et les plats modifiés ne sont pas sauvegardés dans une base de données
- Les plats modifiés dans l'admin disparaissent au rechargement de la page

## Auteur
Mane Evionda - DWWM STUDI