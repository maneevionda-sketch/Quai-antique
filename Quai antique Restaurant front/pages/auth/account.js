const token = localStorage.getItem("token") || localStorage.getItem("accesstoken");
const role = localStorage.getItem("role");
const userString = localStorage.getItem("user");
const user = userString ? JSON.parse(userString) : null;

// Si pas connecté, on renvoie au signin
if (!token || !user) {
    window.location.href = "/signin";
}
const mailSpan = document.getElementById("mail-conn");
const roleSpan = document.getElementById("role-conn");
const btnLogout = document.getElementById("btn-logout");
const btnDelete = document.getElementById("btn-delete-account");
// FIX
if (!mailSpan && !btnLogout && !btnDelete) {
} else {
    if (mailSpan) {
        mailSpan.textContent = user ? user.email : "";
    }
    if (roleSpan) {
        roleSpan.textContent = user ? user.role : role;
    }
    // Deconnexion
    if (btnLogout) {
        btnLogout.addEventListener("click", () => {
            localStorage.clear();
            window.location.href = "/signin";
        });
    }
    // Supprimer compte
    if (btnDelete) {
        btnDelete.addEventListener("click", () => {
            if (confirm("Vraiment supprimer ton compte ?")) {
                localStorage.clear();
                alert("Compte supprimé (front)");
                window.location.href = "/";
            }
        });
    }
}
