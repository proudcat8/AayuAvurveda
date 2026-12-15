/* ============================================================
   Aayu Studio — hidden staff workspace
   Catalogue drafts, GitHub publishing, no server.
   ============================================================ */

"use strict";

(function () {
  const API = "https://api.github.com";
  const DATA_URL = "../data/shop.json";
  const DRAFT_KEY = "aayuAdminDraftV1";
  const CONN_KEY = "aayuGithubConfigV1";
  const TOKEN_KEY = "aayuGithubTokenV1";
  const SESSION_KEY = "aayuAdminSessionV1";
  const DEFAULT_HASH = "1f338b86c5265bda73a5db4c071bc66bd06b45761ab77937d2e2a7072b0ad5c4";
  const DEFAULT_CONN = { owner: "proudcat8", repo: "AayuAvurveda", branch: "main", basePath: "web" };

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];
  const escape = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
  const money = (value) => "₹" + (Number(value) || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 });
  const clone = (value) => JSON.parse(JSON.stringify(value));
  const slugify = (value) => String(value || "").toLowerCase().normalize("NFKD")
    .replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-").replace(/-+/g, "-").slice(0, 64);

  const VIEW_META = {
    overview: { kicker: "Studio", title: "Overview" },
    products: { kicker: "Catalogue", title: "Products" },
    store: { kicker: "Storefront", title: "Store settings" },
    publish: { kicker: "Publishing", title: "Publish" },
    guide: { kicker: "Handbook", title: "Staff guide" }
  };

  let live = null;
  let data = null;
  let dirty = false;
  let currentView = "overview";
  let editingId = null;
  let productQuery = "";
  let editorState = { imageData: "", image: "", fileBusy: false };
  let slugTouched = false;
  let connection = { ...DEFAULT_CONN, token: "" };
  let eventsBound = false;
  let publishBusy = false;

  const loginView = document.getElementById("loginView");
  const adminApp = document.getElementById("adminApp");
  const loginForm = document.getElementById("loginForm");
  const loginPassword = document.getElementById("loginPassword");
  const loginError = document.getElementById("loginError");
  const loginSubmit = document.getElementById("loginSubmit");
  const productModal = document.getElementById("productModal");
  const productForm = document.getElementById("productForm");

  /* ---------- Security helpers ---------- */

  async function sha256(text) {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error("This browser cannot hash the password. Please use a modern browser over HTTPS.");
    }
    const buffer = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  }

  function readSession() {
    try {
      const raw = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
      if (!raw || !raw.at) return false;
      if (Date.now() - raw.at > 12 * 60 * 60 * 1000) {
        sessionStorage.removeItem(SESSION_KEY);
        return false;
      }
      return true;
    } catch (error) {
      return false;
    }
  }

  function writeSession() {
    try { sessionStorage.setItem(SESSION_KEY, JSON.stringify({ at: Date.now() })); } catch (error) { /* no-op */ }
  }

  function clearSession() {
    try { sessionStorage.removeItem(SESSION_KEY); } catch (error) { /* no-op */ }
  }

  /* ---------- Boot ---------- */

  async function boot() {
    bindLogin();
    loginSubmit.disabled = true;
    loginSubmit.textContent = "Loading studio…";
    try {
      const response = await fetch(DATA_URL, { cache: "no-store" });
      if (!response.ok) throw new Error("HTTP " + response.status);
      live = await response.json();
      if (!live || !Array.isArray(live.products) || !live.settings) throw new Error("The catalogue file is not in the expected format.");
      loginSubmit.disabled = false;
      loginSubmit.textContent = "Unlock studio";
      if (readSession()) enterStudio();
    } catch (error) {
      console.error("[Aayu Studio]", error);
      loginError.hidden = false;
      loginError.textContent = "The studio could not load the catalogue. Check your connection and refresh. (" + error.message + ")";
      loginSubmit.disabled = true;
      loginSubmit.textContent = "Studio unavailable";
    }
  }

  function bindLogin() {
    if (!loginForm || loginForm.dataset.bound) return;
    loginForm.dataset.bound = "1";
    loginForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      loginError.hidden = true;
      const password = loginPassword.value;
      if (!password) return;
      loginSubmit.disabled = true;
      loginSubmit.textContent = "Checking…";
      try {
        const expected = String(live && live.settings && live.settings.adminPasswordHash || DEFAULT_HASH).toLowerCase();
        const actual = await sha256(password);
        await new Promise((resolve) => window.setTimeout(resolve, 260));
        if (actual !== expected) {
          loginError.hidden = false;
          loginError.textContent = "That password doesn’t match. Please try again.";
          loginPassword.select();
          return;
        }
        writeSession();
        enterStudio();
      } catch (error) {
        loginError.hidden = false;
        loginError.textContent = error.message || "Could not check the password.";
      } finally {
        loginSubmit.disabled = false;
        loginSubmit.textContent = "Unlock studio";
      }
    });
  }

  function enterStudio() {
    loginView.hidden = true;
    adminApp.hidden = false;
    loadDraft();
    loadConnection();
    if (!eventsBound) bindAdminEvents();
    renderAll();
    const hashView = window.location.hash.replace("#", "");
    setView(VIEW_META[hashView] ? hashView : "overview", { updateHash: false });
    document.title = "Aayu Studio — Staff";
  }

  function loadDraft() {
    let stored = null;
    try { stored = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null"); } catch (error) { stored = null; }
    if (stored && stored.data && stored.baseUpdatedAt === live.updatedAt) {
      data = stored.data;
      dirty = true;
      const banner = document.getElementById("draftBanner");
      if (banner) banner.hidden = false;
    } else {
      data = clone(live);
      dirty = false;
      if (stored) {
        try { localStorage.removeItem(DRAFT_KEY); } catch (error) { /* no-op */ }
        window.setTimeout(() => toast("A newer live catalogue was found, so an older draft was discarded."), 600);
      }
    }
    normalizeData();
  }

  function normalizeData() {
    if (!data.settings) data.settings = {};
    if (!Array.isArray(data.products)) data.products = [];
    if (!Array.isArray(data.settings.shippingZones)) data.settings.shippingZones = [];
    if (!Array.isArray(data.settings.donationPresets)) data.settings.donationPresets = [49, 99, 249];
    if (!data.settings.orderPrefix) data.settings.orderPrefix = "AAYU";
  }

  function loadConnection() {
    let stored = {};
    try { stored = JSON.parse(localStorage.getItem(CONN_KEY) || "{}") || {}; } catch (error) { stored = {}; }
    let token = "";
    try { token = localStorage.getItem(TOKEN_KEY) || ""; } catch (error) { token = ""; }
    connection = {
      owner: stored.owner || DEFAULT_CONN.owner,
      repo: stored.repo || DEFAULT_CONN.repo,
      branch: stored.branch || DEFAULT_CONN.branch,
      basePath: stored.basePath || DEFAULT_CONN.basePath,
      token
    };
  }

  function saveDraft() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({
        data,
        baseUpdatedAt: live.updatedAt,
        savedAt: new Date().toISOString()
      }));
    } catch (error) {
      toast("Draft could not be saved locally — browser storage may be full. Publish soon.", "error");
    }
  }

  function markDirty(options = {}) {
    dirty = true;
    saveDraft();
    updateChrome();
    if (!options.silent) { /* the UI has its own saved state */ }
  }

  function discardDraft() {
    if (!window.confirm("Discard all unsaved changes in this browser and reload the live catalogue?")) return;
    data = clone(live);
    normalizeData();
    dirty = false;
    try { localStorage.removeItem(DRAFT_KEY); } catch (error) { /* no-op */ }
    const banner = document.getElementById("draftBanner");
    if (banner) banner.hidden = true;
    updateChrome();
    renderAll();
    toast("Draft discarded. Live catalogue restored.");
  }

  /* ---------- Chrome / navigation ---------- */

  function updateChrome() {
    if (!data) return;
    const products = data.products || [];
    const draftPill = document.getElementById("draftPill");
    const unsavedDot = document.getElementById("unsavedDot");
    const statusDot = document.getElementById("sidebarStatusDot");
    const statusTitle = document.getElementById("sidebarStatusTitle");
    const statusSub = document.getElementById("sidebarStatusSub");
    const navCount = document.getElementById("navProductCount");
    if (navCount) navCount.textContent = String(products.length);
    if (draftPill) {
      draftPill.textContent = dirty ? "Unsaved draft" : "Published";
      draftPill.classList.toggle("is-draft", dirty);
    }
    if (unsavedDot) unsavedDot.hidden = !dirty;
    if (statusDot) {
      statusDot.classList.toggle("is-draft", dirty);
      statusDot.classList.toggle("is-live", !dirty);
    }
    if (statusTitle) statusTitle.textContent = dirty ? "Unsaved draft" : "All changes published";
    if (statusSub) {
      const upi = Boolean((data.settings.upiId || "").trim());
      statusSub.textContent = `${products.length} products · ${upi ? "UPI ready" : "UPI not set"}`;
    }
  }

  function setView(name, options = {}) {
    if (!VIEW_META[name]) name = "overview";
    currentView = name;
    $$(".admin-view").forEach((view) => view.classList.toggle("is-active", view.id === "view-" + name));
    $$(".admin-nav-item").forEach((item) => {
      const active = item.dataset.view === name;
      item.classList.toggle("is-active", active);
      if (active) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    });
    const meta = VIEW_META[name];
    const kicker = document.getElementById("topbarKicker");
    const title = document.getElementById("topbarTitle");
    if (kicker) kicker.textContent = meta.kicker;
    if (title) title.textContent = meta.title;
    if (options.updateHash !== false) {
      window.history.replaceState(null, "", "#" + name);
    }
    closeSidebar();
    updateChrome();
    if (name === "overview") renderOverview();
    if (name === "products") renderProductList();
    if (name === "store") renderSettings();
    if (name === "publish") renderPublish();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openSidebar() {
    document.getElementById("adminSidebar").classList.add("is-open");
    document.getElementById("adminScrim").classList.add("is-open");
  }

  function closeSidebar() {
    document.getElementById("adminSidebar").classList.remove("is-open");
    document.getElementById("adminScrim").classList.remove("is-open");
  }

  function lockStudio() {
    clearSession();
    window.location.href = "../admin/";
  }

  function bindAdminEvents() {
    eventsBound = true;
    adminApp.addEventListener("click", (event) => {
      const nav = event.target.closest("[data-view]");
      if (nav) {
        setView(nav.dataset.view);
        return;
      }
      const viewLink = event.target.closest("[data-view-link]");
      if (viewLink) {
        setView(viewLink.dataset.viewLink);
        return;
      }
      const add = event.target.closest("[data-add-product]");
      if (add) {
        openProductEditor(null);
        return;
      }
      const edit = event.target.closest("[data-edit]");
      if (edit) {
        openProductEditor(edit.dataset.edit);
        return;
      }
      const dup = event.target.closest("[data-duplicate]");
      if (dup) {
        duplicateProduct(dup.dataset.duplicate);
        return;
      }
      const remove = event.target.closest("[data-delete]");
      if (remove) {
        deleteProduct(remove.dataset.delete);
        return;
      }
      const close = event.target.closest("[data-close-modal]");
      if (close) closeProductEditor();
    });

    document.getElementById("sidebarOpen").addEventListener("click", openSidebar);
    document.getElementById("sidebarClose").addEventListener("click", closeSidebar);
    document.getElementById("adminScrim").addEventListener("click", closeSidebar);
    document.getElementById("sidebarLock").addEventListener("click", lockStudio);
    document.getElementById("quickLock").addEventListener("click", lockStudio);
    document.getElementById("topbarPublish").addEventListener("click", () => setView("publish"));
    document.getElementById("discardDraft").addEventListener("click", discardDraft);
    document.getElementById("saveSettings").addEventListener("click", saveSettingsFromForm);
    document.getElementById("testConnection").addEventListener("click", testConnection);
    document.getElementById("saveConnection").addEventListener("click", () => {
      const conn = connectionFromForm();
      if (!conn.owner || !conn.repo || !conn.branch) { toast("Fill in the repository owner, name and branch first.", "error"); return; }
      persistConnection(conn);
      setConnectionState("saved");
      toast("GitHub connection saved in this browser.");
    });
    document.getElementById("clearConnection").addEventListener("click", clearConnection);
    document.getElementById("publishNow").addEventListener("click", publishNow);

    const search = document.getElementById("productSearch");
    if (search) {
      search.addEventListener("input", () => {
        productQuery = search.value;
        renderProductList();
      });
    }

    const nameInput = document.getElementById("pName");
    if (nameInput) {
      nameInput.addEventListener("input", () => {
        if (!editingId && !slugTouched) {
          document.getElementById("pSlug").value = slugify(nameInput.value);
        }
        updateMiniPreview();
      });
    }
    const slugInput = document.getElementById("pSlug");
    if (slugInput) slugInput.addEventListener("input", () => { slugTouched = true; });
    ["pCategory", "pPrice"].forEach((id) => {
      const input = document.getElementById(id);
      if (input) input.addEventListener("input", updateMiniPreview);
    });

    const fileInput = document.getElementById("pImageFile");
    if (fileInput) fileInput.addEventListener("change", handleImageFile);
    const imagePath = document.getElementById("pImage");
    if (imagePath) {
      imagePath.addEventListener("input", () => {
        editorState.image = imagePath.value.trim();
        if (editorState.image) editorState.imageData = "";
        updateImagePreview();
      });
    }
    document.getElementById("removeImage").addEventListener("click", () => {
      editorState.image = "";
      editorState.imageData = "";
      const path = document.getElementById("pImage");
      const file = document.getElementById("pImageFile");
      if (path) path.value = "";
      if (file) file.value = "";
      updateImagePreview();
      updateMiniPreview();
    });

    productForm.addEventListener("submit", saveProductFromForm);
    document.getElementById("deleteProduct").addEventListener("click", () => {
      if (editingId) deleteProduct(editingId);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !productModal.hidden) closeProductEditor();
    });

    window.addEventListener("beforeunload", (event) => {
      if (dirty) {
        event.preventDefault();
        event.returnValue = "";
      }
    });

    window.addEventListener("hashchange", () => {
      if (!adminApp.hidden) {
        const view = window.location.hash.replace("#", "");
        if (VIEW_META[view] && view !== currentView) setView(view, { updateHash: false });
      }
    });
  }

  function renderAll() {
    updateChrome();
    renderOverview();
    renderProductList();
    renderSettings();
    renderPublish();
  }

  /* ---------- Overview ---------- */

  function renderOverview() {
    if (!data) return;
    const products = data.products;
    const settings = data.settings;
    const lowLimit = Number(settings.lowStockThreshold) || 10;
    const low = products.filter((product) => Number(product.stock) > 0 && Number(product.stock) <= lowLimit);
    const out = products.filter((product) => Number(product.stock) === 0);
    const featured = products.filter((product) => product.featured);
    const value = products.reduce((sum, product) => sum + Number(product.price) * Number(product.stock), 0);

    setText("statProducts", String(products.length));
    setText("statFeatured", String(featured.length));
    setText("statLow", String(low.length));
    setText("statOut", String(out.length));
    setText("statValue", money(value));
    setText("overviewSub", products.length
      ? `${products.length} products on the shelf. ${dirty ? "You have unsaved changes." : "Everything here is live."}`
      : "Your shelf is empty. Add your first product below.");

    const securityChanged = String(settings.adminPasswordHash || "").toLowerCase() !== DEFAULT_HASH;
    const shippingReady = Number(settings.freeShippingThreshold) > 0 && settings.shippingZones.some((zone) => Number(zone.base) >= 0 && (zone.states || []).length);
    const checks = [
      { ok: Boolean(String(settings.upiId || "").trim()), label: "Receiving UPI ID added", action: "Add it", view: "store" },
      { ok: Boolean(String(settings.whatsapp || "").replace(/\D/g, "")), label: "WhatsApp order number added", action: "Add it", view: "store" },
      { ok: shippingReady, label: "Shipping zones reviewed", action: "Review", view: "store" },
      { ok: securityChanged, label: "Studio password changed from setup", action: "Change", view: "store" },
      { ok: Boolean(connection.token), label: "GitHub publishing connected", action: "Connect", view: "publish" }
    ];
    const checklist = document.getElementById("setupChecklist");
    if (checklist) {
      checklist.innerHTML = checks.map((check) => `
        <li>
          <span class="check-icon${check.ok ? "" : " is-missing"}" aria-hidden="true">${check.ok ? "✓" : "!"}</span>
          <span>${escape(check.label)}</span>
          ${check.ok ? "" : `<button type="button" data-view-link="${check.view}">${escape(check.action)}</button>`}
        </li>`).join("");
    }
    setText("setupScore", `${checks.filter((check) => check.ok).length}/${checks.length}`);

    const attention = [...out, ...low].slice(0, 5);
    const attentionHost = document.getElementById("attentionList");
    if (attentionHost) {
      attentionHost.innerHTML = attention.length ? attention.map((product) => `
        <div class="attention-item">
          <img src="${escape(adminImage(product.imageData || product.image))}" alt="" />
          <div><strong>${escape(product.name)}</strong><small>${Number(product.stock) === 0 ? "Sold out" : `${product.stock} left · low stock`}</small></div>
          <button type="button" data-edit="${escape(product.id)}">Edit</button>
        </div>`).join("") : `<p class="attention-empty">Every product has healthy stock. Nothing needs a hand.</p>`;
    }
  }

  function setText(id, value) {
    const node = document.getElementById(id);
    if (node) node.textContent = value;
  }

  /* ---------- Products ---------- */

  function renderProductList() {
    if (!data) return;
    const host = document.getElementById("productAdminList");
    const empty = document.getElementById("productAdminEmpty");
    const count = document.getElementById("productsCount");
    if (!host) return;
    const query = productQuery.trim().toLowerCase();
    const list = data.products.filter((product) => !query || [product.name, product.category, product.tags, product.short].join(" ").toLowerCase().includes(query));
    if (count) count.textContent = query ? `${list.length} of ${data.products.length} products` : `${data.products.length} ${data.products.length === 1 ? "product" : "products"}`;
    if (empty) empty.hidden = list.length > 0;
    host.hidden = list.length === 0;
    host.innerHTML = list.map((product) => {
      const stock = Number(product.stock) || 0;
      const lowLimit = Number(data.settings.lowStockThreshold) || 10;
      const stockClass = stock === 0 ? " is-out" : stock <= lowLimit ? " is-low" : "";
      return `
        <article class="product-row">
          <div class="product-row-img"><img src="${escape(adminImage(product.imageData || product.image))}" alt="" loading="lazy" /></div>
          <div class="product-row-main">
            <h3>${escape(product.name)} ${product.featured ? '<span class="product-badge is-gold">Featured</span>' : ""}${product.badge ? `<span class="product-badge">${escape(product.badge)}</span>` : ""}</h3>
            <p>${escape(product.category || "Uncategorised")} · ${escape(product.size || "No size")} · ${escape(product.id)}</p>
          </div>
          <div class="product-row-price">${money(product.price)}</div>
          <div class="product-row-stock${stockClass}"><strong>${stock === 0 ? "Sold out" : stock}</strong>${stock === 0 ? " in stock" : " in stock"}</div>
          <div class="product-row-actions">
            <button class="icon-action" type="button" data-edit="${escape(product.id)}" aria-label="Edit ${escape(product.name)}" title="Edit">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5 5 5M4 20l4-1 11-11-4-4L4 15l-1 5Z"/></svg>
            </button>
            <button class="icon-action" type="button" data-duplicate="${escape(product.id)}" aria-label="Duplicate ${escape(product.name)}" title="Duplicate">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>
            </button>
            <button class="icon-action" type="button" data-delete="${escape(product.id)}" aria-label="Delete ${escape(product.name)}" title="Delete">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg>
            </button>
          </div>
        </article>`;
    }).join("");
  }

  function duplicateProduct(id) {
    const source = data.products.find((product) => product.id === id);
    if (!source) return;
    let base = slugify(source.id + "-copy") || "product-copy";
    let candidate = base;
    let index = 2;
    while (data.products.some((product) => product.id === candidate)) candidate = base + "-" + index++;
    const copy = clone(source);
    copy.id = candidate;
    copy.name = source.name + " (copy)";
    copy.stock = 0;
    copy.featured = false;
    copy.badge = "";
    data.products.push(copy);
    markDirty();
    renderProductList();
    renderOverview();
    toast(`“${source.name}” duplicated. Stock is set to 0 — update it before publishing.`);
  }

  function deleteProduct(id) {
    const product = data.products.find((item) => item.id === id);
    if (!product) return;
    if (!window.confirm(`Delete “${product.name}” from the catalogue?\n\nThis removes it from the draft. Publish to remove it from the live shop. Uploaded photos stay in GitHub.`)) return;
    data.products = data.products.filter((item) => item.id !== id);
    if (editingId === id) closeProductEditor();
    markDirty();
    renderProductList();
    renderOverview();
    toast(`“${product.name}” removed from this draft.`);
  }

  /* ---------- Product editor ---------- */

  function openProductEditor(id) {
    const existing = id ? data.products.find((product) => product.id === id) : null;
    if (id && !existing) return;
    editingId = existing ? existing.id : null;
    slugTouched = false;
    const product = existing ? clone(existing) : {
      id: "", name: "", category: "", price: 0, compareAt: null, size: "", weight: 150,
      stock: 10, image: "", badge: "", featured: false, short: "", description: "",
      benefits: [], ingredients: "", usage: "", safety: "", tags: ""
    };
    editorState = { imageData: product.imageData || "", image: product.image || "", fileBusy: false };

    setValue("productId", product.id);
    setValue("pName", product.name);
    setValue("pSlug", product.id);
    setValue("pCategory", product.category);
    setValue("pPrice", product.price === 0 ? "" : product.price);
    setValue("pCompare", product.compareAt || "");
    setValue("pSize", product.size || "");
    setValue("pWeight", product.weight || 150);
    setValue("pStock", product.stock || 0);
    setValue("pBadge", product.badge || "");
    const featured = document.getElementById("pFeatured");
    if (featured) featured.checked = Boolean(product.featured);
    setValue("pShort", product.short || "");
    setValue("pDescription", product.description || "");
    setValue("pBenefits", Array.isArray(product.benefits) ? product.benefits.join("\n") : "");
    setValue("pIngredients", product.ingredients || "");
    setValue("pUsage", product.usage || "");
    setValue("pSafety", product.safety || "");
    setValue("pTags", product.tags || "");
    setValue("pImage", product.image || "");

    const slugInput = document.getElementById("pSlug");
    if (slugInput) {
      slugInput.readOnly = Boolean(existing);
      slugInput.setAttribute("aria-describedby", "slugHelp");
    }
    const title = document.getElementById("productModalTitle");
    if (title) title.textContent = existing ? "Edit product" : "Add a product";
    const kicker = document.getElementById("productModalKicker");
    if (kicker) kicker.textContent = existing ? product.category || "Product" : "New product";
    const remove = document.getElementById("deleteProduct");
    if (remove) remove.hidden = !existing;

    const categories = [...new Set(data.products.map((item) => item.category).filter(Boolean))].sort();
    const datalist = document.getElementById("categoryOptions");
    if (datalist) datalist.innerHTML = categories.map((category) => `<option value="${escape(category)}"></option>`).join("");

    updateImagePreview();
    updateMiniPreview();
    productModal.hidden = false;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => {
      const name = document.getElementById("pName");
      if (name) name.focus();
    }, 80);
  }

  function closeProductEditor() {
    productModal.hidden = true;
    document.body.style.overflow = "";
    editingId = null;
    editorState = { imageData: "", image: "", fileBusy: false };
    const form = document.getElementById("productForm");
    if (form) form.reset();
  }

  function setValue(id, value) {
    const input = document.getElementById(id);
    if (input) input.value = value == null ? "" : value;
  }

  function adminImage(source) {
    if (!source) return "../assets/products/placeholder.svg";
    if (/^(https?:|data:|blob:)/.test(source)) return source;
    return "../" + String(source).replace(/^\.?\//, "");
  }

  function updateImagePreview() {
    const host = document.getElementById("imagePreview");
    if (!host) return;
    const source = editorState.imageData || editorState.image;
    host.innerHTML = source
      ? `<img src="${escape(adminImage(source))}" alt="Product image preview" />`
      : "<span>No image yet</span>";
  }

  function updateMiniPreview() {
    const name = document.getElementById("pName");
    const category = document.getElementById("pCategory");
    const price = document.getElementById("pPrice");
    setText("miniName", name && name.value ? name.value : "Product name");
    setText("miniCategory", category && category.value ? category.value : "Category");
    setText("miniPrice", money(Number(price && price.value) || 0));
    const host = document.getElementById("miniImage");
    if (!host) return;
    const source = editorState.imageData || editorState.image;
    host.innerHTML = source ? `<img src="${escape(adminImage(source))}" alt="" />` : "<span></span>";
  }

  async function handleImageFile(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast("Please choose an image file.", "error");
      event.target.value = "";
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      toast("That image is over 20 MB. Please choose a smaller file.", "error");
      event.target.value = "";
      return;
    }
    editorState.fileBusy = true;
    toast("Preparing image…");
    try {
      const dataUrl = await compressImage(file);
      editorState.imageData = dataUrl;
      editorState.image = "";
      const pathInput = document.getElementById("pImage");
      if (pathInput) pathInput.value = "";
      updateImagePreview();
      updateMiniPreview();
      toast("Image ready. It will be uploaded when you publish.");
    } catch (error) {
      console.error(error);
      toast(error.message || "Could not read that image.", "error");
    } finally {
      editorState.fileBusy = false;
      event.target.value = "";
    }
  }

  async function compressImage(file) {
    if (file.type === "image/svg+xml") {
      return await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error("Could not read the SVG."));
        reader.readAsDataURL(file);
      });
    }
    const objectUrl = URL.createObjectURL(file);
    try {
      const image = await new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error("That file could not be read as an image."));
        img.src = objectUrl;
      });
      const max = 1400;
      const ratio = Math.min(1, max / Math.max(image.naturalWidth || image.width, image.naturalHeight || image.height));
      const width = Math.max(1, Math.round((image.naturalWidth || image.width) * ratio));
      const height = Math.max(1, Math.round((image.naturalHeight || image.height) * ratio));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d");
      context.fillStyle = "#f6f0e3";
      context.fillRect(0, 0, width, height);
      context.drawImage(image, 0, 0, width, height);
      return canvas.toDataURL("image/webp", 0.82);
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  function saveProductFromForm(event) {
    event.preventDefault();
    if (!data) return;
    if (editorState.fileBusy) { toast("The image is still being prepared. One moment.", "error"); return; }
    const name = document.getElementById("pName").value.trim();
    const slugRaw = document.getElementById("pSlug").value.trim();
    const slug = editingId ? editingId : slugify(slugRaw || name);
    const category = document.getElementById("pCategory").value.trim();
    const price = Number(document.getElementById("pPrice").value);
    const compareAt = Number(document.getElementById("pCompare").value) || null;
    const size = document.getElementById("pSize").value.trim();
    const weight = Number(document.getElementById("pWeight").value);
    const stock = Number(document.getElementById("pStock").value);
    const badge = document.getElementById("pBadge").value.trim();
    const short = document.getElementById("pShort").value.trim();
    const description = document.getElementById("pDescription").value.trim();
    const benefits = document.getElementById("pBenefits").value.split("\n").map((line) => line.trim()).filter(Boolean);
    const ingredients = document.getElementById("pIngredients").value.trim();
    const usage = document.getElementById("pUsage").value.trim();
    const safety = document.getElementById("pSafety").value.trim();
    const tags = document.getElementById("pTags").value.trim();
    const featured = document.getElementById("pFeatured").checked;

    if (!name) return failField("pName", "Give the product a name.");
    if (!/^[a-z0-9-]+$/.test(slug)) return failField("pSlug", "Use lowercase letters, numbers and hyphens only.");
    if (!category) return failField("pCategory", "Add a category, e.g. Immunity.");
    if (!Number.isFinite(price) || price < 0) return failField("pPrice", "Enter a valid price.");
    if (!Number.isFinite(weight) || weight < 0) return failField("pWeight", "Enter the shipping weight in grams.");
    if (!Number.isInteger(stock) || stock < 0) return failField("pStock", "Stock must be a whole number, 0 or more.");
    if (!short) return failField("pShort", "Add a short description for the product cards.");
    if (!editorState.imageData && !editorState.image && !editingId) return toast("Add a product photo or image path before saving.", "error");

    let id = slug;
    if (!editingId) {
      let n = 2;
      while (data.products.some((product) => product.id === id)) id = slug + "-" + n++;
    }

    const product = {
      id,
      name,
      category,
      price: Math.round(price),
      compareAt: compareAt ? Math.round(compareAt) : null,
      size,
      weight: Math.round(weight),
      stock: Math.floor(stock),
      image: editorState.image.trim(),
      badge,
      featured,
      short,
      description,
      benefits,
      ingredients,
      usage,
      safety,
      tags
    };
    if (editorState.imageData) product.imageData = editorState.imageData;

    const wasEditing = Boolean(editingId);
    if (wasEditing) {
      const index = data.products.findIndex((item) => item.id === editingId);
      if (index === -1) return;
      product.id = editingId;
      data.products[index] = product;
    } else {
      data.products.push(product);
    }
    markDirty();
    closeProductEditor();
    renderProductList();
    renderOverview();
    renderPublish();
    toast(wasEditing ? "Product saved to the draft." : "Product added to the draft.");
  }

  function failField(id, message) {
    const input = document.getElementById(id);
    if (input) {
      input.focus();
      input.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    toast(message, "error");
  }

  /* ---------- Settings ---------- */

  function renderSettings() {
    const host = document.getElementById("settingsRoot");
    if (!host || !data) return;
    const s = data.settings;
    const zones = Array.isArray(s.shippingZones) ? s.shippingZones : [];
    const presets = Array.isArray(s.donationPresets) ? s.donationPresets.join(", ") : "";
    const defaultPassword = String(s.adminPasswordHash || "").toLowerCase() === DEFAULT_HASH;

    host.innerHTML = `
      <div class="settings-stack">
        <section class="admin-card settings-card">
          <div class="admin-card-head"><div><p class="admin-kicker">The shop</p><h3>Storefront words</h3></div></div>
          <p class="card-copy">The announcement sits at the very top of every page. Keep it short and useful.</p>
          <div class="settings-grid">
            <label class="admin-field"><span>Store name</span><input type="text" id="sStoreName" value="${escape(s.storeName || "Aayu Avurveda")}" /></label>
            <label class="admin-field"><span>Instagram URL <small>optional</small></span><input type="url" id="sInstagram" value="${escape(s.instagram || "")}" placeholder="https://instagram.com/…" /></label>
            <label class="admin-field is-full"><span>Announcement bar</span><input type="text" id="sAnnouncement" maxlength="120" value="${escape(s.announcement || "")}" /></label>
            <label class="admin-field"><span>Low-stock alert at</span><input type="number" id="sLowStock" min="0" step="1" value="${Number(s.lowStockThreshold) || 10}" /></label>
            <label class="admin-field"><span>Order reference prefix</span><input type="text" id="sOrderPrefix" maxlength="6" value="${escape(s.orderPrefix || "AAYU")}" /></label>
          </div>
        </section>

        <section class="admin-card settings-card">
          <div class="admin-card-head"><div><p class="admin-kicker">Money</p><h3>Payments &amp; contact</h3></div></div>
          <p class="card-copy">This is the only payment information you need to enter. The website builds the UPI request, exact amount and QR automatically. <strong>UPI goes straight to you — no gateway.</strong></p>
          ${s.upiId ? "" : '<div class="publish-warning">Add a UPI ID before sharing the shop. Checkout will not accept payment without one.</div>'}
          <div class="settings-grid">
            <label class="admin-field"><span>Receiving UPI ID</span><input type="text" id="sUpiId" value="${escape(s.upiId || "")}" placeholder="yourname@bank" autocomplete="off" /></label>
            <label class="admin-field"><span>Payee name shown in UPI apps</span><input type="text" id="sUpiName" value="${escape(s.upiName || s.storeName || "Aayu Avurveda")}" /></label>
            <label class="admin-field"><span>WhatsApp order number</span><input type="tel" id="sWhatsapp" value="${escape(s.whatsapp || "")}" placeholder="+91 98765 43210" /></label>
            <label class="admin-field"><span>Support email <small>optional</small></span><input type="email" id="sEmail" value="${escape(s.supportEmail || "")}" placeholder="hello@example.com" /></label>
          </div>
          <div class="inline-actions">
            <button class="admin-btn admin-btn-ghost" type="button" id="previewUpi">Preview payment QR</button>
            <span class="connection-note">The customer pays the exact basket total, including shipping and any donation.</span>
          </div>
          <div class="upi-preview" id="upiPreviewBox" hidden></div>
        </section>

        <section class="admin-card settings-card">
          <div class="admin-card-head"><div><p class="admin-kicker">Delivery</p><h3>Shipping, sorted</h3></div></div>
          <p class="card-copy">Shipping is calculated automatically from the destination zone and parcel weight. Each product’s packed weight is set on its product page; the packaging weight below is added once per order.</p>
          <div class="settings-grid">
            <label class="admin-field"><span>Free shipping over (₹)</span><input type="number" id="sFreeShipping" min="0" step="1" value="${Number(s.freeShippingThreshold) || 0}" /></label>
            <label class="admin-field"><span>Packaging weight (g)</span><input type="number" id="sPackaging" min="0" step="1" value="${Number(s.packagingWeight) || 0}" /></label>
          </div>
          <div class="settings-divider"></div>
          <div class="shipping-zone-table">
            ${zones.map((zone, index) => `
              <div class="shipping-zone-row">
                <strong>${escape(zone.label || zone.id)}<small>${escape((zone.states || []).join(" · "))}</small></strong>
                <label class="admin-field"><span>Base ₹</span><input type="number" min="0" step="1" data-zone="${index}" data-field="base" value="${Number(zone.base) || 0}" /></label>
                <label class="admin-field"><span>Per 500g ₹</span><input type="number" min="0" step="1" data-zone="${index}" data-field="per500" value="${Number(zone.per500) || 0}" /></label>
                <label class="admin-field"><span>Min days</span><input type="number" min="0" step="1" data-zone="${index}" data-field="minDays" value="${Number(zone.minDays) || 0}" /></label>
                <label class="admin-field"><span>Max days</span><input type="number" min="0" step="1" data-zone="${index}" data-field="maxDays" value="${Number(zone.maxDays) || 0}" /></label>
              </div>`).join("")}
          </div>
        </section>

        <section class="admin-card settings-card">
          <div class="admin-card-head"><div><p class="admin-kicker">Giving</p><h3>Donations</h3></div></div>
          <p class="card-copy">An optional contribution at checkout. It is never preselected and is added to the UPI total only when the customer chooses it.</p>
          <label class="admin-check"><input type="checkbox" id="sDonationsEnabled" ${s.donationsEnabled === false ? "" : "checked"} /> <span>Show the donation option at checkout</span></label>
          <div class="settings-grid">
            <label class="admin-field"><span>Preset amounts (₹)</span><input type="text" id="sDonationPresets" value="${escape(presets)}" placeholder="49, 99, 249" /></label>
            <label class="admin-field"><span>Donation note</span><input type="text" id="sDonationNote" value="${escape(s.donationNote || "")}" /></label>
          </div>
        </section>

        <section class="admin-card settings-card">
          <div class="admin-card-head"><div><p class="admin-kicker">Access</p><h3>Studio password</h3></div></div>
          ${defaultPassword ? '<div class="publish-warning">You are still using the setup password. Change it now.</div>' : ""}
          <p class="card-copy">Use a long, unique password. This gate hides the studio; your GitHub token is what actually protects publishing. Changing it here updates the catalogue hash when you publish.</p>
          <div class="settings-grid">
            <label class="admin-field"><span>New password</span><input type="password" id="sNewPassword" autocomplete="new-password" placeholder="At least 10 characters" /></label>
            <label class="admin-field"><span>Confirm new password</span><input type="password" id="sConfirmPassword" autocomplete="new-password" placeholder="Repeat password" /></label>
          </div>
          <div class="security-note"><span aria-hidden="true">🔒</span><span>Forgotten passwords cannot be recovered here. The owner can reset the hash in <code>web/data/shop.json</code> using a SHA-256 generator. A GitHub token holder can always publish.</span></div>
        </section>
      </div>`;

    const previewButton = document.getElementById("previewUpi");
    if (previewButton) previewButton.addEventListener("click", previewUpi);
  }

  async function saveSettingsFromForm() {
    if (!data) return;
    const s = data.settings;
    const storeName = document.getElementById("sStoreName").value.trim();
    const announcement = document.getElementById("sAnnouncement").value.trim();
    const instagram = document.getElementById("sInstagram").value.trim();
    const lowStock = Number(document.getElementById("sLowStock").value);
    const orderPrefix = document.getElementById("sOrderPrefix").value.trim().toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6) || "AAYU";
    const upiId = document.getElementById("sUpiId").value.trim();
    const upiName = document.getElementById("sUpiName").value.trim();
    let whatsapp = document.getElementById("sWhatsapp").value.replace(/\D/g, "");
    const email = document.getElementById("sEmail").value.trim();
    const freeShipping = Number(document.getElementById("sFreeShipping").value);
    const packaging = Number(document.getElementById("sPackaging").value);
    const donationsEnabled = document.getElementById("sDonationsEnabled").checked;
    const presetsRaw = document.getElementById("sDonationPresets").value;
    const donationNote = document.getElementById("sDonationNote").value.trim();
    const newPassword = document.getElementById("sNewPassword").value;
    const confirmPassword = document.getElementById("sConfirmPassword").value;

    if (!storeName) return failSettings("sStoreName", "The store needs a name.");
    if (upiId && !/^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}$/.test(upiId)) return failSettings("sUpiId", "That doesn’t look like a UPI ID. Use the format name@bank.");
    if (whatsapp) {
      if (whatsapp.length === 10) whatsapp = "91" + whatsapp;
      if (!/^91[6-9]\d{9}$/.test(whatsapp)) return failSettings("sWhatsapp", "Enter a valid Indian WhatsApp number, with or without +91.");
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return failSettings("sEmail", "That email doesn’t look right.");
    if (!Number.isFinite(freeShipping) || freeShipping < 0) return failSettings("sFreeShipping", "Enter a valid free-shipping threshold.");
    if (!Number.isFinite(packaging) || packaging < 0) return failSettings("sPackaging", "Enter the packaging weight in grams.");
    if (!Number.isFinite(lowStock) || lowStock < 0) return failSettings("sLowStock", "Enter a valid low-stock threshold.");
    if ((newPassword || confirmPassword)) {
      if (newPassword.length < 10) return failSettings("sNewPassword", "Use at least 10 characters for the studio password.");
      if (newPassword !== confirmPassword) return failSettings("sConfirmPassword", "The two passwords do not match.");
    }

    const zones = [];
    $$("[data-zone]").forEach((input) => {
      const index = Number(input.dataset.zone);
      if (!zones[index]) zones[index] = clone(s.shippingZones[index]);
      zones[index][input.dataset.field] = Math.max(0, Math.floor(Number(input.value) || 0));
    });

    const presets = presetsRaw.split(",").map((value) => Math.floor(Number(value.trim()))).filter((value) => value > 0 && value <= 10000);
    const uniquePresets = [...new Set(presets)].slice(0, 5);

    s.storeName = storeName;
    s.announcement = announcement;
    s.instagram = instagram;
    s.lowStockThreshold = Math.floor(lowStock);
    s.orderPrefix = orderPrefix;
    s.upiId = upiId;
    s.upiName = upiName || storeName;
    s.whatsapp = whatsapp;
    s.supportEmail = email;
    s.freeShippingThreshold = Math.round(freeShipping);
    s.packagingWeight = Math.round(packaging);
    s.shippingZones = zones;
    s.donationsEnabled = donationsEnabled;
    s.donationPresets = uniquePresets;
    s.donationNote = donationNote;

    if (newPassword) {
      try {
        s.adminPasswordHash = await sha256(newPassword);
      } catch (error) {
        toast(error.message || "Could not update the password.", "error");
        return;
      }
    }

    markDirty();
    renderSettings();
    renderOverview();
    renderPublish();
    toast(newPassword ? "Settings saved. New studio password will apply when published." : "Settings saved to the draft.");
  }

  function failSettings(id, message) {
    const input = document.getElementById(id);
    if (input) {
      input.focus();
      input.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    toast(message, "error");
  }

  function previewUpi() {
    const upiId = document.getElementById("sUpiId").value.trim();
    const upiName = document.getElementById("sUpiName").value.trim() || "Aayu Avurveda";
    const box = document.getElementById("upiPreviewBox");
    if (!upiId) { toast("Add your UPI ID first.", "error"); return; }
    if (!/^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}$/.test(upiId)) { toast("That UPI ID doesn’t look valid.", "error"); return; }
    const link = "upi://pay?pa=" + encodeURIComponent(upiId) + "&pn=" + encodeURIComponent(upiName) + "&am=1&cu=INR&tn=" + encodeURIComponent("AAYU test — please cancel");
    let qr = "";
    try {
      if (typeof window.qrcode === "function") {
        const code = window.qrcode(0, "M");
        code.addData(link);
        code.make();
        qr = code.createSvgTag(4, 2, "Test UPI QR", "Test UPI QR");
      }
    } catch (error) { qr = ""; }
    box.hidden = false;
    box.innerHTML = `
      <div class="upi-preview-qr">${qr || "<span>QR unavailable</span>"}</div>
      <div><strong>Test request · ₹1</strong><p>${escape(upiName)}<br /><code>${escape(upiId)}</code></p><p class="image-hint">Scan to confirm the payee name in your UPI app, then cancel before paying. Real checkout uses the exact basket total.</p></div>`;
  }

  /* ---------- Connection ---------- */

  function connectionFromForm() {
    const owner = document.getElementById("ghOwner").value.trim().replace(/^\/+|\/+$/g, "");
    const repo = document.getElementById("ghRepo").value.trim().replace(/^\/+|\/+$/g, "");
    const branch = document.getElementById("ghBranch").value.trim() || "main";
    const basePath = document.getElementById("ghBase").value.trim().replace(/^\/+|\/+$/g, "") || "web";
    const typedToken = document.getElementById("ghToken").value.trim();
    return { owner, repo, branch, basePath, token: typedToken || connection.token || "" };
  }

  function persistConnection(conn) {
    connection = { ...conn };
    try {
      localStorage.setItem(CONN_KEY, JSON.stringify({ owner: conn.owner, repo: conn.repo, branch: conn.branch, basePath: conn.basePath }));
      if (conn.token) localStorage.setItem(TOKEN_KEY, conn.token);
    } catch (error) {
      toast("Could not save the connection in this browser.", "error");
    }
  }

  function fillConnectionForm() {
    setValue("ghOwner", connection.owner);
    setValue("ghRepo", connection.repo);
    setValue("ghBranch", connection.branch);
    setValue("ghBase", connection.basePath);
    const token = document.getElementById("ghToken");
    if (token) {
      token.value = "";
      token.placeholder = connection.token ? "Saved token — leave blank to keep" : "github_pat_…";
    }
  }

  function setConnectionState(state, message) {
    const pill = document.getElementById("connectionPill");
    const note = document.getElementById("connectionNote");
    if (pill) {
      pill.classList.remove("is-ok", "is-error");
      if (state === "ok") { pill.textContent = "Connected"; pill.classList.add("is-ok"); }
      else if (state === "error") { pill.textContent = "Check failed"; pill.classList.add("is-error"); }
      else if (state === "saved") { pill.textContent = "Token saved"; }
      else if (connection.token) { pill.textContent = "Token saved"; }
      else { pill.textContent = "Not connected"; }
    }
    if (note && message) {
      note.classList.remove("is-ok", "is-error");
      note.textContent = message;
      if (state === "ok") note.classList.add("is-ok");
      if (state === "error") note.classList.add("is-error");
    }
  }

  async function testConnection() {
    const conn = connectionFromForm();
    if (!conn.owner || !conn.repo || !conn.branch) { toast("Fill in the repository details first.", "error"); return; }
    if (!conn.token) { toast("Paste your GitHub token first.", "error"); return; }
    const button = document.getElementById("testConnection");
    button.disabled = true;
    button.textContent = "Checking…";
    setConnectionState("idle", "Checking repository access…");
    try {
      const repo = await github(conn, `/repos/${conn.owner}/${conn.repo}`);
      const file = await github(conn, `/repos/${conn.owner}/${conn.repo}/contents/${encodePath(conn.basePath + "/data/shop.json")}?ref=${encodeURIComponent(conn.branch)}`);
      persistConnection(conn);
      setConnectionState("ok", `Connected to ${repo.full_name} · catalogue file found (${String(file.sha).slice(0, 7)}). Branch: ${conn.branch}.`);
      toast("GitHub connection works.");
    } catch (error) {
      setConnectionState("error", "Connection failed: " + error.message);
      toast("Could not connect to GitHub: " + error.message, "error");
    } finally {
      button.disabled = false;
      button.textContent = "Test connection";
    }
  }

  function clearConnection() {
    if (!window.confirm("Forget the saved GitHub token in this browser? You will need to paste it again to publish.")) return;
    connection.token = "";
    try { localStorage.removeItem(TOKEN_KEY); } catch (error) { /* no-op */ }
    setConnectionState("idle", "Token removed from this browser.");
    const token = document.getElementById("ghToken");
    if (token) { token.value = ""; token.placeholder = "github_pat_…"; }
    toast("GitHub token removed from this browser.");
  }

  async function github(conn, path, options = {}) {
    const response = await fetch(API + path, {
      ...options,
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: "Bearer " + conn.token,
        "X-GitHub-Api-Version": "2022-11-28",
        ...(options.headers || {})
      }
    });
    if (!response.ok) {
      let message = "GitHub request failed (" + response.status + ")";
      try {
        const body = await response.json();
        if (body && body.message) message = body.message + " (" + response.status + ")";
      } catch (error) { /* no-op */ }
      if (response.status === 401) message = "GitHub rejected the token. Check that it is valid and not expired. (401)";
      if (response.status === 403) message = "GitHub refused the request. Check the token's Contents: read and write permission. (403)";
      throw new Error(message);
    }
    if (response.status === 204) return null;
    return response.json();
  }

  function encodePath(path) {
    return String(path).split("/").map(encodeURIComponent).join("/");
  }

  function utf8ToBase64(text) {
    const bytes = new TextEncoder().encode(text);
    let binary = "";
    const chunk = 0x8000;
    for (let index = 0; index < bytes.length; index += chunk) {
      binary += String.fromCharCode(...bytes.subarray(index, index + chunk));
    }
    return btoa(binary);
  }

  function dataUrlParts(dataUrl) {
    const match = /^data:([^;]+);base64,(.+)$/.exec(String(dataUrl || ""));
    if (!match) return null;
    const mime = match[1];
    const extension = mime.includes("svg") ? "svg"
      : mime.includes("png") ? "png"
      : mime.includes("webp") ? "webp"
      : mime.includes("gif") ? "gif"
      : "jpg";
    return { mime, extension, base64: match[2] };
  }

  async function uploadAsset(conn, path, base64, message) {
    return github(conn, `/repos/${conn.owner}/${conn.repo}/contents/${encodePath(path)}`, {
      method: "PUT",
      body: JSON.stringify({ message, content: base64, branch: conn.branch })
    });
  }

  async function publishNow() {
    if (!data || publishBusy) return;
    const conn = connectionFromForm();
    if (!conn.owner || !conn.repo || !conn.branch) { toast("Fill in the repository details first.", "error"); return; }
    if (!conn.token) { toast("Paste your GitHub token before publishing.", "error"); return; }
    persistConnection(conn);
    publishBusy = true;
    const button = document.getElementById("publishNow");
    const result = document.getElementById("publishResult");
    button.disabled = true;
    button.textContent = "Publishing…";
    if (result) { result.hidden = false; result.classList.remove("is-error"); result.textContent = "Checking repository access…"; }
    try {
      await github(conn, `/repos/${conn.owner}/${conn.repo}`);
      const pending = data.products.filter((product) => product.imageData && dataUrlParts(product.imageData));
      for (let index = 0; index < pending.length; index += 1) {
        const product = pending[index];
        const parts = dataUrlParts(product.imageData);
        if (!parts) continue;
        if (result) result.textContent = `Uploading photo ${index + 1} of ${pending.length} — ${product.name}…`;
        const filename = `${slugify(product.id) || "product"}-${Date.now()}-${index}.${parts.extension}`;
        await uploadAsset(conn, `${conn.basePath}/assets/uploads/${filename}`, parts.base64, `Upload photo for ${product.name}`);
        product.image = `assets/uploads/${filename}`;
        delete product.imageData;
        saveDraft();
      }

      data.updatedAt = new Date().toISOString();
      const publishData = clone(data);
      publishData.products = publishData.products.map((product) => {
        const clean = { ...product };
        delete clean.imageData;
        return clean;
      });
      const filePath = `${conn.basePath}/data/shop.json`;
      let sha = null;
      try {
        const existing = await github(conn, `/repos/${conn.owner}/${conn.repo}/contents/${encodePath(filePath)}?ref=${encodeURIComponent(conn.branch)}`);
        sha = existing.sha;
      } catch (error) {
        if (!/404/.test(error.message)) throw error;
      }
      if (result) result.textContent = "Saving the catalogue to GitHub…";
      const body = {
        message: `Update shop catalogue — ${new Date().toLocaleDateString("en-IN")}`,
        content: utf8ToBase64(JSON.stringify(publishData, null, 2) + "\n"),
        branch: conn.branch
      };
      if (sha) body.sha = sha;
      const commit = await github(conn, `/repos/${conn.owner}/${conn.repo}/contents/${encodePath(filePath)}`, {
        method: "PUT",
        body: JSON.stringify(body)
      });

      live = clone(publishData);
      data = clone(publishData);
      dirty = false;
      try { localStorage.removeItem(DRAFT_KEY); } catch (error) { /* no-op */ }
      const banner = document.getElementById("draftBanner");
      if (banner) banner.hidden = true;
      updateChrome();
      renderPublish();
      if (result) {
        result.hidden = false;
        result.classList.remove("is-error");
        result.innerHTML = `Published. <a href="${escape(commit.commit && commit.commit.html_url || "#")}" target="_blank" rel="noopener">View the commit</a>. GitHub Pages usually updates within a minute — <a href="../index.html" target="_blank" rel="noopener">open the store</a>.`;
      }
      toast("Catalogue published. The website and app will update shortly.");
    } catch (error) {
      console.error("[Aayu Studio] publish", error);
      if (result) {
        result.hidden = false;
        result.classList.add("is-error");
        result.textContent = "Publish failed: " + error.message + " — your draft is still saved in this browser.";
      }
      toast("Publish failed: " + error.message, "error");
    } finally {
      publishBusy = false;
      button.disabled = false;
      button.textContent = "Publish catalogue";
    }
  }

  /* ---------- Publish view ---------- */

  function renderPublish() {
    if (!data) return;
    fillConnectionForm();
    setConnectionState(connection.token ? "saved" : "idle", connection.token
      ? "A token is saved in this browser. Test it once after pasting or changing it."
      : "Not connected yet. Paste a fine-grained token with Contents: read and write.");
    const summary = document.getElementById("publishSummary");
    if (summary) {
      const pending = data.products.filter((product) => product.imageData).length;
      const upi = String(data.settings.upiId || "").trim();
      const wa = String(data.settings.whatsapp || "").replace(/\D/g, "");
      const last = live && live.updatedAt ? new Date(live.updatedAt) : null;
      summary.innerHTML = `
        <div class="publish-summary-item"><span>Products in draft</span><strong>${data.products.length}</strong></div>
        <div class="publish-summary-item"><span>New photos to upload</span><strong>${pending}</strong></div>
        <div class="publish-summary-item"><span>UPI payments</span><strong>${upi ? "Ready" : "Not configured"}</strong></div>
        <div class="publish-summary-item"><span>WhatsApp confirmation</span><strong>${wa ? "Ready" : "Not configured"}</strong></div>
        <div class="publish-summary-item"><span>Last published</span><strong>${last && !Number.isNaN(last.getTime()) ? last.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "—"}</strong></div>
        <div class="publish-summary-item"><span>Local changes</span><strong>${dirty ? "Unsaved" : "None"}</strong></div>`;
      if (!upi) {
        summary.insertAdjacentHTML("beforeend", '<p class="publish-warning">UPI ID is empty. Customers will not be able to pay online until you add one in Store settings.</p>');
      }
      if (!wa) {
        summary.insertAdjacentHTML("beforeend", '<p class="publish-warning">WhatsApp number is empty. Customers will have no way to confirm an order unless you add one.</p>');
      }
    }
  }

  /* ---------- Toasts ---------- */

  function toast(message, type) {
    const host = document.getElementById("adminToastHost");
    if (!host) return;
    const note = document.createElement("div");
    note.className = "admin-toast" + (type === "error" ? " is-error" : "");
    note.textContent = message;
    host.appendChild(note);
    window.setTimeout(() => {
      note.classList.add("is-leaving");
      window.setTimeout(() => note.remove(), 260);
    }, 3200);
  }

  boot();
})();
