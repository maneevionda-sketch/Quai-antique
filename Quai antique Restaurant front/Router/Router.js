import { allRoutes, websiteName, route404 } from "./allRoutes.js";

const MAIN_ID = "main-page";
const HEADER_ID = "header";

// Normalise l'URL : "/" et "/index.html" -> "/home", et retire le "/" final
const normalizePath = (path) => {
  if (path === "/" || path === "/index.html") return "/home";
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
};

// Trouve la route correspondante, sinon renvoie la 404
const getRoute = (path) =>
  allRoutes.find((route) => route.url === path) ?? route404;

// Récupère un fichier HTML
const fetchHTML = async (url) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Erreur ${response.status} : ${url}`);
  }
  return response.text();
};

// Charge le navbar
const loadHeader = async () => {
  const header = document.getElementById(HEADER_ID);
  try {
    header.innerHTML = await fetchHTML("./partials/header.html");
  } catch (error) {
    console.error("Erreur lors du chargement du header :", error);
    header.innerHTML = `<p style="color:red">${error.message}</p>`;
  }
};

// Charge la page correspondant à l'URL courante
const handleLocation = async () => {
  const currentPath = window.location.pathname;
  const path = normalizePath(currentPath);

  // Met l'URL affichée au propre (ex: /index.html -> /home)
  if (path !== currentPath) {
    window.history.replaceState({}, "", path);
  }

  const route = getRoute(path);
  const main = document.getElementById(MAIN_ID);

  try {
    main.innerHTML = await fetchHTML(route.pathHtml);

    // Affiche la bonne image dans la modale de suppression galerie
    const deleteModal = document.getElementById("DeletePhotoModal");
    if (deleteModal) {
      deleteModal.addEventListener("show.bs.modal", (event) => {
        const button = event.relatedTarget;
        const titre = button.getAttribute("data-titre");
        const image = button.getAttribute("data-image");
        deleteModal.querySelector("#deleteTitre").textContent = titre;
        deleteModal.querySelector("#deleteImage").src = image;
      });
    }

    document.title = `${route.title} - ${websiteName}`;
    window.scrollTo(0, 0);
  } catch (error) {
    console.error("Erreur lors du chargement de la page :", error);
    main.innerHTML = "<p>Impossible de charger cette page.</p>";
  }
};

// Gère les clics sur les liens internes du navbar
const routeEvent = (event) => {
  // Laisse le navigateur gérer Ctrl/Cmd+clic, clic molette, etc.
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  // Récupère le lien <a> même si on clique sur un élément à l'intérieur
  const link = event.target.closest("a");
  if (!link) return;

  // Ignore les liens externes, target="_blank", téléchargements et ancres
  const url = new URL(link.href, window.location.origin);
  if (url.origin !== window.location.origin) return;
  if (link.target === "_blank" || link.hasAttribute("download")) return;
  if (link.getAttribute("href") === "#") {
    event.preventDefault();
    return;
  }

  event.preventDefault();

  // Change l'URL sans recharger la page
  if (url.pathname !== window.location.pathname) {
    window.history.pushState({}, "", url.pathname + url.search + url.hash);
  }

  // Charge la nouvelle page
  handleLocation();
};

// Un seul écouteur pour tous les liens (délégation d'événements)
document.addEventListener("click", routeEvent);

// Boutons précédent / suivant du navigateur
window.addEventListener("popstate", handleLocation);

// Initialisation
document.addEventListener("DOMContentLoaded", () => {
  loadHeader();
  handleLocation();
});
