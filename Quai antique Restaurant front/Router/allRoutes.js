import Route from "./route.js";

// Définition des routes
export const allRoutes = [
  new Route("/home", "home", "/pages/home.html"),
  new Route("/galerie", "La Galerie", "/pages/galerie.html"),
  new Route("/carte", "La carte", "/pages/carte.html"),
  new Route("/contact", "Contact", "/pages/contact.html"),
  new Route("/signin", "Connexion", "/pages/signin.html"),
];


// Titre de base du site
export const websiteName = "Quai Antique";

// Ne pas oublier la page 404
export const route404 = new Route("404", "Page introuvable", "/pages/404.html");
