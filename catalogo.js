(function (global) {
  "use strict";

  const CATEGORIE_ROCE = [
    { id: "AUTOCAD", it: "AutoCAD", en: "AutoCAD" },
    { id: "OFFICE", it: "Office", en: "Office" },
    { id: "MODELLI_EW", it: "Modelli Excel e Word", en: "Excel & Word Templates" },
    { id: "ALTRI", it: "Altri programmi", en: "Other Software" }
  ];

  const CATALOGO_ROCE = [
    {
      id: "gestione-blocchi",
      categoria: "AUTOCAD",
      stato: "pronto",
      titolo: { it: "Gestione Blocchi", en: "Block Manager" },
      descrizione: {
        it: "Ispezione, rinomina e pulizia guidata dei blocchi con report rapido.",
        en: "Guided inspection, renaming, and cleanup of blocks with quick reporting."
      },
      dettagli: {
        it: "Individua blocchi non usati o duplicati e genera un riepilogo prima della pulizia.",
        en: "Identifies unused or duplicate blocks and builds a review summary before cleanup."
      },
      compatibilita: "Windows / CAD",
      licenzaDefault: "Non Esclusivo"
    },
    {
      id: "automazione-cartigli",
      categoria: "AUTOCAD",
      stato: "pronto",
      titolo: { it: "Automazione Cartigli", en: "Title Block Automation" },
      descrizione: {
        it: "Compilazione e sincronizzazione massiva degli attributi cartiglio.",
        en: "Batch filling and synchronization of title block attributes."
      },
      dettagli: {
        it: "Allinea revisioni, date, codici commessa e campi standard su più layout.",
        en: "Aligns revisions, dates, project codes, and standard fields across layouts."
      },
      compatibilita: "Windows / CAD",
      licenzaDefault: "Non Esclusivo"
    },
    {
      id: "report-distinte-office",
      categoria: "OFFICE",
      stato: "pronto",
      titolo: { it: "Distinte Office", en: "Office Schedule" },
      descrizione: {
        it: "Estrazione e formattazione ordinata di distinte e riepiloghi tecnici.",
        en: "Structured extraction and formatting of schedules and technical summaries."
      },
      dettagli: {
        it: "Organizza voci, quantità e note in tabelle pronte per la revisione.",
        en: "Organizes items, quantities, and notes into tables ready for review."
      },
      compatibilita: "Windows / Macintosh / Office",
      licenzaDefault: "Non Esclusivo"
    },
    {
      id: "modello-preventivo-licenze",
      categoria: "MODELLI_EW",
      stato: "pronto",
      titolo: { it: "Modello Offerta", en: "Quote Template" },
      descrizione: {
        it: "Modello strutturato per preventivi, licenze postazione e condizioni.",
        en: "Structured template for quotes, per-seat licenses, and terms."
      },
      dettagli: {
        it: "Include sezioni pronte per voci di spesa, perimetro d'uso e condizioni.",
        en: "Includes structured sections for line items, usage scope, and terms."
      },
      compatibilita: "Windows / Macintosh / Excel & Word",
      licenzaDefault: "Non Esclusivo"
    },
    {
      id: "rhino-estrazione-curve",
      categoria: "ALTRI",
      stato: "pronto",
      titolo: { it: "Curve Rhino", en: "Rhino Curves" },
      descrizione: {
        it: "Selezione, verifica e preparazione rapida di curve per flussi tecnici.",
        en: "Quick selection, verification, and preparation of curves for technical workflows."
      },
      dettagli: {
        it: "Filtra curve aperte o chiuse e controlla la qualità geometrica.",
        en: "Filters open or closed curves and checks geometric quality."
      },
      compatibilita: "Windows / Macintosh",
      licenzaDefault: "Non Esclusivo"
    }
  ];

  function slotLavorazione(catId, pos) {
    return {
      id: "__work__" + catId.toLowerCase() + "__" + pos,
      categoria: catId,
      stato: "in_lavorazione",
      titolo: { it: "In lavorazione", en: "In progress" },
      descrizione: {
        it: "Casella libera per una nuova voce in questa categoria.",
        en: "Open slot for a new item in this category."
      },
      dettagli: { it: "", en: "" },
      compatibilita: "Windows / Macintosh",
      licenzaDefault: "Non Esclusivo"
    };
  }

  function costruisciGrigliaCategoria(catId, extraRighe2x1, lista) {
    const items = (Array.isArray(lista) ? lista : CATALOGO_ROCE).filter(x => x && x.categoria === catId);
    const righeDaVoci = items.length > 6 ? Math.ceil((items.length - 6) / 2) : 0;
    const righeExtra = Math.max(righeDaVoci, Math.max(0, Number(extraRighe2x1) || 0));
    const totale = 6 + (righeExtra * 2);
    const caselle = [];

    for (let i = 0; i < totale; i++) {
      caselle.push({
        indice: i,
        posizione: i + 1,
        sezione: i < 6 ? "matrice_2x3" : "riga_2x1",
        riga2x1: i < 6 ? null : Math.floor((i - 6) / 2) + 1,
        colonna2x1: i < 6 ? null : ((i - 6) % 2) + 1,
        item: items[i] || slotLavorazione(catId, i + 1)
      });
    }

    return { categoria: catId, righeExtra2x1: righeExtra, totaleCaselle: totale, caselle };
  }

  function salvaSchedaInCatalogo(input, opts, lista) {
    const base = Array.isArray(lista) ? lista.slice() : CATALOGO_ROCE.slice();
    const catId = (input && input.categoria) || "AUTOCAD";
    const scheda = {
      id: String((input && input.id) || ("scheda-" + Date.now())).trim(),
      categoria: catId,
      stato: (input && input.stato) === "in_lavorazione" ? "in_lavorazione" : "pronto",
      titolo: {
        it: String((input && input.titolo && input.titolo.it) || input.titoloIt || "").trim(),
        en: String((input && input.titolo && input.titolo.en) || input.titoloEn || "").trim()
      },
      descrizione: {
        it: String((input && input.descrizione && input.descrizione.it) || input.descIt || "").trim(),
        en: String((input && input.descrizione && input.descrizione.en) || input.descEn || "").trim()
      },
      dettagli: {
        it: String((input && input.dettagli && input.dettagli.it) || input.dettagliIt || "").trim(),
        en: String((input && input.dettagli && input.dettagli.en) || input.dettagliEn || "").trim()
      },
      compatibilita: String((input && input.compatibilita) || "Windows / Macintosh").trim(),
      licenzaDefault: String((input && input.licenzaDefault) || "Non Esclusivo").trim()
    };

    const idx = base.findIndex(x => x && x.id === scheda.id);
    if (idx !== -1) {
      base[idx] = Object.assign({}, base[idx], scheda);
      return {
        catalogo: base,
        scheda: base[idx],
        azione: "aggiornata",
        griglia: costruisciGrigliaCategoria(catId, opts && opts.extraRighe2x1, base)
      };
    }

    let righeExtra = Math.max(0, Number(opts && opts.extraRighe2x1) || 0);
    const vociCat = base.filter(x => x && x.categoria === catId);
    let capienza = 6 + (righeExtra * 2);
    if (vociCat.length >= capienza) {
      righeExtra = vociCat.length < 6 ? 0 : Math.max(righeExtra, Math.ceil((vociCat.length - 6) / 2)) + 1;
      capienza = 6 + (righeExtra * 2);
    }

    let inserita = false;
    let conteggio = 0;
    for (let i = 0; i < base.length; i++) {
      if (base[i] && base[i].categoria === catId) {
        if (conteggio < capienza && base[i].stato === "in_lavorazione") {
          base[i] = scheda;
          inserita = true;
          break;
        }
        conteggio++;
      }
    }
    if (!inserita) base.push(scheda);

    return {
      catalogo: base,
      scheda,
      azione: "creata",
      griglia: costruisciGrigliaCategoria(catId, righeExtra, base)
    };
  }

  global.CATEGORIE_ROCE = CATEGORIE_ROCE;
  global.CATALOGO_ROCE = CATALOGO_ROCE;
  global.RoCeCatalogoAPI = { costruisciGrigliaCategoria, salvaSchedaInCatalogo };
})(window);
