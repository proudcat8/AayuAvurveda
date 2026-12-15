/* Home page: featured shelf and the three-part ritual. */
"use strict";

(function () {
  const featuredHost = document.getElementById("featuredGrid");
  const ritualHost = document.getElementById("ritualSteps");

  function renderFeatured() {
    const products = window.Aayu.products;
    if (!featuredHost) return;
    if (!products.length) {
      featuredHost.innerHTML = `<p class="lede">The catalogue is resting. Please refresh, or <a class="store-link" href="shop.html">visit the shop</a>.</p>`;
      return;
    }
    const featured = products.filter((product) => product.featured);
    const shelf = (featured.length >= 4 ? featured : [...featured, ...products.filter((product) => !product.featured)]).slice(0, 4);
    featuredHost.innerHTML = shelf.map((product, index) => window.Aayu.productCard(product, { eager: index === 0 })).join("");
  }

  const ritual = [
    {
      id: "tulsi-drops",
      title: "The first drop",
      time: "Morning",
      copy: "Before the phone, before the kettle. Two drops of tulsi in warm water — a small, peppery pause to begin."
    },
    {
      id: "fennel-tea",
      title: "The after-meal cup",
      time: "Midday",
      copy: "Fennel, cardamom and ginger steeped for five minutes. A quiet signal to the body that lunch is complete."
    },
    {
      id: "brahmi-hair-oil",
      title: "The warm oil",
      time: "Evening",
      copy: "Brahmi oil warmed between the palms, worked into the scalp. Ten unhurried minutes, once a week, before washing."
    }
  ];

  function renderRitual() {
    if (!ritualHost) return;
    ritualHost.innerHTML = ritual.map((step, index) => {
      const product = window.Aayu.productById(step.id);
      const image = product
        ? `<a href="product.html?p=${encodeURIComponent(product.id)}" aria-label="${window.Aayu.escapeHtml(product.name)}"><img src="${window.Aayu.escapeHtml(window.Aayu.root + product.image)}" alt="" width="88" height="88" loading="lazy" /></a>`
        : "";
      const link = product
        ? `<a class="ritual-product" href="product.html?p=${encodeURIComponent(product.id)}">${window.Aayu.escapeHtml(product.name)} · ${window.Aayu.money(product.price)} <span aria-hidden="true">→</span></a>`
        : "";
      return `
        <article class="ritual-step">
          <span class="ritual-num">${String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3>${window.Aayu.escapeHtml(step.title)}</h3>
            <p>${window.Aayu.escapeHtml(step.copy)}</p>
            ${link}
          </div>
          ${image}
        </article>`;
    }).join("");
  }

  function renderHeroNote() {
    const note = document.querySelector("[data-hero-note]");
    if (!note) return;
    const product = window.Aayu.productById("tulsi-drops") || window.Aayu.products[0];
    if (!product) return;
    note.href = "product.html?p=" + encodeURIComponent(product.id);
    const image = note.querySelector("[data-hero-image]");
    if (image) {
      image.src = window.Aayu.root + product.image;
      image.alt = "";
    }
    const name = note.querySelector("[data-hero-name]");
    if (name) name.textContent = product.name;
    const price = note.querySelector("[data-hero-price]");
    if (price) price.textContent = window.Aayu.money(product.price) + (product.size ? " · " + product.size : "");
  }

  window.Aayu.ready.then(() => {
    renderFeatured();
    renderRitual();
    renderHeroNote();
    const count = window.Aayu.products.length;
    document.querySelectorAll("[data-product-count]").forEach((node) => {
      node.textContent = String(count);
    });
  });
})();
