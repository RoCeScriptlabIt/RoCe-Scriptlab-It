/* =========================================================================
   STATO MANUTENZIONE CONDIVISO - RoCe ScriptLab It
   File: maintenance-roce.js
   ========================================================================= */
(function (global) {
  "use strict";

  const DEFAULTS = {
    enabled: true,          // Mostra il banner/stato manutenzione sulle pagine collegate
    lockActions: false,     // false = pulsanti Invia Mail / Iscrivi attivi per test; true = bloccati
    mountId: "roceMaintenanceMount"
  };

  const TEXTS = {
    it: {
      title: "Sito in manutenzione",
      subLocked: "Aggiornamenti e collaudo in corso. L'invio pubblico del modulo e l'iscrizione sono temporaneamente sospesi.",
      subTesting: "Modalita' test attiva: invio mail e prove consentite su RoCe ScriptLab It."
    },
    en: {
      title: "Site under maintenance",
      subLocked: "Updates and testing in progress. Public form submission and subscription are temporarily suspended.",
      subTesting: "Testing mode active: mail sending and checks enabled on RoCe ScriptLab It."
    }
  };

  const state = {
    enabled: Boolean(DEFAULTS.enabled),
    lockActions: Boolean(DEFAULTS.lockActions),
    lang: "it",
    mountId: DEFAULTS.mountId
  };

  const listeners = new Set();

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getState() {
    return {
      enabled: state.enabled,
      lockActions: state.lockActions,
      lang: state.lang
    };
  }

  function render() {
    const mount = document.getElementById(state.mountId);
    if (!mount) return;

    if (!state.enabled) {
      mount.innerHTML = "";
      mount.style.display = "none";
      return;
    }

    const t = TEXTS[state.lang] || TEXTS.it;
    const sub = state.lockActions ? t.subLocked : t.subTesting;

    mount.style.display = "block";
    mount.innerHTML = `
      <div class="maintenance-box" role="alert">
        <p class="maintenance-title">${escapeHtml(t.title)}</p>
        <p class="maintenance-sub">${escapeHtml(sub)}</p>
      </div>
    `;
  }

  function notify() {
    render();
    listeners.forEach(fn => {
      try {
        fn(getState());
      } catch (e) {}
    });
  }

  function setConfig(opts) {
    if (!opts || typeof opts !== "object") return;
    if (typeof opts.enabled === "boolean") state.enabled = opts.enabled;
    if (typeof opts.lockActions === "boolean") state.lockActions = opts.lockActions;
    if (typeof opts.mountId === "string" && opts.mountId.trim()) state.mountId = opts.mountId.trim();
    if (opts.lang === "it" || opts.lang === "en") state.lang = opts.lang;
    notify();
  }

  function setEnabled(val) {
    state.enabled = Boolean(val);
    notify();
  }

  function setLockActions(val) {
    state.lockActions = Boolean(val);
    notify();
  }

  function setLang(lang) {
    state.lang = (lang === "en") ? "en" : "it";
    render();
  }

  function subscribe(fn) {
    if (typeof fn === "function") {
      listeners.add(fn);
      fn(getState());
    }
    return () => listeners.delete(fn);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render, { once: true });
  } else {
    render();
  }

  global.RoCeMaintenance = {
    setConfig,
    setEnabled,
    setLockActions,
    setLang,
    getState,
    subscribe,
    render
  };
})(window);
