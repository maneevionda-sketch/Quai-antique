// Import des fonctions de validation
import { validateRequired, showError, clearValidation } from "/js/validation.js";//NOSONAR
import { apiUrl, setToken, setCookie, RoleCookieName } from "/js/script.js";//NOSONAR

const form = document.getElementById("signinForm");
const emailInput = document.getElementById("EmailInput");
const passwordInput = document.getElementById("PasswordInput");

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Pas de rechargement
        clearValidation(form);

        const email = emailInput.value.trim().toLowerCase();
        const password = passwordInput.value;

        // Champs obligatoires
        if (!validateRequired(email)) {
            showError(emailInput, "Email obligatoire");
            return;
        }
        if (!validateRequired(password)) {
            showError(passwordInput, "Mot de passe obligatoire");
            return;
        }

        // Connexion au back
        checkCredentials();
    });
}
function checkCredentials() {
    let myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    let raw = JSON.stringify({
        username: emailInput.value.trim().toLowerCase(),
        password: passwordInput.value,
    });

    let requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: raw,
        redirect: "follow",
    };

    fetch(apiUrl + "login", requestOptions)
        .then((response) => {
            if (response.ok) {
                return response.json();
            } else {
                emailInput.classList.add("is-invalid");
                showError(passwordInput, "Identifiants invalides");
            }
        })
        .then((result) => {
            // result vide si le back a refusé : on ne continue pas
            if (!result) return;

            const token = result.apiToken;
            setToken(token);
            //placer ce token en cookie

            setCookie(RoleCookieName, result.roles[0], 7);
            // On garde l'email pour la page "Mon compte"
            setCookie("user", result.user, 7);
            window.location.replace("/");
        })
        .catch((error) => console.log("error", error));
}
