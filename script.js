document.querySelectorAll(".detail-link").forEach(link => link.addEventListener("click", () => {
const target = document.querySelector(link.getAttribute("href"));
if (target) target.open = true;
}));
document.querySelector("[data-print]")?.addEventListener("click", () => window.print());
