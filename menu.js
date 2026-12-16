// Menú desplegable en pantallas angostas.
const menuButton = document.getElementById("menu");
function setMenu(open) {
  document.body.classList.toggle("menu-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  document.querySelector(".content").inert = open;
}
menuButton.addEventListener("click", () => { setMenu(true); document.querySelector("#nav button").focus(); });
document.getElementById("scrim").addEventListener("click", () => setMenu(false));
document.getElementById("side").addEventListener("click", e => { if (e.target.closest("button, a")) setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("menu-open")) { setMenu(false); menuButton.focus(); } });
matchMedia("(max-width:860px)").addEventListener("change", () => setMenu(false));
