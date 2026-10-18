// Import des fonctions de validation
import { validateRequired, showError, clearValidation } from "/js/validation.js";

const form = document.getElementById("signinForm");

if (form) {
    const emailInput = document.getElementById("EmailInput");
    const passwordInput = document.getElementById("PasswordInput");

    // SIMULATION : comptes de test (à supprimer avec le back)
    const DEMO_USERS = [
        { email: "test@email.fr", password: "123", role: "client" },
        { email: "admin@email.fr", password: "123", role: "admin" },
    ];

    // Comptes créés via l'inscription
    const getUsers = () => {
        try {
            return JSON.parse(localStorage.getItem("users")) || [];
        } catch {
            return [];
        }
    };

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

        // On cherche le compte dans les comptes de test + les inscrits
        const user = [...DEMO_USERS, ...getUsers()].find((u) => u.email === email && u.password === password);

        // Compte introuvable : un seul message sous le mot de passe
        if (!user) {
            emailInput.classList.add("is-invalid");
            showError(passwordInput, "Identifiants invalides");
            return;
        }

        // Connexion simulée : le routeur lit "token" et "role"
        localStorage.setItem("token", "fake-token");
        localStorage.setItem("accesstoken", "fake-token");
        localStorage.setItem("role", user.role);
        localStorage.setItem("user", JSON.stringify({ email: user.email, role: user.role }));

        // Retour à l'accueil (le header se recharge selon le rôle)
        window.location.href = "/";
    });
}
