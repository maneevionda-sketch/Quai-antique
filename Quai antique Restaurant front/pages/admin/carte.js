import { validateRequired, showError, showSuccess, clearValidation } from "/js/validation.js";//NOSONAR
import { apiUrl, getToken } from "/js/script.js";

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

    if (!prix.value || Number.isNaN(Number(prix.value)) || prix.value <= 0) {
        showError(prix, "Prix > 0 obligatoire");
        ok = false;
    } else {
        showSuccess(prix);
    }

    return ok;
}

// Construit les headers avec le token de l'admin
function getAuthHeaders() {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("X-AUTH-TOKEN", getToken());
    return myHeaders;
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

    // Les plats écrits en dur dans le HTML sont retirés : ils viennent maintenant de l'API
    const container = document.getElementById("main-page").querySelector(".container.my-5");
    container.querySelectorAll(":scope > h2.section-title, :scope > .row").forEach((element) => element.remove());
    const carteAdmin = document.createElement("div");
    carteAdmin.id = "carte-admin";
    container.appendChild(carteAdmin);

    // Les catégories et les plats récupérés depuis l'API
    let categories = [];
    let foods = [];

    // Le plat sélectionné (null = on ajoute un nouveau plat)
    let currentItem = null;

    // Crée un plat avec la même structure que dans le HTML d'origine
    const createFoodItem = (food) => {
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

        // textContent évite d'injecter du HTML venant de l'API
        const item = col.querySelector(".menu-item");
        item.dataset.id = food.id;
        item.dataset.titre = food.title;
        item.dataset.desc = food.description;
        item.dataset.prix = food.price;
        item.dataset.categorie = food.category.id;
        col.querySelector("h4").textContent = food.title;
        col.querySelector(".prix").textContent = food.price + "€";
        col.querySelector(".description").textContent = food.description;
        return col;
    };

    // On remplit la liste des catégories avec les catégories de l'API
    const fillCategories = () => {
        categorie.innerHTML = "";
        categories.forEach((category) => {
            const option = document.createElement("option");
            option.value = category.id;
            option.textContent = category.title;
            categorie.appendChild(option);
        });
    };

    // Affiche les catégories et leurs plats dans la page
    const renderCarte = () => {
        carteAdmin.innerHTML = "";
        categories.forEach((category) => {
            const title = document.createElement("h2");
            title.className = "section-title";
            title.textContent = category.title;

            const row = document.createElement("div");
            row.className = "row row-cols-1 row-cols-md-2 g-4 mb-5";
            foods
                .filter((food) => food.category.id === category.id)
                .forEach((food) => row.appendChild(createFoodItem(food)));

            carteAdmin.appendChild(title);
            carteAdmin.appendChild(row);
        });
    };

    // Récupère les catégories et les plats depuis l'API
    const loadCarte = async () => {
        try {
            const [categoriesResponse, foodsResponse] = await Promise.all([
                fetch(apiUrl + "category"),
                fetch(apiUrl + "food"),
            ]);
            if (!categoriesResponse.ok || !foodsResponse.ok) throw new Error("Réponse de l'API invalide");

            categories = await categoriesResponse.json();
            foods = await foodsResponse.json();
            fillCategories();
            renderCarte();
        } catch (e) {
            console.error("Erreur chargement carte :", e);
        }
    };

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
            prix.value = Number.parseFloat(currentItem.dataset.prix);
            categorie.value = currentItem.dataset.categorie;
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
    btnSave.addEventListener("click", async () => {
        // Si un champ est faux, on s'arrête
        if (!validateFormCarte()) return;

        // Données envoyées à l'API
        const body = JSON.stringify({
            title: titre.value.trim(),
            description: description.value.trim(),
            price: Number.parseFloat(prix.value),
            categoryId: Number.parseInt(categorie.value),
        });

        try {
            // Modification (PUT) si un plat est sélectionné, sinon ajout (POST)
            const response = await fetch(currentItem ? apiUrl + "food/" + currentItem.dataset.id : apiUrl + "food", {
                method: currentItem ? "PUT" : "POST",
                headers: getAuthHeaders(),
                body: body,
            });
            if (!response.ok) throw new Error("Erreur " + response.status);

            // On recharge la carte depuis l'API pour afficher les changements
            await loadCarte();

            // On ferme la modale
            bootstrap.Modal.getInstance(modalEdition).hide();
        } catch (e) {
            console.error("Erreur enregistrement plat :", e);
            showError(titre, "Enregistrement impossible, réessayez");
        }
    });

    // Ouverture de la modale de suppression : on affiche le nom du plat
    modalDelete.addEventListener("show.bs.modal", (e) => {
        currentItem = e.relatedTarget.closest(".menu-item");
        deleteName.textContent = currentItem.dataset.titre;
    });

    // Clic sur Supprimer : on supprime le plat via l'API
    btnConfirmDelete.addEventListener("click", async () => {
        if (!currentItem) return;

        try {
            const response = await fetch(apiUrl + "food/" + currentItem.dataset.id, {
                method: "DELETE",
                headers: getAuthHeaders(),
            });
            if (!response.ok) throw new Error("Erreur " + response.status);

            await loadCarte();
            bootstrap.Modal.getInstance(modalDelete).hide();
        } catch (e) {
            console.error("Erreur suppression plat :", e);
        }
    });

    // Premier chargement de la carte
    void loadCarte();
}