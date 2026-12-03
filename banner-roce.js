/* =========================================================================
   BANNER CONDIVISO (COOKIE & INFORMATIVA) - RoCe ScriptLab It
   File: banner-roce.js
   ========================================================================= */
(function (global) {
  "use strict";

  const STORAGE_KEY = "roce_cookie_consent_v1";

  const TEXTS = {
    it: {
      message: "Questo sito utilizza esclusivamente cookie tecnici essenziali per il funzionamento e per ricordare le preferenze di lingua e consenso. Nessun cookie di profilazione pubblicitaria viene installato.",
      policyLinkLabel: "Informativa Privacy & Cookie (breve ed estesa)",
      policyHref: "privacy-cookies.html",
      acceptLabel: "Accetta",
      rejectLabel: "Solo tecnici"
    },
    en: {
      message: "This site uses strictly essential technical cookies for operation and to remember language and consent preferences. No advertising profiling cookies are installed.",
      policyLinkLabel: "Privacy & Cookie Policy (short and extended)",
      policyHref: "privacy-cookies.html",
      acceptLabel: "Accept",
      rejectLabel: "Technical only"
    }
  };

  const state = {
    lang: "it",
    mountId: "roceCookieBannerMount",
    policyHref: "privacy-cookies.html"
  };

  function el(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getConsent() {
    try {
      return localStorage.getItem(STORAGE_KEY) || "";
    } catch (e) {
      return "";
    }
  }

  function setConsent(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch (e) {}
    const banner = el("rcCookieBanner");
    if (banner) banner.classList.remove("show");
  }

  function render() {
    const mount = el(state.mountId);
    if (!mount) return;

    const t = TEXTS[state.lang] || TEXTS.it;
    const href = state.policyHref || t.policyHref;
    const hasChoice = Boolean(getConsent());

    mount.innerHTML = `
      <div id="rcCookieBanner" class="cookie-banner${hasChoice ? "" : " show"}" role="region" aria-label="Cookie notice">
        <p>
          ${escapeHtml(t.message)}
          <a href="${escapeHtml(href)}">${escapeHtml(t.policyLinkLabel)}</a>.
        </p>
        <div class="cookie-actions">
          <button type="button" id="rcCookieReject" class="cookie-btn">${escapeHtml(t.rejectLabel)}</button>
          <button type="button" id="rcCookieAccept" class="cookie-btn accept">${escapeHtml(t.acceptLabel)}</button>
        </div>
      </div>
    `;

    const btnAccept = el("rcCookieAccept");
    const btnReject = el("rcCookieReject");
    if (btnAccept) btnAccept.addEventListener("click", () => setConsent("accepted"));
    if (btnReject) btnReject.addEventListener("click", () => setConsent("technical_only"));
  }

  function init(options) {
    const opts = options || {};
    if (opts.lang === "it" || opts.lang === "en") state.lang = opts.lang;
    if (typeof opts.mountId === "string" && opts.mountId.trim()) state.mountId = opts.mountId.trim();
    if (typeof opts.policyHref === "string" && opts.policyHref.trim()) state.policyHref = opts.policyHref.trim();
    render();
  }

  function setLang(lang) {
    state.lang = (lang === "en") ? "en" : "it";
    render();
  }

  function reopen() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
    render();
    const banner = el("rcCookieBanner");
    if (banner) banner.classList.add("show");
  }

  global.RoCeBanner = {
    init,
    setLang,
    reopen,
    getConsent
  };
})(window);
