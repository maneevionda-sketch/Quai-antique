import Route from "./route.js";

// Définition des routes
export const allRoutes = [
    new Route("/", "home", "/pages/home.html"),
    new Route("/home", "home", "/pages/home.html"),
    new Route("/galerie", "La galerie", "/pages/galerie.html"),
    new Route("/carte", "La carte", "/pages/carte.html"),
    new Route("/signin", "Connexion", "/pages/auth/signin.html", "/js/auth/signin.js"),
    new Route("/signup", "Inscription", "/pages/auth/signup.html", "/js/auth/signup.js"),
    new Route("/account", "Mon compte", "/pages/auth/account.html"),
    new Route("/editPassword", "Changement de mot de passe", "/pages/auth/editpassword.html"),
    new Route("/allResa", "Vos réservations", "/pages/reservation/allResa.html"),
    new Route("/reservation", "Réserver", "/pages/reservation/reserver.html"),
    new Route("/reserver", "Réserver", "/pages/reservation/reserver.html"),
    // --- Admin ---
    new Route("/admin/carte", "Gestion Carte", "/pages/admin/carte.html", "/js/admin/carte.js"),
    new Route("/admin/reservations", "Admin Réservations", "/pages/admin/reservations.html"),
];

// Titre de base du site
export const websiteName = "Quai Antique";

// Ne pas oublier la page 404
export const route404 = new Route("404", "Page Introuvable", "/pages/404.html");