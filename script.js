// Portfólio do Pedro Henrique — JS mínimo, sem framework. Animações leves
// de rolagem (IntersectionObserver + transform/opacity), sem biblioteca.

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

// ===== Transições por rolagem =====
// html.anim só existe com JS ativo e sem prefers-reduced-motion (script no head).
const animOn = document.documentElement.classList.contains("anim");
document.documentElement.classList.add("anim-ready");

// Split de letras: texto real continua no HTML (SEO) e o elemento ganha
// aria-label com o texto inteiro; os caracteres são só apresentação.
function splitChars(el) {
  const label = el.textContent.replace(/\s+/g, " ").trim();
  if (!label) return;
  el.setAttribute("aria-label", label);
  const wrap = document.createElement("span");
  wrap.setAttribute("aria-hidden", "true");
  let i = 0;
  const walk = (node, parent) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === Node.TEXT_NODE) {
        for (const part of child.textContent.split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { parent.append(" "); continue; }
          const wd = document.createElement("span");
          wd.className = "wd";
          for (const ch of part) {
            const c = document.createElement("span");
            c.className = "ch";
            c.style.setProperty("--i", Math.min(i++, 42));
            c.textContent = ch;
            wd.append(c);
          }
          parent.append(wd);
        }
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        if (child.tagName === "BR") { parent.append(document.createElement("br")); continue; }
        const clone = child.cloneNode(false);
        parent.append(clone);
        walk(child, clone);
      }
    }
  };
  walk(el, wrap);
  el.replaceChildren(wrap);
  el.classList.add("split");
}

if (animOn) {
  document.querySelectorAll(".hero-title, .hero-sub, .section-head h2, .contato-title, .kicker")
    .forEach(splitChars);

  const revealEls = document.querySelectorAll(".reveal, .section");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries.filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top
            || a.boundingClientRect.left - b.boundingClientRect.left);
        entering.forEach((entry, idx) => {
          const el = entry.target;
          observer.unobserve(el);
          // Cascata curta entre elementos que entram juntos (cards, linhas)
          setTimeout(() => {
            el.classList.add(el.classList.contains("section") ? "inview" : "visible");
          }, Math.min(idx, 4) * 90);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible", "inview"));
  }

  // Hero entra na carga, em sequência com as letras
  requestAnimationFrame(() => requestAnimationFrame(() => {
    document.querySelectorAll(".hero .reveal").forEach((el) => el.classList.add("visible"));
  }));

  // Linha de progresso + parallax leve da foto, num rAF só
  const progress = document.querySelector(".scroll-progress");
  const heroImg = document.querySelector(".hero-bg img");
  const hero = document.querySelector(".hero");
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (progress) progress.style.transform =
        `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
      if (heroImg && scrollY < hero.offsetHeight) {
        heroImg.style.transform = `translateY(${scrollY * 0.12}px) scale(1.08)`;
      }
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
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
