import { getToken, getCookie, eraseCookie, RoleCookieName, tokenCookieName, apiUrl } from "../js/script.js";
import { allRoutes, route404, websiteName } from "./allRoutes.js";

// Convertit le rôle de l'API (ROLE_USER...) en rôle du menu (client, admin, leader)
const getRole = () => {
    const apiRole = getCookie(RoleCookieName);
    if (apiRole === "ROLE_ADMIN") return "admin";
    if (apiRole === "ROLE_USER") return "client";
    if (apiRole === "ROLE_LEADER") return "leader";
    // Si le cookie contient déjà "client" / "admin" / "leader", on le garde tel quel
    if (apiRole === "admin" || apiRole === "client" || apiRole === "leader") return apiRole;
    return null;
};

// Fonction qui récupère la route selon l'URL
const getRouteByUrl = (url) => {
    let cleanUrl = url.split("?")[0].split("#")[0];
    if (cleanUrl === "" || cleanUrl === "/index.html") cleanUrl = "/";
    if (cleanUrl !== "/" && cleanUrl.endsWith("/")) cleanUrl = cleanUrl.slice(0, -1);
    return allRoutes.find((route) => route.url === cleanUrl);
};

// Petite fonction pour naviguer sans recharger la page
const navigateTo = (url) => {
    window.history.pushState({}, "", url);
    void loadContentPage();
};

// Fonction pour gérer les autorisations
const checkAuthorize = (route) => {
    const token = getToken();
    const role = getRole(); // client, admin, leader

    // Si la route demande d'être disconnected et qu'on est connecté -> accueil
    if (route.authorize.includes("disconnected") && token) {
        navigateTo("/");
        return false;
    }
    // Si la route demande d'être connecté et qu'on ne l'est pas -> signin
    if (route.authorize.includes("connected") && !token) {
        navigateTo("/signin");
        return false;
    }
    // MODIF : route réservée à des rôles précis (client, admin, leader)
    const rolesPrecis = route.authorize.filter((r) => r !== "disconnected" && r !== "connected");
    if (rolesPrecis.length > 0) {
        // Pas connecté -> signin
        if (!token) {
            navigateTo("/signin");
            return false;
        }
        // Connecté mais pas le bon rôle -> accueil
        if (!rolesPrecis.includes(role)) {
            navigateTo("/");
            return false;
        }
    }
    return true;
};

// Fonction pour afficher/cacher les liens selon si on est connecté
const showAndHideElementsForRoles = () => {
    const token = getToken();
    const role = getRole();
    document.querySelectorAll("[data-show]").forEach((element) => {
        const showType = element.dataset.show;
        let visible = false;
        if (showType === "disconnected" && !token) visible = true;
        if (showType === "connected" && token) visible = true;
        if (showType === "client" && role === "client") visible = true;
        if (showType === "admin" && role === "admin") visible = true;
        if (showType === "leader" && role === "leader") visible = true;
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

// Horaires définis par l'administrateur, affichés dans le pied de page
const afficherHoraires = async () => {
    const zone = document.getElementById("horaires");
    if (!zone) return;
    const response = await fetch(apiUrl + "horaires");
    if (!response.ok) return;
    const { midi, soir } = await response.json();
    // Un service dure 2 heures
    const fin = (debut) => String(Number(debut.slice(0, 2)) + 2).padStart(2, "0") + debut.slice(2);
    zone.textContent = `Du mardi au dimanche : ${midi} - ${fin(midi)} et ${soir} - ${fin(soir)}`;
};

// Fonction qui charge le footer
const loadFooter = async () => {
    try {
        const response = await fetch("/partials/footer.html");
        if (!response.ok) throw new Error("footer.html not found");
        document.getElementById("footer").innerHTML = await response.text();
        await afficherHoraires();

        // Horaires définis par l'administrateur
        const reponse = await fetch(apiUrl + "horaires");
        if (!reponse.ok) return;
        const { midi, soir } = await reponse.json();
        const fin = (heure) => String(Number(heure.slice(0, 2)) + 2).padStart(2, "0") + heure.slice(2);
        document.getElementById("horaires").textContent =
            `Du mardi au dimanche ${midi}-${fin(midi)} et ${soir}-${fin(soir)}`;
    } catch (e) {
        console.error("Erreur chargement footer :", e);
    }
};

void loadFooter();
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
        // IMPORTANT : on ré-attache les clics sur les nouveaux liens de la page (ex: Réserver)
        attachNavEvents();
    } catch (e) {
        console.error("Erreur lors du chargement de la page :", e);
        document.getElementById("main-page").innerHTML = '<p class="text-center text-danger">Erreur lors du chargement de la page.</p>';
    }
};

// Déconnexion : on efface la session (cookies) et on retourne à l'accueil
const signout = () => {
    eraseCookie(tokenCookieName);
    eraseCookie(RoleCookieName);
    navigateTo("/");
};

// Fonction pour gérer le clic sur un lien - évite le rechargement de page
const routeEvent = (event) => {
    const target = event.target.closest("a");
    if (!target) return;

    // On laisse passer les liens externes et les ancres
    if (target.target === "_blank") return;
    if (target.getAttribute("href")?.startsWith("#")) return;
    if (target.getAttribute("href")?.startsWith("http")) return;

    event.preventDefault();

    // Clic sur "Déconnexion" : on vide la session et on s'arrête là
    if (target.id === "btn-signout") {
        signout();
        return;
    }

    const url = new URL(target.href);
    navigateTo(url.pathname);
};

const attachNavEvents = () => {
    //on écoute le header ET le contenu de la page, pas que le header
    document.querySelectorAll("header a, #main-page a").forEach((a) => {
        a.removeEventListener("click", routeEvent);
        a.addEventListener("click", routeEvent);
    });
};

window.onpopstate = () => {
    void loadContentPage();
};

void loadHeader();
void loadContentPage();