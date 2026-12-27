import { apiUrl } from "/js/script.js";

// Récupération du conteneur de la carte
const container = document.getElementById("main-page").querySelector(".container.my-5");

// Affiche un message simple dans la page (erreur, carte vide...)
const showMessage = (text) => {
    container.innerHTML = "";
    const p = document.createElement("p");
    p.className = "text-center";
    p.textContent = text;
    container.appendChild(p);
};

// Crée un plat avec la même structure que dans le HTML d'origine
const createFoodItem = (food) => {
    const col = document.createElement("div");
    col.className = "col";
    col.innerHTML = `
        <div class="menu-item">
            <div class="menu-item-header">
                <h3></h3>
                <span class="prix"></span>
            </div>
            <p class="description"></p>
        </div>`;

    // textContent évite d'injecter du HTML venant de l'API
    col.querySelector("h3").textContent = food.title;
    col.querySelector(".prix").textContent = food.price + "€";
    col.querySelector(".description").textContent = food.description;
    return col;
};

// Récupère les catégories et les plats depuis l'API puis les affiche
const loadCarte = async () => {
    try {
        const [categoriesResponse, foodsResponse] = await Promise.all([fetch(apiUrl + "category"), fetch(apiUrl + "food")]);
        if (!categoriesResponse.ok || !foodsResponse.ok) throw new Error("Réponse de l'API invalide");

        const categories = await categoriesResponse.json();
        const foods = await foodsResponse.json();

        container.innerHTML = "";
        categories.forEach((category) => {
            const items = foods.filter((food) => food.category.id === category.id);

            // On n'affiche pas une catégorie vide
            if (items.length === 0) return;

            const title = document.createElement("h2");
            title.className = "section-title";
            title.textContent = category.title;

            const row = document.createElement("div");
            row.className = "row row-cols-1 row-cols-md-2 g-4 mb-5";
            items.forEach((food) => row.appendChild(createFoodItem(food)));

            container.appendChild(title);
            container.appendChild(row);
        });

        if (container.children.length === 0) showMessage("La carte est vide pour le moment.");
    } catch (e) {
        console.error("Erreur chargement carte :", e);
        showMessage("Impossible de charger la carte pour le moment.");
    }
};

void loadCarte();
