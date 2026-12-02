function toggleDark() {
  document.body.classList.toggle("dark");
  document.getElementById("darkBtn").innerText = document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
}

function calculerCommande() {
  let plat = document.getElementById("plat").value;
  let qty = document.getElementById("qty").value;
  let prix = 0;
  if (plat === "ndole") prix = 3500;
  if (plat === "ndole-viande") prix = 4500;
  if (plat === "ndole-poisson") prix = 5000;
  if (plat === "ndole-crevettes") prix = 6000;

  let total = prix * qty;
  document.getElementById("resultat").innerHTML = "<b>Total : " + total + " FCFA</b> pour " + qty + " x " + plat;
}

function envoyerCommande(event) {
  event.preventDefault();
  let name = document.getElementById("name").value;
  document.getElementById("merci").innerHTML = "✅ Merci " + name + " ! Ta commande de Ndolé est reçue. On te rappelle vite !";
  document.getElementById("contactForm").reset();
}

function direBonjour() {
  alert("Bienvenue chez Ndolé de Akobe Alain Craig ! Bon appétit 😋");
}