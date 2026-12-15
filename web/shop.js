/* Shop page: filtering, search and sorting. */
"use strict";

(function () {
  const grid = document.getElementById("shopGrid");
  const filtersHost = document.getElementById("shopFilters");
  const searchInput = document.getElementById("shopSearch");
  const sortSelect = document.getElementById("shopSort");
  const countNode = document.getElementById("shopCount");
  const emptyState = document.getElementById("shopEmpty");
  const resetButton = document.getElementById("shopReset");
  const emptyReset = document.getElementById("emptyReset");

  const params = new URLSearchParams(window.location.search);
  const state = {
    category: params.get("category") || "All",
    query: params.get("q") || "",
    sort: params.get("sort") || "featured"
  };
  let products = [];
  let categories = ["All"];

  function currentProducts() {
    const query = state.query.trim().toLowerCase();
    let list = products.filter((product) => {
      const inCategory = state.category === "All" || product.category === state.category;
      if (!inCategory) return false;
      if (!query) return true;
      const haystack = [
        product.name,
        product.category,
        product.short,
        product.description,
        product.tags,
        product.ingredients
      ].join(" ").toLowerCase();
      return haystack.includes(query);
    });

    switch (state.sort) {
      case "price-asc":
        list = list.slice().sort((a, b) => Number(a.price) - Number(b.price));
        break;
      case "price-desc":
        list = list.slice().sort((a, b) => Number(b.price) - Number(a.price));
        break;
      case "name":
        list = list.slice().sort((a, b) => String(a.name).localeCompare(String(b.name)));
        break;
      default:
        list = list.slice().sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }
    return list;
  }

  function syncUrl() {
    const next = new URLSearchParams();
    if (state.category !== "All") next.set("category", state.category);
    if (state.query.trim()) next.set("q", state.query.trim());
    if (state.sort !== "featured") next.set("sort", state.sort);
    const query = next.toString();
    window.history.replaceState(null, "", window.location.pathname + (query ? "?" + query : ""));
  }

  function renderFilters() {
    if (!filtersHost) return;
    filtersHost.innerHTML = categories.map((category) => `
      <button class="pill${category === state.category ? " is-active" : ""}" type="button"
        data-category="${window.Aayu.escapeHtml(category)}" aria-pressed="${category === state.category}">
        ${window.Aayu.escapeHtml(category)}
      </button>`).join("");
  }

  function render() {
    if (!grid) return;
    const list = currentProducts();
    const filtered = state.category !== "All" || state.query.trim();

    grid.innerHTML = list.map((product, index) => window.Aayu.productCard(product, { eager: index < 3 })).join("");
    if (emptyState) emptyState.hidden = list.length > 0;
    if (grid) grid.hidden = list.length === 0;
    if (resetButton) resetButton.hidden = !filtered;
    if (countNode) {
      const suffix = state.category !== "All" ? ` in ${state.category}` : "";
      countNode.textContent = list.length === 0
        ? `No formulas${suffix}`
        : `${list.length} ${list.length === 1 ? "formula" : "formulas"}${suffix}${state.query.trim() ? ` matching “${state.query.trim()}”` : ""}`;
    }
    syncUrl();
  }

  function bind() {
    if (filtersHost) {
      filtersHost.addEventListener("click", (event) => {
        const button = event.target.closest("[data-category]");
        if (!button) return;
        state.category = button.dataset.category;
        renderFilters();
        render();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.query = searchInput.value;
        render();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        state.sort = sortSelect.value;
        render();
      });
    }

    const reset = () => {
      state.category = "All";
      state.query = "";
      state.sort = "featured";
      if (searchInput) searchInput.value = "";
      if (sortSelect) sortSelect.value = "featured";
      renderFilters();
      render();
    };
    if (resetButton) resetButton.addEventListener("click", reset);
    if (emptyReset) emptyReset.addEventListener("click", reset);
  }

  function addItemListSchema(list) {
    const schema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: list.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: new URL("product.html?p=" + encodeURIComponent(product.id), window.location.href).href,
        name: product.name
      }))
    };
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  window.Aayu.ready.then(() => {
    products = window.Aayu.products;
    if (!products.length) {
      if (countNode) countNode.textContent = "The shelf is unavailable";
      if (emptyState) {
        emptyState.hidden = false;
        emptyState.querySelector("h2").textContent = "The shelf is resting.";
        emptyState.querySelector("p").textContent = "We could not load the catalogue. Please refresh in a moment.";
      }
      return;
    }
    categories = ["All", ...new Set(products.map((product) => product.category).filter(Boolean))];
    if (!categories.includes(state.category)) state.category = "All";
    if (!["featured", "price-asc", "price-desc", "name"].includes(state.sort)) state.sort = "featured";
    if (searchInput) searchInput.value = state.query;
    if (sortSelect) sortSelect.value = state.sort;
    renderFilters();
    render();
    bind();
    addItemListSchema(currentProducts());
  });
})();
