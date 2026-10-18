const form = document.getElementById("form-plat");
const liste = document.getElementById("liste-plats");

// FIX : Si on n'est pas sur la page admin, on arrête tout pour ne pas bloquer le router
if (!form && !liste) {
} else {
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();

            const titre = document.getElementById("titre").value;
            const prix = document.getElementById("prix").value;
            const image = document.getElementById("image").value;

            const plat = {
                titre: titre,
                prix: prix,
                image: image,
            };

            console.log("Plat ajouté :", plat);

            // On crée la ligne dans le tableau
            // FIX : on utilise textContent / setAttribute au lieu de innerHTML (évite l'injection de HTML / faille XSS)
            const tr = document.createElement("tr");

            const tdImage = document.createElement("td");
            const img = document.createElement("img");
            img.setAttribute("src", plat.image);
            img.setAttribute("width", "50");
            img.className = "rounded";
            tdImage.appendChild(img);

            const tdTitre = document.createElement("td");
            tdTitre.textContent = plat.titre;

            const tdPrix = document.createElement("td");
            tdPrix.textContent = plat.prix + " €";

            const tdActions = document.createElement("td");
            const btnEdit = document.createElement("button");
            btnEdit.className = "btn btn-sm btn-outline-dark";
            btnEdit.textContent = "Modifier";
            const btnSuppr = document.createElement("button");
            btnSuppr.className = "btn btn-sm btn-danger btn-suppr";
            btnSuppr.textContent = "Supprimer";
            tdActions.appendChild(btnEdit);
            tdActions.appendChild(btnSuppr);

            tr.appendChild(tdImage);
            tr.appendChild(tdTitre);
            tr.appendChild(tdPrix);
            tr.appendChild(tdActions);

            if (liste) {
                liste.appendChild(tr);
            }

            // On ferme la modale
            const modal = form.closest(".modal");
            if (modal) {
                bootstrap.Modal.getInstance(modal)?.hide();
            }

            form.reset();
        });
    }
}
