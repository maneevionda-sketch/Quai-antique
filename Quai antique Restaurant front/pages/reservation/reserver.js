import { apiUrl, getToken } from "/js/script.js"; //NOSONAR
import { validateRequired, showError, showSuccess, clearValidation } from "/js/validation.js"; //NOSONAR

// AJOUT : affiche un message de confirmation ou d'erreur (alerte Bootstrap)
function afficherMessage(type, texte) {
    const alertBox = document.getElementById("alertReservation");
    if (!alertBox) return;
    alertBox.textContent = "";
    const div = document.createElement("div");
    div.className = "alert alert-" + type;
    div.setAttribute("role", "alert");
    div.textContent = texte;
    alertBox.appendChild(div);
    // AJOUT : on fait défiler la page jusqu'au message pour qu'il soit visible
    alertBox.scrollIntoView({ behavior: "smooth", block: "center" });
}

const form = document.getElementById("formReservation");

const dateInput = document.getElementById("dateInput");
const heureInput = document.getElementById("heureInput");
heureInput.step = 900; // créneaux de 15 minutes

// Préremplissage avec les réglages du client
fetch(apiUrl + "account/me", { headers: { "X-AUTH-TOKEN": getToken() } })
    .then((response) => (response.ok ? response.json() : null))
    .then((user) => {
        if (!user) return;
        document.getElementById("personnesInput").value = user.guestNumber || "";
        document.getElementById("allergieInput").value = user.allergy || "";
    })
    .catch((error) => console.log("error", error));

// Places restantes, sans recharger la page
const dispo = document.createElement("p");
heureInput.parentElement.appendChild(dispo);
const afficherDispo = async () => {
    if (!dateInput.value || !heureInput.value) return;
    try {
        const params = new URLSearchParams({ date: dateInput.value, heure: heureInput.value });
        const response = await fetch(apiUrl + "reservation/disponibilite?" + params);
        if (!response.ok) throw new Error("Erreur " + response.status);
        const { places } = await response.json();
        dispo.textContent = places > 0 ? places + " places disponibles" : "Complet ou fermé à cette heure";
    } catch (e) {
        console.error(e);
        dispo.textContent = "";
    }
};
dateInput.addEventListener("change", afficherDispo);
heureInput.addEventListener("change", afficherDispo);

form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearValidation(form);
    let ok = true;

    // FIX : les ids correspondent maintenant à ceux de reserver.html
    const date = document.getElementById("dateInput");
    const time = document.getElementById("heureInput");
    const nb = document.getElementById("personnesInput");
    const allergie = document.getElementById("allergieInput");

    const today = new Date().toISOString().split("T")[0];
    if (!date.value || date.value < today) {
        showError(date, "Date invalide ou passée");
        ok = false;
    } else showSuccess(date);
    if (!validateRequired(time.value)) {
        showError(time, "Heure obligatoire");
        ok = false;
    } else showSuccess(time);
    if (!nb.value || nb.value < 1 || nb.value > 20) {
        showError(nb, "1 à 20 personnes");
        ok = false;
    } else showSuccess(nb);

    if (!ok) return;

    // Envoi de la réservation au back (avec le token de connexion)
    let myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("X-AUTH-TOKEN", getToken());

    let raw = JSON.stringify({
        date: date.value,
        heure: time.value,
        nbPersonnes: Number.parseInt(nb.value, 10),
        allergie: allergie.value.trim(),
    });

    let requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: raw,
        redirect: "follow",
    };

    fetch(apiUrl + "reservation", requestOptions)
        .then((response) => {
            if (response.ok) {
                return response.json();
            } else if (response.status === 401) {
                // Pas connecté : redirection vers la connexion
                window.location.href = "/signin";
            } else {
                showError(date, "Réservation impossible, vérifie les champs");
                // AJOUT : message d'erreur visible
                afficherMessage("danger", "Réservation impossible, vérifie les champs.");
            }
        })
        .then((result) => {
            // result vide si le back a refusé : on ne redirige pas
            if (!result) return;
            // AJOUT : notification de succès avant la redirection
            afficherMessage("success", "Votre réservation a bien été enregistrée !");
            // Redirection vers la liste des réservations
            setTimeout(() => {
                window.location.href = "/allResa";
            }, 2000);
        })
        .catch((error) => {
            console.log("error", error);
            // AJOUT : message visible si le serveur est injoignable
            afficherMessage("danger", "Serveur injoignable, réessayez plus tard.");
        });
});
