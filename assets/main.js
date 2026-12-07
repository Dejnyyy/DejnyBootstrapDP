// Mobilní menu
const btn = document.getElementById("menu-btn");
const menu = document.getElementById("mobile-menu");
btn?.addEventListener("click", () => {
  const open = menu.classList.contains("hidden");
  menu.classList.toggle("hidden");
  btn.setAttribute("aria-expanded", String(open));
});
menu?.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menu.classList.add("hidden");
    btn?.setAttribute("aria-expanded", "false");
  })
);
// Rok v patičce
const rok = document.getElementById("year");
if (rok) rok.textContent = new Date().getFullYear();
// Cookie lišta — volba se pamatuje v localStorage
const lista = document.getElementById("cookie-lista");
let volba = null;
try {
  volba = localStorage.getItem("cookies");
} catch (e) {}
if (lista && !volba) lista.classList.remove("hidden");
const zvol = (hodnota) => {
  try {
    localStorage.setItem("cookies", hodnota);
  } catch (e) {}
  lista?.classList.add("hidden");
  if (hodnota === "ano" && typeof nactiGA === "function") nactiGA();
};
document.getElementById("cookie-ano")?.addEventListener("click", () => zvol("ano"));
document.getElementById("cookie-ne")?.addEventListener("click", () => zvol("ne"));
