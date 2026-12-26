// Import de l'url de l'API et de la lecture du token
import { apiUrl, getToken } from "/js/script.js";//NOSONAR

const conteneur = document.querySelector(".allreservations");

// On n'exécute le code que si la liste existe sur la page
if (conteneur) {
    const modalEl = document.getElementById("modalAnnulation");
    const btnConfirmer = document.getElementById("btnConfirmerAnnulation");

    // Id de la réservation en cours d'annulation
    let idAAnnuler = null;

    // En-têtes envoyés à l'API (avec le token de connexion)
    function getHeaders() {
        let myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");
        myHeaders.append("X-AUTH-TOKEN", getToken());
        return myHeaders;
    }

    // 2026-12-24 devient 24/12/2026
    function formatDate(iso) {
        const [annee, mois, jour] = iso.split("-");
        return `${jour}/${mois}/${annee}`;
    }

    // Message quand il n'y a (plus) aucune réservation
    function afficherVide() {
        conteneur.textContent = "Vous n'avez aucune réservation.";
    }

    // Crée une ligne de réservation (textContent : pas d'injection de HTML)
    function creerLigne(resa) {
        const allergieTexte = resa.allergie ? resa.allergie : "Pas d'allergie";
        const dateTexte = formatDate(resa.date);

        const ligne = document.createElement("div");
        ligne.className = "reservation-item p-2 mb-2 border rounded d-flex justify-content-between align-items-center";
        ligne.dataset.id = resa.id;

        const infos = document.createElement("div");
        const ligne1 = document.createElement("span");
        ligne1.textContent = `${dateTexte} | ${resa.heure} | ${resa.nbPersonnes} personnes |`;
        const ligne2 = document.createElement("div");
        const spanAllergie = document.createElement("span");
        spanAllergie.textContent = allergieTexte;
        ligne2.appendChild(spanAllergie);
        infos.append(ligne1, ligne2);

        const bouton = document.createElement("button");
        bouton.className = "btn btn-danger btn-sm btn-annuler";
        bouton.textContent = "Annuler";
        bouton.dataset.bsToggle = "modal";
        bouton.dataset.bsTarget = "#modalAnnulation";

        // Au clic, on remplit la modale avec les infos de cette réservation
        bouton.addEventListener("click", () => {
            idAAnnuler = resa.id;
            document.getElementById("modalDate").textContent = dateTexte;
            document.getElementById("modalHeure").textContent = resa.heure;
            document.getElementById("modalPersonnes").textContent = resa.nbPersonnes;
            document.getElementById("modalAllergie").textContent = allergieTexte;
        });

        ligne.append(infos, bouton);
        return ligne;
    }

    // Récupération des réservations de l'utilisateur connecté
    fetch(apiUrl + "reservation", { method: "GET", headers: getHeaders(), redirect: "follow" })
        .then((response) => {
            if (response.ok) {
                return response.json();
            } else if (response.status === 401) {
                // Pas connecté : redirection vers la connexion
                window.location.href = "/signin";
            }
        })
        .then((reservations) => {
            // reservations vide si le back a refusé : on ne continue pas
            if (!reservations) return;

            // On vide la liste (enlève les exemples du HTML)
            conteneur.replaceChildren();

            if (reservations.length === 0) {
                afficherVide();
                return;
            }
            reservations.forEach((resa) => conteneur.appendChild(creerLigne(resa)));
        })
        .catch((error) => console.log("error", error));

    // Confirmation de l'annulation
    btnConfirmer.addEventListener("click", () => {
        if (!idAAnnuler) return;

        fetch(apiUrl + "reservation/" + idAAnnuler, { method: "DELETE", headers: getHeaders(), redirect: "follow" })
            .then((response) => {
                if (response.ok) {
                    // On retire la ligne et on ferme la modale
                    conteneur.querySelector(`[data-id="${idAAnnuler}"]`)?.remove();
                    bootstrap.Modal.getOrCreateInstance(modalEl).hide();
                    idAAnnuler = null;

                    if (conteneur.children.length === 0) afficherVide();
                } else {
                    console.log("Annulation impossible", response.status);
                }
            })
            .catch((error) => console.log("error", error));
    });
}