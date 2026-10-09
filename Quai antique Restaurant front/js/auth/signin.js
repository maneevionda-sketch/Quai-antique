// méthode de connexion
const mailInput = document.getElementById("EmailInput");
const passwordInput = document.getElementById("PasswordInput");
const form = document.querySelector("form");

console.log("signin.js chargé", mailInput, passwordInput);

function checkCredentials(e) {
    e.preventDefault();
    console.log("tu as tapé", mailInput.value, passwordInput.value);

    // on accepte tout email qui contient @ et mdp 123 pour tester 
    if (mailInput.value.includes("@") && passwordInput.value == "123") {
        console.log("OK je crée les cookies");
        setCookie(RoleCookieName, "admin", 7);
        setToken("fake-token");
        console.log("cookies créés", document.cookie);
        window.location.href = "/";
    } else {
        console.log("PAS BON");
        mailInput.classList.add("is-invalid");
        passwordInput.classList.add("is-invalid");
    }
}

if (form) {
    form.addEventListener("submit", checkCredentials);
    console.log("listener sur form OK");
}
