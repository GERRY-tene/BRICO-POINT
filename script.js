const WHATSAPP_NUMBER = "237651588591";
let revealObserver;

const products = [
  {
    image: "img/national.jpg",
    imageAlt: "Pots de peinture Diamond blanche",
    name: "Peinture Diamond 20 kg",
    description: "Finition semi-gloss ou eggshell, blanc.",
    category: "Peintures",
  },
  {
    image: "img/IMG_01db6d39-0279-4385-8987-f25d6e65aacc.jpg",
    imageAlt: "Seau d’enduit Universal Wallcoat",
    name: "Enduit Universal Wallcoat 25 kg",
    description: "Enduit de ragréage acrylique à mélanger avec du ciment.",
    category: "Peintures",
  },
  {
    image: "img/seau.jpg",
    imageAlt: "Seaux de revêtement National",
    name: "Revêtements National",
    description: "Peintures de protection en seaux.",
    category: "Peintures",
  },
  {
    image: "img/Gold-Star-Classique-30Kg-1.jpg",
    imageAlt: "Seau de peinture Gold Star Classique 30 kg",
    name: "Peinture Gold Star Classique 30 kg",
    description: "Peinture intérieure et extérieure.",
    category: "Peintures",
  },
  {
    image: "img/universal.jpg",
    imageAlt: "Tuyaux PVC gris de différents diamètres",
    name: "Tuyaux PVC",
    description: "Diamètres normalisés de 32 à 250 mm.",
    category: "Plomberie",
  },
  {
    image: "img/brosses.jpg",
    imageAlt: "Coudes, tés et autres raccords PVC",
    name: "Raccords PVC",
    description: "Coudes, réductions, tés et accessoires.",
    category: "Plomberie",
  },
  {
    image: "img/vanne.jpg",
    imageAlt: "Robinet d’arrêt en laiton",
    name: "Robinet d’arrêt 3/4",
    description: "Robinet en laiton, usage polyvalent.",
    category: "Plomberie",
  },
  {
    image: "img/gaines.jpg",
    imageAlt: "Rouleaux de gaines et tuyaux souples",
    name: "Gaines et tuyaux souples",
    description: "Rouleaux disponibles en plusieurs couleurs.",
    category: "Électricité",
  },
  {
    image: "img/gaines.jpg",
    imageAlt: "Bobines de câbles et gaines électriques",
    name: "Câbles et fournitures",
    description: "Fils électriques et accessoires d’installation.",
    category: "Électricité",
  },
  {
    image: "img/tuyaux.jpg",
    imageAlt: "Boîtes électriques empilées",
    name: "Boîtes d’encastrement",
    description: "Formats 100/100, 130/130 et 160/160.",
    category: "Électricité",
  },
  {
    image: "img/boites.jpg",
    imageAlt: "Rubans isolants électriques ABRO",
    name: "Ruban isolant ABRO",
    description: "19 mm x 10 yards, noir.",
    category: "Électricité",
  },
  {
    image: "img/serrures.jpg",
    imageAlt: "Serrures et poignées exposées en magasin",
    name: "Serrures et poignées",
    description: "Plusieurs finitions disponibles avec clés.",
    category: "Quincaillerie",
  },
  {
    image: "img/masses.jpg",
    imageAlt: "Masses à long manche",
    name: "Masses à long manche",
    description: "Adaptées aux gros travaux de construction.",
    category: "Outillage",
  },
  {
    image: null,
    imageAlt: "Photo des électrodes bientôt disponible",
    name: "Électrodes de soudure",
    description: "Référence E308L-16 pour le travail inox.",
    category: "Outillage",
  },
  {
    image: "img/diamond.jpg",
    imageAlt: "Seau noir de maçon avec anse métallique",
    name: "Seau de maçon",
    description: "Seau noir résistant avec anse métallique.",
    category: "Outillage",
  },
  {
    image: "img/ruban.jpg",
    imageAlt: "Brosses à badigeon à fibres naturelles",
    name: "Brosses à badigeon",
    description: "Manche en bois et fibres naturelles.",
    category: "Peintures",
  },
  {
    image: "img/cables.jpg",
    imageAlt: "Rayons de produits de quincaillerie",
    name: "Quincaillerie générale",
    description: "Cadenas, colles, disques abrasifs et plus.",
    category: "Quincaillerie",
  },
  {
    image: "img/IMG_b73bc249-1c6d-48c7-abf8-d3e4d4a2f128.jpg",
    imageAlt: "Sac de ciment Dangote 3X, grade 42,5 R, 50 kg",
    name: "Ciment Dangote 42,5 R",
    description: "Ciment Portland composé, sac de 50 kg.",
    category: "Matériaux",
  },
  {
    image: "img/IMG_01749a59-0955-4335-ab25-7be72e72be3b.jpg",
    imageAlt: "Barres de fer à béton",
    name: "Fer à béton",
    description: "Barres nervurées pour les travaux de construction.",
    category: "Matériaux",
  },
  {
    image: "img/IMG_9cb03a77-6d25-4e3f-aecb-addd9a099a6c.jpg",
    imageAlt: "Tôles ondulées pour toiture",
    name: "Tôles de couverture",
    description: "Tôles ondulées métalliques pour toiture.",
    category: "Matériaux",
  },
  {
    image: "img/IMG_d282b722-e060-4d5d-b75b-22fbf8aa82c2.jpg",
    imageAlt: "Tôles de couverture bleues",
    name: "Tôles prélaquées bleues",
    description: "Tôles métalliques de couverture prélaquées.",
    category: "Matériaux",
  },
];

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function renderProducts(containerId, category = "Tous", limit = products.length) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const visible = products
    .filter((product) => category === "Tous" || product.category === category)
    .slice(0, limit);

  container.innerHTML = visible
    .map(
      (product) => `
        <article class="product-card">
          <div class="product-image${product.image ? "" : " product-image-placeholder"}">
            ${
              product.image
                ? `<img src="${product.image}" alt="${product.imageAlt}" loading="lazy">`
                : `<span role="img" aria-label="${product.imageAlt}">${product.imageAlt}</span>`
            }
          </div>
          <div class="product-body">
            <span class="product-category">${product.category}</span>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-actions">
              <a class="btn btn-whatsapp" href="${whatsappLink(`Bonjour Brico-Point, je souhaite obtenir le prix de : ${product.name}.`)}" target="_blank" rel="noopener">Commander</a>
            </div>
          </div>
        </article>
      `,
    )
    .join("");

  watchRevealElements(container.querySelectorAll(".product-card"));
}

function setupFilters() {
  const filters = document.querySelectorAll("[data-filter]");
  const container = document.querySelector("[data-products]");
  if (!filters.length || !container) return;

  renderProducts(container.id, "Tous");

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      filters.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderProducts(container.id, button.dataset.filter);
    });
  });
}

function setupMenu() {
  const button = document.querySelector("[data-menu-button]");
  const nav = document.querySelector("[data-nav]");
  if (!button || !nav) return;

  button.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    button.setAttribute("aria-expanded", String(open));
  });
}

function setupQuoteForm() {
  const form = document.getElementById("quote-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const message =
      `Bonjour Brico-Point,\n` +
      `Je suis ${data.get("name")}.\n` +
      `Téléphone : ${data.get("phone")}.\n` +
      `Quartier / ville : ${data.get("location") || "Non précisé"}.\n` +
      `Besoin : ${data.get("message")}`;
    window.open(whatsappLink(message), "_blank", "noopener");
  });
}

function watchRevealElements(elements) {
  if (!revealObserver) return;

  elements.forEach((element, index) => {
    if (element.classList.contains("reveal")) return;

    element.classList.add("reveal");
    element.style.setProperty("--reveal-delay", `${(index % 4) * 75}ms`);
    revealObserver.observe(element);
  });
}

function setupScrollAnimations() {
  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (
    !("IntersectionObserver" in window) ||
    prefersReducedMotion
  ) {
    return;
  }

  document.documentElement.classList.add("motion-enabled");
  revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
  );

  watchRevealElements(
    document.querySelectorAll(
      [
        ".section-heading",
        ".trust-item",
        ".category-card",
        ".product-card",
        ".feature-card",
        ".service-card",
        ".process-card",
        ".split > *",
        ".contact-grid > *",
        ".contact-item",
        ".form-card",
        ".map-placeholder",
        ".page-hero .container",
        ".cta-inner > *",
        ".footer-grid > div",
      ].join(","),
    ),
  );
}

document.addEventListener("DOMContentLoaded", () => {
  setupMenu();
  setupFilters();
  setupQuoteForm();
  renderProducts("featured-products", "Tous", 8);
  setupScrollAnimations();
});
