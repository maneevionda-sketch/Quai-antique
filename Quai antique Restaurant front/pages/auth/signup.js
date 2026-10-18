// Import des fonctions de validation (chemin absolu, marche sur toutes les routes)
import { validateEmail, validateRequired, validatePassword, showError, showSuccess, clearValidation } from "/js/validation.js";

const formInscription = document.getElementById("form-inscription");

// On n'exécute le code que si le formulaire existe sur la page
if (formInscription) {
    // Récupération des champs
    const prenom = document.getElementById("PrenomInput");
    const nom = document.getElementById("NomInput");
    const email = document.getElementById("EmailInput");
    const password = document.getElementById("PasswordInput");
    const confirm = document.getElementById("ValidatePasswordInput");
    // Lit la liste des comptes simulés (tableau vide si rien ou si erreur)
    const getUsers = () => {
        try {
            return JSON.parse(localStorage.getItem("users")) || [];
        } catch {
            return [];
        }
    };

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

        // Email : format valide + pas déjà utilisé
        const emailValue = email.value.trim().toLowerCase();
        if (!validateEmail(emailValue)) {
            showError(email, "Email invalide");
            ok = false;
        } else if (getUsers().some((u) => u.email === emailValue)) {
            showError(email, "Cet email est déjà utilisé");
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

        // SIMULATION : on enregistre le compte dans le navigateur
        // À SUPPRIMER quand le back sera branché
        const users = getUsers();
        users.push({
            nom: nom.value.trim(),
            prenom: prenom.value.trim(),
            email: emailValue,
            password: password.value,
            role: "client",
        });
        localStorage.setItem("users", JSON.stringify(users));

        // Redirection vers la connexion
        window.location.href = "/signin";
    });
}
