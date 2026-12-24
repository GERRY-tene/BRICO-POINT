const WHATSAPP_NUMBER = "237651588591";
let revealObserver;

const products = [
  ["diamond", "Peinture Diamond 20 kg", "Finition semi-gloss ou eggshell, blanc.", "Peintures"],
  ["universal", "Peinture Universal Inotex", "Plusieurs formats disponibles.", "Peintures"],
  ["national", "Revêtements National", "Peintures de protection en seaux.", "Peintures"],
  ["tuyaux", "Tuyaux PVC", "Diamètres normalisés de 32 à 250 mm.", "Plomberie"],
  ["raccords", "Raccords PVC", "Coudes, réductions, tés et accessoires.", "Plomberie"],
  ["vanne", "Robinet d’arrêt 3/4", "Robinet en laiton, usage polyvalent.", "Plomberie"],
  ["gaines", "Gaines et tuyaux souples", "Rouleaux disponibles en plusieurs couleurs.", "Électricité"],
  ["cables", "Câbles et fournitures", "Fils électriques et accessoires d’installation.", "Électricité"],
  ["boites", "Boîtes d’encastrement", "Formats 100/100, 130/130 et 160/160.", "Électricité"],
  ["ruban", "Ruban isolant ABRO", "19 mm x 10 yards, noir.", "Électricité"],
  ["serrures", "Serrures et poignées", "Plusieurs finitions disponibles avec clés.", "Quincaillerie"],
  ["masses", "Masses à long manche", "Adaptées aux gros travaux de construction.", "Outillage"],
  ["electrodes", "Électrodes de soudure", "Référence E308L-16 pour le travail inox.", "Outillage"],
  ["seau", "Seau de maçon", "Seau noir résistant avec anse métallique.", "Outillage"],
  ["brosses", "Brosses à badigeon", "Manche en bois et fibres naturelles.", "Peintures"],
  ["comptoir", "Quincaillerie générale", "Cadenas, colles, disques abrasifs et plus.", "Quincaillerie"],
];

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function renderProducts(containerId, category = "Tous", limit = products.length) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const visible = products
    .filter((product) => category === "Tous" || product[3] === category)
    .slice(0, limit);

  container.innerHTML = visible
    .map(
      (product) => `
        <article class="product-card">
          <div class="product-image">
            <img src="img/${product[0]}.jpg" alt="${product[1]}" loading="lazy">
          </div>
          <div class="product-body">
            <span class="product-category">${product[3]}</span>
            <h3>${product[1]}</h3>
            <p>${product[2]}</p>
            <div class="product-actions">
              <a class="btn btn-whatsapp" href="${whatsappLink(`Bonjour Brico-Point, je souhaite obtenir le prix de : ${product[1]}.`)}" target="_blank" rel="noopener">Commander</a>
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
