Réserve js
import { validateRequired, showError, showSuccess, clearValidation } from "../utils/validation.js";

const form = document.getElementById("form-reservation");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearValidation(form);
  let ok = true;

  const date = document.getElementById("date");
  const time = document.getElementById("heure");
  const nb = document.getElementById("nbPersonnes");
  const allergie = document.getElementById("allergie");

  const today = new Date().toISOString().split('T')[0];
  if(!date.value || date.value < today){ showError(date, "Date invalide ou passée"); ok=false; } else showSuccess(date);
  if(!validateRequired(time.value)){ showError(time, "Heure obligatoire"); ok=false; } else showSuccess(time);
  if(!nb.value || nb.value < 1 || nb.value > 20){ showError(nb, "1 à 20 personnes"); ok=false; } else showSuccess(nb);

  if(!ok) return;
  // fetch POST /api/reservation
});