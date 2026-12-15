/* ============================================================
   Aayu Avurveda — storefront core
   Catalog loading, cart, shipping, UPI and shared shell.
   No build step, no framework, no backend.
   ============================================================ */

"use strict";

(function () {
  const root = document.body.dataset.root || "";
  const DATA_URL = root + "data/shop.json";
  const CART_KEY = "aayuCartV2";
  const CUSTOMER_KEY = "aayuCustomerV1";
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];

  const escapeHtml = (value) =>
    String(value == null ? "" : value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char]));

  const money = (value) => {
    const amount = Number(value) || 0;
    return "₹" + amount.toLocaleString("en-IN", { maximumFractionDigits: 0 });
  };

  let catalog = {
    version: 1,
    updatedAt: "",
    settings: {},
    products: []
  };
  let cart = readCart();
  let lastFocus = null;
  let resolveReady;
  const ready = new Promise((resolve) => { resolveReady = resolve; });

  function readCart() {
    try {
      const parsed = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      return Array.isArray(parsed)
        ? parsed.filter((item) => item && typeof item.id === "string" && Number(item.qty) > 0)
            .map((item) => ({ id: item.id, qty: Math.min(99, Math.floor(Number(item.qty))) }))
        : [];
    } catch (error) {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      /* storage can be unavailable in private modes */
    }
  }

  function productById(id) {
    return catalog.products.find((product) => product.id === id) || null;
  }

  function cleanCart() {
    const before = JSON.stringify(cart);
    cart = cart.filter((item) => {
      const product = productById(item.id);
      if (!product) return false;
      const stock = Number(product.stock) || 0;
      if (stock <= 0) return false;
      item.qty = Math.min(item.qty, stock);
      return item.qty > 0;
    });
    if (before !== JSON.stringify(cart)) saveCart();
  }

  function cartCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function cartSubtotal() {
    return cart.reduce((sum, item) => {
      const product = productById(item.id);
      return sum + (product ? Number(product.price) * item.qty : 0);
    }, 0);
  }

  function cartWeight() {
    const packaging = Number(catalog.settings.packagingWeight) || 0;
    if (!cart.length) return 0;
    return cart.reduce((sum, item) => {
      const product = productById(item.id);
      return sum + (product ? (Number(product.weight) || 0) * item.qty : 0);
    }, packaging);
  }

  function addToCart(id, qty = 1) {
    const product = productById(id);
    if (!product) return false;
    if (Number(product.stock) === 0) {
      toast("This one is currently sold out.");
      return false;
    }
    const item = cart.find((entry) => entry.id === id);
    const current = item ? item.qty : 0;
    const stock = Number(product.stock) > 0 ? Number(product.stock) : 99;
    const next = Math.min(stock, current + Math.max(1, Math.floor(Number(qty) || 1)));
    if (item) item.qty = next;
    else cart.push({ id, qty: next });
    saveCart();
    renderCart();
    bumpCartCount();
    openDrawer();
    return true;
  }

  function setQty(id, qty) {
    const item = cart.find((entry) => entry.id === id);
    if (!item) return;
    const product = productById(id);
    const stock = product ? Number(product.stock) || 0 : 0;
    if (!stock) {
      cart = cart.filter((entry) => entry.id !== id);
      saveCart();
      renderCart();
      updateCartCount();
      return;
    }
    const next = Math.max(0, Math.min(stock, 99, Math.floor(Number(qty) || 0)));
    if (next === 0) cart = cart.filter((entry) => entry.id !== id);
    else item.qty = next;
    saveCart();
    renderCart();
    updateCartCount();
  }

  function removeFromCart(id) {
    cart = cart.filter((item) => item.id !== id);
    saveCart();
    renderCart();
    updateCartCount();
  }

  function cartItemsDetailed() {
    return cart.map((item) => {
      const product = productById(item.id);
      return product ? { product, qty: item.qty, lineTotal: product.price * item.qty } : null;
    }).filter(Boolean);
  }

  function shippingFor(state, subtotal = cartSubtotal()) {
    const settings = catalog.settings || {};
    const threshold = Number(settings.freeShippingThreshold) || 0;
    const zones = Array.isArray(settings.shippingZones) ? settings.shippingZones : [];
    const zone = zones.find((candidate) => (candidate.states || []).includes(state));
    if (!zone) {
      return {
        zone: null,
        cost: 0,
        free: false,
        estimated: false,
        label: "Select your state",
        eta: "Delivery estimate at checkout"
      };
    }
    if (threshold > 0 && subtotal >= threshold) {
      return {
        zone,
        cost: 0,
        free: true,
        estimated: true,
        label: "Free",
        eta: `${zone.minDays || 2}–${zone.maxDays || 6} working days`
      };
    }
    const base = Number(zone.base) || 0;
    const per500 = Number(zone.per500) || 0;
    const weight = cartWeight();
    const extraUnits = Math.max(0, Math.ceil((weight - 500) / 500));
    const cost = base + extraUnits * per500;
    return {
      zone,
      cost,
      free: false,
      estimated: true,
      label: money(cost),
      eta: `${zone.minDays || 2}–${zone.maxDays || 6} working days`
    };
  }

  function freeShippingRemaining() {
    const threshold = Number(catalog.settings.freeShippingThreshold) || 0;
    if (!threshold) return 0;
    return Math.max(0, threshold - cartSubtotal());
  }

  function updateCartCount() {
    const count = cartCount();
    $$("[data-cart-count]").forEach((node) => {
      node.textContent = String(count);
      node.classList.toggle("has-items", count > 0);
      node.setAttribute("aria-label", count === 1 ? "1 item in basket" : `${count} items in basket`);
    });
    $$("[data-cart-count-text]").forEach((node) => {
      node.textContent = count === 1 ? "1 item" : `${count} items`;
    });
  }

  function bumpCartCount() {
    $$(".cart-badge").forEach((badge) => {
      badge.classList.remove("is-bumping");
      void badge.offsetWidth;
      badge.classList.add("is-bumping");
    });
  }

  function renderCart() {
    const itemsHost = $("#cartItems");
    const footHost = $("#cartFoot");
    const shipHost = $("#cartShip");
    if (!itemsHost) return;
    const items = cartItemsDetailed();
    updateCartCount();

    if (shipHost) {
      if (!items.length) {
        shipHost.hidden = true;
      } else {
        shipHost.hidden = false;
        const remaining = freeShippingRemaining();
        const threshold = Number(catalog.settings.freeShippingThreshold) || 0;
        const progress = threshold > 0 ? Math.min(100, Math.round((cartSubtotal() / threshold) * 100)) : 100;
        shipHost.innerHTML = remaining > 0
          ? `<p>You’re <strong>${money(remaining)}</strong> away from free shipping.</p><div class="ship-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress}" aria-label="Free shipping progress"><span style="width:${progress}%"></span></div>`
          : `<p class="ship-unlocked"><span aria-hidden="true">✦</span> Free shipping unlocked.</p>`;
      }
    }

    if (!items.length) {
      itemsHost.innerHTML = `
        <div class="cart-empty">
          <span class="cart-empty-mark" aria-hidden="true">🌿</span>
          <h3>Your basket is quiet.</h3>
          <p>Begin with a ritual your body will look forward to.</p>
          <a class="btn btn-primary btn-sm" href="${root}shop.html">Shop the apothecary</a>
        </div>`;
      if (footHost) footHost.innerHTML = "";
      return;
    }

    itemsHost.innerHTML = items.map(({ product, qty, lineTotal }) => `
      <article class="cart-item">
        <a class="cart-item-media" href="${root}product.html?p=${encodeURIComponent(product.id)}">
          <img src="${escapeHtml(root + product.image)}" alt="" width="96" height="96" loading="lazy" />
        </a>
        <div class="cart-item-main">
          <div class="cart-item-head">
            <div>
              <h3><a href="${root}product.html?p=${encodeURIComponent(product.id)}">${escapeHtml(product.name)}</a></h3>
              <p>${escapeHtml(product.size || "")}${product.size ? " · " : ""}${money(product.price)}</p>
            </div>
            <button class="cart-remove" type="button" data-cart-remove="${escapeHtml(product.id)}" aria-label="Remove ${escapeHtml(product.name)}">×</button>
          </div>
          <div class="cart-item-foot">
            <div class="qty-stepper" aria-label="Quantity for ${escapeHtml(product.name)}">
              <button type="button" data-cart-dec="${escapeHtml(product.id)}" aria-label="Decrease quantity">−</button>
              <span aria-live="polite">${qty}</span>
              <button type="button" data-cart-inc="${escapeHtml(product.id)}" aria-label="Increase quantity"${qty >= (Number(product.stock) || 0) ? " disabled" : ""}>+</button>
            </div>
            <strong>${money(lineTotal)}</strong>
          </div>
        </div>
      </article>`).join("");

    if (footHost) {
      footHost.innerHTML = `
        <div class="cart-subtotal"><span>Subtotal</span><strong>${money(cartSubtotal())}</strong></div>
        <p class="cart-fineprint">Shipping is calculated at checkout. Taxes included.</p>
        <a class="btn btn-primary btn-block" href="${root}checkout.html">Continue to checkout <span aria-hidden="true">→</span></a>
        <button class="cart-continue" type="button" data-close-cart>Keep browsing</button>`;
    }
  }

  function bindDrawer() {
    const drawer = $("#cartDrawer");
    const scrim = $("#drawerScrim");
    if (!drawer || !scrim) return;

    drawer.addEventListener("click", (event) => {
      const remove = event.target.closest("[data-cart-remove]");
      const inc = event.target.closest("[data-cart-inc]");
      const dec = event.target.closest("[data-cart-dec]");
      const close = event.target.closest("[data-close-cart]");
      if (remove) removeFromCart(remove.dataset.cartRemove);
      if (inc) {
        const item = cart.find((entry) => entry.id === inc.dataset.cartInc);
        if (item) setQty(item.id, item.qty + 1);
      }
      if (dec) {
        const item = cart.find((entry) => entry.id === dec.dataset.cartDec);
        if (item) setQty(item.id, item.qty - 1);
      }
      if (close) closeDrawer();
    });
    scrim.addEventListener("click", closeDrawer);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
        return;
      }
      if (event.key === "Tab" && drawer.classList.contains("is-open")) {
        const focusable = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', drawer)
          .filter((node) => node.offsetParent !== null);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  function openDrawer() {
    const drawer = $("#cartDrawer");
    const scrim = $("#drawerScrim");
    if (!drawer || !scrim) return;
    lastFocus = document.activeElement;
    renderCart();
    drawer.classList.add("is-open");
    scrim.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
    const close = $("[data-close-cart]", drawer);
    if (close) window.setTimeout(() => close.focus(), 80);
  }

  function closeDrawer() {
    const drawer = $("#cartDrawer");
    const scrim = $("#drawerScrim");
    if (!drawer || !scrim) return;
    drawer.classList.remove("is-open");
    scrim.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  function injectDrawer() {
    if ($("#cartDrawer")) return;
    const wrapper = document.createElement("div");
    wrapper.innerHTML = `
      <div class="drawer-scrim" id="drawerScrim"></div>
      <aside class="cart-drawer" id="cartDrawer" role="dialog" aria-modal="true" aria-labelledby="cartTitle" aria-hidden="true">
        <div class="cart-head">
          <div>
            <p class="eyebrow">Your selection</p>
            <h2 id="cartTitle">The basket <span data-cart-count-text class="cart-head-count">0 items</span></h2>
          </div>
          <button class="drawer-close" type="button" data-close-cart aria-label="Close basket">×</button>
        </div>
        <div class="cart-ship" id="cartShip" hidden></div>
        <div class="cart-items" id="cartItems"></div>
        <div class="cart-foot" id="cartFoot"></div>
      </aside>
      <div class="toast-host" id="toastHost" aria-live="polite" aria-atomic="true"></div>`;
    while (wrapper.firstElementChild) document.body.appendChild(wrapper.firstElementChild);
    bindDrawer();
    renderCart();
  }

  function toast(message) {
    let host = $("#toastHost");
    if (!host) {
      host = document.createElement("div");
      host.id = "toastHost";
      host.className = "toast-host";
      host.setAttribute("aria-live", "polite");
      document.body.appendChild(host);
    }
    const note = document.createElement("div");
    note.className = "toast";
    note.textContent = message;
    host.appendChild(note);
    window.setTimeout(() => {
      note.classList.add("is-leaving");
      window.setTimeout(() => note.remove(), 300);
    }, 2600);
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const toggle = $("#themeToggle");
    if (toggle) {
      toggle.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
      toggle.title = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0d1711" : "#143C2B");
  }

  function bindShell() {
    const toggle = $("#themeToggle");
    if (toggle) {
      applyTheme(document.documentElement.dataset.theme || "light");
      toggle.addEventListener("click", () => {
        const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(next);
        try { localStorage.setItem("aayuTheme", next); } catch (error) { /* no-op */ }
      });
    }

    const menuToggle = $("#menuToggle");
    const nav = $("#primaryNav");
    const closeMenu = () => {
      if (!menuToggle || !nav) return;
      nav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open menu");
    };
    if (menuToggle && nav) {
      menuToggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("is-open");
        document.body.classList.toggle("menu-open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      });
      $$("a", nav).forEach((link) => link.addEventListener("click", closeMenu));
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu();
      });
    }

    $$("[data-open-cart]").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.preventDefault();
        openDrawer();
      });
    });

    const header = $("#siteHeader");
    if (header) {
      const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 12);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());

    injectDrawer();
    updateCartCount();
  }

  function renderAnnouncement() {
    const node = $("#announcementText");
    if (!node) return;
    const text = catalog.settings && catalog.settings.announcement;
    if (text) node.textContent = text;
    const free = Number(catalog.settings.freeShippingThreshold);
    $$("[data-free-shipping]").forEach((item) => {
      if (free > 0) item.textContent = `Free shipping over ${money(free)}`;
    });
  }

  async function loadCatalog() {
    try {
      const response = await fetch(DATA_URL, { cache: "no-store" });
      if (!response.ok) throw new Error("Catalog unavailable (" + response.status + ")");
      const parsed = await response.json();
      if (!parsed || !Array.isArray(parsed.products)) throw new Error("Catalog format is invalid");
      catalog = {
        version: parsed.version || 1,
        updatedAt: parsed.updatedAt || "",
        settings: parsed.settings || {},
        products: parsed.products
      };
      cleanCart();
      renderAnnouncement();
      renderCart();
      updateCartCount();
      document.dispatchEvent(new CustomEvent("aayu:catalog", { detail: catalog }));
    } catch (error) {
      console.error("[Aayu] Could not load the catalog.", error);
      const node = $("#announcementText");
      if (node) node.textContent = "The apothecary catalogue could not be loaded. Please refresh.";
      document.dispatchEvent(new CustomEvent("aayu:catalog-error", { detail: error }));
    } finally {
      resolveReady(catalog);
    }
  }

  function productCard(product, options = {}) {
    const soldOut = Number(product.stock) === 0;
    const low = Number(product.stock) > 0 && Number(product.stock) <= (Number(catalog.settings.lowStockThreshold) || 10);
    const flag = product.badge || (soldOut ? "Sold out" : low ? "Almost gone" : "");
    const flagClass = soldOut ? " is-soldout" : low ? " is-low" : "";
    return `
      <article class="product-card${options.compact ? " is-compact" : ""}" data-product="${escapeHtml(product.id)}">
        <a class="product-media" href="${root}product.html?p=${encodeURIComponent(product.id)}" aria-label="${escapeHtml(product.name)}">
          <img src="${escapeHtml(root + product.image)}" alt="${escapeHtml(product.name)}" width="640" height="640" loading="${options.eager ? "eager" : "lazy"}" />
          ${flag ? `<span class="product-flag${flagClass}">${escapeHtml(flag)}</span>` : ""}
          <span class="product-media-view">View ritual <span aria-hidden="true">→</span></span>
        </a>
        <div class="product-info">
          <p class="product-meta">${escapeHtml(product.category || "Apothecary")} <span aria-hidden="true">·</span> ${escapeHtml(product.size || "")}</p>
          <div class="product-title-row">
            <h3><a href="${root}product.html?p=${encodeURIComponent(product.id)}">${escapeHtml(product.name)}</a></h3>
            <div class="product-price">
              <strong>${money(product.price)}</strong>
              ${product.compareAt && Number(product.compareAt) > Number(product.price) ? `<s>${money(product.compareAt)}</s>` : ""}
            </div>
          </div>
          <p class="product-blurb">${escapeHtml(product.short || "")}</p>
          <button class="product-add" type="button" data-add="${escapeHtml(product.id)}" ${soldOut ? "disabled" : ""}>
            <span>${soldOut ? "Sold out" : "Add to basket"}</span>
            <span class="product-add-icon" aria-hidden="true">+</span>
          </button>
        </div>
      </article>`;
  }

  function bindAddButtons() {
    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-add]");
      if (!button) return;
      event.preventDefault();
      addToCart(button.dataset.add, Number(button.dataset.qty) || 1);
    });
  }

  function createOrderRef() {
    const now = new Date();
    const ymd = String(now.getFullYear()).slice(2) + String(now.getMonth() + 1).padStart(2, "0") + String(now.getDate()).padStart(2, "0");
    const random = Math.random().toString(36).slice(2, 6).toUpperCase();
    const prefix = (catalog.settings.orderPrefix || "AAYU").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6) || "AAYU";
    return `${prefix}-${ymd}-${random}`;
  }

  function upiLink(amount, note, reference) {
    const settings = catalog.settings || {};
    const upiId = String(settings.upiId || "").trim();
    if (!upiId) return "";
    const payee = String(settings.upiName || settings.storeName || "Aayu Avurveda").trim();
    const params = [
      "pa=" + encodeURIComponent(upiId),
      "pn=" + encodeURIComponent(payee),
      "am=" + encodeURIComponent(String(Math.round(Number(amount) || 0))),
      "cu=INR",
      "tn=" + encodeURIComponent(String(note || "Aayu order").slice(0, 48))
    ];
    if (reference) params.push("tr=" + encodeURIComponent(String(reference).slice(0, 35)));
    return "upi://pay?" + params.join("&");
  }

  function qrSvg(text, label = "Payment QR code") {
    if (!text || typeof window.qrcode !== "function") return "";
    try {
      const qr = window.qrcode(0, "M");
      qr.addData(text);
      qr.make();
      return qr.createSvgTag(4, 2, label, label);
    } catch (error) {
      console.error("[Aayu] QR generation failed.", error);
      return "";
    }
  }

  function whatsappLink(message) {
    const raw = String((catalog.settings || {}).whatsapp || "").replace(/\D/g, "");
    if (!raw) return "";
    const number = raw.length === 10 ? "91" + raw : raw;
    return "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
  }

  function mailtoLink(subject, body) {
    const email = String((catalog.settings || {}).supportEmail || "").trim();
    if (!email) return "";
    return "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  function formatAddress(customer) {
    return [
      customer.address1,
      customer.address2,
      customer.city,
      customer.state,
      customer.pin
    ].filter(Boolean).join(", ");
  }

  function saveCustomer(customer) {
    try { localStorage.setItem(CUSTOMER_KEY, JSON.stringify(customer)); } catch (error) { /* no-op */ }
  }

  function readCustomer() {
    try { return JSON.parse(localStorage.getItem(CUSTOMER_KEY) || "{}") || {}; } catch (error) { return {}; }
  }

  function isPaymentConfigured() {
    return Boolean(String((catalog.settings || {}).upiId || "").trim());
  }

  window.Aayu = {
    ready,
    get catalog() { return catalog; },
    get products() { return catalog.products; },
    get settings() { return catalog.settings; },
    productById,
    cartItemsDetailed,
    cartCount,
    cartSubtotal,
    cartWeight,
    addToCart,
    setQty,
    removeFromCart,
    shippingFor,
    freeShippingRemaining,
    money,
    escapeHtml,
    qrSvg,
    upiLink,
    whatsappLink,
    mailtoLink,
    createOrderRef,
    formatAddress,
    saveCustomer,
    readCustomer,
    isPaymentConfigured,
    productCard,
    toast,
    openDrawer,
    closeDrawer,
    renderCart,
    updateCartCount,
    root,
    get assetRoot() { return root; }
  };

  /* Boot the shell immediately; catalog loads in parallel. */
  bindShell();
  bindAddButtons();
  loadCatalog();
})();
