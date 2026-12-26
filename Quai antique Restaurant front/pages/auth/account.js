import { getToken, getCookie, eraseCookie, RoleCookieName, tokenCookieName, apiUrl } from "/js/script.js"; //NOSONAR
import { validateRequired, showError, showSuccess, clearValidation } from "/js/validation.js"; //NOSONAR

const token = getToken();
const role = getCookie(RoleCookieName);
const userEmail = getCookie("user");

// Si pas connecté, on renvoie au signin
if (!token) {
    window.location.href = "/signin";
}
const mailSpan = document.getElementById("mail-conn");
const roleSpan = document.getElementById("role-conn");
const btnLogout = document.getElementById("btn-logout");
const btnDelete = document.getElementById("btn-delete-account");

// AJOUT : éléments du formulaire et zone de message
const formAccount = document.getElementById("formulaireAccount");
const nomInput = document.getElementById("NomInput");
const prenomInput = document.getElementById("PrenomInput");
const allergieInput = document.getElementById("AllergieInput");
const convivesInput = document.getElementById("NbConvivesInput");

// AJOUT : routes de l'API (vues dans SecurityController : /api/account/me et /api/account/edit)
const accountUrl = apiUrl + "account/me";
const editUrl = apiUrl + "account/edit";

// AJOUT : affiche un message de confirmation ou d'erreur (alerte Bootstrap)
function afficherMessage(type, texte) {
    const alertBox = document.getElementById("alertAccount");
    if (!alertBox) return;
    alertBox.textContent = "";
    const div = document.createElement("div");
    div.className = "alert alert-" + type;
    div.setAttribute("role", "alert");
    div.textContent = texte;
    alertBox.appendChild(div);
    alertBox.scrollIntoView({ behavior: "smooth", block: "center" });
}

if (mailSpan) {
    mailSpan.textContent = userEmail || "";
}
if (roleSpan) {
    roleSpan.textContent = role || "";
}

// AJOUT : pré-remplit le formulaire avec les infos du compte (champs de l'entité User)
if (formAccount && token) {
    let headersGet = new Headers();
    headersGet.append("X-AUTH-TOKEN", token);
    fetch(accountUrl, { method: "GET", headers: headersGet, redirect: "follow" })
        .then((response) => (response.ok ? response.json() : null))
        .then((user) => {
            if (!user) return;
            nomInput.value = user.lastName || "";
            prenomInput.value = user.firstName || "";
            allergieInput.value = user.allergy || "";
            convivesInput.value = user.guestNumber || "";
        })
        .catch((error) => console.log("error", error));
}

// AJOUT : modification des informations (on bloque l'envoi natif du formulaire)
if (formAccount) {
    formAccount.addEventListener("submit", (e) => {
        e.preventDefault();
        clearValidation(formAccount);
        let ok = true;

        if (!validateRequired(nomInput.value)) {
            showError(nomInput, "Nom obligatoire");
            ok = false;
        } else showSuccess(nomInput);
        if (!validateRequired(prenomInput.value)) {
            showError(prenomInput, "Prénom obligatoire");
            ok = false;
        } else showSuccess(prenomInput);
        if (convivesInput.value && (convivesInput.value < 1 || convivesInput.value > 20)) {
            showError(convivesInput, "1 à 20 personnes");
            ok = false;
        } else showSuccess(convivesInput);

        if (!ok) return;

        let myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");
        myHeaders.append("X-AUTH-TOKEN", token);

        // Les clés correspondent aux propriétés de l'entité User du back
        let raw = JSON.stringify({
            lastName: nomInput.value.trim(),
            firstName: prenomInput.value.trim(),
            allergy: allergieInput.value.trim(),
            guestNumber: convivesInput.value ? Number.parseInt(convivesInput.value, 10) : null,
        });

        fetch(editUrl, { method: "PUT", headers: myHeaders, body: raw, redirect: "follow" })
            .then((response) => {
                if (response.ok) {
                    afficherMessage("success", "Vos informations ont bien été modifiées !");
                } else {
                    afficherMessage("danger", "Modification impossible, vérifiez les champs.");
                }
            })
            .catch((error) => {
                console.log("error", error);
                afficherMessage("danger", "Serveur injoignable, réessayez plus tard.");
            });
    });
}

// Deconnexion
if (btnLogout) {
    btnLogout.addEventListener("click", () => {
        eraseCookie(tokenCookieName);
        eraseCookie(RoleCookieName);
        eraseCookie("user");
        window.location.href = "/signin";
    });
}
// Supprimer compte
if (btnDelete) {
    btnDelete.addEventListener("click", () => {
        if (confirm("Vraiment supprimer ton compte ?")) {
            eraseCookie(tokenCookieName);
            eraseCookie(RoleCookieName);
            eraseCookie("user");
            alert("Compte supprimé (front)");
            window.location.href = "/";
        }
    });
}
