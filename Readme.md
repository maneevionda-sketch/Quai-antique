# Quai Antique

Site vitrine et de réservation du restaurant du Chef Arnaud Michant, à Chambéry.
Projet d'entraînement, formation Graduate Développeur Web et Web Mobile.

- Front (ce dépôt) : https://github.com/maneevionda-sketch/Quai-antique-front
- API Symfony : https://github.com/maneevionda-sketch/Quai-antique-back

## Fonctionnalités

- Pages publiques : accueil, galerie, carte, contact
- Inscription et connexion avec validation des champs
- Menu adapté au rôle (visiteur, client, administrateur)
- Client : réserver, consulter et annuler ses réservations, gérer son compte
- Administrateur : gérer la galerie, les plats, les catégories, les menus et les horaires

## Limites actuelles

- Le formulaire de contact affiche une confirmation mais n'envoie aucun message.
- La page des réservations côté administrateur affiche des données d'exemple.
- Aucun e-mail n'est envoyé.

## Technologies

- HTML, SCSS, Bootstrap 5, JavaScript (routeur maison)
- API Symfony avec base MySQL, authentification par jeton (`X-AUTH-TOKEN`)

## Charte graphique

- Police : Poppins
- Couleurs : `#392C1E` (marron), `#906427` (or), `#B6AC97` (beige)

## Lancer le projet

1. Démarrer l'API (voir le README du dépôt back).
2. Ouvrir un terminal dans le dossier `Quai antique Restaurant front`.
3. `npm install`
4. `npm start`
5. Ouvrir http://127.0.0.1:5500

## Comptes

Créer un compte client depuis la page d'inscription.
Pour le compte administrateur, voir le README du back.

## Documentation

Maquettes et diagrammes de cas d'utilisation : dossier `Quai antique Restaurant front/docs`.

## Auteur

Mane Evionda