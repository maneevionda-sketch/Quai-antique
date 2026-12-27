import Route from "./Route.js";
// Le tableau de toutes les routes de l'application
export const allRoutes = [
    new Route("/", "Accueil - Quai Antique", "/pages/home.html", "", []),
    new Route("/galerie", "Galerie", "/pages/galerie.html", "/pages/galerie.js", []),
    new Route("/carte", "La carte", "/pages/carte.html", "/pages/carte.js", []),
    new Route("/contact", "Contact", "/pages/contact.html", "/pages/contact.js", []),

    // Visiteur déconnecté - Connexion / Inscription
    new Route("/signin", "Connexion", "/pages/auth/signin.html", "/pages/auth/signin.js", ["disconnected"]),
    new Route("/signup", "Inscription", "/pages/auth/signup.html", "/pages/auth/signup.js", ["disconnected"]),

    // Visiteur connecté - Mon compte / Changer mot de passe
    new Route("/account", "Mon compte", "/pages/auth/account.html", "/pages/auth/account.js", ["client", "admin", "leader"]),
    new Route("/editPassword", "Changer mot de passe", "/pages/auth/editpassword.html", "/pages/auth/editpassword.js", ["client", "admin", "leader"]),

    // Visiteur client ou admin - Réservation (MODIF : "admin" )
    new Route("/allResa", "Mes réservations", "/pages/reservation/allResa.html", "/pages/reservation/allResa.js", ["client", "admin"]),
    new Route("/reserver", "Réserver", "/pages/reservation/reserver.html", "/pages/reservation/reserver.js", ["client", "admin"]),

    // Visiteur leader - Espace leader
    new Route("/leader", "Espace leader", "/pages/admin/leader.html", "", ["leader"]),

    // Visiteur admin - Administration
    new Route("/admin", "Administration", "/pages/admin/admin.html", "/pages/admin/admin.js", ["admin"]),

    // Visiteur admin - Administration carte
    new Route("/admin/carte", "Gérer la carte", "/pages/admin/carte.html", "/pages/admin/carte.js", ["admin"]),
    new Route("/admin/reservations", "Réservations", "/pages/admin/reservations.html", "", ["admin"]),
    new Route("/admin/gestion", "Catégories et menus", "/pages/admin/gestion.html", "/pages/admin/gestion.js", ["admin"]),
];

// La route 404
export const route404 = new Route("404", "Page Introuvable", "/pages/404.html", "", []);

// Le nom du site
export const websiteName = "Quai Antique";