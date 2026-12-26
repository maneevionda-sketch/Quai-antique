//Validation

// Email : un "@" et un point, sans espaces (trim retire les espaces autour)
export const validateEmail = (email) => {
    const value = email.trim();
    const atIndex = value.indexOf("@");
    const dotIndex = value.indexOf(".", atIndex + 1);

    return atIndex > 0
        && atIndex === value.lastIndexOf("@")
        && dotIndex > atIndex + 1
        && dotIndex < value.length - 1
        && !/\s/.test(value);
};

// Champ obligatoire : non vide une fois les espaces retirés
export const validateRequired = (val) => {
    return val.trim() !== "";
};

// Mot de passe : 8 caractères min, 1 minuscule, 1 majuscule,
// 1 chiffre, 1 caractère spécial (tout sauf lettre/chiffre), sans espace
export const validatePassword = (pwd) => {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])\S{8,}$/.test(pwd);
};

// Les deux mots de passe doivent être identiques
export const validatePasswordMatch = (pwd, confirm) => {
    return pwd === confirm;
};

//Affichage

// Affiche l'erreur sous le champ (crée le message s'il n'existe pas)
export function showError(input, msg) {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");

    let feedback = input.parentElement.querySelector(".invalid-feedback");
    if (!feedback) {
        feedback = document.createElement("div");
        feedback.className = "invalid-feedback";
        input.parentElement.appendChild(feedback);
    }
    feedback.textContent = msg;
}

// Marque le champ comme valide (bordure verte Bootstrap)
export function showSuccess(input) {
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
}

// Retire tous les états valide/invalide du formulaire
export function clearValidation(form) {
    form.querySelectorAll(".is-invalid, .is-valid").forEach((el) => el.classList.remove("is-invalid", "is-valid"));
}
