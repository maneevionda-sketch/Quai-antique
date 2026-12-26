## Quai Antique - ECF STUDI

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
# Modales Galerie
- Intégration de 2 modales Bootstrap 5 :
  - EditionPhotoModal : création / édition d'une photo
  - DeletePhotoModal : confirmation de suppression
- Ajout du bouton "Ajouter une photo"
# Logique Front
- Implémentation de js/galerie.js : rendu dynamique de la galerie (ajout, édition, suppression côté front)
Projet Front stable et fonctionnel.

## 08/10/2026 - Correctifs UI & Gestion
# Navigation
- Fix header : suppression des caractères parasites affichés sur toutes les pages
- Fix CTA principal : le bouton Réserver du hero pointait vers /reserver (404), corrigé vers /allResa
- Harmonisation des liens Réserver sur l'ensemble du site
# Espace client
- Page Vos réservations : affichage de la liste des réservations avec détails
# Espace administration
- Page admin/carte : interface de gestion des plats
- Page admin/reservations : visualisation de toutes les réservations avec actions
# Intégration UI terminée

## 09/10/2026 - Formulaire d'inscription fonctionnel
- Fix router.js : chargement dynamique du JS de page (pathJS) via injection de module
- Implémentation complète de la validation dans js/auth/signup.js
- Ajout des regex email et password avec feedback Bootstrap is-valid / is-invalid
- Gestion de l'état du bouton btn-validation-inscription via validateForm()

# 10/10/2026 - Gestion connexion et rôles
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

# Fonctionnalités (partie front)
- Pages publiques : accueil, galerie, carte, contact
- Inscription et connexion avec validation des champs
- Menu qui change selon le rôle (visiteur, client, admin, leader)
- Espace administrateur : ajouter, modifier et supprimer un plat de la carte
- Déconnexion

# Lancer le projet
1. Ouvrir le dossier dans VS Code
2. Dans le terminal : npm install
3. Lancer : npx live-server --entry-file=index.html --port=5500
4. Ouvrir http://127.0.0.1:5500

# Comptes de test
Le back-end n'est pas encore développé : la connexion est simulée avec le localStorage.

| Rôle   | Email           | Mot de passe |
|--------|-----------------|--------------|
| Client | test@email.fr   | 123          |
| Admin  | admin@email.fr  | 123          |

# Limites actuelles
- Pas de back-end : les comptes et les plats modifiés ne sont pas sauvegardés dans une base de données
- Les plats modifiés dans l'admin disparaissent au rechargement de la page

## 27/10/2026 - Supplément compte de test

Ajout d'un compte client supplémentaire pour la démonstration et les tests de connexion.

Le back-end étant simulé via le localStorage, ce compte est disponible en local sans base de données.

| Rôle   | Email         | Mot de passe | Usage                                      |
|--------|---------------|--------------|--------------------------------------------|
| Client | evi@test.fr   | Test1234!    | Test parcours client complet - réservation |
| Client | test@mail.fr  | 123          | Compte de test initial                     |
| Admin  | admin@mail.fr | 123          | Accès espace administrateur                |

> Compte principal à utiliser pour la soutenance : evi@test.fr / Test1234!

## 05/11/2026 - Page Galerie dynamique (front connecte a l'API)

# Page Galerie dynamique
- Page galerie connectee a l'API
- Les photos viennent de l'API, plus en dur dans le HTML
- Visiteur non connecte : consultation uniquement
- Admin connecte : ajout, modification, suppression

# Fichiers
- pages/galerie.html : structure + template + 2 modales
- pages/galerie.html : conteneur, bouton Ajouter, row vide, template galerieItemTemplate
- pages/galerie.js : logique front galerie
- pages/galerie.js : chargement, affichage, ajout, modification, suppression
- js/script.js : deja existant, fournit apiUrl et getToken()

# Fonctionnalites (partie galerie)
- Affichage dynamique via GET picture
- Grille responsive Bootstrap
- Titres avec textContent, pas innerHTML (anti-XSS)
- Boutons Admin uniquement (token + cookie ROLE_ADMIN)
- Modale edition unique : ajout ou modification
- Modale suppression unique : preview titre + image
- Rechargement auto apres POST / PUT / DELETE
- Messages : Aucune photo / Impossible de charger la galerie

# Fonctionnement
- loadPictures() : fetch GET picture + renderGallery()
- Chaque photo = clone du template galerieItemTemplate
- Plus de HTML dans le JS
- Auth : X-AUTH-TOKEN dans le header
- POST picture : ajout
- PUT picture/{id} : modification
- DELETE picture/{id} : suppression
- Limite : image deja dans /images, seul le nom envoye a l'API

# Modifications du jour
- HTML sorti du JS vers template dans galerie.html
- textContent a la place de innerHTML
- showMessage : affichage texte uniquement
- Modales : data-bs-toggle / data-bs-target en HTML
- Plus de setAttribute en JS
- Imports : chemin relatif ../js/...
- await loadPictures() : attente rechargement
- SonarQube : 7 alertes corrigees
- Imports relatifs, dataset vs setAttribute, promesse non attendue
- galerie.html restructure complet

## A tester
- Non connecte : photos visibles, aucun bouton
- Admin : ajout, modif, suppression OK + rechargement
- Console F12 sans erreur, SonarQube 0 alerte

## 11/11/2026 - Changement des comptes de test en Mila

### Pourquoi j'ai changé les emails ?

Avant, j'avais trop de comptes de test qui se ressemblaient :
- test@mail.fr
- evi@test.fr
- admin@mail.fr

C'était confus pour la soutenance, on ne savait plus qui était client et qui était admin.
Et certains vieux comptes n'avaient pas de `apiToken` dans la BDD, donc la connexion ne marchait pas.

J'ai donc créé 2 comptes clairs, avec mon prénom, pour la démonstration :

| Rôle | Email | Mot de passe | Usage |
|------|-------|--------------|-------|
| Client | mila@email.com | [à compléter] | Test parcours client complet - réservation |
| Admin | milaadmin@email.com | [à compléter] | Test compte admin - accès espace administrateur |

- `mila@email.com` = cliente simple, `ROLE_USER`, pas admin
- `milaadmin@email.com` = administratrice, `ROLE_ADMIN`, admin

Ancien compte principal de soutenance `evi@test.fr / Test1234!` remplacé par `mila@email.com` pour plus de clarté.

À retenir : après chaque changement de rôle dans phpMyAdmin, il faut se déconnecter et se reconnecter pour que le cookie se mette à jour. Sinon la page `/account` affiche l'ancien rôle.

## 11/11/2026 - Mettre en place les recommandations de sécurité de la partie front

### Contexte du cours :
- Sécuriser notre code
- Utilisation d'un linter
- Faille XSS
- Envoyer des requêtes authentifiées
- Jetons
- Authentifier une requête

### Ce que j'ai mis en place dans Quai Antique :
- Connexion avec `apiToken` : chaque compte a un token unique généré à l'inscription dans `SecurityController`.
- Requêtes authentifiées : le front envoie le token avec `X-AUTH-TOKEN` pour prouver qui est connecté.
- Rôle vérifié à la connexion : le cookie `user` et le cookie `role` sont créés au moment du login, d'où la déconnexion / reconnexion obligatoire après un changement de rôle dans phpMyAdmin.
- Page `/account` refaite : suppression des valeurs en dur `John / Doe / Cacahouetes / 4` qui s'affichaient pour tout le monde, même en étant connecté en Mila. Les champs sont maintenant vides avec des `placeholder`.

- Vérifier que toutes nos inclusions de HTML depuis le JavaScript utilisent bien la méthode `sanitizeHtml` .Pour éviter la faille XSS, sinon quelqu'un peut injecter du code dans la page.
- Vérification XSS : 18 innerHTML vérifiés.
- Aucun innerHTML avec des données d'utilisateur.
- Données API affichées avec textContent / createElement / setAttribute.
- Router : innerHTML uniquement pour charger mes propres fichiers HTML.
- Corriger toutes les erreurs remontées par le SonarQube : No issues to display.

## Auteur
Mane Evionda 