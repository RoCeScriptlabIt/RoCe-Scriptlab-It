/* =========================================================================
   MODULO CONTATTI CONDIVISO - RoCe ScriptLab It (Parte 1/2)
   File: form-roce.js
   ========================================================================= */
(function (global) {
  "use strict";

  const I18N = {
    it: {
      tabsGuideLabel: "Tipo richiesta",
      secTabTitle: "Oggetto Mail",
      secSenderTitle: "Dati dello Scrivente",
      secMsgTitle: "Messaggio",
      reduceLabel: "Riduci",
      msgMissingEmail: "Inserisci un indirizzo email di riscontro valido prima di procedere.",
      msgMaintenanceLocked: "Invio temporaneamente sospeso per manutenzione.",
      lblOggetto: "Oggetto mail *",
      phOggetto: "Es. Informazioni su routine e compatibilità CAD",
      lblChiaveLic: "Numero / Chiave Licenza *",
      phChiaveLic: "Es. 2026_11_20_01",
      lblAmbito: "Ambito / Software Target *",
      phAmbito: "Es. AutoLISP / Automazione cartigli",
      lblDiritti: "Tipologia Diritti d'Autore",
      optNonEscl: "Non Esclusivo (Licenza d'uso)",
      optEscl: "Esclusivo (Cessione ad personam)",
      lblScriptRichiesto: "Nome Script / Routine *",
      phScriptRichiesto: "Es. Gestione Blocchi",
      lblNumPostazioni: "Numero Postazioni / PC *",
      lblSoggetto: "Tipologia *",
      optAzienda: "Azienda / Studio Professionale",
      optPrivato: "Privato",
      lblNome: "Nome / Ragione Sociale *",
      phNome: "Es. Studio Rossi Srl / Mario Rossi",
      lblEmail: "Email di Riscontro *",
      phEmail: "nome@studio.it",
      lblOs: "Sistema Operativo *",
      phOs: "Es. Windows 11",
      lblMessaggio: "Descrizione *",
      lblMailingList: "Desidero iscrivermi alla mailing list di <span class=\"gdpr-lead\">RoCe ScriptLab It</span> (facoltativo; alla data successiva dello scadere dei <span class=\"gdpr-lead\">90 giorni solari</span> dalla disiscrizione i dati verranno eliminati dalla banca dati di <span class=\"gdpr-lead\">RoCe ScriptLab It</span>).",
      btnSubscribeQuick: "Iscrivi",
      mlSubscribeNote: "Iscrive subito senza inviare la mail; se la casella è spuntata, l'iscrizione avviene in automatico con Invia Mail.",
      mlMissingEmail: "Inserisci prima un indirizzo email valido qui sopra.",
      mlMissingConsent: "Spunta prima la casella di consenso alla mailing list.",
      mlSubscribing: "Iscrizione in corso...",
      mlSubscribedOk: "Iscrizione alla mailing list di RoCe ScriptLab It registrata.",
      btnSubmit: "Invia Mail",
      btnSending: "Invio in corso...",
      msgMissingUrl: "Configura prima WEB_APP_URL con l'indirizzo /exec della Web App di Google Apps Script.",
      msgSentOk: "Richiesta inviata correttamente. Riceverai riscontro all'indirizzo indicato.",
      msgSentErr: "Errore durante l'invio: ",
      defaultTabDesc: "Scegli uno dei 4 pulsanti qui sopra per impostare il tipo di richiesta e i campi dedicati.",
      defaultMsgPh: "Scrivi qui il tuo messaggio...",
      tabs: {
        PRIMO_CONTATTO: {
          label: "Primo<br>contatto",
          desc: "Scegli uno dei 4 pulsanti per impostare l'oggetto mail e i campi dedicati.",
          msgPh: "Scrivi qui la tua richiesta o domanda..."
        },
        SVILUPPO_PERSONALIZZATO: {
          label: "Sviluppo personalizzato",
          desc: "Richiedi una routine o un'automazione su misura indicando ambito e tipologia di diritti.",
          msgPh: "Descrivi input, output atteso, flusso di lavoro e tempistiche desiderate..."
        },
        ASSISTENZA: {
          label: "Assistenza",
          desc: "Inserisci il numero/chiave licenza: il sistema collegherà automaticamente il nome dello script alla tua richiesta.",
          msgPh: "Descrivi il comportamento riscontrato, eventuali messaggi di errore o aggiornamenti richiesti..."
        },
        LICENZA: {
          label: "Licenza",
          desc: "Richiedi una licenza d'uso indicando la routine e il numero di postazioni da attivare.",
          msgPh: "Aggiungi eventuali note per l'attivazione o per l'intestazione fiscale..."
        }
      }
    },
    en: {
      tabsGuideLabel: "Request type",
      secTabTitle: "Mail Subject",
      secSenderTitle: "Sender Information",
      secMsgTitle: "Message",
      reduceLabel: "Reduce",
      msgMissingEmail: "Please enter a valid reply email address before continuing.",
      msgMaintenanceLocked: "Submission temporarily suspended for maintenance.",
      lblOggetto: "Mail subject *",
      phOggetto: "e.g. Routine capabilities and CAD compatibility",
      lblChiaveLic: "License Number / Key *",
      phChiaveLic: "e.g. 2026_11_20_01",
      lblAmbito: "Scope / Target Software *",
      phAmbito: "e.g. AutoLISP / Title block automation",
      lblDiritti: "Copyright / Licensing Type",
      optNonEscl: "Non-Exclusive (Usage License)",
      optEscl: "Exclusive (Custom Copyright Assignment)",
      lblScriptRichiesto: "Script / Routine Name *",
      phScriptRichiesto: "e.g. Block Manager",
      lblNumPostazioni: "Number of Seats / PCs *",
      lblSoggetto: "Account Type *",
      optAzienda: "Company / Engineering Studio",
      optPrivato: "Private Individual",
      lblNome: "Name / Company Name *",
      phNome: "e.g. Acme Studio Ltd / John Doe",
      lblEmail: "Reply Email *",
      phEmail: "name@studio.com",
      lblOs: "Operating System *",
      phOs: "e.g. Windows 11",
      lblMessaggio: "Description *",
      lblMailingList: "I would like to subscribe to the <span class=\"gdpr-lead\">RoCe ScriptLab It</span> mailing list (optional; on the day following the expiry of <span class=\"gdpr-lead\">90 solar days</span> from unsubscription, your data will be deleted from the <span class=\"gdpr-lead\">RoCe ScriptLab It</span> database).",
      btnSubscribeQuick: "Subscribe",
      mlSubscribeNote: "Subscribes right away without sending the inquiry mail; if checked, subscribing happens automatically with Send Mail.",
      mlMissingEmail: "Enter a valid email address above first.",
      mlMissingConsent: "Tick the mailing list consent box first.",
      mlSubscribing: "Subscribing...",
      mlSubscribedOk: "Subscribed to RoCe ScriptLab It mailing list.",
      btnSubmit: "Send Mail",
      btnSending: "Sending...",
      msgMissingUrl: "Please set WEB_APP_URL to your Google Apps Script /exec Web App URL first.",
      msgSentOk: "Request sent successfully. We will reply to your email address.",
      msgSentErr: "Error while sending: ",
      defaultTabDesc: "Pick one of the 4 buttons above to set the request type and dedicated fields.",
      defaultMsgPh: "Write your message here...",
      tabs: {
        PRIMO_CONTATTO: {
          label: "First<br>contact",
          desc: "Pick one of the 4 buttons to set the mail subject and dedicated fields.",
          msgPh: "Write your inquiry or message here..."
        },
        SVILUPPO_PERSONALIZZATO: {
          label: "Custom development",
          desc: "Request a tailored routine or workflow automation specifying scope and copyright option.",
          msgPh: "Describe inputs, expected outputs, workflow, and desired timeline..."
        },
        ASSISTENZA: {
          label: "Support",
          desc: "Enter your license number/key: the system will automatically link the script name to your request.",
          msgPh: "Describe the observed behavior, error messages, or update needed..."
        },
        LICENZA: {
          label: "License",
          desc: "Request a usage license specifying the routine and number of seats to activate.",
          msgPh: "Add activation notes or billing details..."
        }
      }
    }
  };

  const state = {
    lang: "it",
    webAppUrl: "",
    mountId: "roceFormMount",
    currentTipo: null,
    isMsgExpanded: false,
    isSubmitting: false,
    context: {
      routineTitle: "",
      categoryLabel: "",
      sheetId: ""
    },
    lastAutoRoutine: "",
    lastAutoCategory: ""
  };

  function getDict() {
    return I18N[state.lang] || I18N.it;
  }

  function getMaintenanceState() {
    if (global.RoCeMaintenance && typeof global.RoCeMaintenance.getState === "function") {
      return global.RoCeMaintenance.getState();
    }
    return { enabled: false, lockActions: false, passphrase: "", lang: state.lang };
  }

  function isActionLocked() {
    const m = getMaintenanceState();
    return Boolean(m.enabled && m.lockActions);
  }

  function buildTemplateHtml() {
    return `
      <div id="rcMsgBackdrop" class="msg-backdrop"></div>
      <aside id="formCol" class="form-col" aria-label="Modulo richieste">
        <section class="card">
          <div class="tabs-header-row">
            <span id="rcTabsGuideLabel" class="tabs-guide-label"></span>
          </div>

          <nav class="tabs" aria-label="Request sections">
            <button type="button" class="tab-btn" data-tab="PRIMO_CONTATTO" id="rc_tab_PRIMO_CONTATTO"></button>
            <button type="button" class="tab-btn" data-tab="SVILUPPO_PERSONALIZZATO" id="rc_tab_SVILUPPO_PERSONALIZZATO"></button>
            <button type="button" class="tab-btn" data-tab="ASSISTENZA" id="rc_tab_ASSISTENZA"></button>
            <button type="button" class="tab-btn" data-tab="LICENZA" id="rc_tab_LICENZA"></button>
          </nav>

          <p id="rcTabDescription" class="tab-desc"></p>

          <form id="roceForm" novalidate>
            <div id="rcSecMsgTitle" class="section-title">
              <span id="rcSecMsgLabel"></span>
            </div>
            <div id="rcMsgAnchor">
              <div id="rcMsgBoxWrap" class="grid msg-box-wrap">
                <div class="full msg-modal-body">
                  <div id="rcMsgEditorShell" class="msg-editor-shell">
                    <label id="rcLblMessaggio" class="msg-faded-label" for="messaggio"></label>
                    <textarea id="messaggio" required></textarea>
                  </div>
                  <div class="msg-top-bar">
                    <button type="button" id="rcBtnReduceMsgModal" class="msg-reduce-btn"></button>
                    <div class="msg-modal-submit">
                      <button type="button" id="rcSubmitBtnModal" class="submit-btn msg-modal-send-compact"></button>
                    </div>
                  </div>
                  <div id="rcMsgEmailAlert" class="msg-alert-inline" role="alert"></div>
                </div>
              </div>
            </div>

            <div id="rcSecTabTitle" class="section-title"></div>

            <div id="rc_fields_PRIMO_CONTATTO" class="tab-fields">
              <div class="full">
                <label id="rcLblOggetto" for="oggetto_contatto"></label>
                <input type="text" id="oggetto_contatto">
              </div>
            </div>

            <div id="rc_fields_ASSISTENZA" class="tab-fields">
              <div class="full">
                <label id="rcLblChiaveLic" for="chiave_licenza"></label>
                <input type="text" id="chiave_licenza">
              </div>
            </div>

            <div id="rc_fields_SVILUPPO_PERSONALIZZATO" class="tab-fields">
              <div>
                <label id="rcLblAmbito" for="ambito"></label>
                <input type="text" id="ambito">
              </div>
              <div>
                <label id="rcLblDiritti" for="tipo_diritti"></label>
                <select id="tipo_diritti">
                  <option value="Non Esclusivo" id="rcOptNonEscl"></option>
                  <option value="Esclusivo" id="rcOptEscl"></option>
                </select>
              </div>
            </div>

            <div id="rc_fields_LICENZA" class="tab-fields">
              <div>
                <label id="rcLblScriptRichiesto" for="script_richiesto"></label>
                <input type="text" id="script_richiesto">
              </div>
              <div>
                <label id="rcLblNumPostazioni" for="num_postazioni"></label>
                <input type="number" id="num_postazioni" value="1" min="1">
              </div>
            </div>

            <div id="rcSecSenderTitle" class="section-title"></div>
            <div class="grid">
              <div>
                <label id="rcLblSoggetto" for="tipo_soggetto"></label>
                <select id="tipo_soggetto">
                  <option value="Azienda" id="rcOptAzienda" selected></option>
                  <option value="Privato" id="rcOptPrivato"></option>
                </select>
              </div>

              <div>
                <label id="rcLblNome" for="nome"></label>
                <input type="text" id="nome" required>
              </div>

              <div>
                <label id="rcLblEmail" for="email"></label>
                <input type="email" id="email" required>
              </div>

              <div class="full ml-quick-box">
                <div class="checkbox-wrap">
                  <input type="checkbox" id="consenso_mailing_list" name="consenso_mailing_list">
                  <label for="consenso_mailing_list" id="rcLblMailingList" class="checkbox-label"></label>
                </div>
                <div class="ml-action-row">
                  <button type="button" id="rcBtnSubscribeQuick" class="ml-sub-btn"></button>
                  <span id="rcMlSubscribeNote" class="ml-note-text"></span>
                </div>
                <span id="rcMlQuickStatus" class="ml-quick-status" role="status"></span>
              </div>

              <div>
                <label id="rcLblOs" for="os"></label>
                <input type="text" id="os" required>
              </div>
            </div>

            <button type="submit" id="rcSubmitBtn" class="submit-btn"></button>
            <div id="rcFeedback" class="feedback" role="status"></div>
          </form>
        </section>
      </aside>
    `;
  }

  global.__RoCeFormPart1 = {
    I18N,
    state,
    getDict,
    getMaintenanceState,
    isActionLocked,
    buildTemplateHtml
  };
})(window);

/* =========================================================================
   MODULO CONTATTI CONDIVISO - RoCe ScriptLab It (Parte 2/2)
   File: form-roce.js
   ========================================================================= */
(function (global) {
  "use strict";

  const part1 = global.__RoCeFormPart1;
  if (!part1) return;

  const { state, getDict, getMaintenanceState, isActionLocked, buildTemplateHtml } = part1;

  function el(id) {
    return document.getElementById(id);
  }

  function hasValidEmailFormat(val) {
    const clean = String(val || "").trim();
    if (!clean) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean);
  }

  function syncFadedMessageLabel() {
    const ta = el("messaggio");
    const shell = el("rcMsgEditorShell");
    if (!ta || !shell) return;
    shell.classList.toggle("has-text", ta.value.trim().length > 0);
  }

  function clearEmailValidationNotice() {
    const emailEl = el("email");
    const alertEl = el("rcMsgEmailAlert");
    if (emailEl) emailEl.classList.remove("is-field-error");
    if (alertEl) {
      alertEl.textContent = "";
      alertEl.classList.remove("is-visible");
    }
  }

  function checkEmailFieldReady(focusOnFail, showFeedbackBanner) {
    const dict = getDict();
    const emailEl = el("email");
    const alertEl = el("rcMsgEmailAlert");
    const val = emailEl ? (emailEl.value || "").trim() : "";
    const valid = hasValidEmailFormat(val);

    if (!valid) {
      if (emailEl) emailEl.classList.add("is-field-error");
      if (alertEl) {
        alertEl.textContent = dict.msgMissingEmail;
        alertEl.classList.add("is-visible");
      }
      if (showFeedbackBanner !== false) {
        showFeedback("err", dict.msgMissingEmail);
      }
      if (focusOnFail && emailEl) {
        emailEl.focus();
      }
      return false;
    }

    clearEmailValidationNotice();
    if (showFeedbackBanner !== false) {
      hideFeedback();
    }
    return true;
  }

  function hideFeedback() {
    const fb = el("rcFeedback");
    if (!fb) return;
    fb.className = "feedback";
    fb.textContent = "";
  }

  function showFeedback(type, text) {
    const fb = el("rcFeedback");
    if (!fb) return;
    fb.className = "feedback " + type;
    fb.textContent = text;
  }

  function updateRequiredAttributes() {
    if (el("oggetto_contatto")) el("oggetto_contatto").required = (state.currentTipo === "PRIMO_CONTATTO");
    if (el("chiave_licenza")) el("chiave_licenza").required = (state.currentTipo === "ASSISTENZA");
    if (el("ambito")) el("ambito").required = (state.currentTipo === "SVILUPPO_PERSONALIZZATO");
    if (el("script_richiesto")) el("script_richiesto").required = (state.currentTipo === "LICENZA");
    if (el("num_postazioni")) el("num_postazioni").required = (state.currentTipo === "LICENZA");
  }

  function syncMaintenanceLockUI() {
    const dict = getDict();
    const locked = isActionLocked();
    const submitBtn = el("rcSubmitBtn");
    const modalBtn = el("rcSubmitBtnModal");
    const subBtn = el("rcBtnSubscribeQuick");

    if (submitBtn && !state.isSubmitting) {
      submitBtn.disabled = locked;
      submitBtn.innerHTML = dict.btnSubmit;
    }
    if (modalBtn && !state.isSubmitting) {
      modalBtn.disabled = locked;
      modalBtn.innerHTML = dict.btnSubmit;
    }
    if (subBtn) {
      subBtn.disabled = locked;
    }
  }

  function syncMessageModalState() {
    const wrap = el("rcMsgBoxWrap");
    const anchor = el("rcMsgAnchor");
    const reduceBtn = el("rcBtnReduceMsgModal");
    const dict = getDict();

    document.body.classList.toggle("is-msg-modal-open", state.isMsgExpanded);
    if (wrap && anchor) {
      if (state.isMsgExpanded) {
        if (wrap.parentElement !== document.body) {
          document.body.appendChild(wrap);
        }
        wrap.classList.add("is-centered-modal");
      } else {
        wrap.classList.remove("is-centered-modal");
        if (wrap.parentElement !== anchor) {
          anchor.appendChild(wrap);
        }
      }
    }
    if (reduceBtn) reduceBtn.textContent = dict.reduceLabel;
  }

  function setMessageExpanded(expand, focusField) {
    state.isMsgExpanded = Boolean(expand);
    syncMessageModalState();
    if (state.isMsgExpanded && focusField !== false) {
      const ta = el("messaggio");
      if (ta) ta.focus({ preventScroll: true });
    }
  }

  function closeMessageModalOnly() {
    if (state.isMsgExpanded) {
      setMessageExpanded(false, false);
      const ta = el("messaggio");
      if (ta) ta.blur();
    }
  }

  function handleSendMailAction() {
    const dict = getDict();
    if (isActionLocked()) {
      showFeedback("err", dict.msgMaintenanceLocked);
      return;
    }

    const okEmail = checkEmailFieldReady(false, true);
    if (!state.isMsgExpanded) {
      setMessageExpanded(true, okEmail);
      if (!okEmail) {
        const emailEl = el("email");
        if (emailEl) emailEl.focus();
      }
      return;
    }
    if (!okEmail) {
      const emailEl = el("email");
      if (emailEl) emailEl.focus();
      return;
    }
    const formEl = el("roceForm");
    if (formEl) {
      if (typeof formEl.requestSubmit === "function") {
        formEl.requestSubmit();
      } else {
        submitForm(new Event("submit", { cancelable: true }));
      }
    }
  }

  function reduceMessageModalWithEmailCheck() {
    const okEmail = checkEmailFieldReady(false, true);
    closeMessageModalOnly();
    if (!okEmail) {
      const emailEl = el("email");
      if (emailEl) {
        emailEl.scrollIntoView({ behavior: "smooth", block: "center" });
        emailEl.focus();
      }
    }
  }

  function applyContextToFields() {
    const routine = String(state.context.routineTitle || "").trim();
    const category = String(state.context.categoryLabel || "").trim();

    const scriptInput = el("script_richiesto");
    const oggettoInput = el("oggetto_contatto");
    const ambitoInput = el("ambito");

    if (scriptInput && routine && (!scriptInput.value.trim() || scriptInput.value === state.lastAutoRoutine)) {
      scriptInput.value = routine;
    }
    if (oggettoInput && routine && (!oggettoInput.value.trim() || oggettoInput.value === state.lastAutoRoutine)) {
      oggettoInput.value = routine;
    }
    if (ambitoInput && category && (!ambitoInput.value.trim() || ambitoInput.value === state.lastAutoCategory)) {
      ambitoInput.value = category;
    }

    state.lastAutoRoutine = routine;
    state.lastAutoCategory = category;
  }

  function applyTranslations() {
    const dict = getDict();

    if (el("rcTabsGuideLabel")) el("rcTabsGuideLabel").innerHTML = dict.tabsGuideLabel;
    if (el("rcSecTabTitle")) el("rcSecTabTitle").innerHTML = dict.secTabTitle;
    if (el("rcSecSenderTitle")) el("rcSecSenderTitle").innerHTML = dict.secSenderTitle;
    if (el("rcSecMsgLabel")) el("rcSecMsgLabel").innerHTML = dict.secMsgTitle;

    if (el("rcLblOggetto")) el("rcLblOggetto").innerHTML = dict.lblOggetto;
    if (el("oggetto_contatto")) el("oggetto_contatto").placeholder = dict.phOggetto;
    if (el("rcLblChiaveLic")) el("rcLblChiaveLic").innerHTML = dict.lblChiaveLic;
    if (el("chiave_licenza")) el("chiave_licenza").placeholder = dict.phChiaveLic;
    if (el("rcLblAmbito")) el("rcLblAmbito").innerHTML = dict.lblAmbito;
    if (el("ambito")) el("ambito").placeholder = dict.phAmbito;
    if (el("rcLblDiritti")) el("rcLblDiritti").innerHTML = dict.lblDiritti;
    if (el("rcOptNonEscl")) el("rcOptNonEscl").innerHTML = dict.optNonEscl;
    if (el("rcOptEscl")) el("rcOptEscl").innerHTML = dict.optEscl;
    if (el("rcLblScriptRichiesto")) el("rcLblScriptRichiesto").innerHTML = dict.lblScriptRichiesto;
    if (el("script_richiesto")) el("script_richiesto").placeholder = dict.phScriptRichiesto;
    if (el("rcLblNumPostazioni")) el("rcLblNumPostazioni").innerHTML = dict.lblNumPostazioni;

    if (el("rcLblSoggetto")) el("rcLblSoggetto").innerHTML = dict.lblSoggetto;
    if (el("rcOptAzienda")) el("rcOptAzienda").innerHTML = dict.optAzienda;
    if (el("rcOptPrivato")) el("rcOptPrivato").innerHTML = dict.optPrivato;
    if (el("rcLblNome")) el("rcLblNome").innerHTML = dict.lblNome;
    if (el("nome")) el("nome").placeholder = dict.phNome;
    if (el("rcLblEmail")) el("rcLblEmail").innerHTML = dict.lblEmail;
    if (el("email")) el("email").placeholder = dict.phEmail;
    if (el("rcLblOs")) el("rcLblOs").innerHTML = dict.lblOs;
    if (el("os")) el("os").placeholder = dict.phOs;
    if (el("rcLblMessaggio")) el("rcLblMessaggio").innerHTML = dict.lblMessaggio;
    if (el("rcLblMailingList")) el("rcLblMailingList").innerHTML = dict.lblMailingList;
    if (el("rcBtnSubscribeQuick")) el("rcBtnSubscribeQuick").innerHTML = dict.btnSubscribeQuick;
    if (el("rcMlSubscribeNote")) el("rcMlSubscribeNote").innerHTML = dict.mlSubscribeNote;

    if (el("rcBtnReduceMsgModal")) el("rcBtnReduceMsgModal").textContent = dict.reduceLabel;

    Object.keys(dict.tabs).forEach(key => {
      const tabEl = el("rc_tab_" + key);
      if (tabEl) tabEl.innerHTML = dict.tabs[key].label;
    });

    const tMeta = state.currentTipo ? dict.tabs[state.currentTipo] : null;
    if (el("rcTabDescription")) el("rcTabDescription").innerHTML = tMeta ? tMeta.desc : dict.defaultTabDesc;
    if (el("messaggio")) el("messaggio").placeholder = tMeta ? tMeta.msgPh : dict.defaultMsgPh;

    syncFadedMessageLabel();
    syncMaintenanceLockUI();
  }

  function selectTabByName(tabName) {
    document.querySelectorAll("#formCol .tab-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.tab === tabName);
    });
    state.currentTipo = tabName;

    document.querySelectorAll("#formCol .tab-fields").forEach(box => box.classList.remove("active"));
    const fieldsEl = el("rc_fields_" + state.currentTipo);
    if (fieldsEl) fieldsEl.classList.add("active");

    updateRequiredAttributes();
    hideFeedback();
    applyTranslations();
  }

  async function subscribeMailingListDirect() {
    const dict = getDict();
    if (isActionLocked()) {
      const statusEl = el("rcMlQuickStatus");
      if (statusEl) {
        statusEl.style.color = "#fb923c";
        statusEl.textContent = dict.msgMaintenanceLocked;
      }
      return;
    }

    const emailEl = el("email");
    const nomeEl = el("nome");
    const checkEl = el("consenso_mailing_list");
    const statusEl = el("rcMlQuickStatus");
    const btnEl = el("rcBtnSubscribeQuick");
    const maint = getMaintenanceState();

    const email = emailEl ? (emailEl.value || "").trim() : "";
    if (!hasValidEmailFormat(email)) {
      if (emailEl) emailEl.classList.add("is-field-error");
      if (statusEl) {
        statusEl.style.color = "#fb923c";
        statusEl.textContent = dict.mlMissingEmail;
      }
      if (emailEl) emailEl.focus();
      return;
    }
    clearEmailValidationNotice();

    if (!checkEl || !checkEl.checked) {
      if (statusEl) {
        statusEl.style.color = "#fde68a";
        statusEl.textContent = dict.mlMissingConsent;
      }
      return;
    }

    if (!state.webAppUrl || !state.webAppUrl.startsWith("https://script.google.com/macros/s/")) {
      if (statusEl) {
        statusEl.style.color = "#fca5a5";
        statusEl.textContent = dict.msgMissingUrl;
      }
      return;
    }

    if (btnEl) btnEl.disabled = true;
    if (statusEl) {
      statusEl.style.color = "#93c5fd";
      statusEl.textContent = dict.mlSubscribing;
    }

    const payload = {
      azione: "ISCRIZIONE_MAILING_LIST",
      lingua: state.lang.toUpperCase(),
      nome: nomeEl ? (nomeEl.value || "").trim() : "",
      email: email
    };
    if (maint.passphrase) {
      payload.parola_ordine = maint.passphrase;
    }

    try {
      await fetch(state.webAppUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      if (statusEl) {
        statusEl.style.color = "#a7f3d0";
        statusEl.textContent = dict.mlSubscribedOk;
      }
    } catch (err) {
      if (statusEl) {
        statusEl.style.color = "#fca5a5";
        statusEl.textContent = dict.msgSentErr + err.message;
      }
    } finally {
      if (btnEl) btnEl.disabled = isActionLocked();
    }
  }

  async function submitForm(event) {
    event.preventDefault();
    const dict = getDict();

    if (isActionLocked()) {
      setMessageExpanded(false, false);
      showFeedback("err", dict.msgMaintenanceLocked);
      return;
    }

    setMessageExpanded(false, false);
    hideFeedback();

    if (!checkEmailFieldReady(true, true)) {
      return;
    }

    const maint = getMaintenanceState();
    const messaggio = el("messaggio") ? el("messaggio").value.trim() : "";

    if (!state.webAppUrl || !state.webAppUrl.startsWith("https://script.google.com/macros/s/")) {
      showFeedback("err", dict.msgMissingUrl);
      return;
    }

    state.isSubmitting = true;
    const btn = el("rcSubmitBtn");
    const modalBtn = el("rcSubmitBtnModal");
    if (btn) {
      btn.disabled = true;
      btn.textContent = dict.btnSending;
    }
    if (modalBtn) {
      modalBtn.disabled = true;
      modalBtn.textContent = dict.btnSending;
    }

    const payload = {
      azione: "RICHIESTA_WEB",
      tipo_richiesta: state.currentTipo || "NON_SPECIFICATO",
      lingua: state.lang,
      scheda_id: state.context.sheetId || "",
      oggetto_contatto: el("oggetto_contatto") ? el("oggetto_contatto").value.trim() : "",
      chiave_licenza: el("chiave_licenza") ? el("chiave_licenza").value.trim() : "",
      ambito: el("ambito") ? el("ambito").value.trim() : "",
      tipo_diritti: el("tipo_diritti") ? el("tipo_diritti").value : "Non Esclusivo",
      script_richiesto: el("script_richiesto") ? el("script_richiesto").value.trim() : "",
      num_postazioni: el("num_postazioni") ? el("num_postazioni").value : "1",
      tipo_soggetto: el("tipo_soggetto") ? el("tipo_soggetto").value : "Azienda",
      nome: el("nome") ? el("nome").value.trim() : "",
      email: el("email") ? el("email").value.trim() : "",
      os: el("os") ? el("os").value.trim() : "",
      messaggio: messaggio,
      consenso_mailing_list: el("consenso_mailing_list") ? Boolean(el("consenso_mailing_list").checked) : false
    };

    if (maint.passphrase) {
      payload.parola_ordine = maint.passphrase;
    }

    try {
      await fetch(state.webAppUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });

      showFeedback("ok", dict.msgSentOk);
      if (el("roceForm")) el("roceForm").reset();
      if (el("tipo_soggetto")) el("tipo_soggetto").value = "Azienda";
      if (el("consenso_mailing_list")) el("consenso_mailing_list").checked = false;
      if (el("rcMlQuickStatus")) el("rcMlQuickStatus").textContent = "";
      state.lastAutoRoutine = "";
      state.lastAutoCategory = "";
      clearEmailValidationNotice();
      applyContextToFields();
      syncFadedMessageLabel();
    } catch (err) {
      showFeedback("err", dict.msgSentErr + err.message);
    } finally {
      state.isSubmitting = false;
      syncMaintenanceLockUI();
    }
  }

  function bindEvents() {
    document.querySelectorAll("#formCol .tab-btn").forEach(btn => {
      btn.addEventListener("click", () => selectTabByName(btn.dataset.tab));
    });

    if (el("rcMsgBackdrop")) el("rcMsgBackdrop").addEventListener("click", closeMessageModalOnly);
    if (el("rcBtnReduceMsgModal")) el("rcBtnReduceMsgModal").addEventListener("click", reduceMessageModalWithEmailCheck);
    if (el("rcSubmitBtnModal")) el("rcSubmitBtnModal").addEventListener("click", handleSendMailAction);
    if (el("rcBtnSubscribeQuick")) el("rcBtnSubscribeQuick").addEventListener("click", subscribeMailingListDirect);
    if (el("roceForm")) el("roceForm").addEventListener("submit", submitForm);

    const emailEl = el("email");
    if (emailEl) {
      emailEl.addEventListener("input", () => {
        if (hasValidEmailFormat(emailEl.value)) {
          clearEmailValidationNotice();
          hideFeedback();
        }
      });
    }

    const msgEl = el("messaggio");
    if (msgEl) {
      msgEl.addEventListener("input", () => {
        syncFadedMessageLabel();
        if (!state.isMsgExpanded) setMessageExpanded(true, false);
        if (!msgEl.value.trim()) {
          clearEmailValidationNotice();
          hideFeedback();
        }
      });
      msgEl.addEventListener("focus", () => {
        syncFadedMessageLabel();
        if (!state.isMsgExpanded) setMessageExpanded(true, false);
      });
    }

    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && state.isMsgExpanded) {
        closeMessageModalOnly();
      }
    });

    if (global.RoCeMaintenance && typeof global.RoCeMaintenance.subscribe === "function") {
      global.RoCeMaintenance.subscribe(() => {
        syncMaintenanceLockUI();
      });
    }
  }

  function init(options) {
    const opts = options || {};
    if (typeof opts.mountId === "string" && opts.mountId.trim()) state.mountId = opts.mountId.trim();
    if (typeof opts.webAppUrl === "string") state.webAppUrl = opts.webAppUrl.trim();
    if (opts.lang === "it" || opts.lang === "en") state.lang = opts.lang;
    if (opts.context && typeof opts.context === "object") {
      state.context = Object.assign({}, state.context, opts.context);
    }

    const mountNode = el(state.mountId);
    if (!mountNode) return;

    mountNode.innerHTML = buildTemplateHtml();
    bindEvents();
    updateRequiredAttributes();
    applyTranslations();
    applyContextToFields();
  }

  function setLang(lang) {
    state.lang = (lang === "en") ? "en" : "it";
    hideFeedback();
    if (el("rcMlQuickStatus")) el("rcMlQuickStatus").textContent = "";
    applyTranslations();
  }

  function setContext(ctx) {
    if (!ctx || typeof ctx !== "object") return;
    state.context = Object.assign({}, state.context, ctx);
    applyContextToFields();
  }

  global.RoCeForm = {
    init,
    setLang,
    setContext
  };
})(window);
