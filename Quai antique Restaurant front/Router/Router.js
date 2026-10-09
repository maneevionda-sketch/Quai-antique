import { allRoutes, websiteName, route404 } from "./allRoutes.js";

const MAIN_ID = "main-page";
const HEADER_ID = "header";

// ajout des COOKIES
const tokenCookieName = "accesstoken";
const RoleCookieName = "role";

function setCookie(name, value, days) {
    var expires = "";
    if (days) {
        var date = new Date();
        date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + (value || "") + expires + "; path=/";
}

function getCookie(name) {
    var nameEQ = name + "=";
    var ca = document.cookie.split(";");
    for (var i = 0; i < ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0) == " ") c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}

function eraseCookie(name) {
    document.cookie = name + "=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;";
}

function getToken() {
    return getCookie(tokenCookieName);
}

function setToken(token) {
    setCookie(tokenCookieName, token, 7);
}

function getRole() {
    return getCookie(RoleCookieName);
}

function isConnected() {
    return getToken() != null && getToken() != undefined;
}

window.setCookie = setCookie;
window.getCookie = getCookie;
window.eraseCookie = eraseCookie;
window.getToken = getToken;
window.setToken = setToken;
window.getRole = getRole;
window.isConnected = isConnected;
window.RoleCookieName = RoleCookieName;
window.tokenCookieName = tokenCookieName;

function showAndHideElementsForRoles() {
    const userConnected = isConnected();
    const role = getRole();
    document.querySelectorAll("[data-show]").forEach((element) => {
        switch (element.dataset.show) {
            case "disconnected":
                if (userConnected) element.classList.add("d-none");
                else element.classList.remove("d-none");
                break;
            case "connected":
                if (!userConnected) element.classList.add("d-none");
                else element.classList.remove("d-none");
                break;
            case "admin":
                if (!role || role.toLowerCase() != "admin") element.classList.add("d-none");
                else element.classList.remove("d-none");
                break;
            case "client":
                if (!role || role.toLowerCase() != "client") element.classList.add("d-none");
                else element.classList.remove("d-none");
                break;
        }
    });
}

// Normalise l'URL : "/" et "/index.html" -> "/", et retire le "/" final
const normalizePath = (path) => {
    if (path == "/" || path == "/index.html") return "/";
    return path.length > 1 ? path.replace(/\/$/, "") : path;
};

// Trouve la route correspondante, sinon renvoie la 404
const getRoute = (path) => allRoutes.find((route) => route.url == path) || route404;

// Récupère un fichier HTML
const fetchHTML = async (url) => {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Erreur ${response.status} : ${response.statusText}`);
    }
    return response.text();
};

// Charge le navbar
const loadHeader = async () => {
    const header = document.getElementById(HEADER_ID);
    try {
        header.innerHTML = await fetchHTML("/partials/header.html");

        // FIX : on écoute les 2 ids pour que Déconnexion marche toujours
        const btnDeconnexion = document.getElementById("btnDeconnexion") || document.getElementById("signoutBtn");
        if (btnDeconnexion) {
            btnDeconnexion.addEventListener("click", (e) => {
                e.preventDefault();
                eraseCookie(tokenCookieName);
                eraseCookie(RoleCookieName);
                window.location.href = "/";
            });
        }
        showAndHideElementsForRoles();
    } catch (error) {
        console.error("Erreur lors du chargement du header :", error);
        header.innerHTML = `<p style="color:red;">Erreur header</p>`;
    }
};

const handleLocation = async () => {
    // Met l'URL affichée au propre (ex: /index.html -> /)
    let path = window.location.pathname;
    const currentPath = normalizePath(path);
    if (path != currentPath) {
        window.history.replaceState({}, "", currentPath);
        path = currentPath;
    }

    const route = getRoute(path);
    const main = document.getElementById(MAIN_ID);

    try {
        main.innerHTML = await fetchHTML(route.pathHtml);

        // Charge le JS spécifique à la page si défini dans allRoutes
        if (route.pathJS) {
            const oldScript = document.getElementById("page-script");
            if (oldScript) oldScript.remove();
            const script = document.createElement("script");
            script.id = "page-script";
            script.type = "module";
            script.src = route.pathJS;
            document.body.appendChild(script);
        }

        // Affiche la bonne image dans le modale de suppression galerie
        const deletePhotoModal = document.getElementById("deletePhotoModal");
        if (deletePhotoModal) {
            deletePhotoModal.addEventListener("show.bs.modal", (event) => {
                const button = event.relatedTarget;
                const titre = button.getAttribute("data-titre");
                const image = button.getAttribute("data-image");
                deletePhotoModal.querySelector("#deleteTitre").textContent = titre;
                deletePhotoModal.querySelector("#deleteImage").src = image;
            });
        }

        // --- MODAL ANNULATION RESERVATION ---
        const annulationModal = document.getElementById("modalAnnulation");
        if (annulationModal) {
            annulationModal.addEventListener("show.bs.modal", (event) => {
                const button = event.relatedTarget;
                const item = button.closest(".reservation-item");
                if (!item) return;
                annulationModal.querySelector("#modalDate").textContent = item.dataset.date || "";
                annulationModal.querySelector("#modalHeure").textContent = item.dataset.heure || "";
                annulationModal.querySelector("#modalPersonne").textContent = item.dataset.personne || "";
                annulationModal.querySelector("#modalAllergie").textContent = item.dataset.allergie || "";
                annulationModal.dataset.idResa = item.dataset.id;
            });
        }

        const btnConfirmerAnnulation = document.getElementById("btnConfirmerAnnulation");
        if (btnConfirmerAnnulation) {
            btnConfirmerAnnulation.addEventListener("click", () => {
                const modal = document.getElementById("modalAnnulation");
                const item = document.querySelector(`[data-id="${modal.dataset.idResa}"]`);
                if (item) {
                    item.remove();
                    bootstrap.Modal.getInstance(modal)?.hide();
                }
            });
        }

        document.title = `${route.titre || "Accueil"} - ${websiteName}`;
        window.scrollTo(0, 0);

        // met à jour Connexion / Déconnexion
        showAndHideElementsForRoles();
    } catch (error) {
        console.error("Erreur lors du chargement de la page :", error);
        main.innerHTML = "<p>Impossible de charger cette page.</p>";
    }
};

// Gère les clics sur les liens internes du navbar
const routeEvent = (event) => {
    // Laisse le navigateur gérer Ctrl/Cmd+clic, clic molette, etc.
    if (event.defaultPrevented || event.button != 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    // Récupère le lien même si on clique sur un élément à l'intérieur
    const link = event.target.closest("a");
    if (!link) return;
    // Ignore les liens externes, target="_blank", téléchargements et ancres
    const url = new URL(link.href, window.location.origin);
    if (url.origin != window.location.origin) return;
    if (link.target == "_blank" || link.hasAttribute("download")) return;
    if (link.getAttribute("href") == "#") {
        event.preventDefault();
        return;
    }
    if (url.pathname == window.location.pathname) {
        event.preventDefault();
        return;
    }

    event.preventDefault();
    // Change l'URL sans recharger la page
    if (url.pathname != window.location.pathname) {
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

window.navigateTo = (path) => {
    history.pushState({}, "", path);
    window.dispatchEvent(new PopStateEvent("popstate"));
};
