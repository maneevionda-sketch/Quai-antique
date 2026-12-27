// Import des fonctions de validation (chemin absolu, marche sur toutes les routes)
import { apiUrl } from "/js/script.js";//NOSONAR
import { validateEmail, validateRequired, validatePassword, showError, showSuccess, clearValidation } from "/js/validation.js";//NOSONAR

const formInscription = document.getElementById("form-inscription");

// On n'exécute le code que si le formulaire existe sur la page
if (formInscription) {
    // Récupération des champs
    const prenom = document.getElementById("PrenomInput");
    const nom = document.getElementById("NomInput");
    const email = document.getElementById("EmailInput");
    const password = document.getElementById("PasswordInput");
    const confirm = document.getElementById("ValidatePasswordInput");

    formInscription.addEventListener("submit", (e) => {
        e.preventDefault(); // Empêche le rechargement de la page
        clearValidation(formInscription); // Efface les anciens messages
        let ok = true; // On part du principe que tout est bon

        // Prénom
        if (!validateRequired(prenom.value)) {
            showError(prenom, "Prénom obligatoire");
            ok = false;
        } else showSuccess(prenom);

        // Nom
        if (!validateRequired(nom.value)) {
            showError(nom, "Nom obligatoire");
            ok = false;
        } else showSuccess(nom);

        // Email : format valide
        const emailValue = email.value.trim().toLowerCase();
        if (!validateEmail(emailValue)) {
            showError(email, "Email invalide");
            ok = false;
        } else showSuccess(email);

        // Mot de passe
        if (!validatePassword(password.value)) {
            showError(password, "8 caractères min, avec majuscule, minuscule, chiffre et caractère spécial");
            ok = false;
        } else showSuccess(password);

        // Confirmation identique au mot de passe
        if (confirm.value === "" || password.value !== confirm.value) {
            showError(confirm, "Les mots de passe ne sont pas identiques");
            ok = false;
        } else showSuccess(confirm);

        // Si un champ est faux, on s'arrête
        if (!ok) return;

        // Envoi de l'inscription au back
        let myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        let raw = JSON.stringify({
            firstName: prenom.value.trim(),
            lastName: nom.value.trim(),
            email: emailValue,
            password: password.value,
            guestNumber: Number.parseInt(document.getElementById("NbConvivesInput").value, 10) || null,
            allergy: document.getElementById("AllergieInput").value.trim(),
        });

        let requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow",
        };

        fetch(apiUrl + "registration", requestOptions)
            .then((response) => {
                if (response.ok) {
                    return response.json();
                } else {
                    // Le back refuse (email déjà utilisé, données invalides...)
                    showError(email, "Inscription impossible (cet email est peut-être déjà utilisé)");
                }
            })
            .then((result) => {
                // result vide si le back a refusé : on ne redirige pas
                if (!result) return;
                // Redirection vers la connexion
                window.location.href = "/signin";
            })
            .catch((error) => console.log("error", error));
    });
}
