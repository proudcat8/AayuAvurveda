/* Policies page: contact details come from the shop settings. */
"use strict";

(function () {
  window.Aayu.ready.then(() => {
    const settings = window.Aayu.settings;
    const whatsappRow = document.getElementById("contactWhatsapp");
    const whatsappLink = document.getElementById("contactWhatsappLink");
    const emailRow = document.getElementById("contactEmail");
    const emailLink = document.getElementById("contactEmailLink");
    const fallback = document.getElementById("contactFallback");

    const wa = window.Aayu.whatsappLink("Hello Aayu Avurveda — I have a question about an order.");
    if (wa && whatsappRow && whatsappLink) {
      whatsappRow.hidden = false;
      whatsappLink.href = wa;
      whatsappLink.target = "_blank";
      whatsappLink.rel = "noopener";
      whatsappLink.textContent = "Open WhatsApp";
    }
    const email = String(settings.supportEmail || "").trim();
    if (email && emailRow && emailLink) {
      emailRow.hidden = false;
      emailLink.href = "mailto:" + email;
      emailLink.textContent = email;
    }
    if ((wa || email) && fallback) fallback.hidden = true;
  });
})();
