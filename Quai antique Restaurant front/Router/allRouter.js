import Route from "./Route.js";

// Définir ici vos routes
export const allRoutes = [
  new Route("/", "Home", "pages/home.html"),
  new Route("404", "Page introuvable", "pages/404.html"),
];

// Le titre s'affiche comme ceci : Route.title - websiteName
export const websiteName = "Quai Antique";
