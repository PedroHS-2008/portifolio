// Portfólio do Pedro Henrique — JS mínimo, sem framework e sem animação decorativa pesada.

document.getElementById("ano").textContent = new Date().getFullYear();

// Menu mobile
const toggle = document.getElementById("nav-toggle");
const links = document.getElementById("nav-links");

function setMenu(open) {
  links.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

toggle.addEventListener("click", () => {
  setMenu(!links.classList.contains("open"));
});

links.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

// Fechar com Esc, toque/clique fora do menu ou ao voltar para largura de desktop
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && links.classList.contains("open")) {
    setMenu(false);
    toggle.focus();
  }
});

document.addEventListener("click", (event) => {
  if (
    links.classList.contains("open") &&
    !event.target.closest(".nav-links") &&
    !event.target.closest(".nav-toggle")
  ) {
    setMenu(false);
  }
});

window.matchMedia("(min-width: 721px)").addEventListener("change", (event) => {
  if (event.matches) setMenu(false);
});

// Reveal discreto ao rolar (respeita quem pede menos movimento via CSS)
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
    { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

// Filtro de projetos (faixa inferior da grade)
const filterBtns = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project[data-cat]");
const projectsGrid = document.querySelector(".projects-grid");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
    const f = btn.dataset.filter;
    projectsGrid.classList.toggle("is-filtered", f !== "all");
    projectCards.forEach((card) => {
      const show = f === "all" || card.dataset.cat.split(" ").includes(f);
      card.classList.toggle("is-hidden", !show);
      if (show) card.classList.add("visible");
    });
  });
});
