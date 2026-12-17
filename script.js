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

// Modal de projeto (zoom da foto + legenda, vidro/água)
{
  const modal = document.createElement("div");
  modal.className = "project-modal";
  modal.hidden = true;
  modal.innerHTML = `
    <div class="project-modal-card" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
      <button type="button" class="project-modal-close" aria-label="Fechar">✕</button>
      <img alt="" />
      <div class="project-modal-caption">
        <h3 id="project-modal-title"></h3>
        <p></p>
      </div>
    </div>`;
  document.body.appendChild(modal);
  const card = modal.querySelector(".project-modal-card");
  const mImg = modal.querySelector("img");
  const mTitle = modal.querySelector("h3");
  const mText = modal.querySelector("p");
  const closeBtn = modal.querySelector(".project-modal-close");
  let lastFocus = null;

  const close = () => {
    modal.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    const done = () => { modal.hidden = true; modal.removeEventListener("transitionend", done); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) done();
    else { modal.addEventListener("transitionend", done); setTimeout(done, 400); }
    if (lastFocus) lastFocus.focus();
  };
  const open = (project, trigger) => {
    const img = project.querySelector(".project-visual img");
    const title = project.querySelector("h3").textContent.replace(/\s+/g, " ").trim();
    mImg.src = img.src; mImg.alt = img.alt;
    mTitle.textContent = title;
    mText.textContent = project.querySelector(".project-body p").textContent.replace(/\s+/g, " ").trim();
    lastFocus = trigger;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => requestAnimationFrame(() => modal.classList.add("is-open")));
    closeBtn.focus();
  };

  document.querySelectorAll(".project").forEach((project) => {
    const visual = project.querySelector(".project-visual");
    const name = project.querySelector("h3").textContent.replace(/\s+/g, " ").trim();
    visual.tabIndex = 0;
    visual.setAttribute("role", "button");
    visual.setAttribute("aria-label", `Ampliar imagem do projeto ${name}`);
    visual.addEventListener("click", () => open(project, visual));
    visual.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(project, visual); }
    });
  });

  closeBtn.addEventListener("click", close);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "Tab") { e.preventDefault(); closeBtn.focus(); }
  });
}
