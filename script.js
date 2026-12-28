document.getElementById("year").textContent = new Date().getFullYear();
const toggle = document.querySelector(".menu-toggle");
const header = document.querySelector(".site-header");
toggle.addEventListener("click", () => {
  const opened = header.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(opened));
});
document.querySelectorAll("nav a").forEach(link => link.addEventListener("click", () => {
  header.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));
