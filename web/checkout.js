/* Checkout: customer details, live shipping, donation and direct UPI payment. */
"use strict";

(function () {
  const root = document.getElementById("checkoutRoot");
  const ORDER_KEY = "aayuLastOrder";
  let donation = 0;
  let saved = window.Aayu.readCustomer ? window.Aayu.readCustomer() : {};
  let order = readOrder();
  const refParam = new URLSearchParams(window.location.search).get("ref");
  const steps = (active) => `
    <div class="checkout-steps" aria-label="Checkout progress">
      <span class="${active === 1 ? "is-active" : ""}"><i>1</i>Details</span><em>—</em>
      <span class="${active === 2 ? "is-active" : ""}"><i>2</i>Payment</span><em>—</em>
      <span class="${active === 3 ? "is-active" : ""}"><i>3</i>Confirm</span>
    </div>`;

  function readOrder() {
    try {
      return JSON.parse(sessionStorage.getItem(ORDER_KEY) || "null");
    } catch (error) {
      return null;
    }
  }

  function writeOrder(value) {
    try {
      if (value) sessionStorage.setItem(ORDER_KEY, JSON.stringify(value));
      else sessionStorage.removeItem(ORDER_KEY);
    } catch (error) { /* no-op */ }
  }

  function stateOptions(selected) {
    const zones = Array.isArray(window.Aayu.settings.shippingZones) ? window.Aayu.settings.shippingZones : [];
    return `<option value="" disabled${selected ? "" : " selected"}>Select your state</option>` + zones.map((zone) => `
      <optgroup label="${window.Aayu.escapeHtml(zone.label)}">
        ${(zone.states || []).map((state) => `<option value="${window.Aayu.escapeHtml(state)}"${state === selected ? " selected" : ""}>${window.Aayu.escapeHtml(state)}</option>`).join("")}
      </optgroup>`).join("");
  }

  function totalOf() {
    const subtotal = window.Aayu.cartSubtotal();
    const state = document.getElementById("state") ? document.getElementById("state").value : "";
    const shipping = state ? window.Aayu.shippingFor(state, subtotal) : null;
    const shippingCost = shipping ? shipping.cost : 0;
    return {
      subtotal,
      shipping,
      shippingCost,
      donation,
      total: subtotal + shippingCost + donation
    };
  }

  function summaryItems() {
    return window.Aayu.cartItemsDetailed().map(({ product, qty, lineTotal }) => `
      <div class="summary-item">
        <img src="${window.Aayu.escapeHtml(product.image)}" alt="" width="48" height="56" loading="lazy" />
        <div>
          <h3>${window.Aayu.escapeHtml(product.name)}</h3>
          <p>${window.Aayu.escapeHtml(product.size || "")} · Qty ${qty}</p>
        </div>
        <strong>${window.Aayu.money(lineTotal)}</strong>
      </div>`).join("");
  }

  function updateSummary() {
    const totals = totalOf();
    const itemsNode = document.getElementById("summaryItems");
    const totalsNode = document.getElementById("summaryTotals");
    const preview = document.getElementById("shippingPreview");
    const place = document.getElementById("placeOrder");
    if (itemsNode) itemsNode.innerHTML = summaryItems();
    if (totalsNode) {
      const freeRemaining = window.Aayu.freeShippingRemaining();
      const threshold = Number(window.Aayu.settings.freeShippingThreshold) || 0;
      totalsNode.innerHTML = `
        <div class="summary-line"><span>Subtotal</span><strong>${window.Aayu.money(totals.subtotal)}</strong></div>
        <div class="summary-line${totals.shipping && totals.shipping.free ? " is-free" : ""}">
          <span>Shipping</span>
          <strong>${!totals.shipping ? "Enter state" : totals.shipping.free ? "Free" : window.Aayu.money(totals.shipping.cost)}</strong>
        </div>
        ${donation > 0 ? `<div class="summary-line"><span>Donation</span><strong>${window.Aayu.money(donation)}</strong></div>` : ""}
        ${threshold > 0 && freeRemaining > 0 && totals.subtotal > 0 ? `<p class="summary-note">${window.Aayu.money(freeRemaining)} away from free shipping.</p>` : ""}
        <div class="summary-grand"><span>Total</span><strong>${window.Aayu.money(totals.total)}</strong></div>
        <p class="summary-note">Taxes included. Shipping is calculated by destination and weight.</p>`;
    }
    if (preview) {
      if (!totals.shipping) {
        preview.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg><span>Choose your state and we’ll show the delivery estimate and shipping cost.</span>`;
      } else {
        preview.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg><span><strong>${window.Aayu.escapeHtml(totals.shipping.zone ? totals.shipping.zone.label : "")}</strong> · delivery in ${window.Aayu.escapeHtml(totals.shipping.eta)}${totals.shipping.free ? ". Shipping is free." : ` · ${window.Aayu.money(totals.shipping.cost)} shipping.`}</span>`;
      }
    }
    if (place) place.innerHTML = totals.subtotal > 0 ? `Place order · ${window.Aayu.money(totals.total)} <span aria-hidden="true">→</span>` : "Place order";
  }

  function donationMarkup() {
    const settings = window.Aayu.settings;
    if (settings.donationsEnabled === false) return "";
    const presets = Array.isArray(settings.donationPresets) ? settings.donationPresets.map(Number).filter((value) => value > 0) : [];
    return `
      <div class="donation-box">
        <h3>A little extra?</h3>
        <p>${window.Aayu.escapeHtml(settings.donationNote || "Support free Ayurvedic education for everyone.")}</p>
        <div class="donation-options" role="group" aria-label="Add a donation">
          ${presets.map((value) => `<button class="donation-option${donation === value ? " is-active" : ""}" type="button" data-donation="${value}" aria-pressed="${donation === value}">₹${value}</button>`).join("")}
        </div>
        <label class="donation-custom">
          <span>Other ₹</span>
          <input type="number" id="donationCustom" min="1" max="10000" step="1" inputmode="numeric" placeholder="Amount" value="${donation && !presets.includes(donation) ? donation : ""}" aria-label="Custom donation amount" />
        </label>
      </div>`;
  }

  function renderEmpty() {
    root.innerHTML = `
      <div class="checkout-empty">
        <span class="cart-empty-mark" aria-hidden="true">🧺</span>
        <h1>Nothing to check out, yet.</h1>
        <p>Your basket is empty. Begin with something small — a drop, a cup, a pause.</p>
        <a class="btn btn-primary" href="shop.html">Shop the apothecary</a>
        <p style="margin-top: 18px; font-size: 0.7rem;"><a class="store-link" href="index.html">Back to home</a></p>
      </div>`;
  }

  function renderCheckout() {
    const items = window.Aayu.cartItemsDetailed();
    if (!items.length) {
      renderEmpty();
      return;
    }
    const hasPayment = window.Aayu.isPaymentConfigured();
    const hasWhatsApp = Boolean(String(window.Aayu.settings.whatsapp || "").replace(/\D/g, ""));
    const canOrder = hasPayment || hasWhatsApp;
    root.innerHTML = `
      <div class="checkout-head">
        <div>
          <p class="store-kicker">Checkout</p>
          <h1>Almost <em>yours.</em></h1>
          <p>${items.length} ${items.length === 1 ? "ritual" : "rituals"} · ${window.Aayu.money(window.Aayu.cartSubtotal())} before shipping</p>
        </div>
        ${steps(1)}
      </div>

      <form id="checkoutForm" novalidate>
        <div class="checkout-grid">
          <div class="checkout-form">
            <section class="form-card" aria-labelledby="contactHeading">
              <div class="form-card-head"><span>01</span><h2 id="contactHeading">Who’s it for?</h2><p>We’ll only use this to deliver your order.</p></div>
              <div class="field-grid">
                <div class="field">
                  <label for="name">Full name</label>
                  <input type="text" id="name" name="name" autocomplete="name" value="${window.Aayu.escapeHtml(saved.name || "")}" placeholder="Your name" required />
                </div>
                <div class="field">
                  <label for="phone">Phone (WhatsApp)</label>
                  <input type="tel" id="phone" name="phone" autocomplete="tel" inputmode="tel" value="${window.Aayu.escapeHtml(saved.phone || "")}" placeholder="10-digit mobile number" required />
                </div>
                <div class="field is-full">
                  <label for="email">Email <span class="optional">optional</span></label>
                  <input type="email" id="email" name="email" autocomplete="email" value="${window.Aayu.escapeHtml(saved.email || "")}" placeholder="you@example.com" />
                </div>
              </div>
            </section>

            <section class="form-card" aria-labelledby="deliveryHeading">
              <div class="form-card-head"><span>02</span><h2 id="deliveryHeading">Where should it go?</h2><p>We ship across India.</p></div>
              <div class="field-grid">
                <div class="field is-full">
                  <label for="address1">Address</label>
                  <input type="text" id="address1" name="address1" autocomplete="address-line1" value="${window.Aayu.escapeHtml(saved.address1 || "")}" placeholder="House / flat, street, area" required />
                </div>
                <div class="field is-full">
                  <label for="address2">Landmark or apartment <span class="optional">optional</span></label>
                  <input type="text" id="address2" name="address2" autocomplete="address-line2" value="${window.Aayu.escapeHtml(saved.address2 || "")}" placeholder="Near, opposite, floor…" />
                </div>
                <div class="field">
                  <label for="city">City</label>
                  <input type="text" id="city" name="city" autocomplete="address-level2" value="${window.Aayu.escapeHtml(saved.city || "")}" placeholder="City or town" required />
                </div>
                <div class="field">
                  <label for="pin">PIN code</label>
                  <input type="text" id="pin" name="pin" autocomplete="postal-code" inputmode="numeric" maxlength="6" value="${window.Aayu.escapeHtml(saved.pin || "")}" placeholder="6 digits" required />
                </div>
                <div class="field is-full">
                  <label for="state">State</label>
                  <select id="state" name="state" autocomplete="address-level1" required>${stateOptions(saved.state || "")}</select>
                </div>
                <div class="field is-full">
                  <label for="notes">Note for the apothecary <span class="optional">optional</span></label>
                  <textarea id="notes" name="notes" placeholder="Gift note, delivery instructions, a question…" rows="3"></textarea>
                </div>
              </div>
              <div class="shipping-preview" id="shippingPreview" aria-live="polite"></div>
            </section>

            <section class="form-card" aria-labelledby="confirmHeading">
              <div class="form-card-head"><span>03</span><h2 id="confirmHeading">Before you pay</h2></div>
              <label class="check-label" style="margin-bottom: 10px;">
                <input type="checkbox" id="saveDetails" checked />
                <span>Remember these details on this device for next time.</span>
              </label>
              <label class="check-label">
                <input type="checkbox" id="terms" required />
                <span>I agree to the <a href="policies.html#shipping" target="_blank" rel="noopener">shipping &amp; returns policy</a> and understand that this is a traditional wellness product, not medicine.</span>
              </label>
              <div class="field-error" id="termsError" hidden></div>
            </section>
          </div>

          <aside class="order-summary" aria-labelledby="summaryHeading">
            <div class="order-summary-head"><h2 id="summaryHeading">Your order</h2><span>${items.length} ${items.length === 1 ? "item" : "items"}</span></div>
            <div class="summary-items" id="summaryItems">${summaryItems()}</div>
            <div class="summary-totals" id="summaryTotals"></div>
            ${donationMarkup()}
            <button class="btn btn-primary checkout-place" type="submit" id="placeOrder">Place order</button>
            <p class="checkout-secure">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
              Direct UPI · no card details · no gateway
            </p>
            ${!canOrder ? `<p class="payment-help">Checkout is not open yet — the shop needs to add a UPI ID or WhatsApp number in the admin panel. Please check back soon.</p>` : ""}
          </aside>
        </div>
      </form>`;

    updateSummary();
    bindForm(canOrder);

    const form = document.getElementById("checkoutForm");
    if (form) form.addEventListener("submit", submitOrder);
  }

  function clearFieldError(input) {
    const field = input.closest(".field");
    if (!field) return;
    field.classList.remove("has-error");
    const error = field.querySelector(".field-error");
    if (error) error.remove();
    input.removeAttribute("aria-invalid");
  }

  function setFieldError(input, message) {
    const field = input.closest(".field");
    if (!field) return;
    field.classList.add("has-error");
    let error = field.querySelector(".field-error");
    if (!error) {
      error = document.createElement("span");
      error.className = "field-error";
      field.appendChild(error);
    }
    error.textContent = message;
    input.setAttribute("aria-invalid", "true");
  }

  function validateField(input) {
    const value = String(input.value || "").trim();
    switch (input.id) {
      case "name":
        if (value.length < 2) return "Please enter your full name.";
        break;
      case "phone": {
        const digits = value.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
        if (!/^[6-9]\d{9}$/.test(digits)) return "Enter a valid 10-digit Indian mobile number.";
        break;
      }
      case "email":
        if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "That email doesn’t look right.";
        break;
      case "address1":
        if (value.length < 5) return "Please enter your full street address.";
        break;
      case "city":
        if (value.length < 2) return "Please enter your city or town.";
        break;
      case "state":
        if (!value) return "Please choose your state.";
        break;
      case "pin":
        if (!/^[1-9]\d{5}$/.test(value)) return "Enter a valid 6-digit PIN code.";
        break;
      default:
        break;
    }
    return "";
  }

  function bindForm(canOrder) {
    const form = document.getElementById("checkoutForm");
    if (!form) return;
    const fields = [...form.querySelectorAll("input[name], select[name], textarea[name]")];
    fields.forEach((input) => {
      const eventName = input.tagName === "SELECT" || input.type === "checkbox" ? "change" : "input";
      input.addEventListener(eventName, () => {
        clearFieldError(input);
        if (input.id === "state") updateSummary();
      });
      if (input.tagName !== "SELECT" && input.type !== "checkbox") {
        input.addEventListener("blur", () => {
          if (input.id === "email" && !input.value.trim()) return;
          const message = validateField(input);
          if (message) setFieldError(input, message);
        });
      }
    });

    const options = form.querySelectorAll("[data-donation]");
    options.forEach((button) => {
      button.addEventListener("click", () => {
        const value = Number(button.dataset.donation) || 0;
        donation = donation === value ? 0 : value;
        options.forEach((option) => {
          const active = Number(option.dataset.donation) === donation;
          option.classList.toggle("is-active", active);
          option.setAttribute("aria-pressed", String(active));
        });
        const custom = document.getElementById("donationCustom");
        if (custom && donation) custom.value = "";
        updateSummary();
      });
    });
    const custom = document.getElementById("donationCustom");
    if (custom) {
      custom.addEventListener("input", () => {
        donation = Math.max(0, Math.min(10000, Math.floor(Number(custom.value) || 0)));
        options.forEach((option) => {
          option.classList.remove("is-active");
          option.setAttribute("aria-pressed", "false");
        });
        updateSummary();
      });
    }

    const terms = document.getElementById("terms");
    if (terms) {
      terms.addEventListener("change", () => {
        const error = document.getElementById("termsError");
        if (terms.checked && error) {
          error.hidden = true;
          error.textContent = "";
        }
      });
    }

    const place = document.getElementById("placeOrder");
    if (place && !canOrder) {
      place.addEventListener("click", (event) => {
        if (!canOrder) {
          event.preventDefault();
          window.Aayu.toast("Checkout is not open yet — the shop is finishing its payment setup.");
        }
      });
    }
  }

  function collectCustomer() {
    return {
      name: document.getElementById("name").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      email: document.getElementById("email").value.trim(),
      address1: document.getElementById("address1").value.trim(),
      address2: document.getElementById("address2").value.trim(),
      city: document.getElementById("city").value.trim(),
      state: document.getElementById("state").value,
      pin: document.getElementById("pin").value.trim(),
      notes: document.getElementById("notes").value.trim()
    };
  }

  function validateForm(canOrder) {
    const required = ["name", "phone", "address1", "city", "pin", "state", "email"];
    let firstInvalid = null;
    required.forEach((id) => {
      const input = document.getElementById(id);
      if (!input) return;
      const message = validateField(input);
      if (message) {
        setFieldError(input, message);
        if (!firstInvalid) firstInvalid = input;
      } else {
        clearFieldError(input);
      }
    });
    const terms = document.getElementById("terms");
    const termsError = document.getElementById("termsError");
    if (terms && !terms.checked) {
      if (termsError) {
        termsError.hidden = false;
        termsError.textContent = "Please accept the shipping and returns policy to continue.";
      }
      if (!firstInvalid) firstInvalid = terms;
    } else if (termsError) {
      termsError.hidden = true;
    }
    if (!canOrder) {
      window.Aayu.toast("Checkout is not open yet — the shop is finishing its payment setup.");
      return null;
    }
    if (firstInvalid) {
      firstInvalid.focus({ preventScroll: false });
      if (firstInvalid.scrollIntoView) firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
      return null;
    }
    return collectCustomer();
  }

  function submitOrder(event) {
    event.preventDefault();
    const hasPayment = window.Aayu.isPaymentConfigured();
    const hasWhatsApp = Boolean(String(window.Aayu.settings.whatsapp || "").replace(/\D/g, ""));
    const canOrder = hasPayment || hasWhatsApp;
    const customer = validateForm(canOrder);
    if (!customer) return;

    const totals = totalOf();
    const items = window.Aayu.cartItemsDetailed().map(({ product, qty, lineTotal }) => ({
      id: product.id,
      name: product.name,
      size: product.size || "",
      price: Number(product.price),
      qty,
      lineTotal,
      image: product.image
    }));
    const ref = window.Aayu.createOrderRef();
    order = {
      ref,
      createdAt: new Date().toISOString(),
      items,
      customer,
      subtotal: totals.subtotal,
      shipping: totals.shippingCost,
      shippingZone: totals.shipping && totals.shipping.zone ? totals.shipping.zone.label : "India",
      eta: totals.shipping ? totals.shipping.eta : "2–6 working days",
      donation,
      total: totals.total,
      paymentMethod: hasPayment ? "UPI" : "WhatsApp"
    };
    writeOrder(order);

    const save = document.getElementById("saveDetails");
    if (save && save.checked) window.Aayu.saveCustomer(customer);

    [...items].forEach((item) => window.Aayu.removeFromCart(item.id));
    window.history.replaceState(null, "", "checkout.html?ref=" + encodeURIComponent(ref));
    renderPayment(order);
  }

  function orderMessage(order) {
    const lines = [
      `New Aayu Avurveda order — ${order.ref}`,
      "",
      ...order.items.map((item) => `${item.name}${item.size ? " (" + item.size + ")" : ""} × ${item.qty} — ${window.Aayu.money(item.lineTotal)}`),
      "",
      `Subtotal: ${window.Aayu.money(order.subtotal)}`,
      `Shipping: ${order.shipping ? window.Aayu.money(order.shipping) : "Free"}`,
      ...(order.donation ? [`Donation: ${window.Aayu.money(order.donation)}`] : []),
      `Total: ${window.Aayu.money(order.total)}`,
      "",
      `Name: ${order.customer.name}`,
      `Phone: ${order.customer.phone}`,
      ...(order.customer.email ? [`Email: ${order.customer.email}`] : []),
      `Address: ${window.Aayu.formatAddress(order.customer)}`,
      ...(order.customer.notes ? [`Notes: ${order.customer.notes}`] : []),
      "",
      `Payment reference: ${order.ref}`,
      order.paymentMethod === "UPI" ? "I have paid via UPI. Please verify and dispatch." : "Please share the payment link so I can complete this order."
    ];
    return lines.join("\n");
  }

  function renderPayment(orderData) {
    const hasPayment = window.Aayu.isPaymentConfigured();
    const settings = window.Aayu.settings;
    const message = orderMessage(orderData);
    const whatsapp = window.Aayu.whatsappLink(message);
    const mailto = window.Aayu.mailtoLink(`Aayu order ${orderData.ref}`, message);
    const upi = hasPayment ? window.Aayu.upiLink(orderData.total, `Aayu order ${orderData.ref}`, orderData.ref) : "";
    const qr = upi ? window.Aayu.qrSvg(upi, `UPI payment QR for order ${orderData.ref}`) : "";
    const firstName = orderData.customer.name.split(" ")[0] || "there";
    const itemLines = orderData.items.map((item) => `${window.Aayu.escapeHtml(item.name)} × ${item.qty}`).join(" · ");

    root.innerHTML = `
      <div class="payment-wrap">
        <div class="payment-success">
          <span class="seal" aria-hidden="true">🌿</span>
          <p class="store-kicker" style="justify-content:center;">Order ${window.Aayu.escapeHtml(orderData.ref)}</p>
          <h1>One last step, ${window.Aayu.escapeHtml(firstName)}.</h1>
          <p>${hasPayment
            ? `Your order totals <strong>${window.Aayu.money(orderData.total)}</strong>. Pay directly by UPI, then send us the confirmation. We’ll verify it and dispatch within 1–2 working days.`
            : `Your order totals <strong>${window.Aayu.money(orderData.total)}</strong>. Online payment is not configured yet — send the order on WhatsApp and we’ll share payment details.`}</p>
        </div>

        ${hasPayment ? `
        <section class="payment-card" aria-labelledby="payHeading">
          <div>
            <p class="store-kicker">Pay by UPI</p>
            <h2 id="payHeading">Scan. Pay. Confirm.</h2>
            <div class="payment-amount"><span>Amount due</span><strong>${window.Aayu.money(orderData.total)}</strong></div>
            <div class="payment-ref">
              <span>Reference</span><code>${window.Aayu.escapeHtml(orderData.ref)}</code>
              <button class="copy-btn" type="button" data-copy="${window.Aayu.escapeHtml(orderData.ref)}">Copy</button>
            </div>
            <div class="upi-actions">
              <a class="btn upi-primary" href="${window.Aayu.escapeHtml(upi)}">Open UPI app <span aria-hidden="true">→</span></a>
              <button class="btn upi-secondary" type="button" data-copy="${window.Aayu.escapeHtml(settings.upiId || "")}">Copy UPI ID</button>
            </div>
            <div class="upi-id-row">Paying to <strong>${window.Aayu.escapeHtml(settings.upiId || "")}</strong> <button class="copy-btn" type="button" data-copy="${window.Aayu.escapeHtml(settings.upiId || "")}">copy</button></div>
            <p class="payment-help">The amount and reference are already filled in. Please pay the exact total above; do not edit the amount. Your UPI app should show <strong>${window.Aayu.escapeHtml(settings.upiName || settings.storeName || "Aayu Avurveda")}</strong>.</p>
          </div>
          <div class="payment-qr">
            ${qr || `<div class="payment-qr-unavailable">QR code unavailable.<br />Use the UPI ID above.</div>`}
            <p>Scan with any UPI app<br />to pay ${window.Aayu.money(orderData.total)}</p>
          </div>
        </section>` : `
        <section class="payment-card" aria-labelledby="payHeading">
          <div>
            <p class="store-kicker">Payment</p>
            <h2 id="payHeading">Let’s finish on WhatsApp.</h2>
            <p>The shop has not added a UPI ID yet. Send your order across and we’ll reply with a payment link and delivery estimate.</p>
            <div class="payment-amount"><span>Amount due</span><strong>${window.Aayu.money(orderData.total)}</strong></div>
            <div class="payment-ref"><span>Reference</span><code>${window.Aayu.escapeHtml(orderData.ref)}</code><button class="copy-btn" type="button" data-copy="${window.Aayu.escapeHtml(orderData.ref)}">Copy</button></div>
          </div>
          <div class="payment-qr"><div class="payment-qr-unavailable">No QR yet.<br />Confirm on WhatsApp.</div><p>We’ll share a secure<br />UPI request with you.</p></div>
        </section>`}

        <div class="payment-confirm">
          <h3>${hasPayment ? "Paid? Send us the order." : "Send us the order."}</h3>
          <p>${hasPayment
            ? "UPI does not tell a website that you have paid. Send this order with your payment reference and a screenshot if you can — we’ll verify it by hand and dispatch."
            : "We’ll confirm stock, shipping and a UPI ID on WhatsApp before you pay anything."}</p>
          <div class="payment-confirm-actions">
            ${whatsapp ? `<a class="btn btn-primary" href="${window.Aayu.escapeHtml(whatsapp)}" target="_blank" rel="noopener">${hasPayment ? "I’ve paid · send order" : "Send order on WhatsApp"} <span aria-hidden="true">↗</span></a>` : ""}
            ${mailto ? `<a class="btn btn-ghost" href="${window.Aayu.escapeHtml(mailto)}">Email the order</a>` : ""}
            <button class="btn btn-ghost" type="button" id="copyOrder">Copy order summary</button>
          </div>
          ${!whatsapp && !mailto ? `<p style="margin-top:12px;">Copy the order summary and send it to us through the contact details on the <a href="policies.html#contact" style="color:var(--green);text-decoration:underline;">contact page</a>.</p>` : ""}
        </div>

        <div class="payment-steps">
          <div class="payment-step"><span>01</span><strong>${hasPayment ? "Pay the exact amount" : "Send the order"}</strong><p>${hasPayment ? "Use any UPI app — GPay, PhonePe, Paytm or your bank app." : "We’ll reply with a UPI ID and the exact amount."}</p></div>
          <div class="payment-step"><span>02</span><strong>Keep the reference</strong><p>Your order reference is <strong>${window.Aayu.escapeHtml(orderData.ref)}</strong>. It is already in the UPI note.</p></div>
          <div class="payment-step"><span>03</span><strong>We confirm &amp; dispatch</strong><p>Once payment is verified, your order is packed and sent within 1–2 working days.</p></div>
        </div>

        <div class="order-recap">
          <strong>Delivering to</strong><br />
          ${window.Aayu.escapeHtml(orderData.customer.name)} · ${window.Aayu.escapeHtml(orderData.customer.phone)}<br />
          ${window.Aayu.escapeHtml(window.Aayu.formatAddress(orderData.customer))}<br />
          <span style="display:block;margin-top:10px;"><strong>Your order</strong> · ${itemLines}</span>
          <span style="display:block;margin-top:6px;">Expected delivery: ${window.Aayu.escapeHtml(orderData.eta)} · ${window.Aayu.escapeHtml(orderData.shippingZone)}.${orderData.donation ? ` Donation: ${window.Aayu.money(orderData.donation)}.` : ""}</span>
        </div>

        <div class="payment-footer">
          <span>Need to change something? <a href="policies.html#contact">Contact us</a> before paying.</span>
          <a href="shop.html" id="startAnother">Start another order</a>
        </div>
      </div>`;

    window.scrollTo({ top: 0, behavior: "smooth" });
    updateHeaderSteps(2);

    document.querySelectorAll("[data-copy]").forEach((button) => {
      button.addEventListener("click", async () => {
        const value = button.dataset.copy;
        if (!value) return;
        try {
          await navigator.clipboard.writeText(value);
          window.Aayu.toast("Copied to clipboard.");
        } catch (error) {
          const area = document.createElement("textarea");
          area.value = value;
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          try { document.execCommand("copy"); window.Aayu.toast("Copied to clipboard."); } catch (fallback) { window.Aayu.toast("Couldn’t copy — please select the text manually."); }
          area.remove();
        }
      });
    });

    const copyOrder = document.getElementById("copyOrder");
    if (copyOrder) {
      copyOrder.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(message);
          window.Aayu.toast("Order summary copied.");
        } catch (error) {
          window.Aayu.toast("Couldn’t copy automatically. Please use WhatsApp or email.");
        }
      });
    }

    const another = document.getElementById("startAnother");
    if (another) {
      another.addEventListener("click", () => {
        writeOrder(null);
      });
    }
  }

  function updateHeaderSteps(active) {
    const wrapper = document.querySelector(".checkout-steps");
    if (!wrapper) return;
    const nodes = wrapper.querySelectorAll("span");
    nodes.forEach((node, index) => {
      node.classList.toggle("is-active", index === active - 1);
    });
  }

  window.Aayu.ready.then(() => {
    const restored = refParam && order && order.ref === refParam;
    if (restored) renderPayment(order);
    else if (window.Aayu.cartCount() > 0) renderCheckout();
    else renderEmpty();
  });
})();
