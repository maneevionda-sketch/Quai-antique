// FIX : on ajoute clearValidation dans l'import
import { validatePassword, showError, showSuccess, clearValidation } from "../../js/validation.js";

const form = document.getElementById("form-edit-password");

// FIX
if (!form) {
    // Pas sur editPassword
} else {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        // FIX : on enlève les anciens messages comme sur contact.js et signup.js
        clearValidation(form);
        let ok = true;

        const oldPwd = document.getElementById("oldPassword");
        const newPwd = document.getElementById("newPassword");
        const confirm = document.getElementById("confirmPassword");

        if (!oldPwd.value) {
            showError(oldPwd, "Ancien mot de passe requis");
            ok = false;
        }

        if (!validatePassword(newPwd.value)) {
            showError(newPwd, "Nouveau mot de passe non conforme");
            ok = false;
        } else {
            showSuccess(newPwd);
        }

        if (newPwd.value !== confirm.value) {
            showError(confirm, "Non identique");
            ok = false;
        } else {
            showSuccess(confirm);
        }

        if (!ok) return;

        // fetch PUT
        alert("Mot de passe changé !");
        form.reset();
    });
}
