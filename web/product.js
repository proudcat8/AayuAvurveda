/* Product page. */
"use strict";

(function () {
  const detail = document.getElementById("productDetail");
  const breadcrumb = document.getElementById("breadcrumb");
  const relatedSection = document.getElementById("relatedSection");
  const relatedGrid = document.getElementById("relatedGrid");
  const params = new URLSearchParams(window.location.search);
  const id = params.get("p") || params.get("id") || "";
  let quantity = 1;

  const icons = {
    truck: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c4 2.8 6 6 6 9a6 6 0 0 1-12 0c0-3 2-6.2 6-9Z"/><path d="M12 9v8"/></svg>',
    box: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 8 8-4 8 4-8 4-8-4Z"/><path d="M4 8v8l8 4 8-4V8"/><path d="M12 12v8"/></svg>'
  };

  function setMeta(selector, value) {
    const node = document.querySelector(selector);
    if (node) node.setAttribute("content", value);
  }

  function renderMissing() {
    if (breadcrumb) {
      breadcrumb.innerHTML = '<a href="index.html">Home</a><span>/</span><a href="shop.html">Apothecary</a><span>/</span><span>Not found</span>';
    }
    if (detail) {
      detail.innerHTML = `
        <div class="checkout-empty">
          <span class="cart-empty-mark" aria-hidden="true">🌿</span>
          <h1>This ritual has moved.</h1>
          <p>We couldn’t find that product. It may have sold out or been renamed. The rest of the shelf is still here.</p>
          <a class="btn btn-primary" href="shop.html">Browse the apothecary</a>
        </div>`;
    }
    document.title = "Product not found — Aayu Avurveda";
  }

  function stockMarkup(product) {
    const stock = Number(product.stock) || 0;
    const low = Number(window.Aayu.settings.lowStockThreshold) || 10;
    if (stock <= 0) return '<span class="stock-line is-out">Sold out · more being made</span>';
    if (stock <= low) return `<span class="stock-line is-low">Only ${stock} left in this batch</span>`;
    return '<span class="stock-line">In stock · ships in 2–4 working days</span>';
  }

  function renderProduct(product) {
    const escape = window.Aayu.escapeHtml;
    const money = window.Aayu.money;
    const stock = Number(product.stock) || 0;
    const maxQty = Math.min(stock > 0 ? stock : 0, 10);
    const compare = Number(product.compareAt) || 0;
    const saving = compare > product.price ? Math.round((1 - product.price / compare) * 100) : 0;
    const benefits = Array.isArray(product.benefits) ? product.benefits : [];
    const freeThreshold = Number(window.Aayu.settings.freeShippingThreshold) || 0;

    if (breadcrumb) {
      breadcrumb.innerHTML = `
        <a href="index.html">Home</a><span>/</span>
        <a href="shop.html">Apothecary</a><span>/</span>
        <a href="shop.html?category=${encodeURIComponent(product.category || "")}">${escape(product.category || "Shop")}</a><span>/</span>
        <span aria-current="page">${escape(product.name)}</span>`;
    }

    if (detail) {
      detail.innerHTML = `
        <div class="product-detail">
          <div class="product-gallery">
            <div class="product-gallery-frame">
              <img src="${escape(product.image)}" alt="${escape(product.name)} — ${escape(product.size || "")}" width="800" height="800" />
              ${product.badge ? `<span class="product-gallery-flag">${escape(product.badge)}</span>` : ""}
            </div>
            <div class="product-gallery-note">
              <span><span class="dot"></span> Small batch · made in India</span>
              <span>${escape(product.size || "")}</span>
            </div>
          </div>

          <div class="product-panel">
            <p class="store-kicker">${escape(product.category || "The apothecary")}</p>
            <h1>${escape(product.name)}</h1>
            <p class="product-sub">${escape(product.short || "")}</p>

            <div class="product-price-row">
              <span class="price-now">${money(product.price)}</span>
              ${compare > product.price ? `<s class="price-was">${money(compare)}</s><span class="price-save">Save ${saving}%</span>` : ""}
              <span class="tax">Inclusive of all taxes · shipping calculated at checkout</span>
            </div>

            <p class="product-size-line"><span><strong>Size</strong> ${escape(product.size || "—")}</span><span><strong>Category</strong> ${escape(product.category || "Apothecary")}</span></p>
            ${stockMarkup(product)}

            <div class="product-buy-row">
              <div class="qty-stepper" aria-label="Choose quantity">
                <button type="button" id="qtyMinus" aria-label="Decrease quantity"${maxQty <= 1 ? " disabled" : ""}>−</button>
                <span id="qtyValue" aria-live="polite">1</span>
                <button type="button" id="qtyPlus" aria-label="Increase quantity"${maxQty <= 1 ? " disabled" : ""}>+</button>
              </div>
              <button class="btn btn-primary" type="button" id="productAdd" data-add="${escape(product.id)}" data-qty="1"${stock <= 0 ? " disabled" : ""}>
                ${stock <= 0 ? "Sold out" : `Add to basket · ${money(product.price)}`}
              </button>
            </div>

            <ul class="product-assurance">
              <li>${icons.truck}<span>${freeThreshold > 0 ? `Free shipping on orders over ${money(freeThreshold)}. ` : ""}Dispatched from India in 1–2 working days.</span></li>
              <li>${icons.leaf}<span>Named, plant-first ingredients. No synthetic fragrance or colour.</span></li>
              <li>${icons.box}<span>Packed by hand in recyclable glass, kraft and paper.</span></li>
            </ul>

            <div class="product-accordions">
              <details class="product-accordion" open>
                <summary>The full story</summary>
                <div class="accordion-body"><p>${escape(product.description || product.short || "")}</p></div>
              </details>
              ${benefits.length ? `
              <details class="product-accordion">
                <summary>Why it earns its place</summary>
                <div class="accordion-body"><ul>${benefits.map((benefit) => `<li>${escape(benefit)}</li>`).join("")}</ul></div>
              </details>` : ""}
              <details class="product-accordion">
                <summary>Ingredients</summary>
                <div class="accordion-body"><p>${escape(product.ingredients || "Full ingredients are listed on the pack.")}</p></div>
              </details>
              <details class="product-accordion">
                <summary>How to use</summary>
                <div class="accordion-body"><p>${escape(product.usage || "")}</p></div>
              </details>
              <details class="product-accordion">
                <summary>Good to know</summary>
                <div class="accordion-body"><p>${escape(product.safety || "Consult a qualified practitioner before using herbs medicinally.")}</p></div>
              </details>
            </div>

            <p class="product-safety"><span aria-hidden="true">🌿</span><span>Traditional wellness, not medicine. This product is not intended to diagnose, treat or cure any condition. Please consult a qualified practitioner if you are pregnant, breastfeeding or taking medication.</span></p>
          </div>
        </div>`;

      const minus = document.getElementById("qtyMinus");
      const plus = document.getElementById("qtyPlus");
      const value = document.getElementById("qtyValue");
      const add = document.getElementById("productAdd");
      const update = () => {
        quantity = Math.max(1, Math.min(maxQty || 1, quantity));
        if (value) value.textContent = String(quantity);
        if (add) {
          add.dataset.qty = String(quantity);
          if (stock > 0) add.textContent = `Add to basket · ${money(product.price * quantity)}`;
        }
        if (minus) minus.disabled = quantity <= 1;
        if (plus) plus.disabled = quantity >= maxQty;
      };
      if (minus) minus.addEventListener("click", () => { quantity -= 1; update(); });
      if (plus) plus.addEventListener("click", () => { quantity += 1; update(); });
      update();
    }

    document.title = `${product.name} — Aayu Avurveda`;
    const description = (product.short || product.description || "").slice(0, 158);
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', `${product.name} — Aayu Avurveda`);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:image"]', new URL(product.image, window.location.href).href);
    setMeta('meta[property="og:url"]', window.location.href);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = window.location.href;

    const schema = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      image: [new URL(product.image, window.location.href).href],
      description: product.description || product.short || "",
      sku: product.id,
      category: product.category || "Ayurvedic wellness",
      brand: { "@type": "Brand", name: "Aayu Avurveda" },
      offers: {
        "@type": "Offer",
        url: window.location.href,
        priceCurrency: "INR",
        price: String(product.price),
        availability: stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
        itemCondition: "https://schema.org/NewCondition",
        seller: { "@type": "Organization", name: "Aayu Avurveda" }
      }
    };
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    const related = window.Aayu.products
      .filter((candidate) => candidate.id !== product.id)
      .sort((a, b) => {
        const scoreA = (a.category === product.category ? 2 : 0) + (a.featured ? 1 : 0);
        const scoreB = (b.category === product.category ? 2 : 0) + (b.featured ? 1 : 0);
        return scoreB - scoreA;
      })
      .slice(0, 3);
    if (related.length && relatedSection && relatedGrid) {
      relatedSection.hidden = false;
      relatedGrid.innerHTML = related.map((item) => window.Aayu.productCard(item)).join("");
    }
  }

  window.Aayu.ready.then(() => {
    const product = id ? window.Aayu.productById(id) : null;
    if (!product) {
      renderMissing();
      return;
    }
    renderProduct(product);
  });
})();
