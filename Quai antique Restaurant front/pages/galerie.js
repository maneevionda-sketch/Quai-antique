import { apiUrl, getToken, getCookie, RoleCookieName } from "/js/script.js";//NOSONAR
import { validateRequired, showError, clearValidation } from "/js/validation.js";//NOSONAR

// Récupération des éléments de la page
const grid = document.querySelector(".galerie-container .row");
const btnAjout = document.querySelector(".btn-galerie");
const modalEdition = document.getElementById("EditionPhotoModal");
const modalDelete = document.getElementById("DeletePhotoModal");

// Le modèle d'une photo est dans galerie.html (balise <template>)
const pictureTemplate = document.getElementById("galerieItemTemplate");

// Les photos récupérées depuis l'API
let pictures = [];

// La photo sélectionnée (null = on ajoute une nouvelle photo)
let currentPicture = null;


// Construit les headers avec le token de l'admin
const getAuthHeaders = () => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    // On n'envoie le token que s'il existe (visiteur non connecté = pas de header)
    const token = getToken();
    if (token) {
        myHeaders.append("X-AUTH-TOKEN", token);
    }
    return myHeaders;
};
// Crée une photo à partir du modèle <template> du HTML
const createPictureItem = (picture) => {
    const col = pictureTemplate.content.firstElementChild.cloneNode(true);

    // textContent évite d'injecter du HTML venant de l'API
    col.querySelector(".gallery-item").dataset.id = picture.id;
    const img = col.querySelector("img");
    img.src = "/images/" + picture.imagePath;
    img.alt = picture.title;
    col.querySelector(".titre-image").textContent = picture.title;

    // Les boutons modifier / supprimer sont réservés à l'admin
    if (!isAdmin()) {
        col.querySelector(".action-image-buttons").remove();
    }

    return col;
};

// Affiche un simple message dans la galerie (texte seulement, pas de HTML)
const showMessage = (text) => {
    const message = document.createElement("div");
    message.className = "col-12 text-center";
    message.textContent = text;

    grid.innerHTML = "";
    grid.appendChild(message);
};

// Affiche toutes les photos dans la galerie
const renderGallery = () => {
    grid.innerHTML = "";

    if (pictures.length === 0) {
        showMessage("Aucune photo pour le moment.");
        return;
    }

    pictures.forEach((picture) => grid.appendChild(createPictureItem(picture)));
};

// Récupère les photos depuis l'API
const loadPictures = async () => {
    try {
        const response = await fetch(apiUrl + "picture");
        if (!response.ok) throw new Error("Réponse de l'API invalide");

        const data = await response.json();

        // On ne garde que les photos qui ont une image
        pictures = data.filter((picture) => picture.imagePath);
        renderGallery();
    } catch (e) {
        console.error("Erreur chargement galerie :", e);
        showMessage("Impossible de charger la galerie pour le moment.");
    }
};

// Le bouton ajouter est réservé à l'admin
// Vrai si l'utilisateur connecté est admin
const isAdmin = () => Boolean(getToken()) && getCookie(RoleCookieName) === "ROLE_ADMIN";

// On n'exécute le code des modales que si elles existent sur la page
if (modalEdition && modalDelete) {
    const nameInput = document.getElementById("NamePhotoInput");
    const imageInput = document.getElementById("ImageInput");
    const modalTitle = modalEdition.querySelector(".modal-title");
    const btnSave = modalEdition.querySelector(".btn-primary");
    const deleteTitre = document.getElementById("deleteTitre");
    const deleteImage = document.getElementById("deleteImage");
    const btnConfirmDelete = modalDelete.querySelector(".btn-danger");

    // Ouverture de la modale d'édition : ajout ou modification
    modalEdition.addEventListener("show.bs.modal", (e) => {
        clearValidation(modalEdition);

        // Le bouton qui a ouvert la modale (relatedTarget) nous dit quelle photo
        const item = e.relatedTarget ? e.relatedTarget.closest(".gallery-item") : null;
        currentPicture = item ? pictures.find((picture) => picture.id === Number(item.dataset.id)) : null;
        imageInput.value = "";

        if (currentPicture) {
            // Modification : on remplit le formulaire avec la photo
            modalTitle.textContent = "Modifier la photo";
            nameInput.value = currentPicture.title;
        } else {
            // Ajout : formulaire vide
            modalTitle.textContent = "Ajouter une photo";
            nameInput.value = "";
        }
    });

    // Clic sur Enregistrer
    btnSave.addEventListener("click", async () => {
        clearValidation(modalEdition);
        let ok = true;

        if (!validateRequired(nameInput.value)) {
            showError(nameInput, "Titre obligatoire");
            ok = false;
        }

        // En ajout l'image est obligatoire (en modification on garde l'ancienne si on n'en choisit pas)
        const file = imageInput.files[0];
        if (!currentPicture && !file) {
            showError(imageInput, "Image obligatoire");
            ok = false;
        }

        // Si un champ est faux, on s'arrête
        if (!ok) return;

        // Le fichier doit déjà être dans le dossier images du front : on envoie seulement son nom
        const body = JSON.stringify({
            title: nameInput.value.trim(),
            imagePath: file ? file.name : currentPicture.imagePath,
        });

        try {
            const response = await fetch(currentPicture ? apiUrl + "picture/" + currentPicture.id : apiUrl + "picture", {
                method: currentPicture ? "PUT" : "POST",
                headers: getAuthHeaders(),
                body: body,
            });
            if (!response.ok) throw new Error("Erreur " + response.status);

            // On recharge la galerie depuis l'API puis on ferme la modale
            await loadPictures();
            bootstrap.Modal.getInstance(modalEdition).hide();
        } catch (e) {
            console.error("Erreur enregistrement photo :", e);
            showError(nameInput, "Enregistrement impossible, réessayez");
        }
    });

    // Ouverture de la modale de suppression : on affiche le titre et l'image
    modalDelete.addEventListener("show.bs.modal", (e) => {
        const item = e.relatedTarget.closest(".gallery-item");
        currentPicture = pictures.find((picture) => picture.id === Number(item.dataset.id));
        deleteTitre.textContent = currentPicture.title;
        deleteImage.src = "/images/" + currentPicture.imagePath;
    });

    // Clic sur Supprimer : on supprime la photo via l'API
    btnConfirmDelete.addEventListener("click", async () => {
        if (!currentPicture) return;

        try {
            const response = await fetch(apiUrl + "picture/" + currentPicture.id, {
                method: "DELETE",
                headers: getAuthHeaders(),
            });
            if (!response.ok) throw new Error("Erreur " + response.status);

            await loadPictures();
            bootstrap.Modal.getInstance(modalDelete).hide();
        } catch (e) {
            console.error("Erreur suppression photo :", e);
        }
    });
}

// Premier chargement de la galerie
await loadPictures();