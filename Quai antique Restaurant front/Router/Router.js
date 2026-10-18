import { allRoutes, route404, websiteName } from "./allRoutes.js";

// Fonction qui récupère la route selon l'URL
const getRouteByUrl = (url) => {
    let cleanUrl = url.split("?")[0].split("#")[0];
    if (cleanUrl == "" || cleanUrl == "/index.html") cleanUrl = "/";
    if (cleanUrl != "/" && cleanUrl.endsWith("/")) cleanUrl = cleanUrl.slice(0, -1);
    return allRoutes.find((route) => route.url === cleanUrl);
};

// Fonction pour gérer les autorisations
const checkAuthorize = (route) => {
    const token = localStorage.getItem("token") || localStorage.getItem("accesstoken");
    const role = localStorage.getItem("role"); // client, admin, leader

    // Si la route demande d'être disconnected et qu'on est connecté -> accueil
    if (route.authorize.includes("disconnected") && token) {
        window.location.replace("/");
        return false;
    }
    // Si la route demande d'être connecté et qu'on ne l'est pas -> signin
    if (route.authorize.includes("connected") && !token) {
        window.location.replace("/signin");
        return false;
    }
    // Si la route demande un rôle spécifique et qu'on ne l'a pas -> accueil
    if (route.authorize.length > 0 && !route.authorize.includes("disconnected") && !route.authorize.includes("connected")) {
        if (!token || !route.authorize.includes(role)) {
            window.location.replace("/");
            return false;
        }
    }
    return true;
};

// Fonction pour afficher/cacher les liens selon si on est connecté
const showAndHideElementsForRoles = () => {
    const token = localStorage.getItem("token") || localStorage.getItem("accesstoken");
    const role = localStorage.getItem("role");
    document.querySelectorAll("[data-show]").forEach((element) => {
        const showType = element.getAttribute("data-show");
        let visible = false;
        if (showType == "disconnected" && !token) visible = true;
        if (showType == "connected" && token) visible = true;
        if (showType == "role" && token) visible = true;
        if (showType == "client" && role == "client") visible = true;
        if (showType == "admin" && role == "admin") visible = true;
        if (showType == "leader" && role == "leader") visible = true;
        if (visible) element.classList.remove("d-none");
        else element.classList.add("d-none");
    });
};

// Fonction qui charge le header
const loadHeader = async () => {
    const headerElement = document.getElementById("header");
    if (!headerElement) return;
    try {
        const response = await fetch("/partials/header.html");
        if (!response.ok) throw new Error("header.html not found");
        const html = await response.text();
        headerElement.innerHTML = html;
        // On met à jour le menu une fois le header chargé
        showAndHideElementsForRoles();
        attachNavEvents();
    } catch (e) {
        console.error("Erreur chargement header :", e);
    }
};

// Fonction qui charge le contenu de la page
const loadContentPage = async () => {
    try {
        // On récupère la route actuelle
        let actualRoute = getRouteByUrl(window.location.pathname);
        // Si aucune route trouvée -> on prend la 404
        if (!actualRoute) actualRoute = route404;
        // On vérifie les autorisations avant de charger
        if (actualRoute.url != "404" && !checkAuthorize(actualRoute)) return;

        const response = await fetch(actualRoute.pathHtml);
        if (!response.ok) throw new Error(`Fichier non trouvé: ${actualRoute.pathHtml}`);
        const html = await response.text();
        document.getElementById("main-page").innerHTML = html;
        // On charge le titre de la page
        document.title = actualRoute.title + " - " + websiteName;

        // Si la route a un fichier JS, on le charge
        if (actualRoute.pathJs != "") {
            const oldScript = document.getElementById("route-js");
            if (oldScript) oldScript.remove();
            const scriptTag = document.createElement("script");
            scriptTag.setAttribute("type", "module");
            scriptTag.setAttribute("id", "route-js");
            // FIX : le ?v= force le navigateur à ré-exécuter le module
            scriptTag.setAttribute("src", actualRoute.pathJs + "?v=" + Date.now());
            document.body.appendChild(scriptTag);
        }
        showAndHideElementsForRoles();
    } catch (e) {
        console.error("Erreur lors du chargement de la page :", e);
        document.getElementById("main-page").innerHTML = "<p class='text-center text-danger'>Erreur lors du chargement de la page.</p>";
    }
};

// Déconnexion simulée : on efface la session et on retourne à l'accueil
const signout = () => {
    ["token", "accesstoken", "role", "user"].forEach((k) => localStorage.removeItem(k));
    window.location.replace("/");
};

// Fonction pour gérer le clic sur un lien - évite le rechargement de page
const routeEvent = (event) => {
    event = event || window.event;
    event.preventDefault();
    const target = event.target.closest("a");
    if (!target) return;

    // Clic sur "Déconnexion" : on vide la session et on s'arrête là
    if (target.id === "btn-signout") {
        signout();
        return;
    }

    const url = new URL(target.href);
    window.history.pushState({}, "", url.pathname);
    loadContentPage();
};

const attachNavEvents = () => {
    document.querySelectorAll("header a").forEach((a) => {
        a.removeEventListener("click", routeEvent);
        a.addEventListener("click", routeEvent);
    });
};

window.onpopstate = loadContentPage;
loadHeader();
loadContentPage();
window.routeEvent = routeEvent;
