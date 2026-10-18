import { validateEmail, validateRequired, showError, showSuccess, clearValidation } from "../js/validation.js";

const form = document.getElementById("formContact");

// FIX
if (!form) {
} else {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        clearValidation(form);
        let ok = true;

        const nom = document.getElementById("nomContact");
        const email = document.getElementById("emailContact");
        const sujet = document.getElementById("sujetContact");
        const message = document.getElementById("messageContact");

        if (!validateRequired(nom.value)) {
            showError(nom, "Nom obligatoire");
            ok = false;
        } else showSuccess(nom);
        if (!validateEmail(email.value)) {
            showError(email, "Email invalide");
            ok = false;
        } else showSuccess(email);
        if (!validateRequired(sujet.value)) {
            showError(sujet, "Sujet obligatoire");
            ok = false;
        } else showSuccess(sujet);
        if (!validateRequired(message.value) || message.value.length < 10) {
            showError(message, "10 caractères minimum");
            ok = false;
        } else showSuccess(message);

        if (!ok) return;

        alert("Message envoyé !");
        form.reset();
    });
}
