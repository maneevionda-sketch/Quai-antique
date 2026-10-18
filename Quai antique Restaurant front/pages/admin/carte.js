import { validateRequired, showError, showSuccess, clearValidation } from "/js/validation.js";

// Fonction qui valide le formulaire carte
function validateFormCarte() {
    const titre = document.getElementById("titre");
    const prix = document.getElementById("prix");
    let ok = true;

    if (!titre || !prix) return false;

    if (!validateRequired(titre.value)) {
        showError(titre, "Titre obligatoire");
        ok = false;
    } else {
        showSuccess(titre);
    }

    if (!prix.value || isNaN(prix.value) || prix.value <= 0) {
        showError(prix, "Prix > 0 obligatoire");
        ok = false;
    } else {
        showSuccess(prix);
    }

    return ok;
}

// Récupération des éléments de la page
const modalEdition = document.getElementById("EditionPlatModal");
const modalDelete = document.getElementById("DeletePlatModal");

// On n'exécute le code que si les modales existent sur la page
if (modalEdition && modalDelete) {
    const titre = document.getElementById("titre");
    const description = document.getElementById("description");
    const prix = document.getElementById("prix");
    const categorie = document.getElementById("categorie");
    const modalTitle = modalEdition.querySelector(".modal-title");
    const btnSave = document.getElementById("btnSavePlat");
    const btnConfirmDelete = document.getElementById("btnConfirmDeletePlat");
    const deleteName = document.getElementById("deletePlatName");
    const sections = document.querySelectorAll("h2.section-title");

    // Le plat sélectionné (null = on ajoute un nouveau plat)
    let currentItem = null;

    // On remplit la liste des catégories avec les titres de la page
    sections.forEach((h2, i) => {
        const option = document.createElement("option");
        option.value = i;
        option.textContent = h2.textContent;
        categorie.appendChild(option);
    });

    // Ouverture de la modale d'édition : ajout ou modification
    modalEdition.addEventListener("show.bs.modal", (e) => {
        clearValidation(modalEdition);
        // Le bouton qui a ouvert la modale (relatedTarget) nous dit quel plat
        currentItem = e.relatedTarget ? e.relatedTarget.closest(".menu-item") : null;

        if (currentItem) {
            // Modification : on remplit le formulaire avec le plat
            modalTitle.textContent = "Modifier le plat";
            titre.value = currentItem.dataset.titre;
            description.value = currentItem.dataset.desc;
            prix.value = parseFloat(currentItem.dataset.prix);
            categorie.disabled = true; // On ne change pas de catégorie en modification
        } else {
            // Ajout : formulaire vide
            modalTitle.textContent = "Ajouter un plat";
            titre.value = "";
            description.value = "";
            prix.value = "";
            categorie.disabled = false;
        }
    });

    // Clic sur Enregistrer
    btnSave.addEventListener("click", () => {
        // Si un champ est faux, on s'arrête
        if (!validateFormCarte()) return;

        const prixText = prix.value + "€";

        if (currentItem) {
            // Modification : on met à jour le plat existant
            currentItem.dataset.titre = titre.value.trim();
            currentItem.dataset.prix = prixText;
            currentItem.dataset.desc = description.value.trim();
            currentItem.querySelector("h4").textContent = titre.value.trim();
            currentItem.querySelector(".prix").textContent = prixText;
            currentItem.querySelector(".description").textContent = description.value.trim();
        } else {
            // Ajout : on crée le plat avec la même structure que les autres
            const col = document.createElement("div");
            col.className = "col";
            col.innerHTML = `
                <div class="menu-item">
                    <div class="menu-item-header">
                        <h4></h4>
                        <span class="prix"></span>
                    </div>
                    <p class="description"></p>
                    <button class="btn btn-sm btn-dark" data-bs-toggle="modal" data-bs-target="#EditionPlatModal">Modifier</button>
                    <button class="btn btn-sm btn-danger" data-bs-toggle="modal" data-bs-target="#DeletePlatModal">Supprimer</button>
                </div>`;
            // textContent évite d'injecter du HTML saisi par l'utilisateur
            const item = col.querySelector(".menu-item");
            item.dataset.titre = titre.value.trim();
            item.dataset.prix = prixText;
            item.dataset.desc = description.value.trim();
            col.querySelector("h4").textContent = titre.value.trim();
            col.querySelector(".prix").textContent = prixText;
            col.querySelector(".description").textContent = description.value.trim();

            // On l'ajoute dans la bonne catégorie (la ligne sous le titre h2)
            sections[categorie.value].nextElementSibling.appendChild(col);
        }

        // On ferme la modale
        bootstrap.Modal.getInstance(modalEdition).hide();
    });

    // Ouverture de la modale de suppression : on affiche le nom du plat
    modalDelete.addEventListener("show.bs.modal", (e) => {
        currentItem = e.relatedTarget.closest(".menu-item");
        deleteName.textContent = currentItem.dataset.titre;
    });

    // Clic sur Supprimer : on retire le plat de la page
    btnConfirmDelete.addEventListener("click", () => {
        if (currentItem) currentItem.closest(".col").remove();
        bootstrap.Modal.getInstance(modalDelete).hide();
    });
}
