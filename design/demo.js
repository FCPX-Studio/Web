// Interactions de la maquette : menu mobile, apparition au scroll, avant/après.
document.documentElement.classList.add("js");

document.querySelectorAll(".menu-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    btn.setAttribute("aria-expanded", String(open));
  });
});

const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }
  },
  { rootMargin: "0px 0px -10% 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

document.querySelectorAll(".ba").forEach((ba) => {
  const input = ba.querySelector("input");
  const update = () => ba.style.setProperty("--pos", input.value + "%");
  input.addEventListener("input", update);
  update();
});

// Simule l'ouverture du checkout Paddle (overlay) puis la redirection.
document.querySelectorAll("[data-buy]").forEach((btn) => {
  btn.addEventListener("click", (ev) => {
    ev.preventDefault();
    btn.setAttribute("aria-busy", "true");
    setTimeout(() => (window.location.href = btn.dataset.buy), 700);
  });
});

// Téléchargement gratuit d'un asset : lien direct, petite confirmation.
document.querySelectorAll("[data-download]").forEach((btn) => {
  btn.addEventListener("click", (ev) => {
    ev.preventDefault();
    let toast = document.querySelector(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      toast.setAttribute("role", "status");
      document.body.appendChild(toast);
    }
    toast.textContent = btn.dataset.download;
    toast.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove("show"), 2600);
  });
});

// Filtres du catalogue d'assets.
document.querySelectorAll("[data-filters]").forEach((group) => {
  const cards = document.querySelectorAll("[data-type]");
  group.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-filter]");
    if (!btn) return;
    group.querySelectorAll("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    const f = btn.dataset.filter;
    cards.forEach((c) => (c.hidden = f !== "all" && c.dataset.type !== f));
  });
});

// Page de confirmation : même page pour l'achat et l'essai (?trial=1).
if (new URLSearchParams(location.search).has("trial")) {
  document.querySelectorAll("[data-trial]").forEach((el) => (el.textContent = el.dataset.trial));
}

// Cartes extension : la lumière suit le curseur avec inertie.
// Deux points : le premier rattrape vite le curseur, le second plus lentement.
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll(".product-card").forEach((card) => {
  const target = { x: 0, y: 0 };
  const p1 = { x: 0, y: 0 };
  const p2 = { x: 0, y: 0 };
  let raf = 0;

  const set = () => {
    card.style.setProperty("--mx", p1.x + "px");
    card.style.setProperty("--my", p1.y + "px");
    card.style.setProperty("--mx2", p2.x + "px");
    card.style.setProperty("--my2", p2.y + "px");
  };
  const tick = () => {
    const k1 = reduceMotion ? 1 : 0.16;
    const k2 = reduceMotion ? 1 : 0.06;
    p1.x += (target.x - p1.x) * k1; p1.y += (target.y - p1.y) * k1;
    p2.x += (target.x - p2.x) * k2; p2.y += (target.y - p2.y) * k2;
    set();
    const moving = Math.abs(target.x - p2.x) + Math.abs(target.y - p2.y) > 0.5;
    raf = moving ? requestAnimationFrame(tick) : 0;
  };
  const local = (ev) => {
    const r = card.getBoundingClientRect();
    target.x = ev.clientX - r.left;
    target.y = ev.clientY - r.top;
  };

  card.addEventListener("pointerenter", (ev) => {
    local(ev);
    Object.assign(p1, target); Object.assign(p2, target); // pas de glissement depuis l'ancienne position
    set();
  });
  card.addEventListener("pointermove", (ev) => {
    local(ev);
    if (!raf) raf = requestAnimationFrame(tick);
  });
});
