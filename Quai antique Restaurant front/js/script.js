// Adresse de l'API Symfony
export const apiUrl = "http://127.0.0.1:8000/api/";

// Noms des cookies
export const tokenCookieName = "accesstoken";
export const RoleCookieName = "role";

// Token
export function setToken(token) {
    setCookie(tokenCookieName, token, 7);
}
export function getToken() {
    return getCookie(tokenCookieName);
}

// Cookies
export function setCookie(name, value, days) {
    let expires = "";
    if (days) {
        const date = new Date();
        date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + (value || "") + expires + "; path=/";
}
export function getCookie(name) {
    const nameEQ = name + "=";
    for (const cookie of document.cookie.split(";")) {
        const c = cookie.trim();
        if (c.startsWith(nameEQ)) return c.substring(nameEQ.length);
    }
    return null;
}
export function eraseCookie(name) {
    document.cookie = name + "=; Max-Age=-99999999; path=/";
}
