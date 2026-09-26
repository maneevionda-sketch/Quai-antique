import Route from "./Route.js";
import { allRoutes, websiteName } from "./allRouter.js";
//Pour charger dyminaquiment le nav bar et ne pas avoir le desynchronisation des pages
fetch("../partials/header.html")
  .then((res) => res.text())
  .then((html) => {
    document.getElementById("site-header").innerHTML = html;
  });
//per te bere funksionin e butonit
  document.addEventListener('click', (e) => {
    if (e.target.matches('a[href^="/"]')) {
        e.preventDefault();
        window.history.pushState({}, '', e.target.href);
        LoadContentPage();
    }
});


// Création d'une route pour la page 404
const route404 = new Route("404", "Page introuvable", "pages/404.html");

// Fonction pour récupérer la route correspondant à une URL donnée
const getRouteByUrl = (url) => {
    let currentRoute = null;
    // Normalise l'URL : traite "/index.html" comme "/"
    const normalizedUrl = (url === "/index.html") ? "/" : url;

    allRoutes.forEach((element) => {
        if (element.url === normalizedUrl) {
            currentRoute = element;
        }
    });
    if (currentRoute != null) {
        return currentRoute;
    } else {
        return route404;
    }
};

// Fonction pour charger le contenu de la page
const LoadContentPage = async () => {
  const path = window.location.pathname;
  const actualRoute = getRouteByUrl(path);
  const html = await fetch(actualRoute.pathHtml).then((data) => data.text());

  document.getElementById("main-page").innerHTML = html;

  if (actualRoute.pathJS !== "") {
    var scriptTag = document.createElement("script");
    scriptTag.setAttribute("type", "text/javascript");
    scriptTag.setAttribute("src", actualRoute.pathJS);
    document.querySelector("body").appendChild(scriptTag);
  }

  document.title = actualRoute.title + " - " + websiteName;
};

// Fonction pour gérer les événements de routage (clic sur les liens)
const routeEvent = (event) => {
  event = event || window.event;
  event.preventDefault();
  window.history.pushState({}, "", event.target.href);
  LoadContentPage();
};

window.onpopstate = LoadContentPage;
window.route = routeEvent;
LoadContentPage();
