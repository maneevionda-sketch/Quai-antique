import Route from "./route.js";

// Définition des routes
export const allRoutes = [
  new Route("/home", "home", "/pages/home.html"),
  new Route("/galerie", "La Galerie", "/pages/galerie.html"),
  new Route("/carte", "La carte", "/pages/carte.html"),
  new Route("/signin", "Connexion", "/pages/auth/signin.html"),
  new Route("/signup", "Inscription", "/pages/auth/signup.html"),
  new Route("/accaunt", "Mon compte", "/pages/auth/accaunt.html"),
   new Route("/editpassword", "Changement de mot de passe", "/pages/auth/editpassword.html"),
];


// Titre de base du site
export const websiteName = "Quai Antique";

// Ne pas oublier la page 404
export const route404 = new Route("404", "Page introuvable", "/pages/404.html");
