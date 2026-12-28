import { apiUrl, getToken } from "/js/script.js";

// Même code pour les catégories et les menus
const gerer = (type) => {
    const form = document.getElementById(type + "Form");
    const liste = document.getElementById(type + "Liste");

    const appel = async (chemin, method = "GET", data) => {
        const response = await fetch(apiUrl + chemin, {
            method,
            headers: { "Content-Type": "application/json", "X-AUTH-TOKEN": getToken() },
            body: data ? JSON.stringify(data) : undefined,
        });
        const json = response.status === 204 ? null : await response.json();
        if (!response.ok) throw new Error(json?.message || "Erreur " + response.status);
        return json;
    };

    const bouton = (texte, classe, action) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "btn btn-sm ms-2 " + classe;
        b.textContent = texte;
        b.addEventListener("click", action);
        return b;
    };

    const afficher = async () => {
        const elements = await appel(type);
        liste.replaceChildren(...elements.map((element) => {
            const li = document.createElement("li");
            li.className = "list-group-item d-flex align-items-center";
            const nom = document.createElement("span");
            nom.className = "me-auto";
            nom.textContent = element.title + (element.price ? " - " + element.price + " €" : "");
            li.append(
                nom,
                bouton("Modifier", "btn-secondary", () => {
                    for (const [cle, valeur] of Object.entries(element)) {
                        if (form.elements[cle]) form.elements[cle].value = valeur;
                    }
                }),
                bouton("Supprimer", "btn-danger", async () => {
                    if (!confirm("Supprimer " + element.title + " ?")) return;
                    try {
                        await appel(type + "/" + element.id, "DELETE");
                        await afficher();
                    } catch (e) {
                        alert(e.message);
                    }
                }),
            );
            return li;
        }));
    };

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const { id, ...data } = Object.fromEntries(new FormData(form));
        try {
            await appel(id ? type + "/" + id : type, id ? "PUT" : "POST", data);
            form.reset();
            form.elements.id.value = "";
            await afficher();
        } catch (e) {
            alert(e.message);
        }
    });

    afficher().catch((e) => console.error(e));
};

gerer("category");
gerer("menu");

// Horaires et capacité
const horairesForm = document.getElementById("horairesForm");

fetch(apiUrl + "horaires")
    .then((response) => response.json())
    .then((horaires) => {
        for (const [cle, valeur] of Object.entries(horaires)) {
            horairesForm.elements[cle].value = valeur;
        }
    })
    .catch((e) => console.error(e));

horairesForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
        const response = await fetch(apiUrl + "horaires", {
            method: "PUT",
            headers: { "Content-Type": "application/json", "X-AUTH-TOKEN": getToken() },
            body: JSON.stringify(Object.fromEntries(new FormData(horairesForm))),
        });
        const json = await response.json();
        if (!response.ok) throw new Error(json.message || "Erreur " + response.status);
        alert("Horaires enregistrés");
    } catch (e) {
        alert(e.message);
    }
});
