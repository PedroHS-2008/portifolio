// Portfólio do Pedro Henrique — JS mínimo, sem framework.
import { FallingLeaves } from "falling-leaves";

// Folhas de outono caindo (pacote npm `falling-leaves`, MIT).
// Canvas fixo atrás do conteúdo (zIndex 0; main/footer têm z-index 1),
// cliques atravessam e quem pede menos movimento não vê animação.
const leafCount = () => (window.innerWidth < 640 ? 16 : 26);

const leaves = new FallingLeaves({
  count: leafCount(),
  shapes: ["maple", "oak"],
  colors: ["#d97706", "#ea8600", "#b45309", "#f59e0b", "#c2410c", "#eab308"],
  size: [13, 26],
  speed: [0.5, 1.2],
  wind: [-0.2, 0.6],
  sway: [0.4, 1.2],
  rotationSpeed: [-1.2, 1.2],
  opacity: 0.75,
  zIndex: 0,
  respectReducedMotion: true,
});

// Ajusta a quantidade de folhas ao redimensionar (mobile ↔ desktop)
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => leaves.update({ count: leafCount() }), 200);
});

// Ano atual no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// Menu mobile
const toggle = document.getElementById("nav-toggle");
const links = document.getElementById("nav-links");

toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
});

links.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
  }
});

// Scroll-reveal com IntersectionObserver
const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}
