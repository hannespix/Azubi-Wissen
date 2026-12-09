// app.js — Anwendungskern von „Azubi Wissen“.
// Hash-Router, Ansichten (Start / Wissen / Artikel), globale Suchpalette.
// Assistent und Export liegen in eigenen Modulen (assistent.js, export.js)
// und werden hier nur eingehängt, falls vorhanden.
(function () {
  "use strict";
  var W = window.WISSEN;
  var S = window.bwSearch;

  /* ---------------- Hilfen ---------------------------------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }

  // Flüssige Übergänge (View Transitions API) — progressiv: ohne Browser-
  // Unterstützung oder bei reduzierter Bewegung wird direkt gerendert.
  var REDUZIERT = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  // Liefert ein Promise, das erfüllt ist, sobald die DOM-Änderung angewendet
  // wurde (nicht erst nach der Animation) — wichtig für Folgeschritte wie
  // Statusmeldungen nach einem Neu-Rendern.
  function mitUebergang(fn) {
    if (document.startViewTransition && !REDUZIERT.matches) {
      var uebergang = document.startViewTransition(fn);
      return uebergang.updateCallbackDone["catch"](function () {});
    }
    fn();
    return Promise.resolve();
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // Mini-Format: Absätze (Leerzeile), Listen ("- " / "1. "), **fett**.
  function fmt(text) {
    var blocks = String(text || "").split(/\n\n+/);
    return blocks.map(function (b) {
      var lines = b.split("\n");
      var isUl = lines.every(function (l) { return /^\s*-\s+/.test(l); });
      var isOl = lines.every(function (l) { return /^\s*\d+\.\s+/.test(l); });
      if (isUl || isOl) {
        var items = lines.map(function (l) {
          return "<li>" + inline(l.replace(/^\s*(?:-|\d+\.)\s+/, "")) + "</li>";
        }).join("");
        return isUl ? "<ul>" + items + "</ul>" : "<ol>" + items + "</ol>";
      }
      return "<p>" + inline(b).replace(/\n/g, "<br>") + "</p>";
    }).join("");
    function inline(s) {
      return fmtInline(s);
    }
  }

  // §§-Verlinkung (M11, erweitert D1): Normzitate im bereits escapten Text
  // mit den Gesetzes-Quellen verknüpfen — z. B. „§ 20 BBiG",
  // „§§ 10, 11 und 36 BBiG", „§§ 34–36 BBiG", „§ 21 Abs. 3 BBiG",
  // „Art. 6 DSGVO". Jedes zitierte Werk gehört in diese Map (Ziel: keine
  // unverlinkte Rechtsgrundlage); die Regex entsteht aus den Schlüsseln.
  var GESETZ_QUELLE = {
    BBiG: "gesetz-bbig", JArbSchG: "gesetz-jarbschg", ArbZG: "gesetz-arbzg",
    BUrlG: "gesetz-burlg", EntgFG: "gesetz-entgfg", EFZG: "gesetz-entgfg", AEVO: "gesetz-aevo",
    "GärtnAusbV": "gesetz-gaertnausbv", GBFWVO: "gesetz-gbfwvo",
    BGB: "gesetz-bgb", ArbSchG: "gesetz-arbschg", KSchG: "gesetz-kschg",
    BetrVG: "gesetz-betrvg", TzBfG: "gesetz-tzbfg", "SGB III": "gesetz-sgb3", "SGB IV": "gesetz-sgb4",
    "SGB IX": "gesetz-sgb9", "BAföG": "gesetz-bafoeg", DSGVO: "gesetz-dsgvo",
    MiLoG: "gesetz-milog", EQFAO: "gesetz-eqfao", GartAusbStEignV: "gesetz-gartausbsteignv", BZRG: "gesetz-bzrg",
    LwAusbV: "ausbv-landwirt", WinzerAusbV: "ausbv-winzer",
    FischwAusbV: "ausbv-fischwirt", BrennAusbV: "ausbv-brenner",
    TWirtAusbV: "ausbv-tierwirt", PfWirtAusbV: "ausbv-pferdewirt",
    ForstwiAusbV: "ausbv-forstwirt", AgrarAusbV: "ausbv-agrarservice",
    MilchtAusbV: "ausbv-milchtechnologe", MilchwLabAusbV: "ausbv-milchw-laborant",
    PflanzTechnAusbV: "ausbv-pflanzentechnologe", RevjAusbV: "ausbv-revierjaeger",
    HaWiAusbV: "ausbv-hauswirtschafter", HufBeschlV: "ausbv-hufbeschlag"
  };
  var NORM_RE = (function () {
    var werke = Object.keys(GESETZ_QUELLE).sort(function (a, b) { return b.length - a.length; })
      .map(function (k) { return k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s"); })
      .join("|");
    return new RegExp(
      "((?:§§?|Art\\.)\\s?\\d+[a-z]?(?:(?:,\\s?|\\s?und\\s?|\\s?bis\\s?|\\s?[–-]\\s?)\\d+[a-z]?)*" +
      "(?:\\s?Abs\\.\\s?\\d+)?(?:\\s?Nr\\.\\s?\\d+)?(?:\\s?Satz\\s?\\d+)?(?:\\s?ff\\.)?\\s)(" + werke + ")\\b", "g");
  })();
  function normVerlinken(htmlText) {
    if (!window.QUELLEN) return htmlText;
    // Bestehende Links (z. B. Querlinks mit §-Zitat im Linktext) unangetastet
    // lassen — sonst entstehen verschachtelte <a>-Elemente.
    return String(htmlText).split(/(<a\b[^>]*>[\s\S]*?<\/a>)/).map(function (teil, i) {
      if (i % 2 === 1) return teil;
      return teil.replace(NORM_RE, function (ganz, para, gesetz) {
        // Liegt der Volltext im Tool (S7/S9), springt das Zitat direkt auf
        // die Norm — offline, ohne PDF-Umweg. Erste §-Nummer zählt.
        var schl = GESETZ_VOLLTEXT[gesetz.replace(/\s+/g, " ")];
        if (schl && window.GESETZESTEXTE && window.GESETZESTEXTE[schl]) {
          var nm = para.match(/(\d+[a-z]?)/);
          var pnr = nm && nm[1];
          var da = pnr && window.GESETZESTEXTE[schl].paragrafen.some(function (p) { return p.nr === pnr; });
          if (da) {
            return '<a class="norm-link" href="#/gesetz/' + schl + "-" + pnr + '" title="§ ' + pnr +
              " " + esc(gesetz) + ' im Volltext lesen">' + para + gesetz + "</a>";
          }
        }
        var e = null, ziel = GESETZ_QUELLE[gesetz.replace(/\s+/g, " ")];
        window.QUELLEN.eintraege.forEach(function (x) { if (x.id === ziel) e = x; });
        if (!e) return ganz;
        var z = quelleZiel(e);
        return '<a class="norm-link" href="' + esc(z.href) + '" target="_blank" rel="noopener" title="' +
          esc(gesetz) + " öffnen" + (z.extern ? " (online)" : " (PDF)") + '">' + para + gesetz + "</a>";
      });
    }).join("");
  }
  // Querverweise (D1): [[artikel-id]] bzw. [[artikel-id|Linktext]] in
  // Fließtexten (fakten, abschnitte, faq, rollen, Glossar) werden zu
  // internen Links. Nicht in `kurz`-Feldern verwenden (Trefferlisten).
  var QL_RE = /\[\[([a-z0-9-]+)(?:\|([^\]|]+))?\]\]/g;
  function qlAufloesen(s) {
    return String(s == null ? "" : s).replace(QL_RE, function (ganz, id, label) {
      if (label) return label;
      var a = artikelVon(id);
      return a ? a.titel : id;
    });
  }
  function querlinks(html) {
    return String(html).replace(QL_RE, function (ganz, id, label) {
      var a = artikelVon(id);
      if (!a) return label || id;
      return '<a class="querlink" href="#/artikel/' + esc(id) + '">' + (label || esc(a.titel)) + "</a>";
    });
  }
  // Eigene Inhalte (lokal angelegte Artikel/Dokumente) — Cache über LokalDB,
  // wird bei init() geladen und nach jeder Änderung aktualisiert.
  var EIGENE = { artikel: [], dokumente: [], geladen: false };
  var THEMA_EIGENE = { id: "eigene", titel: "Eigene Artikel", kurz: "Selbst angelegte Inhalte — nur lokal auf diesem Gerät gespeichert" };

  function themaVon(id) {
    if (id === THEMA_EIGENE.id) return THEMA_EIGENE;
    for (var i = 0; i < W.themen.length; i++) if (W.themen[i].id === id) return W.themen[i];
    return null;
  }
  function artikelVon(id) {
    for (var i = 0; i < W.artikel.length; i++) if (W.artikel[i].id === id) return W.artikel[i];
    for (var j = 0; j < EIGENE.artikel.length; j++) if (EIGENE.artikel[j].id === id) return EIGENE.artikel[j];
    return null;
  }
  var ICON = {
    stern: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="12 2.6 15.1 8.9 22 9.9 17 14.8 18.2 21.7 12 18.4 5.8 21.7 7 14.8 2 9.9 8.9 8.9"></polygon></svg>',
    drucker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>',
    suche: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>',
    buch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="8" y1="13" x2="16" y2="13"></line><line x1="8" y1="17" x2="13" y2="17"></line></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>',
    blitz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"></rect><polyline points="8 12 11 15 16 9"></polyline></svg>',
    blatt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 4c-8 0-14 5-14 13 0 1.5.3 2.6.8 3.6"></path><path d="M20 4c0 8-5 14-13 14"></path><path d="M4 21c4-7 9-11 16-13"></path></svg>'
  };

  /* ---------------- Suche: Synonyme + Bewertung -------------------- */
  var SYN = {
    gehalt: ["vergutung"], lohn: ["vergutung"], verdienst: ["vergutung"], bezahlung: ["vergutung"],
    geld: ["vergutung"], mindestlohn: ["mindestvergutung", "vergutung"],
    ferien: ["urlaub"], urlaubstage: ["urlaub"],
    krankschreibung: ["krank", "arbeitsunfahig"], attest: ["krank", "au"], au: ["krank"],
    chef: ["ausbilder", "betrieb"], chefin: ["ausbilder", "betrieb"], boss: ["ausbilder"], meister: ["ausbilder"],
    schule: ["berufsschule"], unterricht: ["berufsschule"], blockunterricht: ["berufsschule", "block"],
    gekundigt: ["kundigung"], rauswurf: ["kundigung"], rausgeworfen: ["kundigung"], feuern: ["kundigung"], entlassen: ["kundigung"],
    heft: ["berichtsheft", "ausbildungsnachweis"], berichtsheft: ["ausbildungsnachweis"],
    mehrarbeit: ["uberstunden"], uberstunde: ["uberstunden"],
    prufung: ["abschlussprufung", "zwischenprufung"], gesellenprufung: ["abschlussprufung"],
    durchgefallen: ["nicht bestanden", "wiederholung"],
    wechseln: ["wechsel", "aufhebung"], wechselbetrieb: ["wechsel"],
    eltern: ["minderjahrig", "gesetzliche vertreter"], minderjahrige: ["jugendliche"],
    arzt: ["arztliche untersuchung", "krank"], untersuchung: ["arztliche untersuchung"],
    vermerk: ["aktenvermerk"], notiz: ["aktenvermerk"],
    kammer: ["zustandige stelle"], ihk: ["zustandige stelle"],
    azubi: ["auszubildende"], lehrling: ["auszubildende", "azubi"], lehre: ["ausbildung"],
    lehrjahr: ["ausbildungsjahr"], ausbildungsjahr: ["jahr"], verdienen: ["vergutung"],
    probe: ["probezeit"], kundigungsfrist: ["kundigung", "frist"],
    teilzeitausbildung: ["teilzeit"], verkurzen: ["verkurzung"], verlangern: ["verlangerung"],
    pause: ["pausen", "ruhepause"], wochenende: ["samstag", "sonntag"],
    nachtarbeit: ["nachtruhe"], spatschicht: ["nachtruhe", "arbeitszeit"],
    pflanzenschutz: ["gefahrstoffe", "gefahrliche arbeiten"],
    fachwerker: ["fachpraktiker", "gartenbaufachwerker"], fachpraktiker: ["fachwerker"], werker: ["fachwerker"],
    gbfwvo: ["fachwerker", "gartenbaufachwerkerverordnung"], reza: ["rehabilitationspadagogische zusatzqualifikation"],
    reha: ["rehabilitation", "rehabilitationstrager"], bbw: ["berufsbildungswerk", "besondere einrichtung"],
    arbeitsagentur: ["agentur arbeit"], asa: ["assistierte ausbildung"],
    bav: ["berufsausbildungsvertrag", "vertrag", "vordruck"], vordruck: ["formular"],
    formulare: ["formular"], antrag: ["formular", "antrag"], download: ["formular", "datei", "pdf"],
    zeugnisse: ["zeugnis"], arbeitszeugnis: ["zeugnis"],
    hilfe: ["beratung", "unterstutzung"], mobbing: ["konflikt"], streit: ["konflikt"], arger: ["konflikt", "probleme"]
  };
  // Wie bwSearch.normalize, zusätzlich ohne Satz-/Sonderzeichen — sonst
  // verhindert ein angehängtes „?" oder „." den Treffer (UND-Logik).
  function norm(s) { return S.normalize(qlAufloesen(s)).replace(/[^a-z0-9]+/g, " ").trim(); }
  function tokenAlternativen(tok) {
    var alts = [tok];
    var syn = SYN[tok];
    if (syn) syn.forEach(function (s) {
      norm(s).split(" ").forEach(function (t) {
        // Füllwörter nie als Alternative aufnehmen („nicht bestanden" → nur „bestanden")
        if (t && !STOP[t] && alts.indexOf(t) < 0) alts.push(t);
      });
    });
    return alts;
  }
  function lev(a, b) {
    var m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    var prev = [], cur = [], i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charCodeAt(i - 1) === b.charCodeAt(j - 1) ? 0 : 1));
      }
      var t = prev; prev = cur; cur = t;
    }
    return prev[n];
  }
  function tol(len) { return len <= 3 ? 0 : len <= 6 ? 1 : 2; }
  // Bewertet EIN Alternativ-Token gegen einen normalisierten Text.
  function tokenScore(tok, hay) {
    if (!hay) return 0;
    var idx = hay.indexOf(tok);
    if (idx >= 0) return (idx === 0 || hay.charAt(idx - 1) === " ") ? 3 : 2;
    var k = tol(tok.length); if (!k) return 0;
    var words = hay.split(" ");
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (Math.abs(w.length - tok.length) > k + 3) continue;
      if (Math.abs(w.length - tok.length) <= k && lev(tok, w) <= k) return 1;
      // Präfix-fuzzy in beide Richtungen (Flexionsendungen: „durchgefallen" ~ „durchfalle")
      if (w.length > tok.length + 1 && lev(tok, w.slice(0, tok.length)) <= k) return 1;
      if (tok.length > w.length + 1 && w.length >= 5 && lev(tok.slice(0, w.length), w) <= k) return 1;
    }
    return 0;
  }

  // Suchindex: Artikel + FAQ, mit gewichteten Feldern (vor-normalisiert).
  // Querverweise symmetrisch machen: Verweist A auf B, erscheint A auch
  // unter „Verwandte Artikel" von B (R2 — gilt automatisch für künftige
  // Artikel mit).
  (function verwandtSymmetrisieren() {
    var map = {};
    W.artikel.forEach(function (a) { map[a.id] = a; });
    W.artikel.forEach(function (a) {
      (a.verwandt || []).forEach(function (v) {
        var ziel = map[v];
        if (!ziel) return;
        ziel.verwandt = ziel.verwandt || [];
        if (ziel.verwandt.indexOf(a.id) < 0) ziel.verwandt.push(a.id);
      });
    });
  })();

  var INDEX = [];
  (function bauen() {
    W.artikel.forEach(function (a) {
      var th = themaVon(a.thema);
      var absTitel = (a.abschnitte || []).map(function (x) { return x.t; }).join(" ");
      var absText = (a.abschnitte || []).map(function (x) { return x.text; }).join(" ");
      var recht = (a.recht || []).map(function (r) { return r.n + " " + r.t; }).join(" ");
      INDEX.push({
        typ: "artikel", id: a.id, titel: a.titel, kurz: a.kurz, thema: th,
        felder: [
          [norm(a.titel), 5],
          [norm((a.stichworte || []).join(" ")), 4],
          [norm(a.kurz), 2.5],
          [norm(recht), 2.2],
          [norm(absTitel), 2],
          [norm((a.fakten || []).join(" ")), 1.6],
          [norm(absText), 1],
          [norm(th ? th.titel : ""), 1.5]
        ]
      });
      (a.faq || []).forEach(function (f, i) {
        INDEX.push({
          typ: "faq", id: a.id, faqIndex: i, titel: f.f, kurz: f.a, thema: th,
          felder: [
            [norm(f.f), 5],
            [norm(f.a), 1.6],
            [norm((a.stichworte || []).join(" ")), 2],
            [norm(a.titel), 2]
          ]
        });
      });
    });
  })();

  // Suchindex über Formulare/Quellen (falls quellen.js geladen ist)
  var QINDEX = [];
  (function bauenQuellen() {
    var Q = window.QUELLEN;
    if (!Q) return;
    Q.eintraege.forEach(function (e) {
      QINDEX.push({
        eintrag: e,
        felder: [
          [norm(e.titel), 5],
          [norm((e.stichworte || []).join(" ")), 4],
          [norm(e.beschreibung || ""), 1.5],
          [norm(e.herausgeber || "") + " " + norm(e.typ), 1]
        ]
      });
    });
  })();

  // Eigene Artikel/Dokumente in die Suchindizes einhängen (nach Laden und
  // nach jeder Änderung aufrufen). Eigene Einträge tragen rec.eigen = true.
  function indexEigeneNeu() {
    INDEX = INDEX.filter(function (r) { return !r.eigen; });
    QINDEX = QINDEX.filter(function (r) { return !r.eigen; });
    EIGENE.artikel.forEach(function (a) {
      var absText = (a.abschnitte || []).map(function (x) { return x.text; }).join(" ");
      INDEX.push({
        typ: "artikel", eigen: true, id: a.id, titel: a.titel, kurz: a.kurz, thema: themaVon(a.thema),
        felder: [
          [norm(a.titel), 5],
          [norm((a.stichworte || []).join(" ")), 4],
          [norm(a.kurz), 2.5],
          [norm(absText), 1],
          [norm("eigener artikel eigene"), 1]
        ]
      });
    });
    EIGENE.dokumente.forEach(function (d) {
      QINDEX.push({
        eigen: true, eintrag: d,
        felder: [
          [norm(d.titel), 5],
          [norm((d.stichworte || []).join(" ")), 4],
          [norm(d.beschreibung || ""), 1.5],
          [norm("eigenes dokument eigene ablage " + (d.dateiName || "")), 1]
        ]
      });
    });
  }

  function eigeneLaden() {
    if (!window.LokalDB) { EIGENE.geladen = true; return Promise.resolve(); }
    return Promise.all([
      window.LokalDB.alle("eigeneArtikel"),
      window.LokalDB.alle("eigeneDokumente")
    ]).then(function (r) {
      function neueste(a, b) { return (b.geaendert || 0) - (a.geaendert || 0); }
      EIGENE.artikel = (r[0] || []).sort(neueste);
      EIGENE.dokumente = (r[1] || []).sort(neueste);
      EIGENE.geladen = true;
      indexEigeneNeu();
    }, function () { EIGENE.geladen = true; });
  }

  function suchenQuellen(q, limit) {
    var tokens = norm(q).split(" ").filter(function (t) { return t && !STOP[t]; });
    if (!tokens.length) tokens = norm(q).split(" ").filter(Boolean);
    if (!tokens.length) return [];
    var treffer = [];
    QINDEX.forEach(function (rec) {
      var summe = 0;
      for (var t = 0; t < tokens.length; t++) {
        var alts = tokenAlternativen(tokens[t]);
        var best = 0;
        for (var f = 0; f < rec.felder.length; f++) {
          for (var x = 0; x < alts.length; x++) {
            var sc = tokenScore(alts[x], rec.felder[f][0]);
            if (sc) best = Math.max(best, sc * rec.felder[f][1] * (x ? 0.8 : 1));
          }
        }
        if (!best) { summe = 0; break; }
        summe += best;
      }
      if (summe > 0) treffer.push({ eintrag: rec.eintrag, score: summe });
    });
    treffer.sort(function (a, b) { return b.score - a.score; });
    return treffer.slice(0, limit || 4).map(function (t) { return t.eintrag; });
  }

  var TYP_NAME = { formular: "Formular", merkblatt: "Merkblatt", plan: "Ausbildungsplan", gesetz: "Gesetz", vwv: "Verwaltungsvorschrift", empfehlung: "BIBB-Empfehlung", link: "Link", portal: "Portal", video: "Video", eigen: "Eigenes Dokument" };
  function quelleZiel(e) {
    // Eigene Dokumente liegen als data:-URL in der lokalen Datenbank und
    // werden mit Original-Dateinamen heruntergeladen.
    if (e.eigen && e.dataUrl) return { href: e.dataUrl, extern: false, download: e.dateiName || (e.titel + ".pdf") };
    // Einzeldatei: die an Vorlagen hängenden PDFs sind als data:-URL
    // eingebettet und damit auch offline abrufbar; alles andere führt zur
    // Online-Quelle, weil es der Einzeldatei nicht beiliegt.
    if (e.datei && window.EINZELDATEI && window.EINGEBETTETE_DATEIEN && window.EINGEBETTETE_DATEIEN[e.datei]) {
      return { href: window.EINGEBETTETE_DATEIEN[e.datei], extern: false, download: e.datei.split("/").pop() };
    }
    if (e.datei && !window.EINZELDATEI) return { href: e.datei, extern: false };
    // Manche Dokumente erreichen uns direkt von der herausgebenden Stelle und
    // stehen nirgends im Netz. Dann gibt es kein Ziel — die Oberfläche sagt
    // das, statt einen leeren Link anzubieten.
    if (!e.url) return { href: "", extern: false, fehlt: true };
    return { href: e.url, extern: true };
  }

  /* ---------------- Passt inhaltlich dazu (N2) ---------------------- */
  // Die Nachbarn stehen fertig in assets/js/nachbarn.js — beim Bauen aus den
  // Vektoren des Semantik-Index gerechnet (tools/nachbarn_bauen.mjs). Deshalb
  // steht die Zeile ohne den 150-MB-Modelldownload bereit und auch in der
  // Einzeldatei, wo die Bedeutungssuche abgeschaltet ist.
  // Gespeichert sind nur Schlüssel; Titel und Ziel löst die Oberfläche aus den
  // Datenmodulen auf. Das hält die Datei klein und einen geänderten Titel
  // überall gleich.
  var NACHBAR_ART = { artikel: "Artikel", faq: "Frage", paragraf: "Gesetz",
    vorlage: "Vorlage", liste: "Checkliste", karte: "Nachschlag" };

  function nachbarZiel(schluessel) {
    var i = String(schluessel).indexOf(":");
    if (i < 0) return null;
    var art = schluessel.slice(0, i), id = schluessel.slice(i + 1), t = null;
    if (art === "artikel") {
      t = artikelVon(id);
      return t ? { art: art, titel: t.titel, href: "#/artikel/" + t.id } : null;
    }
    if (art === "faq") {
      var teile = id.split("#"), a = artikelVon(teile[0]);
      var f = a && (a.faq || [])[Number(teile[1])];
      return f ? { art: art, titel: f.f, href: "#/artikel/" + a.id + "?faq=" + teile[1] } : null;
    }
    if (art === "paragraf") {
      var trenn = id.lastIndexOf("-");
      var werk = gesetzWerk(id.slice(0, trenn)), nr = id.slice(trenn + 1), p = null;
      if (werk) werk.paragrafen.forEach(function (x) { if (x.nr === nr) p = x; });
      return p ? { art: art, href: "#/gesetz/" + id,
        titel: "§ " + p.nr + " " + werk.kurz + (p.titel ? " — " + p.titel : "") } : null;
    }
    if (art === "vorlage") {
      ((window.VORLAGEN || {}).vorlagen || []).forEach(function (v) { if (v.id === id) t = v; });
      return t ? { art: art, titel: t.titel, href: "#/vorlagen?id=" + t.id } : null;
    }
    if (art === "liste") {
      t = checklisteVon(id);
      return t ? { art: art, titel: t.titel, href: "#/checklisten?id=" + t.id } : null;
    }
    if (art === "karte") {
      ((window.NACHSCHLAG || {}).karten || []).forEach(function (k) { if (k.id === id) t = k; });
      return t ? { art: art, titel: t.titel, href: "#/nachschlag?karte=" + t.id } : null;
    }
    if (art === "quelle") {
      ((window.QUELLEN || {}).eintraege || []).forEach(function (q) { if (q.id === id) t = q; });
      if (!t) return null;
      var z = quelleZiel(t);
      // Ohne Fundstelle kein Link: manche Dokumente liegen dieser
      // Auslieferung schlicht nicht bei (siehe Download-Center).
      if (z.fehlt) return null;
      return { art: art, titel: t.titel, href: z.href, extern: !!z.extern,
        download: z.download || null, etikett: TYP_NAME[t.typ] || t.typ };
    }
    return null;
  }

  function nachbarChip(schluessel) {
    var z = nachbarZiel(schluessel);
    if (!z) return "";
    return '<a class="chip chip--nachbar" href="' + esc(z.href) + '"' +
      (z.download ? ' download="' + esc(z.download) + '"' : z.extern ? ' target="_blank" rel="noopener"' : "") +
      '><span class="etikett">' + esc(z.etikett || NACHBAR_ART[z.art] || "") + "</span> " +
      esc(z.titel) + (z.extern ? " ↗" : "") + "</a>";
  }

  // Zeile „Passt inhaltlich dazu“. `ausser` nimmt Schlüssel auf, die auf der
  // Seite schon stehen — geprüfte Verweise gehen vor, dieselbe Sache soll
  // nicht zweimal untereinander erscheinen. `kurz` liefert die schmale Form
  // für Karten (ohne Überschrift, höchstens so viele Chips wie angegeben),
  // sonst kommt der Block mit Überschrift.
  function verwandtesHtml(schluessel, ausser, kurz) {
    var liste = ((window.NACHBARN || {}).eintraege || {})[schluessel] || [];
    if (!liste.length) return "";
    var raus = {};
    (ausser || []).forEach(function (k) { if (k) raus[k] = 1; });
    var chips = liste.map(function (k) { return raus[k] ? "" : nachbarChip(k); })
      .filter(Boolean);
    if (kurz) chips = chips.slice(0, typeof kurz === "number" ? kurz : 3);
    if (!chips.length) return "";
    if (kurz) {
      return '<div class="chipzeile-frei nachbarn"><span class="bw-klein bw-leise">Passt inhaltlich dazu:</span> ' +
        chips.join("") + "</div>";
    }
    return '<h2>Passt inhaltlich dazu</h2>' +
      '<p class="bw-klein bw-leise">Nach inhaltlicher Nähe vorgeschlagen — die Verweise darüber sind redaktionell geprüft.</p>' +
      '<ul class="chipzeile nachbarn">' +
      chips.map(function (c) { return "<li>" + c + "</li>"; }).join("") + "</ul>";
  }

  // Füllwörter, die für das Ranking ignoriert werden (außer die Anfrage
  // besteht nur aus solchen Wörtern).
  var STOP = {};
  ("wie viel viele was wer wann wo warum darf durfen muss mussen kann konnen soll sollen will wollen ich du er sie es wir ihr mein meine meinem meinen dein deine der die das den dem des ein eine einen einem einer und oder aber auch noch schon nur nicht kein keine im in an am auf fur von vor nach bei mit ohne zu zum zur uber unter als wenn dann ist sind war bin bist hat habe haben hatte werden wird wurde bekomme bekommt bekommen gibt es mir mich dir dich uns euch man tun machen mache macht gilt heisst bedeutet eigentlich denn jetzt bitte mal so da dazu damit doch trotzdem keinen keinem keiner unser unsere gegen ab aus bis je pro").split(" ").forEach(function (w) { STOP[w] = 1; });

  // Globale Suche über den Index. Liefert {artikel:[],faq:[],themen:[]}.
  function suchen(q) {
    var alle = norm(q).split(" ").filter(Boolean);
    var tokens = alle.filter(function (t) { return !STOP[t]; });
    if (!tokens.length) tokens = alle;
    if (!tokens.length) return { artikel: [], faq: [], themen: [], tokens: [] };
    var treffer = [];
    INDEX.forEach(function (rec) {
      var summe = 0;
      for (var t = 0; t < tokens.length; t++) {
        var alts = tokenAlternativen(tokens[t]);
        var best = 0;
        for (var f = 0; f < rec.felder.length && best < 15; f++) {
          var hay = rec.felder[f][0], w = rec.felder[f][1];
          for (var x = 0; x < alts.length; x++) {
            var sc = tokenScore(alts[x], hay);
            // Synonymtreffer zählen etwas schwächer als Originaltreffer
            if (sc) best = Math.max(best, sc * w * (x ? 0.8 : 1));
          }
        }
        if (!best) { summe = 0; break; } // UND-Verknüpfung
        summe += best;
      }
      if (summe > 0) treffer.push({ rec: rec, score: summe + (rec.typ === "artikel" ? 0.5 : 0) });
    });
    treffer.sort(function (a, b) { return b.score - a.score; });
    var artikel = [], faq = [];
    treffer.forEach(function (t) {
      t.rec.score = t.score; // transient, wird je Suche überschrieben
      if (t.rec.typ === "artikel" && artikel.length < 7) artikel.push(t.rec);
      if (t.rec.typ === "faq" && faq.length < 5) faq.push(t.rec);
    });
    var themen = W.themen.filter(function (th) {
      return tokens.every(function (tok) {
        return tokenAlternativen(tok).some(function (al) { return tokenScore(al, norm(th.titel)) > 0; });
      });
    }).slice(0, 3);
    return { artikel: artikel, faq: faq, themen: themen, tokens: tokens };
  }

  /* ---------------- Suchpalette (Strg+K) --------------------------- */
  var palette = null, palInput = null, palListe = null, palStatus = null;
  var palAuswahl = -1, palEintraege = [], vorherFokus = null;

  function paletteBauen() {
    palette = document.createElement("div");
    palette.className = "palette";
    palette.innerHTML =
      '<div class="palette__hintergrund" data-schliessen></div>' +
      '<div class="palette__panel" role="dialog" aria-modal="true" aria-label="Globale Suche">' +
      '  <div class="palette__eingabe">' + ICON.suche +
      '    <input type="text" id="palette-eingabe" role="combobox" aria-expanded="true"' +
      '      aria-controls="palette-liste" aria-autocomplete="list" autocomplete="off"' +
      '      placeholder="Suchen: Urlaub, Kündigung, Berichtsheft … (tipptolerant)" aria-label="Suchbegriff">' +
      '    <button class="bw-iconbtn" type="button" data-schliessen aria-label="Suche schließen">' +
      '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>' +
      '    </button>' +
      '  </div>' +
      '  <ul class="palette__liste" id="palette-liste" role="listbox" aria-label="Suchergebnisse"></ul>' +
      '  <div class="palette__fuss">' +
      '    <span><kbd class="kbd">↑</kbd> <kbd class="kbd">↓</kbd> wählen</span>' +
      '    <span><kbd class="kbd">Enter</kbd> öffnen</span>' +
      '    <span><kbd class="kbd">Esc</kbd> schließen</span>' +
      '    <span id="palette-status" role="status" aria-live="polite" style="margin-left:auto"></span>' +
      '  </div>' +
      '</div>';
    document.body.appendChild(palette);
    palInput = $("#palette-eingabe", palette);
    palListe = $("#palette-liste", palette);
    palStatus = $("#palette-status", palette);

    palette.addEventListener("click", function (e) {
      if (e.target.closest("[data-schliessen]")) paletteSchliessen();
    });
    palInput.addEventListener("input", function () { paletteSuchen(palInput.value); });
    palInput.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); paletteWaehlen(palAuswahl + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); paletteWaehlen(palAuswahl - 1); }
      else if (e.key === "Enter") {
        e.preventDefault();
        var ziel = palEintraege[palAuswahl] || palEintraege[0];
        if (ziel) {
          var anker = ziel.querySelector("a");
          if (anker && !ziel.getAttribute("data-ziel")) anker.click();
          else if (ziel.getAttribute("data-ziel")) location.hash = ziel.getAttribute("data-ziel");
          paletteSchliessen();
        }
      } else if (e.key === "Escape") { paletteSchliessen(); }
    });
  }

  function paletteOeffnen(startwert) {
    if (!palette) paletteBauen();
    vorherFokus = document.activeElement;
    palette.setAttribute("data-offen", "true");
    document.body.style.overflow = "hidden";
    palInput.value = startwert || "";
    paletteSuchen(palInput.value);
    palInput.focus();
  }
  function paletteSchliessen() {
    if (!palette) return;
    palette.removeAttribute("data-offen");
    document.body.style.overflow = "";
    if (vorherFokus && vorherFokus.focus) vorherFokus.focus();
  }

  function schnipsel(text, tokens) {
    var t = String(text || "");
    var n = norm(t);
    var pos = -1;
    tokens.some(function (tok) {
      var alts = tokenAlternativen(tok);
      for (var i = 0; i < alts.length; i++) {
        var p = n.indexOf(alts[i]);
        if (p >= 0) { pos = p; return true; }
      }
      return false;
    });
    if (pos < 0) pos = 0;
    var start = Math.max(0, pos - 40);
    var aus = (start > 0 ? "… " : "") + t.slice(start, start + 140) + (t.length > start + 140 ? " …" : "");
    return S.highlight(aus, tokens.join(" "));
  }

  /* ---------------- Gesetzes-Volltexte (S7/S9) ----------------------- */
  // Werke mit Volltext im Tool: Kurzname im Zitat -> Modul-Schlüssel.
  // EFZG ist der gebräuchliche Zweitname des EntgFG.
  var GESETZ_VOLLTEXT = {
    BBiG: "bbig", JArbSchG: "jarbschg", BUrlG: "burlg", ArbZG: "arbzg",
    ArbSchG: "arbschg", EntgFG: "entgfg", EFZG: "entgfg", KSchG: "kschg",
    TzBfG: "tzbfg", AEVO: "aevo"
  };
  function gesetzWerk(schluessel) {
    return (window.GESETZESTEXTE || {})[schluessel] || null;
  }
  // Rückrichtung § → Artikel: aus den kuratierten recht[]-Feldern der
  // Wissensartikel („§ 14 Abs. 2 BBiG", „§§ 60–62 BBiG") entsteht je
  // Paragraf (Schlüssel „werk:nr") die Liste der behandelnden Artikel.
  // Werknamen längste zuerst prüfen — „ArbSchG" steckt in „JArbSchG".
  var GESETZ_ARTIKEL = (function () {
    var map = {};
    var namen = Object.keys(GESETZ_VOLLTEXT).sort(function (a, b) { return b.length - a.length; });
    (W.artikel || []).forEach(function (a) {
      (a.recht || []).forEach(function (r) {
        var n = String(r.n || "");
        var schl = null, pos = -1;
        for (var i = 0; i < namen.length; i++) {
          var m = n.match(new RegExp("\\b" + namen[i].replace(/\s+/g, "\\s") + "\\b"));
          if (m) { schl = GESETZ_VOLLTEXT[namen[i]]; pos = m.index; break; }
        }
        if (!schl) return;
        // Absatz-/Satz-/Nummern-Zahlen dürfen nicht als §-Nummern zählen.
        var vor = n.slice(0, pos).replace(/\b(Abs|Nr|Satz|S)\.?\s?\d+[a-z]?/g, "");
        vor.replace(/(\d+)(?:\s?[–-]\s?(\d+))?([a-z])?/g, function (g, von, bis, buch) {
          var nrn = [];
          if (bis && !buch && +bis > +von && +bis - +von <= 15) {
            for (var i = +von; i <= +bis; i++) nrn.push(String(i));
          } else {
            nrn.push(von + (buch || ""));
          }
          nrn.forEach(function (nr) {
            var k = schl + ":" + nr;
            map[k] = map[k] || [];
            if (map[k].indexOf(a.id) < 0) map[k].push(a.id);
          });
          return "";
        });
      });
    });
    return map;
  })();
  // Suchliste der Paragrafen (einmalig normalisiert, für Palette & Filter).
  var GESETZ_SUCHE = null;
  function gesetzSuchliste() {
    if (GESETZ_SUCHE) return GESETZ_SUCHE;
    GESETZ_SUCHE = [];
    Object.keys(window.GESETZESTEXTE || {}).forEach(function (schl) {
      var werk = window.GESETZESTEXTE[schl];
      werk.paragrafen.forEach(function (p) {
        GESETZ_SUCHE.push({ schl: schl, kurz: werk.kurz, p: p,
          hay: norm("§ " + p.nr + " " + p.titel + " " + p.absaetze.join(" ")) });
      });
    });
    return GESETZ_SUCHE;
  }
  function suchenGesetz(q, limit) {
    var alle = norm(q).split(" ").filter(Boolean);
    var tokens = alle.filter(function (t) { return !STOP[t]; });
    if (!tokens.length) tokens = alle;
    if (!tokens.length) return [];
    var treffer = [];
    gesetzSuchliste().forEach(function (rec) {
      var summe = 0, alleDa = true;
      tokens.forEach(function (tok) {
        var best = 0;
        tokenAlternativen(tok).forEach(function (al) { best = Math.max(best, tokenScore(al, rec.hay)); });
        if (best <= 0) alleDa = false;
        summe += best;
      });
      if (alleDa && summe > 0) treffer.push({ rec: rec, score: summe });
    });
    treffer.sort(function (a, b) { return b.score - a.score; });
    return treffer.slice(0, limit || 4).map(function (t) { return t.rec; });
  }

  function paletteSuchen(q) {
    var erg = suchen(q);
    var html = "";
    function eintrag(ziel, titel, sub, wo) {
      return '<li class="palette__eintrag" role="option" aria-selected="false" data-ziel="' + esc(ziel) + '">' +
        '<a href="' + esc(ziel) + '"><span class="wo">' + esc(wo) + '</span>' +
        '<span class="titel">' + titel + '</span>' +
        (sub ? '<span class="schnipsel">' + sub + '</span>' : "") + "</a></li>";
    }
    if (!q.trim()) {
      html += '<li class="palette__gruppe" role="presentation">Themenbereiche</li>';
      W.themen.forEach(function (th) {
        html += eintrag("#/wissen?thema=" + th.id, esc(th.titel), esc(th.kurz), "Thema");
      });
    } else {
      if (erg.themen.length) {
        html += '<li class="palette__gruppe" role="presentation">Themenbereiche</li>';
        erg.themen.forEach(function (th) {
          html += eintrag("#/wissen?thema=" + th.id, S.highlight(th.titel, q), esc(th.kurz), "Thema");
        });
      }
      var qerg = suchenQuellen(q, 4);
      if (qerg.length) {
        html += '<li class="palette__gruppe" role="presentation">Formulare &amp; Dateien</li>';
        qerg.forEach(function (e) {
          var z = quelleZiel(e);
          html += '<li class="palette__eintrag" role="option" aria-selected="false">' +
            '<a href="' + esc(z.href) + '"' + (z.download ? ' download="' + esc(z.download) + '"' : ' target="_blank" rel="noopener"') + '>' +
            '<span class="wo">' + esc(TYP_NAME[e.typ] || e.typ) + (z.extern ? " ↗" : "") + "</span>" +
            '<span class="titel">' + S.highlight(e.titel, q) + "</span>" +
            '<span class="schnipsel">' + esc(e.herausgeber + (e.stand ? " · Stand " + e.stand : "")) + "</span></a></li>";
        });
      }
      var verg = suchenVorlagen(q, 3);
      if (verg.length) {
        html += '<li class="palette__gruppe" role="presentation">E-Mail-Vorlagen</li>';
        verg.forEach(function (v) {
          html += '<li class="palette__eintrag" role="option" aria-selected="false" data-ziel="#/vorlagen?id=' + v.id + '">' +
            '<a href="#/vorlagen?id=' + v.id + '"><span class="wo">Vorlage</span>' +
            '<span class="titel">' + S.highlight(v.titel, q) + "</span>" +
            '<span class="schnipsel">' + esc(v.betreff) + "</span></a></li>";
        });
      }
      var nerg = suchenNachschlag(q, 2);
      if (nerg.length) {
        html += '<li class="palette__gruppe" role="presentation">Schnellnachschlag</li>';
        nerg.forEach(function (k) {
          html += '<li class="palette__eintrag" role="option" aria-selected="false" data-ziel="#/nachschlag?karte=' + k.id + '">' +
            '<a href="#/nachschlag?karte=' + k.id + '"><span class="wo">Nachschlag</span>' +
            '<span class="titel">' + S.highlight(k.titel, q) + "</span>" +
            '<span class="schnipsel">' + esc(k.recht || "") + "</span></a></li>";
        });
      }
      var cerg = suchenChecklisten(q, 2);
      if (cerg.length) {
        html += '<li class="palette__gruppe" role="presentation">Checklisten</li>';
        cerg.forEach(function (c) {
          html += '<li class="palette__eintrag" role="option" aria-selected="false" data-ziel="#/checklisten?id=' + c.id + '">' +
            '<a href="#/checklisten?id=' + c.id + '"><span class="wo">Checkliste</span>' +
            '<span class="titel">' + S.highlight(c.titel, q) + "</span>" +
            '<span class="schnipsel">' + esc(c.kurz || "") + "</span></a></li>";
        });
      }
      var berg = suchenBerufe(q, 2);
      if (berg.length) {
        html += '<li class="palette__gruppe" role="presentation">Grüne Berufe</li>';
        berg.forEach(function (b) {
          html += '<li class="palette__eintrag" role="option" aria-selected="false" data-ziel="#/berufe?b=' + b.id + '">' +
            '<a href="#/berufe?b=' + b.id + '"><span class="wo">Beruf</span>' +
            '<span class="titel">' + S.highlight(b.titel, q) + "</span>" +
            '<span class="schnipsel">' + esc(b.dauer + ((b.fachrichtungen || []).length ? " · " + b.fachrichtungen.length + " Fachrichtungen" : "")) + "</span></a></li>";
        });
      }
      var gerg = suchenGlossar(q, 2);
      if (gerg.length) {
        html += '<li class="palette__gruppe" role="presentation">Glossar</li>';
        gerg.forEach(function (g) {
          html += '<li class="palette__eintrag" role="option" aria-selected="false" data-ziel="#/glossar?b=' + g.id + '">' +
            '<a href="#/glossar?b=' + g.id + '"><span class="wo">Begriff</span>' +
            '<span class="titel">' + S.highlight(g.b, q) + "</span>" +
            '<span class="schnipsel">' + esc(g.k.slice(0, 90)) + " …</span></a></li>";
        });
      }
      if (erg.artikel.length) {
        html += '<li class="palette__gruppe" role="presentation">Artikel</li>';
        erg.artikel.forEach(function (r) {
          html += eintrag("#/artikel/" + r.id, S.highlight(r.titel, q), schnipsel(r.kurz, erg.tokens), r.thema ? r.thema.titel : "");
        });
      }
      if (erg.faq.length) {
        html += '<li class="palette__gruppe" role="presentation">Häufige Fragen</li>';
        erg.faq.forEach(function (r) {
          html += eintrag("#/artikel/" + r.id + "?faq=" + r.faqIndex, S.highlight(r.titel, q), schnipsel(r.kurz, erg.tokens), "FAQ");
        });
      }
      var pgerg = suchenGesetz(q, 4);
      if (pgerg.length) {
        html += '<li class="palette__gruppe" role="presentation">Gesetzestexte</li>';
        pgerg.forEach(function (rec) {
          html += eintrag("#/gesetz/" + rec.schl + "-" + rec.p.nr,
            S.highlight("§ " + rec.p.nr + " — " + rec.p.titel, q),
            schnipsel(rec.p.absaetze[0], erg.tokens), rec.kurz);
        });
      }
      if (!erg.artikel.length && !erg.faq.length && !erg.themen.length && !qerg.length && !verg.length && !nerg.length && !cerg.length && !gerg.length && !berg.length && !pgerg.length) {
        html = '<li class="palette__leer" role="presentation">Kein Treffer für „' + esc(q) + '“.<br>' +
          '<a class="bw-btn bw-btn--sekundaer" href="#/assistent?frage=' + encodeURIComponent(q) + '" data-schliessen-nach>Frage dem Assistenten stellen</a></li>';
      }
    }
    palListe.innerHTML = html;
    palEintraege = Array.prototype.slice.call(palListe.querySelectorAll(".palette__eintrag"));
    palEintraege.forEach(function (li) {
      li.addEventListener("click", function () { paletteSchliessen(); });
    });
    var leerLink = palListe.querySelector("[data-schliessen-nach]");
    if (leerLink) leerLink.addEventListener("click", function () { paletteSchliessen(); });
    var n = palEintraege.length;
    palStatus.textContent = q.trim() ? (n ? n + " Treffer" : "keine Treffer") : "";
    paletteWaehlen(n ? 0 : -1);
  }

  function paletteWaehlen(i) {
    if (!palEintraege.length) { palAuswahl = -1; palInput.removeAttribute("aria-activedescendant"); return; }
    if (i < 0) i = palEintraege.length - 1;
    if (i >= palEintraege.length) i = 0;
    palEintraege.forEach(function (li, x) {
      li.setAttribute("aria-selected", String(x === i));
      if (!li.id) li.id = "pal-opt-" + x;
    });
    palAuswahl = i;
    palInput.setAttribute("aria-activedescendant", palEintraege[i].id);
    palEintraege[i].scrollIntoView({ block: "nearest" });
  }

  // Tastenkürzel: Strg/Cmd+K oder "/" außerhalb von Eingabefeldern
  document.addEventListener("keydown", function (e) {
    var inFeld = /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || "");
    if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey)) { e.preventDefault(); paletteOeffnen(); }
    else if (e.key === "/" && !inFeld) { e.preventDefault(); paletteOeffnen(); }
    else if (e.key === "Escape" && palette && palette.getAttribute("data-offen") === "true") paletteSchliessen();
  });

  /* ---------------- Router ----------------------------------------- */
  function parseHash() {
    var h = location.hash || "#/";
    var m = h.slice(1).split("?");
    var pfad = m[0].split("/").filter(Boolean);
    var params = {};
    (m[1] || "").split("&").forEach(function (p) {
      if (!p) return;
      var kv = p.split("=");
      params[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || "");
    });
    return { pfad: pfad, params: params };
  }

  var erstLauf = true;
  function rendern() {
    if (erstLauf) { rendernJetzt(); return Promise.resolve(); }
    return mitUebergang(rendernJetzt);
  }
  // Fangnetz: Ein Fehler in einer Ansicht darf die Seite nie leer lassen.
  function rendernJetzt() {
    try {
      rendernAnsicht();
      var wurzel = $("#inhalt");
      if (wurzel) { merkVerhalten(wurzel); druckVerhalten(wurzel); }
    }
    catch (fehler) {
      var haupt = $("#inhalt");
      if (haupt) {
        haupt.innerHTML = "<h1>Azubi Wissen</h1>" +
          '<div class="bw-hinweis bw-hinweis--fehler"><p><strong>Diese Ansicht konnte nicht aufgebaut werden.</strong> ' +
          'Bitte die Seite neu laden (Strg+F5). Bleibt der Fehler, hilft die Browser-Konsole bei der Ursache.</p></div>' +
          '<p><a class="bw-btn" href="#/">Zur Startseite</a></p>';
      }
      if (window.console && console.error) console.error("Renderfehler:", fehler);
      erstLauf = false;
    }
  }
  function rendernAnsicht() {
    var r = parseHash();
    var haupt = $("#inhalt");
    var view = r.pfad[0] || "start";
    var titel = "Azubi Wissen";

    if (view === "artikel" && r.pfad[1] && artikelVon(r.pfad[1])) {
      var a = artikelVon(r.pfad[1]);
      haupt.innerHTML = viewArtikel(a, r.params);
      artikelVerhalten(haupt, a, r.params);
      titel = a.titel + " — Azubi Wissen";
      zuletztMerken("#/artikel/" + a.id, a.titel, "Artikel");
    } else if (view === "wissen") {
      haupt.innerHTML = viewWissen(r.params);
      wissenVerhalten(haupt, r.params);
      titel = "Wissensdatenbank — Azubi Wissen";
    } else if (view === "vorlagen") {
      haupt.innerHTML = viewVorlagen(r.params);
      vorlagenVerhalten(haupt, r.params);
      titel = "E-Mail-Vorlagen — Azubi Wissen";
      if (r.params.id && window.VORLAGEN) {
        window.VORLAGEN.vorlagen.forEach(function (v) {
          if (v.id === r.params.id) zuletztMerken("#/vorlagen?id=" + v.id, v.titel, "Vorlage");
        });
      }
    } else if (view === "gesetz" && !r.pfad[1]) {
      haupt.innerHTML = viewGesetzWerke();
      titel = "Gesetze & Vorschriften — Azubi Wissen";
    } else if (view === "gesetz" && r.pfad[1]) {
      var gmatch = r.pfad[1].match(/^([a-z0-9]+?)(?:-(\d+[a-z]?))?$/) || [];
      var gschl = gmatch[1] || "";
      var gwerk = gesetzWerk(gschl);
      if (gwerk && gmatch[2] && gwerk.paragrafen.some(function (p) { return p.nr === gmatch[2]; })) {
        haupt.innerHTML = viewGesetzPara(gschl, gmatch[2]);
        titel = "§ " + gmatch[2] + " " + gwerk.kurz + " — Azubi Wissen";
        zuletztMerken("#/gesetz/" + gschl + "-" + gmatch[2], "§ " + gmatch[2] + " " + gwerk.kurz, "Gesetz");
      } else if (gwerk) {
        haupt.innerHTML = viewGesetzListe(gschl);
        gesetzListeVerhalten(haupt, gschl);
        titel = gwerk.kurz + " Volltext — Azubi Wissen";
      } else {
        haupt.innerHTML = platzhalter("Gesetzestext", "Dieser Gesetzestext liegt nicht im Werkzeug vor.");
      }
    } else if (view === "downloads") {
      haupt.innerHTML = viewDownloads();
      downloadsVerhalten(haupt);
      titel = "Download-Center — Azubi Wissen";
    } else if (view === "nachschlag") {
      haupt.innerHTML = viewNachschlag();
      nachschlagVerhalten(haupt, r.params);
      titel = "Schnellnachschlag — Azubi Wissen";
    } else if (view === "checklisten") {
      haupt.innerHTML = viewChecklisten(r.params);
      checklistenVerhalten(haupt, r.params);
      titel = "Checklisten — Azubi Wissen";
    } else if (view === "glossar") {
      haupt.innerHTML = viewGlossar();
      glossarVerhalten(haupt, r.params);
      titel = "Glossar — Azubi Wissen";
    } else if (view === "berufe") {
      haupt.innerHTML = viewBerufe(r.params);
      berufeVerhalten(haupt, r.params);
      titel = "Grüne Berufe — Azubi Wissen";
    } else if (view === "eigene") {
      haupt.innerHTML = viewEigene();
      eigeneVerhalten(haupt, r.params);
      titel = "Eigene Inhalte — Azubi Wissen";
    } else if (view === "quellen") {
      haupt.innerHTML = viewQuellen(r.params);
      quellenVerhalten(haupt, r.params);
      titel = "Formulare & Quellen — Azubi Wissen";
    } else if (view === "rechtliches") {
      haupt.innerHTML = viewRechtliches();
      titel = "Rechtliches & Impressum — Azubi Wissen";
    } else if (view === "pruefstand") {
      haupt.innerHTML = viewPruefstand();
      titel = "Prüfstand — Azubi Wissen";
    } else if (view === "assistent") {
      if (window.AzubiAssistent) { window.AzubiAssistent.renderView(haupt, r.params); }
      else haupt.innerHTML = platzhalter("KI-Assistent", "Der lokale Assistent wird im nächsten Ausbauschritt eingebaut.");
      titel = "KI-Assistent — Azubi Wissen";
    } else if (view === "export") {
      if (window.AzubiExport) { window.AzubiExport.renderView(haupt, r.params); }
      else haupt.innerHTML = platzhalter("Export & Aktenvermerk", "PDF-Export und Aktenvermerk-Generator folgen im nächsten Ausbauschritt.");
      titel = "Export & Vermerk — Azubi Wissen";
    } else {
      haupt.innerHTML = viewStart();
      startVerhalten(haupt);
    }
    document.title = titel;

    // Navigation: aktiven Link markieren
    document.querySelectorAll(".bw-nav__links a").forEach(function (a) {
      var ziel = a.getAttribute("href").replace(/^#/, "").split("?")[0].replace(/\/$/, "") || "/";
      var aktuell = "/" + (view === "artikel" ? "wissen" : view === "start" ? "" : view);
      aktuell = aktuell.replace(/\/$/, "") || "/";
      // Auch Unterrouten markieren: „Gesetze" (#/gesetz/bbig) ist bei jeder
      // #/gesetz/…-Ansicht aktiv.
      if (ziel === aktuell || (aktuell !== "/" && ziel.indexOf(aktuell + "/") === 0)) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });

    // Fokus für Screenreader/Tastatur auf die Überschrift setzen
    if (!erstLauf) {
      var h1 = haupt.querySelector("h1");
      if (h1) { h1.setAttribute("tabindex", "-1"); h1.focus({ preventScroll: false }); }
      window.scrollTo(0, 0);
    }
    erstLauf = false;
  }

  function platzhalter(t, s) {
    return '<h1>' + esc(t) + '</h1><div class="bw-hinweis"><p>' + esc(s) + '</p></div>';
  }

  /* ---------------- Zuletzt angesehen ------------------------------ */
  function zuletztLesen() {
    try { return JSON.parse(localStorage.getItem("aw.zuletzt") || "[]"); } catch (e) { return []; }
  }
  function zuletztMerken(ziel, titel, wo) {
    try {
      var liste = zuletztLesen().filter(function (e) { return e && e.ziel !== ziel; });
      liste.unshift({ ziel: ziel, titel: titel, wo: wo });
      localStorage.setItem("aw.zuletzt", JSON.stringify(liste.slice(0, 6)));
    } catch (e) {}
  }

  /* ---------------- Merkliste (R7) ---------------------------------
     Häufig gebrauchte Inhalte per Stern merken — lokal gespeichert
     (localStorage "aw.merkliste"), Schnellzugriff auf der Startseite. */
  function merklisteLesen() {
    try { return JSON.parse(localStorage.getItem("aw.merkliste") || "[]"); } catch (e) { return []; }
  }
  function merklisteSchreiben(liste) {
    try { localStorage.setItem("aw.merkliste", JSON.stringify(liste.slice(0, 40))); } catch (e) {}
  }
  function istGemerkt(ziel) {
    return merklisteLesen().some(function (e) { return e && e.ziel === ziel; });
  }
  function merklisteUmschalten(ziel, titel, wo) {
    var liste = merklisteLesen();
    var ohne = liste.filter(function (e) { return e && e.ziel !== ziel; });
    var neu = ohne.length === liste.length;
    if (neu) ohne.unshift({ ziel: ziel, titel: titel, wo: wo });
    merklisteSchreiben(ohne);
    return neu;
  }
  function merkKnopf(ziel, titel, wo) {
    var aktiv = istGemerkt(ziel);
    return '<button type="button" class="bw-iconbtn merk-knopf' + (aktiv ? " merk-knopf--aktiv" : "") +
      '" data-merk-ziel="' + esc(ziel) + '" data-merk-titel="' + esc(titel) + '" data-merk-wo="' + esc(wo) +
      '" aria-pressed="' + (aktiv ? "true" : "false") + '" aria-label="Merken" title="' +
      (aktiv ? "Von der Merkliste entfernen" : "Auf die Merkliste setzen") + '">' + ICON.stern + "</button>";
  }
  function merkVerhalten(root) {
    root.querySelectorAll("[data-merk-ziel]").forEach(function (b) {
      b.addEventListener("click", function () {
        var aktiv = merklisteUmschalten(b.getAttribute("data-merk-ziel"),
          b.getAttribute("data-merk-titel"), b.getAttribute("data-merk-wo"));
        b.classList.toggle("merk-knopf--aktiv", aktiv);
        b.setAttribute("aria-pressed", aktiv ? "true" : "false");
        b.title = aktiv ? "Von der Merkliste entfernen" : "Auf die Merkliste setzen";
      });
    });
  }
  // Karten-Druck (R7): druckt genau eine Nachschlag-Karte als A4-Handout.
  function druckVerhalten(root) {
    root.querySelectorAll("[data-druck-karte]").forEach(function (b) {
      b.addEventListener("click", function () {
        var karte = document.getElementById("n-" + b.getAttribute("data-druck-karte"));
        if (!karte) return;
        document.body.classList.add("druck-nur-karte");
        karte.classList.add("karte--druckziel");
        var fertig = false;
        function aufraeumen() {
          if (fertig) return;
          fertig = true;
          document.body.classList.remove("druck-nur-karte");
          karte.classList.remove("karte--druckziel");
          window.removeEventListener("afterprint", aufraeumen);
        }
        window.addEventListener("afterprint", aufraeumen);
        window.print();
        setTimeout(aufraeumen, 1500);
      });
    });
  }

  /* ---------------- Ansicht: Start --------------------------------- */
  var HAEUFIG = [
    { a: "urlaub", faq: 0, text: "Wie viele Urlaubstage habe ich?" },
    { a: "mindestverguetung", faq: 0, text: "Wie hoch ist die Mindestvergütung?" },
    { a: "freistellung", faq: 0, text: "Muss ich nach der Schule in den Betrieb?" },
    { a: "ueberstunden", faq: 0, text: "Müssen Überstunden bezahlt werden?" },
    { a: "kuendigung", faq: 0, text: "Kann mir nach der Probezeit gekündigt werden?" },
    { a: "berichtsheft", faq: 0, text: "Muss ich das Berichtsheft zu Hause schreiben?" }
  ];

  function viewStart() {
    var anzahlFaq = W.artikel.reduce(function (s, a) { return s + (a.faq || []).length; }, 0);
    var h = '<div class="hero"><div>' +
      '<h1>Azubi Wissen</h1>' +
      '<p class="bw-unterzeile">Wissensdatenbank und Arbeitshilfen der Ausbildungsberatung — alle grünen Berufe, komplett offline</p>' +
      '<button type="button" class="suchfeld-gross" data-palette>' + ICON.suche +
      '<span>Suchen: Urlaub, Kündigung, Vergütung …</span><kbd class="kbd">Strg K</kbd></button>' +
      '</div>' +
      '<div class="hero__stoerer"><span class="bw-stoerer">' + W.artikel.length + ' Artikel<br>' + anzahlFaq + ' FAQ</span></div></div>';

    h += '<div class="schnellzeile">' +
      '<a class="schnellkarte" href="#/nachschlag">' + ICON.blitz + "<span><h3>Schnellnachschlag</h3><p>Vergütung, Urlaub nach Alter, Fristen, Arbeitszeit, Fachrichtungen — auf einen Blick.</p></span></a>" +
      '<a class="schnellkarte" href="#/berufe">' + ICON.blatt + "<span><h3>Grüne Berufe</h3><p>Alle Ausbildungsberufe mit Fachrichtungen, Verordnungen und Ansprechseiten.</p></span></a>" +
      '<a class="schnellkarte" href="#/checklisten">' + ICON.check + "<span><h3>Checklisten</h3><p>Erstberatung, Eintragung, Einstiegsqualifizierung, Fehlzeiten, Betriebsbesuch, AP-Anmeldung — abhaken, drucken, ablegen.</p></span></a>" +
      '<a class="schnellkarte" href="#/vorlagen">' + ICON.doc + "<span><h3>E-Mail-Vorlagen</h3><p>Vom Erstkontakt über Betrieb und Vertrag bis zur Prüfung — Platzhalter füllen, kopieren, versenden.</p></span></a>" +
      '<a class="schnellkarte" href="#/downloads">' + ICON.buch + "<span><h3>Download-Center</h3><p>Alle Formulare, Pläne und Gesetze in der Baumansicht — inkl. BAV-Vordruck.</p></span></a>" +
      '<a class="schnellkarte" href="#/glossar">' + ICON.buch + "<span><h3>Glossar</h3><p>Fachbegriffe von 80-Prozent-Regel bis Zwischenprüfung — kurz erklärt und verlinkt.</p></span></a>" +
      '<a class="schnellkarte" href="#/gesetz">' + ICON.buch + "<span><h3>Gesetze &amp; Vorschriften</h3><p>BBiG, JArbSchG & Co. im Volltext — dazu die zentralen VwV des Landes und BIBB-Empfehlungen.</p></span></a>" +
      '<a class="schnellkarte" href="#/eigene">' + ICON.plus + "<span><h3>Eigene Inhalte</h3><p>Artikel, Dokumente und Verträge selbst anlegen — lokal gespeichert, überall auffindbar.</p></span></a>" +
      '<a class="schnellkarte" href="#/assistent">' + ICON.chat + "<span><h3>KI-Assistent fragen</h3><p>Freie Fragen stellen — Antworten mit Quellen, komplett offline.</p></span></a>" +
      '<a class="schnellkarte" href="#/export">' + ICON.doc + "<span><h3>PDF-Export &amp; Aktenvermerk</h3><p>Themen als PDF je Zielgruppe — und Vermerke strukturiert erstellen.</p></span></a>" +
      "</div>";

    var gemerkt = merklisteLesen();
    if (gemerkt.length) {
      h += '<h2>Merkliste</h2><ul class="chipzeile" id="start-merkliste">';
      gemerkt.forEach(function (e) {
        h += '<li><a class="chip" href="' + esc(e.ziel) + '"><span class="bw-leise">' + esc(e.wo) + ":</span> " + esc(e.titel) + "</a></li>";
      });
      h += '</ul><p class="bw-klein bw-leise">Merken und Entfernen über den Stern am Artikel bzw. an der Nachschlag-Karte — lokal auf diesem Gerät gespeichert.</p>';
    }

    var zuletzt = zuletztLesen();
    if (zuletzt.length) {
      h += '<h2>Zuletzt angesehen</h2><ul class="chipzeile">';
      zuletzt.forEach(function (e) {
        h += '<li><a class="chip" href="' + esc(e.ziel) + '"><span class="bw-leise">' + esc(e.wo) + ":</span> " + esc(e.titel) + "</a></li>";
      });
      h += "</ul>";
    }

    h += '<h2>Themenbereiche</h2><ul class="kacheln">';
    W.themen.forEach(function (th) {
      var n = W.artikel.filter(function (a) { return a.thema === th.id; }).length;
      h += '<li><a class="kachel" href="#/wissen?thema=' + th.id + '">' +
        '<span class="anzahl">' + n + " Artikel</span><h3>" + esc(th.titel) + "</h3><p>" + esc(th.kurz) + "</p></a></li>";
    });
    h += "</ul>";

    h += '<h2>Häufig gefragt</h2><ul class="chipzeile">';
    HAEUFIG.forEach(function (f) {
      h += '<li><a class="chip chip--frage" href="#/artikel/' + f.a + "?faq=" + f.faq + '">' + esc(f.text) + "</a></li>";
    });
    h += "</ul>";

    h += '<p class="stand-hinweis">' + esc(W.hinweis) + " Stand: " + esc(W.stand) + ".</p>";
    return h;
  }
  function startVerhalten(root) {
    var b = root.querySelector("[data-palette]");
    if (b) b.addEventListener("click", function () { paletteOeffnen(); });
  }

  /* ---------------- Ansicht: Wissensdatenbank ---------------------- */
  function viewWissen(params) {
    var aktiv = params.thema || "";
    var gesamt = W.artikel.length + EIGENE.artikel.length;
    var h = '<h1>Wissensdatenbank</h1>' +
      '<p class="bw-unterzeile">' + gesamt + " Artikel rund um Ausbildung und Beratung in den grünen Berufen" +
      (EIGENE.artikel.length ? " — davon " + EIGENE.artikel.length + " eigene" : "") + "</p>" +
      '<div class="bw-search" style="max-width:34rem"><label for="wq" class="bw-skip-link">Artikel filtern</label>' +
      '<input id="wq" type="search" placeholder="Filtern… (tipptolerant, alle Felder)" aria-label="Artikel filtern">' +
      '<button type="button" aria-label="Suchen">' + ICON.suche + "</button></div>";
    h += '<ul class="chipzeile" role="group" aria-label="Nach Themenbereich filtern">';
    h += '<li><button class="chip" data-thema="" aria-pressed="' + (!aktiv) + '">Alle</button></li>';
    W.themen.forEach(function (th) {
      h += '<li><button class="chip" data-thema="' + th.id + '" aria-pressed="' + (aktiv === th.id) + '">' + esc(th.titel) + "</button></li>";
    });
    if (EIGENE.artikel.length) {
      h += '<li><button class="chip" data-thema="eigene" aria-pressed="' + (aktiv === "eigene") + '">Eigene Artikel</button></li>';
    }
    h += "</ul>";
    h += '<ul class="karten" id="artikel-liste"></ul>';
    h += '<p class="leer" id="wissen-leer" hidden>Kein Artikel passt zu Filter und Suchbegriff.</p>';
    return h;
  }

  function wissenVerhalten(root, params) {
    var aktiv = params.thema || "";
    var eingabe = $("#wq", root);
    var liste = $("#artikel-liste", root);
    var leer = $("#wissen-leer", root);

    function zeigen() { mitUebergang(zeigenJetzt); }
    function zeigenJetzt() {
      var q = eingabe.value.trim();
      var artikel;
      if (q) {
        var erg = suchen(q);
        artikel = erg.artikel.map(function (r) { return artikelVon(r.id); }).filter(Boolean);
        // Bei Suche zusätzlich FAQ-only-Treffer als Artikel aufnehmen
        erg.faq.forEach(function (r) {
          var a = artikelVon(r.id);
          if (a && artikel.indexOf(a) < 0) artikel.push(a);
        });
      } else {
        artikel = W.artikel.concat(EIGENE.artikel);
      }
      if (aktiv === "eigene") artikel = artikel.filter(function (a) { return a.eigen; });
      else if (aktiv) artikel = artikel.filter(function (a) { return a.thema === aktiv; });
      liste.innerHTML = artikel.map(function (a) {
        var th = themaVon(a.thema);
        var recht = (a.recht || []).slice(0, 2).map(function (r) { return '<span class="etikett etikett--recht">' + esc(r.n) + "</span>"; }).join("");
        return '<li class="karte"><a class="karte__link" href="#/artikel/' + a.id + '">' +
          // Bei einem Themenfilter trügen alle Karten dasselbe Etikett; „Eigene“
          // mischt Themen, dort bleibt es.
          (aktiv && aktiv !== "eigene" ? "" : '<span class="etikett">' + esc(th ? th.titel : "") + "</span>") +
          (a.eigen ? '<span class="etikett etikett--eigen">Eigen</span>' : "") +
          "<h3>" + (q ? S.highlight(a.titel, q) : esc(a.titel)) + "</h3>" +
          "<p>" + (q ? S.highlight(a.kurz, q) : esc(a.kurz)) + "</p>" +
          '<span class="meta">' + recht + ((a.faq || []).length ? '<span class="etikett">' + a.faq.length + " FAQ</span>" : "") + "</span>" +
          "</a></li>";
      }).join("");
      leer.hidden = artikel.length > 0;
    }

    root.querySelectorAll(".chip[data-thema]").forEach(function (c) {
      c.addEventListener("click", function () {
        aktiv = c.getAttribute("data-thema");
        root.querySelectorAll(".chip[data-thema]").forEach(function (x) {
          x.setAttribute("aria-pressed", String(x === c));
        });
        var neu = "#/wissen" + (aktiv ? "?thema=" + aktiv : "");
        history.replaceState(null, "", neu); // Filter in URL halten, ohne neu zu rendern
        zeigen();
      });
    });
    eingabe.addEventListener("input", zeigen);
    zeigenJetzt();
  }

  /* ---------------- Ansicht: Artikel ------------------------------- */
  var DETAILSTUFEN = [
    { n: 1, name: "Kurzübersicht" },
    { n: 2, name: "Standard" },
    { n: 3, name: "Ausführlich" }
  ];
  var ROLLEN = [
    { id: "azubi", name: "Für Azubis" },
    { id: "betrieb", name: "Für Betriebe" },
    { id: "beratung", name: "Für die Beratung" }
  ];
  function detailStufe() {
    var v = parseInt(localStorage.getItem("aw.detail") || "2", 10);
    return v >= 1 && v <= 3 ? v : 2;
  }
  function rolleAktiv() {
    var v = localStorage.getItem("aw.rolle");
    return ["azubi", "betrieb", "beratung"].indexOf(v) >= 0 ? v : "azubi";
  }

  function viewArtikel(a, params) {
    var th = themaVon(a.thema);
    var stufe = params.d ? Math.max(1, Math.min(3, parseInt(params.d, 10) || 2)) : detailStufe();
    var h = '<nav class="crumb" aria-label="Pfad"><a href="#/wissen">Wissensdatenbank</a> › ' +
      '<a href="#/wissen?thema=' + a.thema + '">' + esc(th ? th.titel : "") + "</a></nav>";
    h += "<h1>" + esc(a.titel) + "</h1>";
    if (a.eigen) {
      h += '<p class="bw-klein"><span class="etikett etikett--eigen">Eigener Artikel</span> ' +
        'nur lokal gespeichert · <a href="#/eigene?artikel=' + esc(a.id) + '">Bearbeiten</a>' +
        (a.stand ? ' · <span class="bw-leise">Stand ' + esc(a.stand) + "</span>" : "") + "</p>";
    }
    h += '<p class="artikel-lead">' + esc(a.kurz) + "</p>";

    if (!a.eigen) {
      h += '<div class="detail-schalter" role="group" aria-label="Detailgrad">';
      DETAILSTUFEN.forEach(function (d) {
        h += '<button type="button" data-stufe="' + d.n + '" aria-pressed="' + (d.n === stufe) + '">' + d.name + "</button>";
      });
      h += "</div>";
    }

    if ((a.fakten || []).length) {
      h += '<div class="fakten bw-hinweis"><strong>Das Wichtigste in Kürze</strong><ul>' +
        a.fakten.map(function (f) { return "<li>" + fmtInline(f) + "</li>"; }).join("") + "</ul></div>";
    }

    h += '<div class="artikel-inhalt" id="artikel-inhalt"></div>';

    if ((a.recht || []).length || a.quelle) {
      h += '<div class="recht-box bw-card">';
      if ((a.recht || []).length) {
        h += "<strong>Rechtsgrundlagen</strong><ul>" +
          a.recht.map(function (r) { return '<li><span class="norm">' + normVerlinken(esc(r.n)) + "</span> — " + esc(r.t) + "</li>"; }).join("") +
          "</ul>";
      }
      if (a.quelle) h += '<p class="bw-klein bw-leise" style="margin:var(--bw-space-2) 0 0">Quelle: ' + esc(a.quelle) + "</p>";
      h += "</div>";
    }

    if (a.rollen) {
      var rolle = rolleAktiv();
      h += '<div class="rollen"><h2 id="rollen-titel">Praxishinweise</h2><div role="tablist" aria-labelledby="rollen-titel">';
      ROLLEN.forEach(function (r) {
        h += '<button role="tab" id="tab-' + r.id + '" aria-controls="panel-' + r.id + '" aria-selected="' + (r.id === rolle) + '" tabindex="' + (r.id === rolle ? "0" : "-1") + '">' + r.name + "</button>";
      });
      h += "</div>";
      ROLLEN.forEach(function (r) {
        h += '<div role="tabpanel" id="panel-' + r.id + '" aria-labelledby="tab-' + r.id + '"' + (r.id === rolle ? "" : " hidden") + "><p>" + fmtInline(a.rollen[r.id] || "") + "</p></div>";
      });
      h += "</div>";
    }

    if ((a.faq || []).length) {
      h += '<div class="faq"><h2>Häufige Fragen</h2>';
      a.faq.forEach(function (f, i) {
        h += '<details id="faq-' + i + '"><summary>' + esc(f.f) + '</summary><div class="faq__antwort"><p>' + fmtInline(f.a) + "</p></div></details>";
      });
      h += "</div>";
    }

    if ((a.verwandt || []).length) {
      h += '<h2>Verwandte Artikel</h2><ul class="chipzeile">' +
        a.verwandt.map(function (id) {
          var v = artikelVon(id);
          return v ? '<li><a class="chip chip--frage" href="#/artikel/' + v.id + '">' + esc(v.titel) + "</a></li>" : "";
        }).join("") + "</ul>";
    }

    var passende = (window.QUELLEN ? window.QUELLEN.eintraege : []).filter(function (e) {
      return (e.artikel || []).indexOf(a.id) >= 0;
    });
    if (passende.length) {
      h += '<h2>Formulare &amp; Links zum Thema</h2><ul class="quellen-liste">';
      passende.forEach(function (e) {
        var z = quelleZiel(e);
        h += '<li><a href="' + esc(z.href) + '" target="_blank" rel="noopener">' +
          '<span class="etikett">' + esc(TYP_NAME[e.typ] || e.typ) + "</span> " +
          esc(e.titel) + (z.extern ? ' <span class="bw-leise">↗ online</span>' : "") + "</a>" +
          '<span class="bw-klein bw-leise"> — ' + esc(e.herausgeber) + "</span></li>";
      });
      h += "</ul>";
    }

    // Was inhaltlich in der Nähe liegt, aber nirgends von Hand verknüpft ist
    // (N2). Schon Genanntes fliegt raus, damit nichts doppelt dasteht.
    h += verwandtesHtml("artikel:" + a.id,
      (a.verwandt || []).map(function (id) { return "artikel:" + id; })
        .concat(passende.map(function (e) { return "quelle:" + e.id; })));

    if (window.LokalDB) {
      h += '<div class="notiz"><h2>Eigene Notiz</h2>' +
        '<div class="bw-card"><label for="artikel-notiz">Notiz zu diesem Artikel (bleibt lokal auf diesem Gerät)</label>' +
        '<textarea id="artikel-notiz" rows="3" placeholder="z. B. regionale Besonderheiten, Ansprechpersonen, eigene Beispiele …"></textarea>' +
        '<p class="bw-klein bw-leise" id="notiz-status" role="status"></p></div></div>';
    }

    h += '<div class="artikel-aktionen">' +
      '<a class="bw-btn bw-btn--gelb" href="#/export?artikel=' + a.id + '">Als PDF exportieren</a>' +
      '<a class="bw-btn bw-btn--sekundaer" href="#/assistent?frage=' + encodeURIComponent(a.titel + "?") + '">Frage dazu stellen</a>' +
      merkKnopf("#/artikel/" + a.id, a.titel, "Artikel") +
      "</div>";
    return h;
  }
  function fmtInline(s) {
    // Reihenfolge: erst Querlinks, dann §§-Verlinkung — normVerlinken lässt
    // bestehende Links aus, damit [[id|§ 15 BBiG]] keinen Link im Link erzeugt.
    return normVerlinken(querlinks(esc(s).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")));
  }

  function artikelVerhalten(root, a, params) {
    var stufe = params.d ? Math.max(1, Math.min(3, parseInt(params.d, 10) || 2)) : detailStufe();
    var inhalt = $("#artikel-inhalt", root);

    function inhaltZeigen() {
      var teile = (a.abschnitte || []).filter(function (x) { return (x.d || 2) <= stufe; });
      if (!teile.length) {
        inhalt.innerHTML = stufe === 1
          ? '<p class="bw-leise bw-klein">Kurzübersicht: nur die Faktenliste oben. Für Erläuterungen „Standard“ oder „Ausführlich“ wählen.</p>'
          : "";
        return;
      }
      inhalt.innerHTML = teile.map(function (x) {
        return "<h2>" + esc(x.t) + "</h2>" + fmt(x.text);
      }).join("");
    }

    root.querySelectorAll(".detail-schalter button").forEach(function (b) {
      b.addEventListener("click", function () {
        stufe = parseInt(b.getAttribute("data-stufe"), 10);
        localStorage.setItem("aw.detail", String(stufe));
        root.querySelectorAll(".detail-schalter button").forEach(function (x) {
          x.setAttribute("aria-pressed", String(x === b));
        });
        inhaltZeigen();
      });
    });

    // Rollen-Tabs (mit Pfeiltasten-Navigation)
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { tabWaehlen(i); });
      tab.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") { e.preventDefault(); tabWaehlen((i + 1) % tabs.length); tabs[(i + 1) % tabs.length].focus(); }
        if (e.key === "ArrowLeft") { e.preventDefault(); tabWaehlen((i + tabs.length - 1) % tabs.length); tabs[(i + tabs.length - 1) % tabs.length].focus(); }
      });
    });
    function tabWaehlen(i) {
      tabs.forEach(function (t, x) {
        t.setAttribute("aria-selected", String(x === i));
        t.setAttribute("tabindex", x === i ? "0" : "-1");
        var panel = $("#" + t.getAttribute("aria-controls"), root);
        if (panel) panel.hidden = x !== i;
      });
      var id = tabs[i].id.replace("tab-", "");
      localStorage.setItem("aw.rolle", id);
    }

    // Eigene Notiz (lokale Datenbank)
    var notizFeld = $("#artikel-notiz", root);
    if (notizFeld && window.LokalDB) {
      var notizStatus = $("#notiz-status", root);
      window.LokalDB.holen("notizen", a.id).then(function (n) {
        if (n && n.text) { notizFeld.value = n.text; notizStatus.textContent = "Gespeicherte Notiz geladen."; }
      });
      var notizTimer = null;
      notizFeld.addEventListener("input", function () {
        clearTimeout(notizTimer);
        notizTimer = setTimeout(function () {
          if (notizFeld.value.trim()) {
            window.LokalDB.speichern("notizen", { id: a.id, text: notizFeld.value, geaendert: Date.now() })
              .then(function () { notizStatus.textContent = "Notiz gespeichert."; },
                function () { notizStatus.textContent = "Notiz konnte nicht gespeichert werden (Speicher voll)."; });
          } else {
            window.LokalDB.loeschen("notizen", a.id).then(function () { notizStatus.textContent = "Notiz gelöscht."; });
          }
        }, 500);
      });
    }

    // FAQ per Deep-Link öffnen
    if (params.faq !== undefined) {
      var d = $("#faq-" + params.faq, root);
      if (d) { d.open = true; setTimeout(function () { d.scrollIntoView({ block: "center" }); }, 0); }
    }
    inhaltZeigen();
  }

  /* ---------------- Ansicht: Formulare & Quellen ------------------- */
  var TYP_FILTER = ["formular", "plan", "gesetz", "merkblatt", "portal", "video", "link"];

  function viewQuellen(params) {
    var aktiv = params.typ || "";
    var h = "<h1>Formulare &amp; Quellen</h1>" +
      '<p class="bw-unterzeile">Amtliche Vordrucke, Gesetze und geprüfte externe Angebote — durchsuchbar auch über die globale Suche (Strg+K)</p>';
    if (window.EINZELDATEI) {
      h += '<div class="bw-hinweis"><p><strong>Einzeldatei-Version:</strong> Die PDF-Dateien liegen dieser Datei nicht bei — die Einträge öffnen die jeweilige Online-Quelle. Im Ordner-/Intranet-Betrieb stehen alle Dateien lokal bereit.</p></div>';
    }
    h += '<div class="bw-search" style="max-width:34rem"><label for="qq" class="bw-skip-link">Quellen filtern</label>' +
      '<input id="qq" type="search" placeholder="Filtern: BAV, Urlaub, Ausbildungsplan …" aria-label="Quellen filtern">' +
      '<button type="button" aria-label="Suchen">' + ICON.suche + "</button></div>";
    h += '<ul class="chipzeile" role="group" aria-label="Nach Typ filtern">' +
      '<li><button class="chip" data-qtyp="" aria-pressed="' + (!aktiv) + '">Alle</button></li>';
    TYP_FILTER.forEach(function (t) {
      h += '<li><button class="chip" data-qtyp="' + t + '" aria-pressed="' + (aktiv === t) + '">' + TYP_NAME[t] + "</button></li>";
    });
    h += "</ul>";
    h += '<ul class="karten" id="quellen-liste"></ul>' +
      '<p class="leer" id="quellen-leer" hidden>Kein Eintrag passt zu Filter und Suchbegriff.</p>' +
      '<p class="stand-hinweis">Lokale Dateien: Herkunft und Stand je Datei in <code>formulare/QUELLEN.md</code>. ' +
      "Externe Einträge (↗) öffnen Angebote der jeweiligen öffentlichen Stelle — im reinen Offline-Betrieb nicht erreichbar. Stand der Sammlung: " + esc(window.QUELLEN ? window.QUELLEN.stand : "") + ".</p>";
    return h;
  }

  function quellenVerhalten(root, params) {
    var aktiv = params.typ || "";
    var eingabe = $("#qq", root);
    var liste = $("#quellen-liste", root);
    var leer = $("#quellen-leer", root);
    var alle = window.QUELLEN ? window.QUELLEN.eintraege : [];

    function zeigen() { mitUebergang(zeigenJetzt); }
    function zeigenJetzt() {
      var q = eingabe.value.trim();
      var eintraege = q ? suchenQuellen(q, 100) : alle.slice();
      if (aktiv) eintraege = eintraege.filter(function (e) { return e.typ === aktiv; });
      liste.innerHTML = eintraege.map(function (e) {
        var z = quelleZiel(e);
        var aktion = z.fehlt
          ? '<span class="bw-klein bw-leise">Liegt dieser Auslieferung nicht bei.</span>'
          : z.extern
            ? '<a class="bw-btn bw-btn--sekundaer" href="' + esc(z.href) + '" target="_blank" rel="noopener">Öffnen ↗</a>'
            : '<a class="bw-btn" href="' + esc(z.href) + '" target="_blank">PDF öffnen</a>' +
              (e.url ? ' <a class="chip chip--frage" href="' + esc(e.url) +
                '" target="_blank" rel="noopener">Quelle online ↗</a>' : "");
        return '<li class="karte">' +
          (aktiv ? "" : '<span class="etikett">' + esc(TYP_NAME[e.typ] || e.typ) + "</span>") +
          "<h3" + (aktiv ? "" : ' style="margin-top:var(--bw-space-1)"') + ">" + (q ? S.highlight(e.titel, q) : esc(e.titel)) + "</h3>" +
          (pruefMarke(e.id) ? "<p>" + pruefMarke(e.id).trim() + "</p>" : "") +
          "<p>" + esc(e.beschreibung || "") + "</p>" +
          '<p class="bw-klein bw-leise">' + esc(e.herausgeber) + (e.stand ? " · Stand " + esc(e.stand) : "") + "</p>" +
          '<span class="meta">' + aktion + "</span>" +
          // Vom Dokument zurück in die Wissensbasis (N2): Was erklärt dieses
          // Formular, welche Vorlage geht damit raus? Zwei Chips je Karte —
          // die Liste bleibt sonst nicht mehr überfliegbar.
          verwandtesHtml("quelle:" + e.id,
            (e.artikel || []).map(function (id) { return "artikel:" + id; }), 2) + "</li>";
      }).join("");
      leer.hidden = eintraege.length > 0;
    }

    root.querySelectorAll(".chip[data-qtyp]").forEach(function (c) {
      c.addEventListener("click", function () {
        aktiv = c.getAttribute("data-qtyp");
        root.querySelectorAll(".chip[data-qtyp]").forEach(function (x) {
          x.setAttribute("aria-pressed", String(x === c));
        });
        history.replaceState(null, "", "#/quellen" + (aktiv ? "?typ=" + aktiv : ""));
        zeigen();
      });
    });
    eingabe.addEventListener("input", zeigen);
    zeigenJetzt();
  }

  /* ---------------- Ansicht: E-Mail-Vorlagen ----------------------- */
  var VINDEX = [];
  (function bauenVorlagen() {
    var V = window.VORLAGEN;
    if (!V) return;
    V.vorlagen.forEach(function (v) {
      VINDEX.push({
        vorlage: v,
        felder: [
          [norm(v.titel), 5],
          [norm((v.stichworte || []).join(" ")), 4],
          [norm(v.betreff), 2],
          [norm(v.text), 1]
        ]
      });
    });
  })();

  function suchenVorlagen(q, limit) {
    var tokens = norm(q).split(" ").filter(function (t) { return t && !STOP[t]; });
    if (!tokens.length) tokens = norm(q).split(" ").filter(Boolean);
    if (!tokens.length) return [];
    var treffer = [];
    VINDEX.forEach(function (rec) {
      var summe = 0;
      for (var t = 0; t < tokens.length; t++) {
        var alts = tokenAlternativen(tokens[t]);
        var best = 0;
        for (var f = 0; f < rec.felder.length; f++) {
          for (var x = 0; x < alts.length; x++) {
            var sc = tokenScore(alts[x], rec.felder[f][0]);
            if (sc) best = Math.max(best, sc * rec.felder[f][1] * (x ? 0.8 : 1));
          }
        }
        if (!best) { summe = 0; break; }
        summe += best;
      }
      if (summe > 0) treffer.push({ vorlage: rec.vorlage, score: summe });
    });
    treffer.sort(function (a, b) { return b.score - a.score; });
    return treffer.slice(0, limit || 3).map(function (t) { return t.vorlage; });
  }

  /* ---------------- Suchindex: Schnellnachschlag ------------------- */
  var NINDEX = [];
  (function bauenNachschlag() {
    var N = window.NACHSCHLAG;
    if (!N) return;
    N.karten.forEach(function (k) {
      var inhalt = "";
      (k.tabellen || (k.tabelle ? [k.tabelle] : [])).forEach(function (t) {
        inhalt += (t.titel || "") + " " + t.spalten.join(" ") + " " + t.zeilen.map(function (z) { return z.join(" "); }).join(" ");
      });
      if (k.liste) inhalt += k.liste.map(function (e) { return e.t + " " + e.text; }).join(" ");
      NINDEX.push({
        karte: k,
        felder: [
          [norm(k.titel), 5],
          [norm((k.stichworte || []).join(" ")), 4],
          [norm(k.kurz || ""), 2],
          [norm(inhalt), 1]
        ]
      });
    });
  })();

  function suchenNachschlag(q, limit) {
    var tokens = norm(q).split(" ").filter(function (t) { return t && !STOP[t]; });
    if (!tokens.length) return [];
    var treffer = [];
    NINDEX.forEach(function (rec) {
      var summe = 0;
      for (var t = 0; t < tokens.length; t++) {
        var alts = tokenAlternativen(tokens[t]);
        var best = 0;
        for (var f = 0; f < rec.felder.length; f++) {
          for (var x = 0; x < alts.length; x++) {
            var sc = tokenScore(alts[x], rec.felder[f][0]);
            if (sc) best = Math.max(best, sc * rec.felder[f][1] * (x ? 0.8 : 1));
          }
        }
        if (!best) { summe = 0; break; }
        summe += best;
      }
      if (summe > 0) treffer.push({ karte: rec.karte, score: summe });
    });
    treffer.sort(function (a, b) { return b.score - a.score; });
    return treffer.slice(0, limit || 2).map(function (t) { return t.karte; });
  }

  function platzhalterVon(v) {
    var m = (v.betreff + " " + v.text).match(/\[([A-ZÄÖÜ_]+)\]/g) || [];
    var seen = {}, aus = [];
    m.forEach(function (x) {
      var k = x.slice(1, -1);
      if (!seen[k]) { seen[k] = 1; aus.push(k); }
    });
    return aus;
  }
  /* --- G2: Feldtypen, Vorbelegung und Eingabe-Historie ------------- */
  var DATUMSFELDER = { TERMIN: 1, FRIST: 1, ANTRAGSFRIST: 1, ANMELDESCHLUSS: 1, AUSBILDUNGSBEGINN: 1, PRUEFUNGSDATUM: 1, DATUM_ENDE: 1, NEUES_ENDE: 1 };
  var FRISTFELDER = { FRIST: 1, ANTRAGSFRIST: 1 }; // Vorbelegung: heute + 14 Tage

  // Anmeldeschluss der Abschlussprüfungen: feste Landestermine — 1. April für
  // den Sommer-, 1. November für den Wintertermin. Der Wintertermin ist nach
  // dem Prüfungsjahr benannt (Prüfung im Februar), sein Anmeldeschluss liegt
  // deshalb im November DAVOR: Wintertermin 2027 → Frist 01.11.2026.
  // Die Fristfelder ANMELDESCHLUSS und ANTRAGSFRIST folgen dem gewählten
  // Termin; ohne Terminfeld greift der nächste anstehende Schluss.
  var PRUEFUNGSJAHRE_VORAUS = 3;
  function fristFuerTermin(termin) {
    var m = /^(Sommer|Winter)termin\s+(\d{4})/.exec(String(termin || ""));
    if (!m) return "";
    return m[1] === "Sommer" ? m[2] + "-04-01" : (Number(m[2]) - 1) + "-11-01";
  }
  // Durchgang und Jahr werden getrennt gewählt. Die Jahresliste beginnt beim
  // laufenden Jahr und wächst von selbst mit — dadurch bleibt sie aktuell,
  // ohne dass jemand eine Konstante pflegen muss.
  var TERMIN_ARTEN = ["Sommertermin", "Wintertermin"];
  function pruefungsjahre() {
    var j = new Date().getFullYear(), liste = [];
    for (var i = 0; i <= PRUEFUNGSJAHRE_VORAUS; i++) liste.push(String(j + i));
    return liste;
  }
  function terminZerlegen(t) {
    var m = /^(Sommer|Winter)termin\s+(\d{4})$/.exec(String(t || ""));
    return m ? { art: m[1] + "termin", jahr: m[2] } : null;
  }
  // Vorbelegt ist der Durchgang, dessen Anmeldeschluss als nächster ansteht.
  function naechsterTermin() {
    var heute = heuteISO(0), jahre = pruefungsjahre(), best = "", bestFrist = "";
    jahre.forEach(function (j) {
      TERMIN_ARTEN.forEach(function (art) {
        var t = art + " " + j, f = fristFuerTermin(t);
        if (f >= heute && (!bestFrist || f < bestFrist)) { best = t; bestFrist = f; }
      });
    });
    return best || ("Wintertermin " + jahre[jahre.length - 1]);
  }
  function naechsterAnmeldeschluss() {
    return fristFuerTermin(naechsterTermin()) || heuteISO(14);
  }

  function heuteISO(tagePlus) {
    var d = new Date();
    if (tagePlus) d.setDate(d.getDate() + tagePlus);
    return d.toISOString().slice(0, 10);
  }
  function deDatum(iso) {
    if (!iso) return "";
    var t = iso.split("-");
    return t.length === 3 ? t[2] + "." + t[1] + "." + t[0] : iso;
  }
  function isoVonDe(de) {
    var m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(String(de || "").trim());
    if (!m) return "";
    function p(x) { return (x.length < 2 ? "0" : "") + x; }
    return m[3] + "-" + p(m[2]) + "-" + p(m[1]);
  }
  function berufsTitelListe() {
    if (!window.BERUFE) return ["Gärtner/in"];
    return window.BERUFE.berufe.filter(function (b) { return !b.sonderweg; }).map(function (b) { return b.titel; });
  }
  function fachrichtungenFuerBeruf(berufTitel) {
    if (!window.BERUFE) return [];
    var b = null;
    window.BERUFE.berufe.forEach(function (x) { if (x.titel === berufTitel) b = x; });
    if (!b) return [];
    if (b.id === "gartenbaufachwerker") return fachrichtungenFuerBeruf("Gärtner/in");
    return (b.fachrichtungen || []).slice();
  }
  // Beruf und Fachrichtung so, wie die Auswahlfelder sie zeigen — auch dann,
  // wenn noch nichts gespeichert ist (dann greift die Vorbelegung).
  function aktuelleWahl(werte) {
    var berufe = berufsTitelListe();
    var beruf = (werte || {}).BERUF;
    if (berufe.indexOf(beruf) < 0) beruf = berufe.indexOf("Gärtner/in") >= 0 ? "Gärtner/in" : berufe[0] || "";
    var frs = fachrichtungenFuerBeruf(beruf);
    var fr = (werte || {}).FACHRICHTUNG;
    if (frs.indexOf(fr) < 0) fr = frs[0] || "";
    return { beruf: beruf, fachrichtung: fr };
  }
  // Betrieblicher Ausbildungsplan der gewählten Fachrichtung. Er zeigt den
  // Stoff, der in der praktischen Prüfung verlangt wird. Welche Datei zu
  // welcher Fachrichtung gehört, steht als `fuer` an der Quelle (quellen.js).
  function planQuelleFuer(berufTitel, fachrichtung) {
    if (!fachrichtung) return null;
    var b = null;
    ((window.BERUFE || {}).berufe || []).forEach(function (x) { if (x.titel === berufTitel) b = x; });
    if (!b) return null;
    var treffer = null;
    ((window.QUELLEN || {}).eintraege || []).forEach(function (e) {
      if (e.fuer && e.fuer.beruf === b.id && e.fuer.fachrichtung === fachrichtung) treffer = e;
    });
    return treffer;
  }
  // Anhänge einer Vorlage: die fest hinterlegten und — wo `anhaengePlan`
  // gesetzt ist — der Ausbildungsplan der gerade gewählten Fachrichtung.
  function anhaengeVon(v, werte) {
    var ids = ((v && v.anhaenge) || []).slice();
    if (v && v.anhaengePlan) {
      var w = aktuelleWahl(werte);
      var p = planQuelleFuer(w.beruf, w.fachrichtung);
      if (p && ids.indexOf(p.id) < 0) ids.push(p.id);
    }
    return ids;
  }
  // Beschriftungen, die sich nicht sauber aus dem Platzhalter ableiten lassen
  // (Umlaute gehen im Großbuchstaben-Schlüssel verloren, manches liest sich
  // als Formularfeld besser ausgeschrieben).
  var FELD_LABEL = {
    ANREDE_NAME: "Anrede und Name",
    AZUBI_NAME: "Name der/des Auszubildenden",
    PRUEFUNGSTERMIN: "Prüfungstermin",
    PRUEFUNGSDATUM: "Prüfungsdatum",
    ANTRAGSFRIST: "Anmeldefrist",
    ANMELDESCHLUSS: "Anmeldeschluss",
    FEHLENDE_UNTERLAGEN: "Fehlende Unterlagen",
    AUSBILDUNGSBEGINN: "Ausbildungsbeginn",
    DATUM_ENDE: "Ende des Ausbildungsverhältnisses",
    NEUES_ENDE: "Neues Ende",
    AGENTUR_ORT: "Agentur für Arbeit (Ort)",
    WEITERE_THEMEN: "Weitere Themen"
  };
  function feldLabel(k) {
    if (FELD_LABEL[k]) return FELD_LABEL[k];
    var t = k.replace(/_/g, " ").toLowerCase();
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  // Der Prüfungstermin bestimmt die Anmeldefrist — also gehört er im Formular
  // davor, unabhängig davon, wo die Platzhalter im Text stehen.
  function felderOrdnen(ph) {
    var raus = ph.slice();
    var termin = raus.indexOf("PRUEFUNGSTERMIN");
    if (termin < 0) return raus;
    var frist = -1;
    ["ANMELDESCHLUSS", "ANTRAGSFRIST"].forEach(function (k) {
      var i = raus.indexOf(k);
      if (i >= 0 && (frist < 0 || i < frist)) frist = i;
    });
    if (frist < 0 || termin < frist) return raus;
    raus.splice(termin, 1);
    raus.splice(raus.indexOf(ph[frist]), 0, "PRUEFUNGSTERMIN");
    return raus;
  }
  function feldDefFuer(k) {
    if (k === "BERUF") return { typ: "auswahl", optionen: berufsTitelListe(), standard: "Gärtner/in" };
    if (k === "FACHRICHTUNG") return { typ: "auswahl", abhaengigVon: "BERUF" };
    // Termin: zwei Auswahlfelder (Durchgang + Jahr), zusammengesetzt ergeben
    // sie den Wert, der in den Text wandert.
    if (k === "PRUEFUNGSTERMIN") return { typ: "termin", standard: naechsterTermin() };
    // `ausTermin`: Steht im selben Text ein Prüfungstermin, richtet sich die
    // Frist nach ihm statt nach dem nächsten Schluss im Kalender.
    if (k === "ANMELDESCHLUSS" || k === "ANTRAGSFRIST") return { typ: "datum", vorISO: naechsterAnmeldeschluss(), ausTermin: true };
    if (DATUMSFELDER[k]) return { typ: "datum", vorISO: heuteISO(FRISTFELDER[k] ? 14 : 0) };
    return { typ: "text" };
  }
  function historieLesen() {
    try { return JSON.parse(localStorage.getItem("aw.vorlagenhistorie") || "{}"); } catch (e) { return {}; }
  }
  function historieMerken(werte, ph) {
    try {
      var h = historieLesen();
      ph.forEach(function (k) {
        if (feldDefFuer(k).typ !== "text") return;
        var wert = String(werte[k] || "").trim();
        if (!wert || wert.length < 2) return;
        var liste = (h[k] || []).filter(function (x) { return x !== wert; });
        liste.unshift(wert);
        h[k] = liste.slice(0, 8);
      });
      localStorage.setItem("aw.vorlagenhistorie", JSON.stringify(h));
    } catch (e) {}
  }

  function werteLesen() {
    try { return JSON.parse(localStorage.getItem("aw.vorlagenwerte") || "{}"); } catch (e) { return {}; }
  }
  function werteSchreiben(w) {
    try { localStorage.setItem("aw.vorlagenwerte", JSON.stringify(w)); } catch (e) {}
  }
  function vorlageFuellen(text, werte) {
    // **Fett**-Auszeichnung bleibt stehen: Die HTML-Fassung der Mail macht
    // daraus <strong>, die Nur-Text-Fassung und die Vorschau streichen sie
    // über textOhneMarkup wieder heraus.
    var erg = text.replace(/\[([A-ZÄÖÜ_]+)\]/g, function (_, k) {
      var wert = (werte[k] || "").trim();
      if (wert) return wert;
      // Bewusst leere Auswahl (z. B. Fachrichtung „entfällt") füllt mit
      // Leerstring, offene Felder bleiben als [PLATZHALTER] sichtbar.
      return Object.prototype.hasOwnProperty.call(werte, k) && werte[k] === "" && (k === "FACHRICHTUNG") ? "" : "[" + k + "]";
    });
    // Leergelaufene Fachrichtungs-Floskeln aufräumen (Beruf ohne Fachrichtungen).
    return erg
      .replace(/,\s*Fachrichtung\s*(,|\))/g, "$1")
      .replace(/\s*\(Fachrichtung:?\s*\)/g, "")
      .replace(/\s*in der Fachrichtung\s*(\.|,|\n)/g, "$1");
  }

  function viewVorlagen(params) {
    var V = window.VORLAGEN;
    if (!V) return platzhalter("E-Mail-Vorlagen", "Vorlagenmodul nicht geladen.");
    if (params.id) {
      var v = null;
      V.vorlagen.forEach(function (x) { if (x.id === params.id) v = x; });
      if (!v) return platzhalter("Vorlage nicht gefunden", "Zurück zur Übersicht: #/vorlagen");
      return viewVorlageDetail(v);
    }
    var aktiv = vorlagenKategorie(params.kat);
    var h = "<h1>E-Mail-Vorlagen</h1>" +
      '<p class="bw-unterzeile">Formulierungsvorlagen für den Alltag der zuständigen Stelle — Platzhalter ausfüllen, kopieren, versenden</p>';
    h += '<ul class="chipzeile" role="group" aria-label="Nach Kategorie filtern">' +
      '<li><button class="chip" data-vkat="" aria-pressed="' + (!aktiv) + '">Alle</button></li>';
    V.kategorien.forEach(function (k) {
      h += '<li><button class="chip" data-vkat="' + k.id + '" aria-pressed="' + (aktiv === k.id) + '">' + esc(k.titel) + "</button></li>";
    });
    h += "</ul>";
    h += '<ul class="karten" id="vorlagen-liste"></ul>';
    h += '<p class="stand-hinweis">Vorlagen sind Formulierungshilfen — vor Versand fachlich prüfen und anpassen. Stand: ' + esc(V.stand) + ".</p>";
    return h;
  }

  // Kategorien der Vorlagen wurden am 01.10.2026 neu geschnitten. Alte
  // Lesezeichen (?kat=beratung) oder Tippfehler führen sonst auf eine leere
  // Liste — deshalb zählt nur eine bekannte Kategorie, alles andere zeigt „Alle“.
  function vorlagenKategorie(kat) {
    var V = window.VORLAGEN;
    return V && kat && V.kategorien.some(function (k) { return k.id === kat; }) ? kat : "";
  }

  function vorlagenVerhalten(root, params) {
    if (params.id) { vorlageDetailVerhalten(root, params); return; }
    var V = window.VORLAGEN;
    var aktiv = vorlagenKategorie(params.kat);
    // Ungültige Kategorie aus der Adresse nehmen, damit das Lesezeichen heilt.
    if (params.kat && !aktiv) history.replaceState(null, "", "#/vorlagen");
    var liste = $("#vorlagen-liste", root);
    function zeigen() { mitUebergang(zeigenJetzt); }
    function zeigenJetzt() {
      var vs = V.vorlagen.filter(function (v) { return !aktiv || v.kategorie === aktiv; });
      liste.innerHTML = vs.map(function (v) {
        var kat = V.kategorien.filter(function (k) { return k.id === v.kategorie; })[0];
        return '<li class="karte"><a class="karte__link" href="#/vorlagen?id=' + v.id + '">' +
          (aktiv ? "" : '<span class="etikett">' + esc(kat ? kat.titel : "") + "</span>") +
          "<h3" + (aktiv ? "" : ' style="margin-top:var(--bw-space-1)"') + ">" + esc(v.titel) + "</h3>" +
          "<p>" + esc(v.betreff) + "</p></a></li>";
      }).join("");
    }
    root.querySelectorAll(".chip[data-vkat]").forEach(function (c) {
      c.addEventListener("click", function () {
        aktiv = c.getAttribute("data-vkat");
        root.querySelectorAll(".chip[data-vkat]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === c)); });
        history.replaceState(null, "", "#/vorlagen" + (aktiv ? "?kat=" + aktiv : ""));
        zeigen();
      });
    });
    zeigenJetzt();
  }

  function viewVorlageDetail(v) {
    var werte = werteLesen();
    var ph = felderOrdnen(platzhalterVon(v));
    var h = '<nav class="crumb" aria-label="Pfad"><a href="#/vorlagen">E-Mail-Vorlagen</a></nav>';
    h += "<h1>" + esc(v.titel) + "</h1>";
    if (v.hinweise) h += '<div class="bw-hinweis"><p><strong>Hinweis:</strong> ' + fmtInline(v.hinweise) + "</p></div>";
    h += '<div class="vorlage-raster">';
    // Gewählter Prüfungstermin — er bestimmt die Anmeldefrist, also einmal
    // vorab auflösen (Auswahlfelder und Datumsfeld sollen dasselbe zeigen).
    var terminWert = "";
    if (ph.indexOf("PRUEFUNGSTERMIN") >= 0) {
      var gespeichert = terminZerlegen(werte.PRUEFUNGSTERMIN);
      terminWert = gespeichert && pruefungsjahre().indexOf(gespeichert.jahr) >= 0
        ? werte.PRUEFUNGSTERMIN : naechsterTermin();
    }
    h += '<section aria-label="Angaben"><h2>Angaben</h2>' +
      '<p class="bw-klein bw-leise">Auswahlfelder und Datum sind vorbelegt; Textfelder schlagen frühere Eingaben vor.' +
      (terminWert && ph.some(function (k) { return k === "ANMELDESCHLUSS" || k === "ANTRAGSFRIST"; })
        ? " Der Prüfungstermin setzt die Anmeldefrist: 1. April für den Sommertermin, 1. November des Vorjahres " +
          "für den Wintertermin (Prüfung im Februar)."
        : "") + "</p>" +
      '<div class="platzhalter-felder">';
    var historie = historieLesen();
    ph.forEach(function (k) {
      var def = feldDefFuer(k);
      var wert = werte[k] || "";
      h += '<div class="bw-field"><label for="ph-' + k + (def.typ === "termin" ? "-art" : "") + '">' +
        esc(feldLabel(k)) + "</label>";
      if (def.typ === "termin") {
        // Durchgang und Jahr getrennt wählen; der zusammengesetzte Wert steht
        // im versteckten Feld und wandert von dort in Betreff und Text.
        var teile = terminZerlegen(terminWert) || terminZerlegen(def.standard) || { art: TERMIN_ARTEN[0], jahr: pruefungsjahre()[0] };
        h += '<div class="termin-wahl">' +
          '<select id="ph-' + k + '-art" data-termin="art" aria-label="Durchgang">' +
          TERMIN_ARTEN.map(function (a) {
            return '<option value="' + esc(a) + '"' + (a === teile.art ? " selected" : "") + ">" +
              esc(a.replace("termin", "")) + "</option>";
          }).join("") + "</select>" +
          '<select id="ph-' + k + '-jahr" data-termin="jahr" aria-label="Prüfungsjahr">' +
          pruefungsjahre().map(function (j) {
            return '<option value="' + j + '"' + (j === teile.jahr ? " selected" : "") + ">" + j + "</option>";
          }).join("") + "</select></div>" +
          '<input type="hidden" data-ph="' + k + '" value="' + esc(teile.art + " " + teile.jahr) + '">';
      } else if (def.typ === "auswahl") {
        var optionen = def.abhaengigVon ? fachrichtungenFuerBeruf(werte.BERUF || "Gärtner/in") : def.optionen;
        var gewaehlt = optionen.indexOf(wert) >= 0 ? wert : (def.standard && optionen.indexOf(def.standard) >= 0 ? def.standard : optionen[0] || "");
        h += '<select id="ph-' + k + '" data-ph="' + k + '"' + (def.abhaengigVon ? ' data-abhaengig="' + def.abhaengigVon + '"' : "") +
          (optionen.length ? "" : " disabled") + ">";
        if (!optionen.length) h += '<option value="">— entfällt bei diesem Beruf —</option>';
        optionen.forEach(function (o) {
          h += '<option value="' + esc(o) + '"' + (o === gewaehlt ? " selected" : "") + ">" + esc(o) + "</option>";
        });
        h += "</select>";
      } else if (def.typ === "datum") {
        // Frist folgt dem Termin — sonst gespeicherter Wert, sonst Vorbelegung.
        var iso = (def.ausTermin && terminWert && fristFuerTermin(terminWert)) ||
          isoVonDe(wert) || def.vorISO;
        h += '<input type="date" id="ph-' + k + '" data-ph="' + k + '" value="' + esc(iso) + '">';
      } else {
        h += '<input id="ph-' + k + '" data-ph="' + k + '" value="' + esc(wert) + '" list="hist-' + k + '" autocomplete="off">';
        h += '<datalist id="hist-' + k + '">' + (historie[k] || []).map(function (v) {
          return '<option value="' + esc(v) + '"></option>';
        }).join("") + "</datalist>";
      }
      h += "</div>";
    });
    h += "</div></section>";
    var anzahlAnlagen = anlagenDateien(v, anhaengeVon(v, werte)).length;
    h += '<section aria-label="Vorschau"><h2>Vorschau</h2>' +
      // Empfängerfeld bewusst OHNE data-ph: E-Mail-Adressen sind
      // personenbezogen und werden deshalb weder gespeichert noch in die
      // Eingabe-Historie übernommen.
      '<div class="bw-field"><label for="v-empfaenger">Empfänger-E-Mail <span class="bw-leise">(optional)</span></label>' +
      '<input id="v-empfaenger" type="email" inputmode="email" autocomplete="off" spellcheck="false" ' +
      'placeholder="name@betrieb.de" aria-describedby="v-empfaenger-hinweis"></div>' +
      '<p class="bw-klein bw-leise" id="v-empfaenger-hinweis">Wird in die erzeugte Nachricht als Empfänger eingetragen — ' +
      "leer lassen, wenn Sie die Adresse erst im E-Mail-Programm auswählen. Die Adresse wird nicht gespeichert.</p>" +
      '<div class="bw-field"><label for="v-betreff">Betreff</label><input id="v-betreff" readonly></div>' +
      '<div class="bw-field"><label for="v-text">Text</label><textarea id="v-text" rows="18" readonly></textarea></div>' +
      '<div class="export-aktionen">' +
      '<button class="bw-btn" id="v-kopieren" type="button">Text kopieren</button>' +
      '<button class="bw-btn bw-btn--sekundaer" id="v-betreff-kopieren" type="button">Betreff kopieren</button>' +
      '<a class="bw-btn bw-btn--sekundaer" id="v-mailto" href="#">Im E-Mail-Programm öffnen</a>' +
      '<button class="bw-btn bw-btn--gelb" id="v-eml" type="button">' +
      (anzahlAnlagen ? "E-Mail mit " + anzahlAnlagen + " Anlage" + (anzahlAnlagen > 1 ? "n" : "") + " erzeugen"
                     : "E-Mail-Datei erzeugen") + "</button>" +
      '<span class="bw-klein bw-leise" id="v-status" role="status"></span></div>' +
      '<p class="bw-klein bw-leise">Die erzeugte Datei (.eml) öffnet sich per Doppelklick im E-Mail-Programm als ' +
      "sendefertiger Entwurf — als gestaltete HTML-Nachricht mit Betreff, Text" +
      (anzahlAnlagen ? " und den PDF-Anlagen" : "") +
      ". Ihre Signatur setzt das E-Mail-Programm darunter; die Vorschau endet deshalb mit der Grußformel. " +
      "„Im E-Mail-Programm öffnen“ ist der schnelle Weg über einen mailto-Link; Anhänge und Gestaltung kann " +
      "dieser Weg technisch nicht mitgeben." +
      (!anzahlAnlagen && (v.anhaenge || []).length && window.EINZELDATEI
        ? " In der Einzeldatei-Auslieferung liegen die PDF-Anlagen nicht bei — sie stehen als Link im Text."
        : "") + "</p></section>";
    h += "</div>";
    // Anlagen zum Anhaken: vorgeschlagen sind die der Vorlage, dazu lässt
    // sich jedes andere lokale Dokument dazunehmen. Nur Dateien im Werkzeug
    // können in die Nachricht wandern — Online-Quellen gehen als Link mit.
    if (window.QUELLEN) {
      h += '<h2>Anlagen für die E-Mail</h2><div id="v-anlagen">' + anlagenBlockHtml(v, werte) + "</div>";
    }
    if ((v.artikel || []).length) {
      h += '<h2>Fachlicher Hintergrund</h2><ul class="chipzeile">' +
        v.artikel.map(function (id) {
          var a = artikelVon(id);
          return a ? '<li><a class="chip chip--frage" href="#/artikel/' + id + '">' + esc(a.titel) + "</a></li>" : "";
        }).join("") + "</ul>";
    }
    h += verwandtesHtml("vorlage:" + v.id,
      (v.artikel || []).map(function (id) { return "artikel:" + id; })
        .concat(anhaengeVon(v, werte).map(function (id) { return "quelle:" + id; })));
    return h;
  }

  // Vorlagentext plus die Online-Quellen, die nicht als Datei mitgehen. Der
  // Block steht schon in der Vorschau, damit „Text kopieren“ und der
  // mailto-Weg dieselbe Nachricht liefern wie die erzeugte .eml-Datei.
  function textMitQuellen(v, werte) {
    var text = vorlageFuellen(v.text, werte);
    var links = anlagenLinks(v, anhaengeVon(v, werte));
    if (!links.length) return text;
    return text + "\n\n---\n\n**Weiterführende Links:**\n\n" +
      links.map(function (e) { return "- " + e.titel + ": " + e.url; }).join("\n");
  }

  // Inhalt der Anlagenliste. Wird beim Wechsel von Beruf oder Fachrichtung
  // neu gezeichnet, damit immer der passende Ausbildungsplan vorgeschlagen
  // ist; `zusaetzlich` hält von Hand angehakte Dokumente dabei fest.
  function anlagenBlockHtml(v, werte, zusaetzlich) {
    var alleDateien = ((window.QUELLEN || {}).eintraege || []).filter(dateiVerfuegbar);
    var ids = anhaengeVon(v, werte);
    var empfohlen = {};
    ids.concat(zusaetzlich || []).forEach(function (id) { empfohlen[id] = 1; });
    var vorgeschlagen = alleDateien.filter(function (e) { return empfohlen[e.id]; });
    var weitere = alleDateien.filter(function (e) { return !empfohlen[e.id]; });
    var nurLinks = anlagenLinks(v, ids);
    var h = "";
    if (!alleDateien.length) {
      h += '<p class="bw-klein bw-leise">Für diese Auslieferung liegen keine Dateien bei — ' +
        "die Nachricht enthält Betreff und Text; verlinkte Quellen stehen im Text.</p>";
    } else {
      h += '<ul class="anlagen-liste">';
      vorgeschlagen.concat(weitere).forEach(function (e) {
        var an = !!empfohlen[e.id];
        var ziel = quelleZiel(e);
        h += '<li' + (an ? "" : ' hidden data-weitere="1"') + '><label class="anlage-wahl">' +
          '<input type="checkbox" data-anlage="' + esc(e.id) + '"' + (e.fuer ? ' data-plan="1"' : "") +
          (an ? " checked" : "") + "> " +
          '<span class="etikett">' + esc(TYP_NAME[e.typ] || e.typ) + "</span> " + esc(e.titel) +
          ' <span class="bw-klein bw-leise">(' + esc(e.datei.split("/").pop()) + ")</span></label>" +
          // Vor dem Anhaken hineinschauen. Gleiche Benennung wie im
          // Download-Center; in der Einzeldatei lädt der Browser die
          // eingebettete Datei herunter, weil er data:-URLs nicht als Seite
          // öffnet.
          ' <a class="anlage-ansehen" href="' + esc(ziel.href) + '"' +
          (ziel.download ? ' download="' + esc(ziel.download) + '"' : ' target="_blank" rel="noopener"') +
          ' aria-label="' + esc(e.titel) + " — PDF öffnen\">PDF öffnen" +
          (ziel.extern ? " ↗" : "") + "</a></li>";
      });
      h += "</ul>";
      if (weitere.length) {
        h += '<button class="bw-btn bw-btn--sekundaer" id="v-mehr-anlagen" type="button" aria-expanded="false">' +
          "Weitere Dokumente anhängen (" + weitere.length + ")</button>" +
          '<div class="bw-search" id="v-anlagen-suche" hidden style="max-width:26rem;margin-top:var(--bw-space-2)">' +
          '<label for="v-anlagen-filter" class="bw-skip-link">Dokumente filtern</label>' +
          '<input id="v-anlagen-filter" type="search" placeholder="Filtern: Urlaub, Vertrag, Plan …" aria-label="Dokumente filtern">' +
          "<button type=\"button\" aria-label=\"Suchen\">" + ICON.suche + "</button></div>";
      }
      if (!vorgeschlagen.length) {
        h += '<p class="bw-klein bw-leise">Diese Vorlage schlägt keine Datei vor' +
          (nurLinks.length ? " — ihre Anhänge sind Online-Quellen und stehen als Link im Text" : "") +
          ". Über den Knopf oben lassen sich Dokumente aus dem Download-Center dazunehmen.</p>";
      }
    }
    if (nurLinks.length) {
      h += '<p class="bw-klein bw-leise">Als Link in der Nachricht: ' +
        nurLinks.map(function (e) { return esc(e.titel); }).join(" · ") + "</p>";
    }
    return h;
  }

  // ---------- E-Mail mit Anlagen (S21) -------------------------------------
  // Ein mailto-Link kann keine Anhänge transportieren (RFC 6068 kennt kein
  // Attachment-Feld). Wir bauen deshalb die komplette Nachricht als
  // RFC-5322-Datei: multipart/mixed mit base64-Anlagen, dazu `X-Unsent: 1` —
  // damit öffnet Outlook die .eml als sendefertigen Entwurf statt im
  // Lesemodus. Thunderbird und Apple Mail öffnen sie ebenfalls zum Senden.

  // Anhänge der Vorlage, die als lokale Datei vorliegen (nur die lassen sich
  // wirklich anhängen; reine Online-Quellen kommen als Linkzeile in den Text).
  // In der Einzeldatei liegen die an Vorlagen hängenden PDFs als data:-URLs
  // bei (build_singlefile.py). Alles andere ist dort nicht verfügbar.
  function dateiVerfuegbar(e) {
    if (!e || !e.datei) return false;
    if (!window.EINZELDATEI) return true;
    return !!(window.EINGEBETTETE_DATEIEN && window.EINGEBETTETE_DATEIEN[e.datei]);
  }
  function anlagenDateien(v, ids) {
    var raus = [];
    (ids || anhaengeVon(v, werteLesen())).forEach(function (id) {
      ((window.QUELLEN || {}).eintraege || []).forEach(function (e) {
        if (e.id === id && dateiVerfuegbar(e)) raus.push(e);
      });
    });
    return raus;
  }
  // Alles, was nicht als Datei mitgeht, kommt als amtlicher Link in den Text:
  // reine Online-Quellen ebenso wie vendorte PDFs, die der Einzeldatei nicht
  // beiliegen (etwa die 12 MB Ausbildungspläne).
  function anlagenLinks(v, ids) {
    var raus = [];
    (ids || anhaengeVon(v, werteLesen())).forEach(function (id) {
      ((window.QUELLEN || {}).eintraege || []).forEach(function (e) {
        if (e.id === id && !dateiVerfuegbar(e) && e.url) raus.push(e);
      });
    });
    return raus;
  }

  var MIME_TYP = { pdf: "application/pdf", doc: "application/msword", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", txt: "text/plain" };

  function base64Von(puffer) {
    var bytes = new Uint8Array(puffer), roh = "", schritt = 0x8000;
    for (var i = 0; i < bytes.length; i += schritt) {
      roh += String.fromCharCode.apply(null, bytes.subarray(i, i + schritt));
    }
    return btoa(roh);
  }
  function base64Umbrechen(s) {
    return (s.match(/.{1,76}/g) || []).join("\r\n");
  }
  // Betreffzeile mit Umlauten: RFC-2047-Kodierung, sonst kommt Kauderwelsch an.
  function kopfKodieren(text) {
    if (/^[\x20-\x7E]*$/.test(text)) return text;
    return "=?UTF-8?B?" + btoa(unescape(encodeURIComponent(text))) + "?=";
  }
  // Dateiname bewusst auf ASCII eindampfen: Browser verwerfen den
  // download-Namen, sobald Zeichen wie „—" darin vorkommen — die Datei hieße
  // dann „download" ohne Endung und das Mailprogramm könnte sie nicht öffnen.
  function dateiName(text, endung) {
    var n = String(text || "Nachricht")
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue")
      .replace(/Ä/g, "Ae").replace(/Ö/g, "Oe").replace(/Ü/g, "Ue").replace(/ß/g, "ss")
      .replace(/[^A-Za-z0-9 ._-]+/g, " ")   // alles Übrige (§, —, /, Klammern …)
      .replace(/\s+/g, " ").trim().slice(0, 80).replace(/[ .]+$/, "");
    return (n || "Nachricht") + endung;
  }

  // ---------- Aus Vorlagentext wird eine lesbare HTML-Mail ------------------
  // Die Vorlagen schreiben **fett**, Aufzählungen mit „- " und Nummernlisten.
  // Für die Nur-Text-Fassung fallen die Sternchen weg, für die HTML-Fassung
  // werden daraus echte Auszeichnungen. Bewusst nur Grundtags mit
  // Inline-Styles: Outlook rendert mit der Word-Engine und ignoriert
  // Stylesheets, Flexbox und Grid.
  var MAIL_SCHRIFT = "'Segoe UI', Calibri, Arial, sans-serif";
  var MAIL_TEXT = "#2A2623", MAIL_LINIE = "#C9C5C1", MAIL_LINK = "#1F4E79";

  function textOhneMarkup(text) {
    return String(text || "").replace(/\*\*(.+?)\*\*/g, "$1");
  }
  function htmlEsc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  // Fett und anklickbare Links innerhalb einer Zeile.
  function htmlInline(s) {
    return htmlEsc(s)
      .replace(/(https?:\/\/[^\s<]+)/g, function (u) {
        var schwanz = "";
        u = u.replace(/[.,;:)\]]+$/, function (r) { schwanz = r; return ""; });
        return '<a href="' + u + '" style="color:' + MAIL_LINK + '">' + u + "</a>" + schwanz;
      })
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }
  function listenPunkt(zeile, muster) {
    var inhalt = zeile.replace(muster, "");
    // „Titel: https://…“ liest sich als benannter Link deutlich besser als
    // eine nackte Adresse mitten im Satz.
    var benannt = inhalt.match(/^(.+?):\s+(https?:\/\/\S+)$/);
    return '<li style="margin:0 0 6px 0">' + (benannt
      ? '<a href="' + htmlEsc(benannt[2]) + '" style="color:' + MAIL_LINK + '">' +
        htmlEsc(benannt[1]) + "</a>"
      : htmlInline(inhalt)) + "</li>";
  }
  function htmlAusText(text) {
    var absatz = "margin:0 0 12px 0";
    var raus = [];
    String(text || "").split("\n").forEach(function (roh) {
      var z = roh.trim();
      var art = z === "" ? "leer"
        : /^-{3,}$/.test(z) ? "linie"
        : /^-\s+/.test(z) ? "ul"
        : /^\d+\.\s+/.test(z) ? "ol"
        : "p";
      var letzte = raus[raus.length - 1];
      if (art === "leer") { if (letzte) letzte.offen = false; return; }
      if (art === "linie") {
        raus.push({ art: "linie", zeilen: [], offen: false });
        return;
      }
      // Aufzählung, Nummernliste und Fließtext dürfen im selben Absatz
      // aufeinander folgen — eine Überschrift steht oft direkt über der Liste.
      if (letzte && letzte.offen && letzte.art === art) letzte.zeilen.push(z);
      else raus.push({ art: art, zeilen: [z], offen: true });
    });
    var html = raus.map(function (g) {
      if (g.art === "linie") {
        return '<hr style="border:0;border-top:1px solid ' + MAIL_LINIE + ';margin:20px 0">';
      }
      if (g.art === "ul" || g.art === "ol") {
        var muster = g.art === "ul" ? /^-\s+/ : /^\d+\.\s+/;
        return "<" + g.art + ' style="margin:0 0 12px 0;padding-left:22px">' +
          g.zeilen.map(function (z) { return listenPunkt(z, muster); }).join("") + "</" + g.art + ">";
      }
      // Ein Absatz, der nur aus Fettschrift besteht, ist eine Zwischenzeile.
      if (g.zeilen.length === 1 && /^\*\*.+\*\*$/.test(g.zeilen[0])) {
        return '<p style="margin:0 0 8px 0;font-size:12pt"><strong>' +
          htmlInline(g.zeilen[0].replace(/^\*\*|\*\*$/g, "")) + "</strong></p>";
      }
      return '<p style="' + absatz + '">' + g.zeilen.map(htmlInline).join("<br>") + "</p>";
    });
    return '<div style="font-family:' + MAIL_SCHRIFT + ';font-size:11pt;line-height:1.55;' +
      "color:" + MAIL_TEXT + ';max-width:640px">' + html.join("") + "</div>";
  }

  // Baut die Nachricht und stößt den Download an. Gibt ein Promise mit der
  // Zahl der tatsächlich angehängten Dateien zurück.
  function emlErzeugen(v, betreff, text, empfaenger, ausgewaehlt) {
    var dateien = ausgewaehlt || anlagenDateien(v);
    var koerper = textOhneMarkup(text);   // Linkzeilen stecken schon drin
    var koerperHtml = htmlAusText(text);
    return Promise.all(dateien.map(function (e) {
      var name = e.datei.split("/").pop();
      var endung = (name.split(".").pop() || "").toLowerCase();
      var typ = MIME_TYP[endung] || "application/octet-stream";
      // Einzeldatei: die Anlage steckt schon als data:-URL im Dokument.
      var eingebettet = window.EINGEBETTETE_DATEIEN && window.EINGEBETTETE_DATEIEN[e.datei];
      if (eingebettet) {
        return Promise.resolve({ name: name, typ: typ, inhalt: eingebettet.split(",")[1] || "" });
      }
      // zugang.js entschlüsselt Dateien der geschützten Online-Fassung.
      return window.ZUGANG.laden(e.datei).then(function (buf) {
        return { name: name, typ: typ, inhalt: base64Von(buf) };
      });
    })).then(function (teile) {
      // Zwei ineinander liegende Ebenen: außen die Anlagen (mixed), innen
      // Text- und HTML-Fassung derselben Nachricht (alternative). Jedes
      // Mailprogramm nimmt sich die Fassung, die es darstellen kann.
      var zufall = Math.random().toString(36).slice(2);
      var grenze = "----bw-anlage-" + zufall + "-" + teile.length;
      var innen = "----bw-text-" + zufall;
      function b64(s) { return base64Umbrechen(btoa(unescape(encodeURIComponent(s)))); }
      var zeilen = [];
      if (empfaenger) zeilen.push("To: " + empfaenger);
      zeilen = zeilen.concat([
        "Subject: " + kopfKodieren(betreff),
        "X-Unsent: 1",                       // Outlook: als Entwurf öffnen
        "MIME-Version: 1.0",
        'Content-Type: multipart/mixed; boundary="' + grenze + '"',
        "",
        "Diese Nachricht enthält Anlagen und benötigt einen MIME-fähigen Client.",
        "",
        "--" + grenze,
        'Content-Type: multipart/alternative; boundary="' + innen + '"',
        "",
        "--" + innen,
        "Content-Type: text/plain; charset=UTF-8",
        "Content-Transfer-Encoding: base64",
        "",
        b64(koerper),
        "--" + innen,
        "Content-Type: text/html; charset=UTF-8",
        "Content-Transfer-Encoding: base64",
        "",
        b64('<html><body style="margin:0;padding:0">' + koerperHtml + "</body></html>"),
        "--" + innen + "--",
        ""
      ]);
      teile.forEach(function (t) {
        zeilen.push("--" + grenze,
          'Content-Type: ' + t.typ + '; name="' + t.name + '"',
          "Content-Transfer-Encoding: base64",
          'Content-Disposition: attachment; filename="' + t.name + '"',
          "",
          base64Umbrechen(t.inhalt));
      });
      zeilen.push("--" + grenze + "--", "");
      var blob = new Blob([zeilen.join("\r\n")], { type: "message/rfc822" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = dateiName(betreff, ".eml");
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      return teile.length;
    });
  }

  function vorlageDetailVerhalten(root, params) {
    var V = window.VORLAGEN;
    var v = null;
    V.vorlagen.forEach(function (x) { if (x.id === params.id) v = x; });
    if (!v) return;
    var betreffFeld = $("#v-betreff", root), textFeld = $("#v-text", root), status = $("#v-status", root);
    var empfaengerFeld = $("#v-empfaenger", root);
    var ph = platzhalterVon(v);
    // Adresse nur benutzen, wenn sie plausibel ist — sonst käme im
    // Mailprogramm ein unbrauchbarer Empfänger an.
    function empfaengerWert() {
      var a = empfaengerFeld ? empfaengerFeld.value.trim() : "";
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(a) ? a : "";
    }
    // Angehakte Anlagen (Quellen-Einträge mit lokaler Datei).
    function gewaehlteAnlagen() {
      var ids = [];
      root.querySelectorAll("[data-anlage]").forEach(function (c) {
        if (c.checked) ids.push(c.getAttribute("data-anlage"));
      });
      var raus = [];
      ids.forEach(function (id) {
        ((window.QUELLEN || {}).eintraege || []).forEach(function (e) {
          if (e.id === id && e.datei) raus.push(e);
        });
      });
      return raus;
    }
    function anlagenKnopfBeschriften() {
      var k = $("#v-eml", root);
      if (!k) return;
      var n = gewaehlteAnlagen().length;
      k.textContent = n ? "E-Mail mit " + n + " Anlage" + (n > 1 ? "n" : "") + " erzeugen"
                        : "E-Mail-Datei erzeugen";
    }

    function feldwert(feld) {
      if (feld.type === "date") return deDatum(feld.value);
      return feld.value;
    }
    function aktualisieren() {
      var werte = werteLesen();
      root.querySelectorAll("[data-ph]").forEach(function (i) { werte[i.getAttribute("data-ph")] = feldwert(i); });
      werteSchreiben(werte);
      betreffFeld.value = textOhneMarkup(vorlageFuellen(v.betreff, werte));
      textFeld.value = textOhneMarkup(textMitQuellen(v, werte));
      $("#v-mailto", root).setAttribute("href",
        "mailto:" + encodeURIComponent(empfaengerWert()) +
        "?subject=" + encodeURIComponent(betreffFeld.value) + "&body=" + encodeURIComponent(textFeld.value));
    }
    function merken() { historieMerken(werteLesen(), ph); }
    function kopieren(text, meldung) {
      function ok() { status.textContent = meldung; merken(); }
      function fallback() { textFeld.select(); document.execCommand && document.execCommand("copy"); ok(); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(ok, fallback);
      } else fallback();
    }
    root.querySelectorAll("[data-ph]").forEach(function (i) {
      i.addEventListener("input", aktualisieren);
      i.addEventListener("change", aktualisieren);
    });
    // Empfängeradresse fließt in den mailto-Link ein (nicht in die Historie).
    if (empfaengerFeld) empfaengerFeld.addEventListener("input", aktualisieren);
    // Anlagen an- und abwählen; „Weitere Dokumente" blendet den Rest ein.
    // Die Liste wird beim Fachrichtungswechsel neu gezeichnet, deshalb hängen
    // alle Zuhörer an einer Funktion, die danach erneut läuft.
    function anlagenVerhalten() {
      root.querySelectorAll("[data-anlage]").forEach(function (c) {
        c.addEventListener("change", anlagenKnopfBeschriften);
      });
      var mehrKnopf = $("#v-mehr-anlagen", root), anlagenSuche = $("#v-anlagen-suche", root);
      if (mehrKnopf) {
        mehrKnopf.addEventListener("click", function () {
          var offen = mehrKnopf.getAttribute("aria-expanded") === "true";
          root.querySelectorAll('[data-weitere="1"]').forEach(function (li) { li.hidden = offen; });
          mehrKnopf.setAttribute("aria-expanded", offen ? "false" : "true");
          mehrKnopf.textContent = offen
            ? "Weitere Dokumente anhängen (" + root.querySelectorAll('[data-weitere="1"]').length + ")"
            : "Weitere Dokumente ausblenden";
          if (anlagenSuche) anlagenSuche.hidden = offen;
          if (!offen) { var f = $("#v-anlagen-filter", root); if (f) f.focus(); }
        });
      }
      // Filter über die Anlagenliste — tipptolerant wie überall im Werkzeug.
      var anlagenFilter = $("#v-anlagen-filter", root);
      if (anlagenFilter) {
        anlagenFilter.addEventListener("input", function () {
          var q = norm(anlagenFilter.value.trim());
          root.querySelectorAll(".anlagen-liste li").forEach(function (li) {
            var box = li.querySelector("[data-anlage]");
            if (!q) { li.hidden = li.hasAttribute("data-weitere") && mehrKnopf &&
              mehrKnopf.getAttribute("aria-expanded") !== "true" && !(box && box.checked); return; }
            var treffer = tokenScore(q, norm(li.textContent)) > 0 || (box && box.checked);
            li.hidden = !treffer;
          });
        });
      }
      anlagenKnopfBeschriften();
    }
    anlagenVerhalten();
    // Fachrichtung gewechselt → Anlagenliste neu zeichnen, damit der
    // Ausbildungsplan der neuen Fachrichtung vorgeschlagen ist. Von Hand
    // dazugenommene Dokumente bleiben angehakt.
    function anlagenNeuZeichnen() {
      var behaelter = $("#v-anlagen", root);
      if (!behaelter || !v.anhaengePlan) return;
      var behalten = [];
      root.querySelectorAll("[data-anlage]").forEach(function (c) {
        if (c.checked && !c.hasAttribute("data-plan")) behalten.push(c.getAttribute("data-anlage"));
      });
      behaelter.innerHTML = anlagenBlockHtml(v, werteLesen(), behalten);
      anlagenVerhalten();
    }
    // Beruf gewählt → Fachrichtungs-Auswahl passend neu befüllen
    var berufFeld = root.querySelector('[data-ph="BERUF"]');
    var frFeld = root.querySelector('[data-ph="FACHRICHTUNG"][data-abhaengig]');
    if (berufFeld && frFeld) {
      berufFeld.addEventListener("change", function () {
        var optionen = fachrichtungenFuerBeruf(berufFeld.value);
        var alt = frFeld.value;
        frFeld.innerHTML = optionen.length
          ? optionen.map(function (o) { return '<option value="' + esc(o) + '">' + esc(o) + "</option>"; }).join("")
          : '<option value="">— entfällt bei diesem Beruf —</option>';
        frFeld.disabled = !optionen.length;
        if (optionen.indexOf(alt) >= 0) frFeld.value = alt;
        aktualisieren();
        anlagenNeuZeichnen();
      });
      frFeld.addEventListener("change", anlagenNeuZeichnen);
    }
    // Durchgang oder Jahr gewählt → Termin zusammensetzen und die
    // Anmeldefrist des Durchgangs eintragen.
    var terminFeld = root.querySelector('[data-ph="PRUEFUNGSTERMIN"]');
    var terminArt = root.querySelector('[data-termin="art"]');
    var terminJahr = root.querySelector('[data-termin="jahr"]');
    if (terminFeld && terminArt && terminJahr) {
      var terminUebernehmen = function () {
        terminFeld.value = terminArt.value + " " + terminJahr.value;
        var iso = fristFuerTermin(terminFeld.value);
        if (iso) {
          root.querySelectorAll('[data-ph="ANMELDESCHLUSS"], [data-ph="ANTRAGSFRIST"]')
            .forEach(function (f) { f.value = iso; });
        }
        aktualisieren();
      };
      terminArt.addEventListener("change", terminUebernehmen);
      terminJahr.addEventListener("change", terminUebernehmen);
    }
    $("#v-kopieren", root).addEventListener("click", function () { kopieren(textFeld.value, "Text kopiert."); });
    $("#v-betreff-kopieren", root).addEventListener("click", function () { kopieren(betreffFeld.value, "Betreff kopiert."); });
    $("#v-mailto", root).addEventListener("click", merken);
    var emlKnopf = $("#v-eml", root);
    if (emlKnopf) {
      emlKnopf.addEventListener("click", function () {
        emlKnopf.disabled = true;
        status.textContent = "Nachricht wird gepackt …";
        var an = empfaengerWert();
        // Für die Datei die Fassung MIT **Auszeichnung** — daraus wird der
        // HTML-Teil gebaut; die Vorschau zeigt sie ohne Sternchen.
        emlErzeugen(v, betreffFeld.value, textMitQuellen(v, werteLesen()), an, gewaehlteAnlagen())
          .then(function (anzahl) {
            status.textContent = "Datei erzeugt — Doppelklick öffnet die Nachricht" +
              (anzahl ? " mit " + anzahl + " Anlage" + (anzahl > 1 ? "n" : "") : "") +
              (an ? " an " + an : "") + ".";
            merken();
          }).catch(function (fehler) {
            // Ehrlich benennen, was fehlt — der Text steht ja weiterhin bereit.
            status.textContent = "Anlagen konnten nicht geladen werden (" + fehler.message +
              "). Text kopieren und Anlagen von Hand anhängen.";
          }).then(function () { emlKnopf.disabled = false; });
      });
    }
    aktualisieren();
  }

  /* ---------------- Ansicht: Download-Center ----------------------- */
  function downloadBaum() {
    var E = window.QUELLEN ? window.QUELLEN.eintraege : [];
    function nach(f) { return E.filter(f); }
    // Alles, was ein Betrieb für die Anerkennung braucht, an einer Stelle —
    // dieselben Dokumente hängen an der Vorlage „anerkennung-ausbildungsbetrieb“.
    var ANERKENNUNG = ["antrag-ausbildungsstaette-gartenbau", "antrag-ausbilder-gartenbau",
      "merkblatt-anerkennung-ausbildungsstaette", "bilanzen-bestaetigung-steuerbuero",
      "einverstaendnis-ausbildungsstaettenverzeichnis", "datenschutz-anerkennung-ausbildungsbetrieb",
      "gewerbeaufsicht-rb-freiburg"];
    function anerkennung(e) { return ANERKENNUNG.indexOf(e.id) >= 0; }
    var baum = [
      { titel: "Verträge & Anträge", eintraege: nach(function (e) { return e.typ === "formular" && !anerkennung(e); }) },
      { titel: "Anerkennung als Ausbildungsbetrieb & Ausbilder/in", eintraege: nach(anerkennung) },
      { titel: "Betriebliche Ausbildungspläne", kinder: [
        { titel: "Gärtner/in (7 Fachrichtungen)", eintraege: nach(function (e) { return e.id.indexOf("plan-gaertner-") === 0; }) },
        { titel: "Fachwerker/in (7 Fachrichtungen)", eintraege: nach(function (e) { return e.id.indexOf("plan-fachwerker-") === 0; }) }
      ] },
      { titel: "Tabellen & Merkblätter", eintraege: nach(function (e) { return e.typ === "merkblatt" && !anerkennung(e); }) },
      { titel: "Gesetze & Verordnungen", eintraege: nach(function (e) { return e.typ === "gesetz" && e.id.indexOf("ausbv-") !== 0 || e.id.indexOf("gesetz-") === 0; }) },
      { titel: "Verwaltungsvorschriften & BIBB-Empfehlungen", kinder: [
        { titel: "Land Baden-Württemberg (MLR)", eintraege: nach(function (e) { return e.typ === "vwv"; }) },
        { titel: "BIBB-Hauptausschuss (bundeseinheitlich)", eintraege: nach(function (e) { return e.typ === "empfehlung"; }) }
      ] },
      { titel: "Ausbildungsordnungen der grünen Berufe", eintraege: nach(function (e) { return e.id.indexOf("ausbv-") === 0; }) },
      { titel: "Prüfung, Berufsschule & Berichtsheft", eintraege: nach(function (e) {
        return ["pflanzenlisten", "schule-anmeldungen", "berichtsheft-gaertner", "berichtsheft-galabau", "pflanze-bw", "ihk-fehlzeiten"].indexOf(e.id) >= 0; }) },
      { titel: "Förderung & Arbeitsagentur", eintraege: nach(function (e) { return e.id.indexOf("ba-") === 0; }) },
      { titel: "Arbeitsschutz (SVLFG)", eintraege: nach(function (e) { return e.id.indexOf("svlfg") === 0; }) },
      { titel: "Ausbildungsbetriebe & Platzsuche", eintraege: nach(function (e) {
        return ["betriebe-datenbank", "ausbildung-farm"].indexOf(e.id) >= 0; }) },
      { titel: "Portale der zuständigen Stelle", eintraege: nach(function (e) { return e.id.indexOf("rp-") === 0; }) },
      { titel: "Weitere öffentliche Stellen (LRA Karlsruhe, BiBB, Bildungsserver, HSWT)", eintraege: nach(function (e) {
        return /^(lra-|ka-|bibb-|bildungsserver|lw-|hswt-|infodienst-)/.test(e.id); }) }
    ];
    if (EIGENE.dokumente.length) {
      baum.unshift({ titel: "Eigene Dokumente", eintraege: EIGENE.dokumente.slice() });
    }
    return baum;
  }

  function baumKnoten(knoten, filterTokens) {
    function passt(e) {
      if (!filterTokens.length) return true;
      var hay = norm(e.titel + " " + (e.stichworte || []).join(" ") + " " + (e.beschreibung || ""));
      return filterTokens.every(function (tok) {
        return tokenAlternativen(tok).some(function (al) { return tokenScore(al, hay) > 0; });
      });
    }
    var eintraege = (knoten.eintraege || []).filter(passt);
    var kinderHtml = "", kinderAnzahl = 0;
    (knoten.kinder || []).forEach(function (k) {
      var sub = baumKnoten(k, filterTokens);
      kinderHtml += sub.html;
      kinderAnzahl += sub.anzahl;
    });
    var anzahl = eintraege.length + kinderAnzahl;
    if (!anzahl) return { html: "", anzahl: 0 };
    var offen = filterTokens.length ? " open" : "";
    var h = "<details" + offen + "><summary>" + esc(knoten.titel) +
      ' <span class="etikett">' + anzahl + "</span></summary>";
    if (eintraege.length) {
      h += '<ul class="baum-liste">' + eintraege.map(function (e) {
        var z = quelleZiel(e);
        return '<li><a href="' + esc(z.href) + '"' + (z.download ? ' download="' + esc(z.download) + '"' : ' target="_blank" rel="noopener"') + '>' + esc(e.titel) +
          (z.extern ? ' <span class="bw-leise">↗</span>' : "") + "</a>" + pruefMarke(e.id) +
          '<span class="bw-klein bw-leise"> — ' + esc(e.herausgeber) + (e.stand ? ", Stand " + esc(e.stand) : "") + "</span></li>";
      }).join("") + "</ul>";
    }
    h += kinderHtml + "</details>";
    return { html: h, anzahl: anzahl };
  }

  /* ---------------- Prüfstand (Aktualitätsprüfung, S45–S47) -------- */
  // Ob Dokumente, Anträge, Gesetze und Links noch aktuell sind, prüft
  // tools/aktualitaet_pruefen.py außerhalb des Werkzeugs (GitHub Action,
  // wöchentlich und auf Knopfdruck). Hier wird nur das Ergebnis gezeigt
  // (assets/js/pruefstand.js) — das Werkzeug selbst ruft nichts aus dem Netz
  // ab. Werte mit Ablaufdatum (ablaufdaten.js) rechnet es dagegen live gegen
  // das heutige Datum, dafür braucht es keine Prüfung.
  var PRUEF_NAME = { aktuell: "aktuell", weitergeleitet: "weitergeleitet", "nicht-pruefbar": "nicht prüfbar",
    alt: "Stand alt", "laeuft-ab": "läuft bald ab", umgezogen: "umgezogen", "neue-fassung": "neue Fassung online",
    geaendert: "geändert", "inhalt-fehlt": "Inhalt fehlt", abgelaufen: "abgelaufen", defekt: "Link defekt" };
  var PRUEF_HANDLUNG = { defekt: 1, "inhalt-fehlt": 1, "neue-fassung": 1, geaendert: 1, abgelaufen: 1 };
  var PRUEF_BEACHTEN = { umgezogen: 1, alt: 1, "laeuft-ab": 1, "nicht-pruefbar": 1 };
  var ABLAUF_VORLAUF_TAGE = 60;   // wie in tools/aktualitaet_pruefen.py

  function pruefEtikett(status, hinweis) {
    if (!PRUEF_HANDLUNG[status] && !PRUEF_BEACHTEN[status]) return "";
    return ' <span class="etikett etikett--' + (PRUEF_HANDLUNG[status] ? "handlung" : "beachten") + '"' +
      (hinweis ? ' title="' + esc(hinweis) + '"' : "") + ">" + esc(PRUEF_NAME[status] || status) + "</span>";
  }
  function pruefMarke(id) {
    var P = window.PRUEFSTAND, e = P && P.quellen && P.quellen[id];
    return e ? pruefEtikett(e.status, e.hinweis) : "";
  }
  // Ablaufdaten live: abgelaufen / läuft bald ab / gültig — relativ zu heute.
  function ablaufStatus(w) {
    // Hat die Aktualitätsprüfung das Beobachtete (z. B. ein angekündigtes
    // Formular) gefunden, zählt das vor dem Datum: Handlungsbedarf.
    var gefunden = (((window.PRUEFSTAND || {}).ablauf) || []).filter(function (a) {
      return a.id === w.id && a.status === "geaendert";
    })[0];
    if (gefunden) return { status: "geaendert", text: gefunden.hinweis || "erschienen" };
    var bis = new Date(w.gueltigBis + "T23:59:59"), heute = new Date();
    var tage = Math.floor((bis - heute) / 86400000);
    if (tage < 0) return { status: "abgelaufen", text: "abgelaufen seit " + deDatum(w.gueltigBis) };
    if (tage <= ABLAUF_VORLAUF_TAGE) return { status: "laeuft-ab", text: "läuft in " + tage + " Tagen ab (" + deDatum(w.gueltigBis) + ")" };
    return { status: "aktuell", text: "gültig bis " + deDatum(w.gueltigBis) };
  }
  function pruefZaehlung() {
    var P = window.PRUEFSTAND || {}, z = { handlung: 0, beachten: 0, aktuell: 0 };
    function zaehle(st) {
      if (PRUEF_HANDLUNG[st]) z.handlung++; else if (PRUEF_BEACHTEN[st]) z.beachten++; else z.aktuell++;
    }
    Object.keys(P.quellen || {}).forEach(function (id) { zaehle(P.quellen[id].status); });
    (P.links || []).forEach(function (l) { zaehle(l.status); });
    ((window.ABLAUFDATEN || {}).werte || []).forEach(function (w) { zaehle(ablaufStatus(w).status); });
    return z;
  }
  function pruefZeile() {
    var P = window.PRUEFSTAND;
    if (!P || !P.geprueft) return "";
    var z = pruefZaehlung();
    return '<p class="bw-klein pruef-zeile"><strong>Prüfstand vom ' + deDatum(P.geprueft) + ":</strong> " +
      z.aktuell + " aktuell · " + z.handlung + " mit Handlungsbedarf · " + z.beachten + " zu beachten — " +
      '<a href="#/pruefstand">zum Prüfstand</a></p>';
  }

  function viewPruefstand() {
    var P = window.PRUEFSTAND, Q = {};
    ((window.QUELLEN || {}).eintraege || []).forEach(function (e) { Q[e.id] = e; });
    var h = "<h1>Prüfstand</h1>" +
      '<p class="bw-unterzeile">Sind Dokumente, Anträge, Gesetze und Links noch aktuell? Ergebnis der letzten Aktualitätsprüfung</p>';
    if (!P || !P.geprueft) {
      return h + '<div class="bw-hinweis"><p>Für diese Fassung liegt noch kein Prüfergebnis vor.</p></div>';
    }
    var z = pruefZaehlung();
    h += '<div class="bw-flaechen bw-drittel pruef-zahlen">' +
      '<div class="bw-flaeche"><strong>' + z.handlung + "</strong><span>mit Handlungsbedarf</span></div>" +
      '<div class="bw-flaeche"><strong>' + z.beachten + "</strong><span>zu beachten</span></div>" +
      '<div class="bw-flaeche"><strong>' + z.aktuell + "</strong><span>aktuell</span></div></div>" +
      '<p class="bw-klein bw-leise">Letzte Prüfung: ' + deDatum(P.geprueft) +
      (window.EINZELDATEI ? " — Stand dieser Einzeldatei; die Online-Fassung zeigt den neuesten Prüfstand." : "") + "</p>";
    // Server, die beim Lauf nicht antworteten: Für deren Einträge gilt das
    // Ergebnis der letzten Prüfung, die durchkam (Datum am Eintrag).
    var still = Object.keys(P.unerreichbar || {});
    if (still.length) {
      h += '<div class="bw-hinweis"><p>Beim letzten Lauf antworteten nicht alle Server (' + esc(still.join(", ")) +
        "). Für die betroffenen Einträge gilt das Ergebnis der letzten Prüfung, die durchkam — das Datum steht jeweils dabei.</p></div>";
    }

    function punktQuelle(id, e) {
      var q = Q[id] || { titel: id };
      var ziel = q.url ? '<a href="' + esc(q.url) + '" target="_blank" rel="noopener">' + esc(q.titel) + " ↗</a>" : esc(q.titel);
      return "<li>" + ziel + pruefEtikett(e.status) +
        '<br><span class="bw-klein">' + esc(e.hinweis || "") +
        (e.neueUrl ? ' → <a href="' + esc(e.neueUrl) + '" target="_blank" rel="noopener">neue Adresse ↗</a>' : "") + "</span></li>";
    }
    function abschnitt(titel, filter, leerText) {
      var punkte = [];
      Object.keys(P.quellen || {}).sort().forEach(function (id) {
        if (filter[P.quellen[id].status]) punkte.push(punktQuelle(id, P.quellen[id]));
      });
      (P.links || []).forEach(function (l) {
        if (filter[l.status]) punkte.push("<li>Link in " + esc((l.wo || []).join(", ")) + ': <a href="' + esc(l.url) +
          '" target="_blank" rel="noopener">' + esc(l.url) + " ↗</a>" + pruefEtikett(l.status) +
          '<br><span class="bw-klein">' + esc(l.hinweis || "") + "</span></li>");
      });
      ((window.ABLAUFDATEN || {}).werte || []).forEach(function (w) {
        var a = ablaufStatus(w);
        if (filter[a.status]) punkte.push("<li><strong>" + esc(w.was) + "</strong>" + pruefEtikett(a.status) +
          '<br><span class="bw-klein">' + esc(a.text) + " — " + esc(w.aufgabe || "") + "</span></li>");
      });
      return "<h2>" + titel + "</h2>" + (punkte.length ? '<ul class="pruef-liste">' + punkte.join("") + "</ul>" :
        '<p class="bw-klein bw-leise">' + leerText + "</p>");
    }
    h += abschnitt("Handlungsbedarf", PRUEF_HANDLUNG, "Nichts zu tun.");
    h += abschnitt("Zu beachten", PRUEF_BEACHTEN, "Keine Hinweise.");

    // Gesetze: hinterlegte Volltexte zuerst, dann alle verlinkten Werke
    var G = P.gesetze || {};
    var gesetze = Object.keys(G).map(function (slug) {
      var g = G[slug], ids = g.quellen || [];
      var titel = ids.length && Q[ids[0]] ? Q[ids[0]].titel : slug;
      return { slug: slug, titel: titel, g: g };
    }).sort(function (a, b) { return a.titel.localeCompare(b.titel, "de"); });
    if (gesetze.length) {
      h += "<h2>Gesetze &amp; Verordnungen</h2>" +
        '<p class="bw-klein bw-leise">Stand je Werk aus dem amtlichen XML von gesetze-im-internet.de. Bei hinterlegten Volltexten ' +
        "vergleicht die Prüfung direkt; sonst mit dem Stand der letzten Prüfung.</p>" +
        '<div class="tabellen-rahmen"><table class="bw-table"><thead><tr><th>Werk</th><th>Stand</th><th>Prüfung</th></tr></thead><tbody>' +
        gesetze.map(function (x) {
          return "<tr><td>" + esc(x.titel) + "</td><td class=\"bw-klein\">" + esc((x.g.stand || "—").slice(0, 140)) +
            "</td><td>" + (pruefEtikett(x.g.status, x.g.hinweis) || '<span class="bw-klein">' + esc(PRUEF_NAME[x.g.status] || x.g.status) + "</span>") + "</td></tr>";
        }).join("") + "</tbody></table></div>";
    }

    var werte = (window.ABLAUFDATEN || {}).werte || [];
    if (werte.length) {
      h += "<h2>Werte mit Ablaufdatum</h2>" +
        '<p class="bw-klein bw-leise">Live gegen das heutige Datum gerechnet — Warnung ' + ABLAUF_VORLAUF_TAGE + " Tage vor Ablauf.</p>" +
        '<div class="tabellen-rahmen"><table class="bw-table"><thead><tr><th>Wert</th><th>Steht in</th><th>Gültigkeit</th></tr></thead><tbody>' +
        werte.map(function (w) {
          var a = ablaufStatus(w);
          return "<tr><td><strong>" + esc(w.was) + "</strong><br><span class=\"bw-klein\">" + esc(w.wert || "") + "</span></td>" +
            '<td class="bw-klein">' + esc((w.wo || []).join(" · ")) + "</td><td>" + esc(a.text) + pruefEtikett(a.status) + "</td></tr>";
        }).join("") + "</tbody></table></div>";
    }

    h += "<h2>So funktioniert die Prüfung</h2><ul>" +
      "<li><strong>Wann:</strong> jeden Montag automatisch und jederzeit auf Knopfdruck (GitHub → Actions → „Aktualitätsprüfung“ → „Run workflow“, auch in der GitHub-App).</li>" +
      "<li><strong>Was:</strong> jeder Link (erreichbar, umgezogen, Fehlerseite, Kennwörter), jede lokale Datei mit Online-Fassung (Textvergleich), " +
      "der Stand jedes Gesetzes und Vordrucke ohne Online-Fassung nach Alter.</li>" +
      "<li><strong>Ergebnis:</strong> ein GitHub-Issue „Aktualitätsprüfung“ mit Checkliste und — wo es maschinell geht — ein Aktualisierungs-PR " +
      "(neue Gesetzesfassungen, neue PDF-Fassungen, umgezogene Links), der nur noch übernommen werden muss.</li>" +
      "<li><strong>Datenschutz:</strong> Das Werkzeug selbst prüft nichts im Netz und überträgt nichts — es zeigt nur das Ergebnis.</li>" +
      "</ul>";
    return h;
  }

  function viewDownloads() {
    var h = "<h1>Download-Center</h1>" +
      '<p class="bw-unterzeile">Alle Dokumente und geprüften Quellen — thematisch sortiert</p>' + pruefZeile();
    if (window.EINZELDATEI) {
      h += '<div class="bw-hinweis"><p><strong>Einzeldatei-Version:</strong> Einträge öffnen die jeweilige Online-Quelle; im Ordner-/Intranet-Betrieb liegen die Dateien lokal bei.</p></div>';
    }
    h += '<div class="bw-search" style="max-width:34rem"><label for="dq" class="bw-skip-link">Downloads filtern</label>' +
      '<input id="dq" type="search" placeholder="Filtern: BAV, Urlaub, Gesetz …" aria-label="Downloads filtern">' +
      '<button type="button" aria-label="Suchen">' + ICON.suche + "</button></div>" +
      '<p class="bw-klein"><button class="chip" id="baum-auf" type="button">Alle aufklappen</button> ' +
      '<button class="chip" id="baum-zu" type="button">Alle zuklappen</button></p>' +
      '<div class="baum" id="download-baum"></div>' +
      '<p class="stand-hinweis">Lokale Dateien mit Herkunftsnachweis in <code>formulare/QUELLEN.md</code>; Einträge mit ↗ öffnen externe Angebote öffentlicher Stellen.</p>';
    return h;
  }

  function downloadsVerhalten(root) {
    var eingabe = $("#dq", root), ziel = $("#download-baum", root);
    function zeigen() { mitUebergang(zeigenJetzt); }
    function zeigenJetzt() {
      var tokens = norm(eingabe.value).split(" ").filter(function (t) { return t && !STOP[t]; });
      var html = "", gesamt = 0;
      downloadBaum().forEach(function (k) {
        var sub = baumKnoten(k, tokens);
        html += sub.html; gesamt += sub.anzahl;
      });
      ziel.innerHTML = gesamt ? html : '<p class="leer">Kein Dokument passt zum Filter.</p>';
    }
    eingabe.addEventListener("input", zeigen);
    $("#baum-auf", root).addEventListener("click", function () {
      root.querySelectorAll(".baum details").forEach(function (d) { d.open = true; });
    });
    $("#baum-zu", root).addEventListener("click", function () {
      root.querySelectorAll(".baum details").forEach(function (d) { d.open = false; });
    });
    zeigenJetzt();
  }

  /* ---------------- Ansicht: Gesetzes-Volltext (S7) ----------------- */
  function gesetzQuellenLinks(schl, nr) {
    var werk = gesetzWerk(schl);
    var links = [];
    if (werk && werk.portal) {
      var amtlich = nr ? werk.portal + "__" + nr + ".html" : werk.portal;
      links.push('<a href="' + esc(amtlich) + '" target="_blank" rel="noopener">Amtliche Fassung (gesetze-im-internet.de) <span class="bw-leise">↗</span></a>');
    }
    var e = null;
    ((window.QUELLEN || {}).eintraege || []).forEach(function (x) { if (x.id === "gesetz-" + schl) e = x; });
    if (e) {
      var z = quelleZiel(e);
      links.push('<a href="' + esc(z.href) + '"' + (z.extern ? ' target="_blank" rel="noopener"' : "") + '>Gesamt-PDF' + (z.extern ? " ↗" : "") + "</a>");
    }
    return links.join(" · ");
  }

  // ---------- Rechtliches & Impressum ------------------------------------
  // Steht seit S48 in assets/js/rechtliches.js: Das Impressum muss auch vor
  // der Anmeldung erreichbar sein und liegt deshalb unverschlüsselt vor.
  function viewRechtliches() { return window.RECHTLICHES.html(); }

  function viewGesetzWerke() {
    var GT = window.GESETZESTEXTE || {};
    var h = "<h1>Gesetze &amp; Vorschriften</h1>" +
      '<p class="bw-unterzeile">Alle Rechtsgrundlagen der Ausbildung an einem Ort — Gesetze im Volltext, dazu die zentralen Verwaltungsvorschriften und BIBB-Empfehlungen</p>' +
      "<h2>Gesetze im Volltext</h2>" +
      '<p class="bw-klein bw-leise">Komplett offline im Werkzeug — jeder Paragraf als eigene Seite, durchsuchbar und mit den Wissensartikeln verknüpft.</p>' +
      '<ul class="karten karten--gesetze">';
    // AEVO ist formal eine Rechtsverordnung — das Etikett sagt es ehrlich.
    var GESETZ_TYP = { aevo: "Verordnung" };
    Object.keys(GT).forEach(function (schl) {
      var werk = GT[schl];
      h += '<li class="karte"><a class="karte__link" href="#/gesetz/' + schl + '">' +
        '<span class="etikett">' + (GESETZ_TYP[schl] || "Gesetz") + "</span>" +
        '<h3 style="margin-top:var(--bw-space-1)">' + esc(werk.kurz) + "</h3><p>" + esc(werk.titel) + "</p>" +
        '<p class="bw-klein bw-leise" style="margin-top:var(--bw-space-1)">' + werk.paragrafen.length + " Paragrafen" +
        (werk.stand ? " · " + esc(werk.stand.split(";")[0]) : "") + "</p></a></li>";
    });
    h += "</ul>" +
      '<p class="stand-hinweis">Amtliche Texte von gesetze-im-internet.de (gemeinfrei nach § 5 UrhG). ' +
      'Weitere Werke (BGB, SGB, Ausbildungsordnungen …) liegen als PDF im <a href="#/downloads">Download-Center</a>.</p>';

    // Untergesetzliche Ebene auf Augenhöhe (S11): die zentralen VwV des
    // Landes und BIBB-Empfehlungen als gleichrangige Karten in derselben
    // Kartensprache — gleiche Bedienung, gleiche Optik. Die rechtliche
    // Einordnung (keine Gesetzeskraft) steht am Etikett und im Begleittext.
    var E = (window.QUELLEN || {}).eintraege || [];
    var je = {};
    E.forEach(function (e) { if (e.typ === "vwv" || e.typ === "empfehlung") je[e.id] = e; });
    var WICHTIG = [
      ["vwv-voaplandw", "VwV Abschlussprüfung"],
      ["vwv-berichtsheft", "VwV Berichtsheft"],
      ["vwv-bbil", "VwVBBiL"],
      ["vwv-bbig-zuvo", "BBiG-ZuVO"],
      ["ha-120", "BIBB-HA 120"],
      ["ha-156", "BIBB-HA 156"]
    ];
    var kartenHtml = "", dabei = {};
    WICHTIG.forEach(function (w) {
      var e = je[w[0]];
      if (!e) return;
      dabei[e.id] = 1;
      var z = quelleZiel(e);
      // Kurzname steht in der Kartenüberschrift — im Titel darunter nicht wiederholen.
      var titel = e.titel.indexOf(w[1]) === 0 ? e.titel.slice(w[1].length).replace(/^\s*[—:–]\s*/, "") : e.titel;
      kartenHtml += '<li class="karte"><a class="karte__link" href="' + esc(z.href) + '"' +
        (z.download ? ' download="' + esc(z.download) + '"' : (z.extern ? ' target="_blank" rel="noopener"' : "")) + ">" +
        '<span class="etikett">' + esc(TYP_NAME[e.typ]) + "</span>" +
        '<h3 style="margin-top:var(--bw-space-1)">' + esc(w[1]) + "</h3>" +
        "<p>" + esc(titel) + "</p>" +
        '<p class="bw-klein bw-leise" style="margin-top:var(--bw-space-1)">' + esc(e.herausgeber) +
        (e.stand ? " · " + esc(e.stand) : "") + (z.extern ? ' · Landesrecht/Web <span aria-hidden="true">↗</span>' : " · PDF") + "</p></a></li>";
    });
    var rest = E.filter(function (e) { return (e.typ === "vwv" || e.typ === "empfehlung") && !dabei[e.id]; });
    if (kartenHtml) {
      h += "<h2>Verwaltungsvorschriften &amp; BIBB-Empfehlungen</h2>" +
        '<p class="bw-klein bw-leise">Gleich wichtig für die Praxis der zuständigen Stellen: Verwaltungsvorschriften binden die Verwaltung, ' +
        "BIBB-Empfehlungen vereinheitlichen die Auslegung — beide ohne Gesetzeskraft.</p>" +
        '<ul class="karten karten--gesetze">' + kartenHtml + "</ul>";
    }
    if (rest.length) {
      h += "<h3>Weitere Vorschriften &amp; Empfehlungen</h3><ul class=\"quellen-liste\">" +
        rest.map(function (e) {
          var z = quelleZiel(e);
          return '<li><a href="' + esc(z.href) + '"' + (z.download ? ' download="' + esc(z.download) + '"' : (z.extern ? ' target="_blank" rel="noopener"' : "")) + ">" +
            '<span class="etikett">' + esc(TYP_NAME[e.typ]) + "</span> " + esc(e.titel) +
            (z.extern ? ' <span class="bw-leise">↗</span>' : "") + "</a>" +
            '<span class="bw-klein bw-leise"> — ' + esc(e.herausgeber) + (e.stand ? ", " + esc(e.stand) : "") + "</span></li>";
        }).join("") + "</ul>";
    }
    return h;
  }

  function viewGesetzListe(schl) {
    var werk = gesetzWerk(schl);
    var h = '<nav class="crumb" aria-label="Pfad"><a href="#/gesetz">Gesetze &amp; Vorschriften</a></nav>' +
      "<h1>" + esc(werk.titel) + " — Volltext</h1>" +
      '<p class="bw-unterzeile">Alle ' + werk.paragrafen.length + " Paragrafen, durchsuchbar und mit den Wissensartikeln verknüpft</p>" +
      '<div class="bw-hinweis"><p><strong>Amtlicher Stand:</strong> ' + esc(werk.stand) + ". " +
      "Maßgeblich ist die Verkündungsfassung — " + gesetzQuellenLinks(schl, null) + ".</p></div>" +
      '<div class="bw-search" style="max-width:34rem"><label for="gq" class="bw-skip-link">Paragrafen filtern</label>' +
      '<input id="gq" type="search" placeholder="Filtern: 17, Vergütung, Kündigung …" aria-label="Paragrafen filtern">' +
      '<button type="button" aria-label="Suchen">' + ICON.suche + "</button></div>" +
      '<div class="baum" id="gesetz-liste"></div>';
    return h;
  }

  function gesetzListeVerhalten(root, schl) {
    var werk = gesetzWerk(schl);
    var eingabe = $("#gq", root), ziel = $("#gesetz-liste", root);
    function zeigenJetzt() {
      var q = eingabe.value.trim();
      var treffer = null;
      if (q) {
        treffer = {};
        suchenGesetz(q, 40).forEach(function (rec) { if (rec.schl === schl) treffer[rec.p.nr] = 1; });
        // Direkte §-Nummer immer zeigen („17" oder „17a").
        var qn = q.replace(/[^0-9a-z]/gi, "").toLowerCase();
        werk.paragrafen.forEach(function (p) { if (p.nr === qn) treffer[p.nr] = 1; });
      }
      var gruppen = [], je = {};
      werk.paragrafen.forEach(function (p) {
        if (treffer && !treffer[p.nr]) return;
        var teil1 = p.teil.split(" › ")[0] || werk.kurz;
        if (!je[teil1]) { je[teil1] = []; gruppen.push(teil1); }
        je[teil1].push(p);
      });
      var html = "", gesamt = 0;
      gruppen.forEach(function (gr) {
        gesamt += je[gr].length;
        html += "<details" + (q ? " open" : "") + "><summary>" + esc(gr) +
          ' <span class="etikett">' + je[gr].length + "</span></summary><ul class=\"baum-liste\">" +
          je[gr].map(function (p) {
            return '<li><a href="#/gesetz/' + schl + "-" + p.nr + '">§ ' + esc(p.nr) + " — " + esc(p.titel) + "</a></li>";
          }).join("") + "</ul></details>";
      });
      ziel.innerHTML = gesamt ? html : '<p class="leer">Kein Paragraf passt zum Filter.</p>';
    }
    eingabe.addEventListener("input", function () { mitUebergang(zeigenJetzt); });
    zeigenJetzt();
  }

  function viewGesetzPara(schl, nr) {
    var werk = gesetzWerk(schl), idx = -1;
    werk.paragrafen.forEach(function (p, i) { if (p.nr === nr) idx = i; });
    var p = werk.paragrafen[idx];
    var h = '<nav class="crumb" aria-label="Pfad"><a href="#/gesetz">Gesetze &amp; Vorschriften</a> › <a href="#/gesetz/' + schl + '">' + esc(werk.kurz) + "</a>" +
      (p.teil ? " › " + esc(p.teil.split(" › ")[0]) : "") + "</nav>";
    h += '<div class="karten-kopf"><h1>§ ' + esc(p.nr) + " " + esc(werk.kurz) + " — " + esc(p.titel) + "</h1>" +
      merkKnopf("#/gesetz/" + schl + "-" + p.nr, "§ " + p.nr + " " + werk.kurz + " — " + p.titel, "Gesetz") + "</div>";
    if (p.teil) h += '<p class="bw-klein bw-leise">' + esc(p.teil) + "</p>";
    h += '<div class="bw-card gesetz-absaetze">' +
      p.absaetze.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + "</div>";
    var vor = werk.paragrafen[idx - 1], nach = werk.paragrafen[idx + 1];
    h += '<p class="gesetz-nav">' +
      (vor ? '<a class="bw-btn bw-btn--sekundaer" href="#/gesetz/' + schl + "-" + vor.nr + '">‹ § ' + esc(vor.nr) + "</a>" : "") +
      (nach ? '<a class="bw-btn bw-btn--sekundaer" href="#/gesetz/' + schl + "-" + nach.nr + '">§ ' + esc(nach.nr) + " ›</a>" : "") + "</p>";
    var artikelIds = GESETZ_ARTIKEL[schl + ":" + p.nr] || [];
    if (artikelIds.length) {
      h += "<h2>Behandelt in diesen Artikeln</h2><ul class=\"chipzeile\">" +
        artikelIds.map(function (id) {
          var a = artikelVon(id);
          return a ? '<li><a class="chip chip--frage" href="#/artikel/' + a.id + '">' + esc(a.titel) + "</a></li>" : "";
        }).join("") + "</ul>";
    }
    // Vorgänger und Nachfolger stehen schon als Knöpfe über der Zeile.
    h += verwandtesHtml("paragraf:" + schl + "-" + p.nr,
      artikelIds.map(function (id) { return "artikel:" + id; }).concat(
        [vor, nach].filter(Boolean).map(function (x) { return "paragraf:" + schl + "-" + x.nr; })));
    h += '<p class="stand-hinweis">Amtlicher Stand: ' + esc(werk.stand) + " · " + gesetzQuellenLinks(schl, p.nr) + "</p>";
    return h;
  }

  /* ---------------- Ansicht: Schnellnachschlag --------------------- */
  function viewNachschlag() {
    var N = window.NACHSCHLAG;
    if (!N) return platzhalter("Schnellnachschlag", "Nachschlagemodul nicht geladen.");
    var h = "<h1>Schnellnachschlag</h1>" +
      '<p class="bw-unterzeile">Tarif- und Urlaubstabellen, Fristen, Arbeitszeit und die Eigenheiten der Fachrichtungen — kompakt für die Beratung</p>';
    h += '<ul class="chipzeile" aria-label="Direkt zu einer Karte springen">' +
      N.karten.map(function (k) { return '<li><a class="chip" href="#/nachschlag?karte=' + k.id + '">' + esc(k.titel.split(" (")[0].split(":")[0]) + "</a></li>"; }).join("") + "</ul>";

    N.karten.forEach(function (k) {
      h += '<section class="nachschlag-karte bw-card" id="n-' + esc(k.id) + '" aria-labelledby="nt-' + esc(k.id) + '" tabindex="-1">';
      h += '<div class="karten-kopf"><h2 id="nt-' + esc(k.id) + '">' + esc(k.titel) + "</h2>" +
        merkKnopf("#/nachschlag?karte=" + k.id, k.titel.split(" — ")[0], "Nachschlag") +
        '<button type="button" class="bw-iconbtn druck-knopf" data-druck-karte="' + esc(k.id) +
        '" title="Karte drucken (A4-Handout)" aria-label="Karte drucken">' + ICON.drucker + "</button></div>";
      if (k.kurz) h += '<p class="bw-klein">' + fmtInline(k.kurz) + "</p>";
      if (k.rechner) h += rechnerHtml(k.rechner);
      if (k.jahreskreis) h += jahreskreisHtml(k.jahreskreis);
      (k.tabellen || (k.tabelle ? [k.tabelle] : [])).forEach(function (t) {
        if (t.titel) h += '<h3 class="karten-tabelle-titel">' + esc(t.titel) + "</h3>";
        h += '<div class="tabellen-rahmen"><table class="bw-table"><thead><tr>' +
          t.spalten.map(function (s) { return "<th scope=\"col\">" + esc(s) + "</th>"; }).join("") +
          "</tr></thead><tbody>" +
          t.zeilen.map(function (z, i) {
            return '<tr' + (t.markiereZeile === i ? ' class="zeile--aktuell"' : "") + ">" +
              z.map(function (zelle, s) { return s === 0 ? '<th scope="row">' + esc(zelle) + "</th>" : "<td>" + fmtInline(zelle) + "</td>"; }).join("") + "</tr>";
          }).join("") + "</tbody></table></div>";
      });
      if (k.liste) {
        h += '<div class="fach-raster">' + k.liste.map(function (e) {
          var link = "";
          if (e.quelle && window.QUELLEN) {
            var q = null;
            window.QUELLEN.eintraege.forEach(function (x) { if (x.id === e.quelle) q = x; });
            if (q) {
              var z = quelleZiel(q);
              link = '<a class="chip" href="' + esc(z.href) + '"' + (z.download ? ' download="' + esc(z.download) + '"' : ' target="_blank" rel="noopener"') + ">Ausbildungsplan" + (z.extern ? " ↗" : "") + "</a>";
            }
          }
          return '<div class="fach-karte"><h3>' + esc(e.t) + "</h3><p>" + esc(e.text) + "</p>" + link + "</div>";
        }).join("") + "</div>";
      }
      if (k.fussnote) h += '<p class="bw-klein bw-leise">' + fmtInline(k.fussnote) + "</p>";
      var chips = "";
      if (k.recht) chips += '<span class="etikett etikett--recht">' + normVerlinken(esc(k.recht)) + "</span>";
      (k.artikel || []).forEach(function (id) {
        var a = artikelVon(id);
        if (a) chips += '<a class="chip chip--frage" href="#/artikel/' + esc(id) + '">' + esc(a.titel) + "</a>";
      });
      (k.quellen || []).forEach(function (id) {
        var q = null;
        if (window.QUELLEN) window.QUELLEN.eintraege.forEach(function (x) { if (x.id === id) q = x; });
        if (q) {
          var z2 = quelleZiel(q);
          chips += '<a class="chip" href="' + esc(z2.href) + '"' + (z2.download ? ' download="' + esc(z2.download) + '"' : ' target="_blank" rel="noopener"') + ">" + esc(q.titel) + (z2.extern ? " ↗" : "") + "</a>";
        }
      });
      if (chips) h += '<div class="chipzeile-frei">' + chips + "</div>";
      h += verwandtesHtml("karte:" + k.id,
        (k.artikel || []).map(function (id) { return "artikel:" + id; })
          .concat((k.quellen || []).map(function (id) { return "quelle:" + id; })), true);
      h += "</section>";
    });
    h += '<p class="stand-hinweis">' + esc(N.hinweis) + " Stand: " + esc(N.stand) + ".</p>";
    return h;
  }

  /* ---- Rechner (R4): Formulare + Live-Berechnung ------------------ */
  var MIAV = {
    2024: [649.00, 765.82, 876.15, 908.60],
    2025: [682.00, 804.76, 920.70, 954.80],
    2026: [724.00, 854.32, 977.40, 1013.60]
  };
  function euro(n) {
    return n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
  }
  // Pure Rechenkerne (K1): von den Rechner-Karten UND dem Assistenten genutzt.
  function miavWert(beginnjahr, ausbildungsjahr) {
    var reihe = MIAV[beginnjahr];
    if (!reihe || ausbildungsjahr < 1 || ausbildungsjahr > 4) return null;
    return reihe[ausbildungsjahr - 1];
  }
  // Urlaub nach Gesetz und Tarif (S53). Tarifwerte aus den Urlaubstabellen
  // der Regierungspräsidien (formulare/urlaubstabelle-erwerbsgartenbau.pdf,
  // Stand 02/2024; formulare/urlaubstabelle-galabau.pdf, Stand 09/2009).
  // Alle Werte in Arbeitstagen bei 5-Tage-Woche. Index = Alter am 1. Januar:
  // 0 = unter 16, 1 = 16, 2 = 17, 3 = 18 und älter. teil[alter][m - 1] =
  // Anspruch bei m vollen Monaten (1–6) im Kalenderjahr, wie in den Tabellen
  // gerundet (ab einem halben Tag auf). Werktage = 6-Tage-Woche.
  var URLAUB_REGELN = {
    gesetz: { name: "gesetzlicher Mindesturlaub", kurz: "Gesetz",
      jahr: [25, 23, 21, 20], werktage: [30, 27, 25, 24],
      teil: [[2, 4, 6, 8, 10, 13], [2, 4, 6, 8, 10, 11], [2, 4, 5, 7, 9, 11], [2, 3, 5, 7, 8, 10]],
      grundlage: ["§ 19 JArbSchG (unter 16)", "§ 19 JArbSchG (unter 17)", "§ 19 JArbSchG (unter 18)", "§ 3 BUrlG (volljährig)"] },
    erwerbsgartenbau: { name: "Tarif Erwerbsgartenbau Baden-Württemberg", kurz: "Tarif Erwerbsgartenbau",
      jahr: [25, 23, 21, 24], werktage: [30, 27, 25, 28],
      teil: [[2, 4, 6, 8, 10, 13], [2, 4, 6, 8, 10, 11], [2, 4, 5, 7, 9, 11], [2, 4, 6, 8, 10, 12]],
      grundlage: "Manteltarifvertrag Erwerbsgartenbau Baden-Württemberg vom 22.07.1996; für Jugendliche gilt das höhere JArbSchG" },
    galabau: { name: "Tarif Garten- und Landschaftsbau (GaLaBau)", kurz: "Tarif GaLaBau",
      jahr: [30, 30, 30, 30], werktage: null,
      teil: [[3, 5, 8, 10, 13, 15], [3, 5, 8, 10, 13, 15], [3, 5, 8, 10, 13, 15], [3, 5, 8, 10, 13, 15]],
      grundlage: "Tarifvertrag Garten-, Landschafts- und Sportplatzbau — 30 Arbeitstage für alle Altersstufen" }
  };
  // Welcher Tarif gilt, entscheidet beim Beruf Gärtner/in die Fachrichtung:
  // Garten- und Landschaftsbau → GaLaBau, alle anderen → Erwerbsgartenbau
  // (so auch die Vergütungs- und Urlaubstabellen der Regierungspräsidien).
  function urlaubRegelFuer(fachrichtung) {
    var f = norm(fachrichtung || "");
    if (!f) return "gesetz";
    if (/landschaftsbau|galabau/.test(f)) return "galabau";
    if (/baumschul|friedhof|gemusebau|gemuesebau|obstbau|staude|zierpflanz|erwerbsgartenbau/.test(f)) return "erwerbsgartenbau";
    return "gesetz";
  }
  function urlaubAlterIndex(alter) { return alter < 16 ? 0 : alter < 17 ? 1 : alter < 18 ? 2 : 3; }
  // Anspruch im Kalenderjahr. monate = volle Monate des Ausbildungsverhältnisses
  // im Kalenderjahr (12 = ganzes Jahr). Mehr als sechs Monate (Beginn vor dem
  // 1. Juli bzw. Ende nach dem 30. Juni) → voller Jahresurlaub, sonst anteilig
  // (§ 5 BUrlG und Tarif).
  function urlaubsanspruch(alter, regelId, monate) {
    var id = URLAUB_REGELN[regelId] ? regelId : "gesetz";
    var R = URLAUB_REGELN[id], G = URLAUB_REGELN.gesetz;
    var i = urlaubAlterIndex(alter), m = monate == null ? 12 : Math.max(0, Math.min(12, monate));
    var voll = m > 6;
    function wert(regel) { return voll ? regel.jahr[i] : (m < 1 ? 0 : regel.teil[i][m - 1]); }
    return {
      regel: id, name: R.name, kurz: R.kurz, monate: m, voll: voll,
      arbeitstage: wert(R), jahr: R.jahr[i], werktage: voll && R.werktage ? R.werktage[i] : null,
      gesetz: wert(G), gesetzJahr: G.jahr[i], gesetzWerktage: G.werktage[i],
      grundlage: id === "gesetz" ? G.grundlage[i] : R.grundlage
    };
  }
  function urlaubNachAlter(alter) {
    var u = urlaubsanspruch(alter, "gesetz");
    return { werktage: u.gesetzWerktage, arbeitstage: u.arbeitstage, grundlage: u.grundlage };
  }
  // Volle Monate des Ausbildungsverhältnisses im Kalenderjahr (0–12).
  function volleMonateImJahr(beginnISO, endeISO, jahr) {
    var von = new Date(jahr, 0, 1), bis = new Date(jahr, 11, 31);
    if (beginnISO) { var b = new Date(beginnISO + "T00:00:00"); if (!isNaN(b) && b > von) von = b; }
    if (endeISO) { var e = new Date(endeISO + "T00:00:00"); if (!isNaN(e) && e < bis) bis = e; }
    if (bis < von) return 0;
    var m = 0;
    while (m < 12) {
      var letzter = new Date(von.getFullYear(), von.getMonth() + m + 1, von.getDate());
      letzter.setDate(letzter.getDate() - 1);
      if (letzter > bis) break;
      m++;
    }
    return m;
  }
  function teilzeitDauer(monate, prozent) {
    var rechnerisch = Math.ceil(monate * 100 / prozent);
    var maximal = Math.floor(monate * 1.5);
    return { monate: Math.min(rechnerisch, maximal), rechnerisch: rechnerisch, maximal: maximal };
  }
  function probezeitEnde(beginnISO, monate) {
    var d = new Date(beginnISO);
    if (isNaN(d.getTime())) return null;
    d.setMonth(d.getMonth() + monate);
    d.setDate(d.getDate() - 1);
    return d;
  }
  function rechnerHtml(art) {
    var jahr = new Date().getFullYear();
    var h = '<div class="rechner-form" data-rechner="' + esc(art) + '">';
    if (art === "urlaub") {
      var gaertner = ((window.BERUFE || {}).berufe || []).filter(function (b) { return b.id === "gaertner"; })[0];
      var fachrichtungen = (gaertner && gaertner.fachrichtungen) || [];
      h += '<div class="bw-field"><label for="ru-geb">Geburtsdatum</label><input type="date" id="ru-geb"></div>' +
        '<div class="bw-field"><label for="ru-jahr">Urlaubsjahr</label><select id="ru-jahr">' +
        [jahr - 1, jahr, jahr + 1].map(function (j) { return '<option' + (j === jahr ? " selected" : "") + ">" + j + "</option>"; }).join("") +
        "</select></div>" +
        '<div class="bw-field"><label for="ru-fr">Fachrichtung (Tarif)</label><select id="ru-fr">' +
        '<option value="">Ohne Tarif oder anderer Beruf — Gesetz</option>' +
        fachrichtungen.map(function (f) {
          return '<option value="' + esc(f) + '">' + esc(f) + " — " + esc(URLAUB_REGELN[urlaubRegelFuer(f)].kurz) + "</option>";
        }).join("") + "</select></div>" +
        '<div class="bw-field"><label for="ru-beginn">Ausbildungsbeginn (optional)</label><input type="date" id="ru-beginn"></div>' +
        '<div class="bw-field"><label for="ru-ende">Ausbildungsende (optional)</label><input type="date" id="ru-ende"></div>';
    } else if (art === "verguetung") {
      h += '<div class="bw-field"><label for="rv-beginn">Jahr des Ausbildungsbeginns</label><select id="rv-beginn">' +
        Object.keys(MIAV).map(function (j) { return '<option' + (String(jahr) === j ? " selected" : "") + ">" + j + "</option>"; }).join("") +
        "</select></div>" +
        '<div class="bw-field"><label for="rv-jahr">Ausbildungsjahr</label><select id="rv-jahr">' +
        [1, 2, 3, 4].map(function (n) { return "<option value=\"" + n + "\">" + n + ". Jahr</option>"; }).join("") +
        "</select></div>";
    } else if (art === "fristen") {
      h += '<div class="bw-field"><label for="rf-beginn">Ausbildungsbeginn</label><input type="date" id="rf-beginn" value="' + jahr + '-09-01"></div>' +
        '<div class="bw-field"><label for="rf-monate">Probezeit</label><select id="rf-monate">' +
        [1, 2, 3, 4].map(function (n) { return '<option value="' + n + '"' + (n === 4 ? " selected" : "") + ">" + n + " Monat" + (n > 1 ? "e" : "") + "</option>"; }).join("") +
        "</select></div>" +
        '<div class="bw-field"><label for="rf-pruefung">Nicht bestandene Abschlussprüfung am (optional)</label><input type="date" id="rf-pruefung"></div>';
    } else if (art === "teilzeit") {
      h += '<div class="bw-field"><label for="rt-dauer">Reguläre Ausbildungsdauer</label><select id="rt-dauer">' +
        [[24, "24 Monate (verkürzt)"], [36, "36 Monate (Regelfall)"], [42, "42 Monate"]].map(function (o) {
          return '<option value="' + o[0] + '"' + (o[0] === 36 ? " selected" : "") + ">" + o[1] + "</option>";
        }).join("") + "</select></div>" +
        '<div class="bw-field"><label for="rt-prozent">Teilzeitanteil</label><select id="rt-prozent">' +
        [50, 60, 70, 75, 80].map(function (p) { return '<option value="' + p + '"' + (p === 75 ? " selected" : "") + ">" + p + " % der Vollzeit</option>"; }).join("") +
        "</select></div>";
    } else if (art === "fahrplan") {
      h += '<div class="bw-field"><label for="rp-beginn">Ausbildungsbeginn</label><input type="date" id="rp-beginn" value="' + jahr + '-09-01"></div>' +
        '<div class="bw-field"><label for="rp-dauer">Dauer</label><select id="rp-dauer">' +
        [[24, "24 Monate (verkürzt)"], [30, "30 Monate"], [36, "36 Monate (Regelfall)"], [42, "42 Monate"]].map(function (o) {
          return '<option value="' + o[0] + '"' + (o[0] === 36 ? " selected" : "") + ">" + o[1] + "</option>";
        }).join("") + "</select></div>" +
        '<div class="bw-field"><label for="rp-probezeit">Probezeit</label><select id="rp-probezeit">' +
        [1, 2, 3, 4].map(function (n) { return '<option value="' + n + '"' + (n === 4 ? " selected" : "") + ">" + n + " Monat" + (n > 1 ? "e" : "") + "</option>"; }).join("") +
        "</select></div>" +
        '<div class="bw-field"><label for="rp-geb">Geburtsdatum (optional, für Jugendschutz-Fristen)</label><input type="date" id="rp-geb"></div>';
    } else if (art === "noten") {
      // Gewichtungs-Schaubild (Grau-Basis, Outline, keine Deko) + 9 Notenfelder
      h = '<div class="noten-schaubild" aria-hidden="true"><svg viewBox="0 0 600 92" class="noten-svg">' +
        '<rect x="1" y="8" width="358" height="34" rx="4" fill="var(--bw-cat-1)" stroke="var(--bw-chart-outline)" stroke-width="1"></rect>' +
        [1, 2, 3, 4].map(function (i) { return '<line x1="' + (1 + i * 71.6) + '" y1="9" x2="' + (1 + i * 71.6) + '" y2="41" stroke="var(--bw-chart-outline)" stroke-width="1"></line>'; }).join("") +
        '<rect x="363" y="8" width="236" height="34" rx="4" fill="var(--bw-cat-2)" stroke="var(--bw-chart-outline)" stroke-width="1"></rect>' +
        [1, 2, 3].map(function (i) { return '<line x1="' + (363 + i * 59) + '" y1="9" x2="' + (363 + i * 59) + '" y2="41" stroke="var(--bw-chart-outline)" stroke-width="1"></line>'; }).join("") +
        '<text x="180" y="30" text-anchor="middle" class="noten-svg-label">Praktische Prüfung — 60 %</text>' +
        '<text x="481" y="30" text-anchor="middle" class="noten-svg-label">Prüfungsfächer — 40 %</text>' +
        '<text x="180" y="62" text-anchor="middle" class="noten-svg-klein">5 Aufgaben mit Prüfungsgespräch · je 12 % vom Gesamt</text>' +
        '<text x="481" y="62" text-anchor="middle" class="noten-svg-klein">1 mündliches + 3 schriftliche Fächer · je 10 %</text>' +
        '<text x="300" y="84" text-anchor="middle" class="noten-svg-klein">Bestanden: Gesamt, Praxis und Fächer mindestens ausreichend — keine Sechs, höchstens eine Fünf</text>' +
        "</svg></div>" + h;
      function notenFeld(id, label) {
        return '<div class="bw-field"><label for="' + id + '">' + label + '</label><select id="' + id + '">' +
          [1, 2, 3, 4, 5, 6].map(function (n) { return '<option value="' + n + '"' + (n === 3 ? " selected" : "") + ">" + n + "</option>"; }).join("") +
          "</select></div>";
      }
      h += '<p class="bw-klein"><strong>Praktische Prüfung</strong> — Noten der fünf Aufgaben:</p>';
      for (var na = 1; na <= 5; na++) h += notenFeld("no-a" + na, "Aufgabe " + na);
      h += '<p class="bw-klein"><strong>Prüfungsfächer</strong> — Fachbezeichnungen je Fachrichtung (§§ 9–15 GärtnAusbV):</p>' +
        notenFeld("no-f1", "Mündliches Fach (z. B. Kulturführung)") +
        notenFeld("no-f2", "Pflanzenkenntnisse (schriftlich)") +
        notenFeld("no-f3", "Betriebliche Zusammenhänge (schriftlich)") +
        notenFeld("no-f4", "Wirtschafts- und Sozialkunde (schriftlich)");
    }
    if (art === "noten") {
      h += "</div>" + '<div class="rechner-ergebnis rechner-ergebnis--plan" id="re-noten" role="status" aria-live="polite"></div>';
    } else if (art === "fahrplan") {
      h += "</div>" + '<div class="rechner-ergebnis rechner-ergebnis--plan" id="re-fahrplan" role="status" aria-live="polite"></div>';
    } else {
      h += "</div>" + '<p class="rechner-ergebnis" id="re-' + esc(art) + '" role="status" aria-live="polite"></p>';
    }
    return h;
  }

  function rechnerRechnen(root, art) {
    var ziel = $("#re-" + art, root);
    if (!ziel) return;
    function wert(id) { var f = $(id, root); return f ? f.value : ""; }
    if (art === "urlaub") {
      var geb = wert("#ru-geb"), jahrU = parseInt(wert("#ru-jahr"), 10);
      if (!geb) { ziel.textContent = "Geburtsdatum eingeben — der Anspruch erscheint sofort."; return; }
      var stichtag = new Date(jahrU, 0, 1);
      var g = new Date(geb);
      var alter = stichtag.getFullYear() - g.getFullYear();
      if (new Date(stichtag.getFullYear(), g.getMonth(), g.getDate()) > stichtag) alter--;
      var frU = wert("#ru-fr"), beginnU = wert("#ru-beginn"), endeU = wert("#ru-ende");
      var regelU = urlaubRegelFuer(frU);
      var monateU = volleMonateImJahr(beginnU, endeU, jahrU);
      if (monateU === 0) {
        ziel.textContent = "Im Jahr " + jahrU + " besteht nach Beginn und Ende kein voller Monat Ausbildung — kein Urlaubsanspruch in diesem Jahr.";
        return;
      }
      var u = urlaubsanspruch(alter, regelU, monateU);
      var saetze = ["<strong>" + u.arbeitstage + " Arbeitstage</strong> Urlaub im Jahr " + jahrU + " (5-Tage-Woche" +
        (u.werktage ? "; " + u.werktage + " Werktage in der 6-Tage-Woche" : "") + ") — " + esc(u.name) +
        (frU ? ", Fachrichtung " + esc(frU) : "") + ". Alter am 1. Januar: " + alter + "."];
      if (!u.voll) {
        saetze.push("Anteilig: " + monateU + " volle" + (monateU === 1 ? "r Monat" : " Monate") + " im Kalenderjahr — je vollem Monat ein Zwölftel von " +
          u.jahr + " Arbeitstagen, ab einem halben Tag aufgerundet. Den vollen Jahresurlaub gibt es erst bei mehr als 6 Monaten im Kalenderjahr.");
      } else if (monateU < 12) {
        saetze.push("Mehr als 6 Monate im Kalenderjahr (Beginn vor dem 1. Juli bzw. Ende nach dem 30. Juni) — voller Jahresurlaub.");
      }
      if (regelU === "gesetz") {
        saetze.push("Grundlage: " + esc(u.grundlage) + ". Im Gartenbau gilt je nach Fachrichtung oft mehr — Fachrichtung wählen.");
      } else {
        saetze.push("Gesetzliches Minimum zum Vergleich: " + u.gesetz + " Arbeitstage. Der Tarif gilt, wenn er auf das Ausbildungsverhältnis anwendbar ist (Tarifbindung oder Verweis im Vertrag).");
      }
      if (regelU === "galabau" && endeU && endeU.slice(0, 4) === String(jahrU) && u.voll) {
        saetze.push("Endet die Ausbildung durch eigenes Verschulden, fristlose Kündigung oder vorzeitige Lösung, gilt nach dem 30. Juni nur der gesetzliche Mindesturlaub (" + u.gesetzJahr + " Arbeitstage).");
      }
      if (regelU === "galabau" && beginnU && beginnU.slice(0, 4) === String(jahrU)) {
        saetze.push("Im Eintrittsjahr nur, soweit nicht schon ein früherer Arbeitgeber für dieses Jahr Urlaub gewährt hat.");
      }
      ziel.innerHTML = saetze.join(" ");
    } else if (art === "verguetung") {
      var beginn = wert("#rv-beginn"), aj = parseInt(wert("#rv-jahr"), 10);
      var reihe = MIAV[beginn];
      if (!reihe) { ziel.textContent = ""; return; }
      ziel.innerHTML = "<strong>" + euro(reihe[aj - 1]) + "</strong> brutto/Monat Mindestvergütung im " + aj +
        ". Ausbildungsjahr (Beginn " + esc(beginn) + ", § 17 BBiG). Tarifgebundene Betriebe zahlen nach Tarif; " +
        "nicht tarifgebundene höchstens 20 % unter Branchentarif.";
    } else if (art === "fristen") {
      var b = wert("#rf-beginn"), monate = parseInt(wert("#rf-monate"), 10);
      var teile = [];
      if (b) {
        var start = new Date(b);
        var ende = new Date(start);
        ende.setMonth(ende.getMonth() + monate);
        ende.setDate(ende.getDate() - 1);
        teile.push("<strong>Probezeit bis " + ende.toLocaleDateString("de-DE") + "</strong> (" + monate +
          " Monate ab " + start.toLocaleDateString("de-DE") + ", § 20 BBiG)");
      }
      var pr = wert("#rf-pruefung");
      if (pr) {
        var spaet = new Date(pr);
        spaet.setFullYear(spaet.getFullYear() + 1);
        teile.push("Verlängerung nach Nichtbestehen: auf Verlangen bis zur nächsten Wiederholungsprüfung, " +
          "<strong>spätestens bis " + spaet.toLocaleDateString("de-DE") + "</strong> (+ 1 Jahr, § 21 Abs. 3 BBiG)");
      }
      ziel.innerHTML = teile.length ? teile.join("<br>") : "Ausbildungsbeginn eingeben — die Fristen erscheinen sofort.";
    } else if (art === "teilzeit") {
      var dauer = parseInt(wert("#rt-dauer"), 10), prozent = parseInt(wert("#rt-prozent"), 10);
      var rechnerisch = Math.ceil(dauer * 100 / prozent);
      var maximal = Math.floor(dauer * 1.5);
      var neu = Math.min(rechnerisch, maximal);
      var jahre = Math.floor(neu / 12), rest = neu % 12;
      var lesbar = (jahre ? jahre + " Jahr" + (jahre > 1 ? "e" : "") : "") + (jahre && rest ? " " : "") + (rest ? rest + " Monate" : "");
      ziel.innerHTML = "<strong>" + neu + " Monate</strong> Gesamtdauer (" + lesbar + ") bei " + prozent +
        " % Teilzeit — rechnerisch " + rechnerisch + " Monate, höchstens das Anderthalbfache (" + maximal +
        " Monate, § 7a BBiG). Endtermin auf den nächsten sinnvollen Prüfungstermin legen.";
    } else if (art === "fahrplan") {
      var fb = wert("#rp-beginn");
      if (!fb) { ziel.innerHTML = '<p>Ausbildungsbeginn eingeben — der Fahrplan erscheint sofort.</p>'; return; }
      var fDauer = parseInt(wert("#rp-dauer"), 10) || 36;
      var fProbe = parseInt(wert("#rp-probezeit"), 10) || 4;
      var fGeb = wert("#rp-geb");
      var fStart = new Date(fb);
      function plusMonate(d, m, minusTag) {
        var x = new Date(d);
        x.setMonth(x.getMonth() + m);
        if (minusTag) x.setDate(x.getDate() - 1);
        return x;
      }
      function de(d) { return d.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" }); }
      var fEnde = plusMonate(fStart, fDauer, true);
      var zeilen = [];
      zeilen.push(["[[eintragung|Vertrag einreichen & Eintragung]]", "vor Beginn — unverzüglich nach Vertragsschluss", "§ 36 BBiG"]);
      var jugendlich = false;
      if (fGeb) {
        var fG = new Date(fGeb);
        var f18 = new Date(fG); f18.setFullYear(f18.getFullYear() + 18);
        jugendlich = f18 > fStart;
        if (jugendlich) {
          zeilen.push(["[[jugendliche|Ärztliche Erstuntersuchung]] (Bescheinigung höchstens 14 Monate alt)", "vor Beginn", "§ 32 JArbSchG"]);
        }
      }
      zeilen.push(["**Ausbildungsbeginn**", de(fStart), "§ 11 BBiG (Niederschrift vorher)"]);
      zeilen.push(["[[probezeit|Ende der Probezeit]] (" + fProbe + " Monate)", de(plusMonate(fStart, fProbe, true)), "§ 20 BBiG"]);
      if (jugendlich) {
        var fFrist = plusMonate(fStart, 14, true);
        var f18b = new Date(new Date(fGeb)); f18b.setFullYear(f18b.getFullYear() + 18);
        if (f18b <= fFrist) {
          zeilen.push(["[[jugendliche|Erste Nachuntersuchung]]", "entfällt — 18. Geburtstag am " + de(f18b), "§ 33 JArbSchG"]);
        } else {
          zeilen.push(["[[jugendliche|Erste Nachuntersuchung]] — Erinnerung ab", de(plusMonate(fStart, 9, false)), "§ 33 JArbSchG"]);
          zeilen.push(["[[jugendliche|Nachuntersuchung]] spätestens nachweisen (sonst Beschäftigungsverbot)", de(fFrist), "§ 33 JArbSchG"]);
        }
      }
      var fMitte = plusMonate(fStart, Math.floor(fDauer / 2), false);
      zeilen.push(["[[zwischenpruefung|Zwischenprüfung]] (etwa zur Ausbildungsmitte)", "ca. " + fMitte.toLocaleDateString("de-DE", { month: "long", year: "numeric" }), "§ 48 BBiG"]);
      zeilen.push(["[[abschlusspruefung|Anmeldung zur Abschlussprüfung]] (durch den Betrieb)", "Termine der zuständigen Stelle beachten", "§ 43 BBiG"]);
      zeilen.push(["[[freistellung|Tag vor der schriftlichen Abschlussprüfung]]: bezahlt frei", "je nach Prüfungstermin", "§ 15 BBiG · § 10 JArbSchG"]);
      zeilen.push(["[[ende-uebernahme|Ohne Übernahme: arbeitsuchend melden]]", "spätestens " + de(plusMonate(fEnde, -3, false)), "§ 38 SGB III"]);
      zeilen.push(["[[ende-uebernahme|Vertragliches Ausbildungsende]]", de(fEnde), "§ 21 BBiG"]);
      var tabelle = '<div class="tabellen-rahmen"><table class="bw-table"><thead><tr>' +
        "<th scope=\"col\">Station</th><th scope=\"col\">Termin</th><th scope=\"col\">Grundlage</th></tr></thead><tbody>" +
        zeilen.map(function (z) {
          return "<tr><td>" + fmtInline(z[0]) + "</td><td>" + fmtInline(z[1]) + "</td><td>" + fmtInline(z[2]) + "</td></tr>";
        }).join("") + "</tbody></table></div>";
      ziel.innerHTML = tabelle +
        '<p class="bw-klein bw-leise">Mit bestandener Abschlussprüfung endet die Ausbildung schon mit Bekanntgabe des Ergebnisses (§ 21 Abs. 2 BBiG). Verkürzung, Teilzeit und Verlängerung verschieben die Termine — Änderungen laufen über die zuständige Stelle.</p>';
    } else if (art === "noten") {
      var aufgaben = [1, 2, 3, 4, 5].map(function (i) { return parseInt(wert("#no-a" + i), 10); });
      var faecher = [1, 2, 3, 4].map(function (i) { return parseInt(wert("#no-f" + i), 10); });
      var alle = aufgaben.concat(faecher);
      function schnitt(arr) { return arr.reduce(function (a, b) { return a + b; }, 0) / arr.length; }
      function nde(x) { return x.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
      var praxis = schnitt(aufgaben), block = schnitt(faecher);
      var gesamt = praxis * 0.6 + block * 0.4;
      var sechsen = alle.filter(function (n) { return n === 6; }).length;
      var fuenfen = alle.filter(function (n) { return n === 5; }).length;
      var regeln = [
        ["Gesamtergebnis mindestens ausreichend (besser als 4,5): " + nde(gesamt), gesamt < 4.5],
        ["Praxisblock mindestens ausreichend: " + nde(praxis), praxis < 4.5],
        ["Fächerblock mindestens ausreichend: " + nde(block), block < 4.5],
        ["keine ungenügende Leistung (Note 6)", sechsen === 0],
        ["höchstens eine mangelhafte Leistung (Note 5) — aktuell: " + fuenfen, fuenfen <= 1]
      ];
      var bestanden = regeln.every(function (r) { return r[1]; });
      var hx = '<p class="noten-gesamt"><strong>Gesamtergebnis: ' + nde(gesamt) + "</strong> (Praxis " + nde(praxis) +
        " × 60 % + Fächer " + nde(block) + ' × 40 %) — <strong>' + (bestanden ? "bestanden" : "nicht bestanden") + "</strong></p>";
      hx += '<ul class="noten-regeln">' + regeln.map(function (r) {
        return '<li class="' + (r[1] ? "regel--ok" : "regel--verfehlt") + '">' + (r[1] ? "✓" : "✗") + " " + r[0] + "</li>";
      }).join("") + "</ul>";
      // Mündliche Ergänzungsprüfung (§ 9 Abs. 5): nur schriftliche Fächer (f2–f4)
      var schriftlich = faecher.slice(1);
      var schrFuenfen = schriftlich.filter(function (n) { return n === 5; }).length;
      var schrRestOk = schriftlich.every(function (n) { return n === 5 || n <= 4; }) && faecher[0] <= 4;
      if (!bestanden && schrFuenfen >= 1 && schrFuenfen <= 2 && schriftlich.every(function (n) { return n !== 6; }) && schrRestOk && sechsen === 0) {
        hx += '<p class="bw-klein"><strong>Mündliche Ergänzungsprüfung prüfen (§ 9 Abs. 5 GärtnAusbV):</strong> In einem der mangelhaften schriftlichen Fächer ist auf Antrag eine etwa 15-minütige Ergänzungsprüfung möglich, wenn sie den Ausschlag für das Bestehen geben kann — das Fach wählt der Prüfling. Die neue Fachnote entsteht aus schriftlich doppelt + mündlich einfach: aus 5 und mündlich 3 wird z. B. (5 + 5 + 3) ÷ 3 = 4,33.</p>';
      }
      hx += '<p class="bw-klein bw-leise">Rechenweg nach § 9 Abs. 6–7 GärtnAusbV (alle Fachrichtungen; mündliches Fach je Fachrichtung, z. B. Kulturführung oder Landschaftsgärtnerische Arbeiten). Orientierungswert — verbindlich bewertet der Prüfungsausschuss. Details im Artikel „Noten &amp; Bestehen“.</p>';
      ziel.innerHTML = hx;
    }
  }

  // Jahreskreis (R5): 12-Monats-Timeline als eigenes SVG nach den
  // Infografik-Regeln des Landes-CD — Grau als Basis, Gelb ausschließlich
  // für den aktuellen Monat (mit dunkler Outline), Fixtermine als Rauten.
  // Die vollständigen Informationen stehen barrierefrei in der Liste darunter.
  function jahreskreisHtml(gruppen) {
    var labelW = 252, mB = 62, W = labelW + 12 * mB;
    var kopf = 30, zH = 30;
    var zeilen = 0;
    gruppen.forEach(function (g) { zeilen += 1 + g.eintraege.length; });
    var H = kopf + zeilen * zH + 10;
    var jetztM = new Date().getMonth(); // 0-basiert
    var MON = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];
    function mx(monat, anteil) { return labelW + (monat - 1 + (anteil || 0)) * mB; }
    var s = '<div class="jahreskreis"><svg class="jahreskreis-svg" viewBox="0 0 ' + W + " " + H +
      '" aria-hidden="true" focusable="false">';
    // Monatsraster
    for (var m = 0; m <= 12; m++) {
      s += '<line x1="' + (labelW + m * mB) + '" y1="' + (kopf - 8) + '" x2="' + (labelW + m * mB) + '" y2="' + (H - 6) + '" stroke="var(--bw-grau-200)" stroke-width="1"></line>';
    }
    // aktueller Monat: gelbe Spalte mit dunkler Outline (einziger Farbwert)
    s += '<rect x="' + (labelW + jetztM * mB) + '" y="' + (kopf - 8) + '" width="' + mB + '" height="' + (H - kopf + 2) + '" fill="var(--bw-gelb)" opacity="0.28"></rect>' +
      '<rect x="' + (labelW + jetztM * mB) + '" y="' + (kopf - 8) + '" width="' + mB + '" height="' + (H - kopf + 2) + '" fill="none" stroke="var(--bw-schwarz)" stroke-width="1"></rect>';
    for (m = 0; m < 12; m++) {
      s += '<text x="' + (labelW + m * mB + mB / 2) + '" y="' + (kopf - 12) + '" text-anchor="middle" class="jk-monat' + (m === jetztM ? " jk-monat--jetzt" : "") + '">' + MON[m] + "</text>";
    }
    // Zeilen
    var y = kopf;
    gruppen.forEach(function (g, gi) {
      y += zH;
      s += '<text x="2" y="' + (y - 10) + '" class="jk-gruppe">' + esc(g.g) + "</text>";
      g.eintraege.forEach(function (e) {
        y += zH;
        s += '<text x="14" y="' + (y - 10) + '" class="jk-label">' + esc(e.t) + "</text>";
        var farbe = gi % 2 ? "var(--bw-cat-2)" : "var(--bw-cat-1)";
        var bh = e.laufend ? 7 : 14;
        var by = y - 10 - bh - (e.laufend ? 2 : 0);
        if (e.von && e.bis) {
          var segmente = e.von <= e.bis ? [[e.von, e.bis]] : [[e.von, 12], [1, e.bis]];
          segmente.forEach(function (seg) {
            s += '<rect x="' + (mx(seg[0]) + 2) + '" y="' + by + '" width="' + ((seg[1] - seg[0] + 1) * mB - 4) +
              '" height="' + bh + '" rx="4" fill="' + farbe + '" stroke="var(--bw-chart-outline)" stroke-width="1"></rect>';
          });
        }
        (e.fixe || []).forEach(function (f) {
          var cx = mx(f.m, Math.min(0.88, Math.max(0.12, (f.tag || 15) / 31))), cy = y - 17;
          s += '<path d="M ' + cx + " " + (cy - 6) + " L " + (cx + 5) + " " + cy + " L " + cx + " " + (cy + 6) + " L " + (cx - 5) + " " + cy + ' Z" fill="var(--bw-schwarz)"></path>';
        });
      });
    });
    s += "</svg></div>";
    s += '<p class="bw-klein bw-leise jk-legende">Balken = Orientierungszeitraum · Raute = Fixtermin · gelbe Spalte = aktueller Monat. Verbindlich sind die jährlich veröffentlichten Termine und Einladungen der zuständigen Stelle.</p>';
    // Barrierefreie Liste mit allen Details
    gruppen.forEach(function (g) {
      s += '<h3 class="jk-listentitel">' + esc(g.g) + "</h3><ul class=\"jk-liste\">";
      g.eintraege.forEach(function (e) {
        s += "<li><strong>" + esc(e.t) + "</strong> — " + esc(e.zeit) + "<br>" + fmtInline(e.info) + "</li>";
      });
      s += "</ul>";
    });
    return s;
  }

  function nachschlagVerhalten(root, params) {
    root.querySelectorAll(".rechner-form").forEach(function (form) {
      var art = form.getAttribute("data-rechner");
      form.querySelectorAll("input, select").forEach(function (f) {
        f.addEventListener("input", function () { rechnerRechnen(root, art); });
        f.addEventListener("change", function () { rechnerRechnen(root, art); });
      });
      rechnerRechnen(root, art);
    });
    if (params.karte) {
      var ziel = $("#n-" + params.karte, root);
      if (ziel) {
        setTimeout(function () {
          ziel.scrollIntoView({ block: "start" });
          ziel.focus({ preventScroll: true });
        }, 0);
      }
    }
  }

  /* ---------------- Ansicht: Checklisten --------------------------- */
  var CINDEX = [];
  (function bauenChecklisten() {
    var C = window.CHECKLISTEN;
    if (!C) return;
    C.listen.forEach(function (l) {
      var inhalt = (l.gruppen || []).map(function (g) {
        return g.t + " " + g.punkte.map(function (p) { return p.t; }).join(" ");
      }).join(" ");
      CINDEX.push({
        liste: l,
        felder: [
          [norm(l.titel), 5],
          [norm((l.stichworte || []).join(" ")), 4],
          [norm(l.kurz || ""), 2],
          [norm(inhalt), 1]
        ]
      });
    });
  })();

  function suchenChecklisten(q, limit) {
    var tokens = norm(q).split(" ").filter(function (t) { return t && !STOP[t]; });
    if (!tokens.length) return [];
    var treffer = [];
    CINDEX.forEach(function (rec) {
      var summe = 0;
      for (var t = 0; t < tokens.length; t++) {
        var alts = tokenAlternativen(tokens[t]);
        var best = 0;
        for (var f = 0; f < rec.felder.length; f++) {
          for (var x = 0; x < alts.length; x++) {
            var sc = tokenScore(alts[x], rec.felder[f][0]);
            if (sc) best = Math.max(best, sc * rec.felder[f][1] * (x ? 0.8 : 1));
          }
        }
        if (!best) { summe = 0; break; }
        summe += best;
      }
      if (summe > 0) treffer.push({ liste: rec.liste, score: summe });
    });
    treffer.sort(function (a, b) { return b.score - a.score; });
    return treffer.slice(0, limit || 2).map(function (t) { return t.liste; });
  }

  function checklisteVon(id) {
    var C = window.CHECKLISTEN;
    if (!C) return null;
    for (var i = 0; i < C.listen.length; i++) if (C.listen[i].id === id) return C.listen[i];
    return null;
  }
  function checklistePunkte(l) {
    var n = 0;
    (l.gruppen || []).forEach(function (g) { n += g.punkte.length; });
    return n;
  }

  function viewChecklisten(params) {
    var C = window.CHECKLISTEN;
    if (!C) return platzhalter("Checklisten", "Checklisten-Modul nicht geladen.");
    if (params.id) {
      var l = checklisteVon(params.id);
      if (!l) return platzhalter("Checkliste nicht gefunden", "Zurück zur Übersicht: #/checklisten");
      return viewChecklisteDetail(l);
    }
    var h = "<h1>Checklisten</h1>" +
      '<p class="bw-unterzeile">Vorgänge strukturiert abarbeiten — Stand bleibt lokal gespeichert, Ergebnis als Ausdruck für die Akte</p>';
    h += '<ul class="karten" id="checklisten-liste">' + C.listen.map(function (l) {
      var gesamt = checklistePunkte(l);
      return '<li class="karte"><a class="karte__link" href="#/checklisten?id=' + esc(l.id) + '">' +
        '<span class="etikett">' + gesamt + " Punkte</span>" +
        '<h3 style="margin-top:var(--bw-space-1)">' + esc(l.titel) + "</h3>" +
        "<p>" + esc(l.kurz) + "</p>" +
        '<span class="meta"><span class="fortschritt" data-fortschritt="' + esc(l.id) + '"><span class="fortschritt__balken" style="width:0%"></span></span>' +
        '<span class="bw-klein bw-leise" data-fortschritt-text="' + esc(l.id) + '"></span></span></a></li>';
    }).join("") + "</ul>";
    h += '<p class="stand-hinweis">' + esc(C.hinweis) + " Stand: " + esc(C.stand) + ".</p>";
    return h;
  }

  function viewChecklisteDetail(l) {
    var h = '<nav class="crumb" aria-label="Pfad"><a href="#/checklisten">Checklisten</a></nav>';
    h += "<h1>" + esc(l.titel) + "</h1>";
    h += '<p class="artikel-lead">' + esc(l.kurz) + "</p>";
    h += '<div class="fortschritt-zeile"><span class="fortschritt fortschritt--gross"><span class="fortschritt__balken" id="cl-balken" style="width:0%"></span></span>' +
      '<span id="cl-stand" role="status" class="bw-klein"></span></div>';
    var idx = 0;
    (l.gruppen || []).forEach(function (g, gi) {
      h += '<fieldset class="cl-gruppe bw-card"><legend>' + esc(g.t) + "</legend>";
      g.punkte.forEach(function (p, pi) {
        var key = gi + "." + pi;
        h += '<div class="cl-punkt"><input type="checkbox" id="cl-' + key + '" data-punkt="' + key + '">' +
          '<label for="cl-' + key + '">' + fmtInline(p.t) +
          (p.h ? ' <span class="bw-klein bw-leise">' + fmtInline(p.h) + "</span>" : "") + "</label></div>";
        idx++;
      });
      h += "</fieldset>";
    });
    h += '<div class="bw-card"><label for="cl-notiz">Notiz zum Vorgang (bleibt lokal)</label>' +
      '<textarea id="cl-notiz" rows="3" placeholder="z. B. Betrieb, Azubi, Besonderheiten, offene Punkte …"></textarea></div>';
    h += '<div class="export-aktionen">' +
      '<button class="bw-btn bw-btn--gelb" id="cl-drucken" type="button">Drucken / als PDF sichern</button>' +
      '<button class="bw-btn bw-btn--sekundaer" id="cl-zuruecksetzen" type="button">Zurücksetzen</button>' +
      '<span class="bw-klein bw-leise" id="cl-status" role="status"></span></div>';
    if ((l.artikel || []).length) {
      h += '<h2>Fachlicher Hintergrund</h2><ul class="chipzeile">' +
        l.artikel.map(function (id) {
          var a = artikelVon(id);
          return a ? '<li><a class="chip chip--frage" href="#/artikel/' + id + '">' + esc(a.titel) + "</a></li>" : "";
        }).join("") + "</ul>";
    }
    h += verwandtesHtml("liste:" + l.id,
      (l.artikel || []).map(function (id) { return "artikel:" + id; }));
    return h;
  }

  function checklistenVerhalten(root, params) {
    if (!params.id) {
      // Übersicht: gespeicherte Stände in die Fortschrittsbalken schreiben
      if (!window.LokalDB) return;
      window.LokalDB.alle("checklisten").then(function (alle) {
        alle.forEach(function (s) {
          var l = checklisteVon(s.id);
          if (!l) return;
          var gesamt = checklistePunkte(l);
          var n = Object.keys(s.haken || {}).filter(function (k) { return s.haken[k]; }).length;
          var balken = root.querySelector('[data-fortschritt="' + s.id + '"] .fortschritt__balken');
          var text = root.querySelector('[data-fortschritt-text="' + s.id + '"]');
          if (balken) balken.style.width = Math.round((n / gesamt) * 100) + "%";
          if (text) text.textContent = n ? n + " von " + gesamt + " erledigt" : "";
        });
      });
      return;
    }
    var l = checklisteVon(params.id);
    if (!l) return;
    zuletztMerken("#/checklisten?id=" + l.id, l.titel, "Checkliste");
    var gesamt = checklistePunkte(l);
    var stand = { id: l.id, haken: {}, notiz: "", geaendert: 0 };
    var statusFeld = $("#cl-status", root), notizFeld = $("#cl-notiz", root);

    function anzeigen() {
      var n = Object.keys(stand.haken).filter(function (k) { return stand.haken[k]; }).length;
      $("#cl-balken", root).style.width = Math.round((n / gesamt) * 100) + "%";
      $("#cl-stand", root).textContent = n + " von " + gesamt + " erledigt" + (n === gesamt ? " — vollständig ✓" : "");
    }
    function speichern(meldung) {
      if (!window.LokalDB) return;
      stand.geaendert = Date.now();
      window.LokalDB.speichern("checklisten", stand).then(function () {
        if (meldung) statusFeld.textContent = meldung;
      }, function () { statusFeld.textContent = "Stand konnte nicht gespeichert werden (Speicher voll)."; });
    }

    if (window.LokalDB) {
      window.LokalDB.holen("checklisten", l.id).then(function (s) {
        if (s) {
          stand = s;
          stand.haken = stand.haken || {};
          Object.keys(stand.haken).forEach(function (k) {
            var box = root.querySelector('[data-punkt="' + k + '"]');
            if (box) box.checked = !!stand.haken[k];
          });
          if (stand.notiz) notizFeld.value = stand.notiz;
        }
        anzeigen();
      });
    } else anzeigen();

    root.querySelectorAll("[data-punkt]").forEach(function (box) {
      box.addEventListener("change", function () {
        stand.haken[box.getAttribute("data-punkt")] = box.checked;
        anzeigen();
        speichern("Stand gespeichert.");
      });
    });
    var notizTimer = null;
    notizFeld.addEventListener("input", function () {
      clearTimeout(notizTimer);
      notizTimer = setTimeout(function () { stand.notiz = notizFeld.value; speichern("Notiz gespeichert."); }, 500);
    });

    $("#cl-zuruecksetzen", root).addEventListener("click", function () {
      if (!window.confirm("Alle Haken und die Notiz dieser Checkliste zurücksetzen?")) return;
      stand = { id: l.id, haken: {}, notiz: "", geaendert: Date.now() };
      root.querySelectorAll("[data-punkt]").forEach(function (b) { b.checked = false; });
      notizFeld.value = "";
      anzeigen();
      if (window.LokalDB) window.LokalDB.loeschen("checklisten", l.id).then(function () {
        statusFeld.textContent = "Checkliste zurückgesetzt.";
      });
    });

    $("#cl-drucken", root).addEventListener("click", function () {
      var d = document.getElementById("druckbereich");
      var dh = "<h1>" + esc(l.titel) + "</h1>" +
        '<p class="bw-klein">Checkliste der Ausbildungsberatung — gedruckt am ' + new Date().toLocaleDateString("de-DE") +
        " · Stand der Vorlage: " + esc(window.CHECKLISTEN.stand) + "</p>";
      (l.gruppen || []).forEach(function (g, gi) {
        dh += "<h2>" + esc(g.t) + "</h2><ul style=\"list-style:none;padding:0\">";
        g.punkte.forEach(function (p, pi) {
          var ok = !!stand.haken[gi + "." + pi];
          dh += '<li style="margin:0 0 6px">' + (ok ? "☑" : "☐") + " " + fmtInline(p.t) + "</li>";
        });
        dh += "</ul>";
      });
      if (notizFeld.value.trim()) dh += "<h2>Notiz</h2><p>" + esc(notizFeld.value).replace(/\n/g, "<br>") + "</p>";
      d.innerHTML = '<div class="blatt">' + dh + "</div>";
      window.print();
    });
  }

  /* ---------------- Ansicht: Grüne Berufe -------------------------- */
  var BINDEX = [];
  (function bauenBerufe() {
    var B = window.BERUFE;
    if (!B) return;
    B.berufe.forEach(function (b) {
      BINDEX.push({
        beruf: b,
        felder: [
          [norm(b.titel), 5],
          [norm((b.stichworte || []).join(" ")), 4],
          [norm((b.fachrichtungen || []).join(" ")), 3],
          [norm(b.kurz), 1.5]
        ]
      });
    });
  })();

  function suchenBerufe(q, limit) {
    var tokens = norm(q).split(" ").filter(function (t) { return t && !STOP[t]; });
    if (!tokens.length) return [];
    var treffer = [];
    BINDEX.forEach(function (rec) {
      var summe = 0;
      for (var t = 0; t < tokens.length; t++) {
        var alts = tokenAlternativen(tokens[t]);
        var best = 0;
        for (var f = 0; f < rec.felder.length; f++) {
          for (var x = 0; x < alts.length; x++) {
            var sc = tokenScore(alts[x], rec.felder[f][0]);
            if (sc) best = Math.max(best, sc * rec.felder[f][1] * (x ? 0.8 : 1));
          }
        }
        if (!best) { summe = 0; break; }
        summe += best;
      }
      if (summe > 0) treffer.push({ beruf: rec.beruf, score: summe });
    });
    treffer.sort(function (a, b) { return b.score - a.score; });
    return treffer.slice(0, limit || 2).map(function (t) { return t.beruf; });
  }

  function berufVon(id) {
    var B = window.BERUFE;
    if (!B) return null;
    for (var i = 0; i < B.berufe.length; i++) if (B.berufe[i].id === id) return B.berufe[i];
    return null;
  }

  function berufKarte(b) {
    var fr = (b.fachrichtungen || []).length;
    return '<li class="karte"><a class="karte__link" href="#/berufe?b=' + esc(b.id) + '">' +
      '<span class="etikett">' + esc(b.dauer) + "</span>" +
      (fr ? ' <span class="etikett">' + fr + " Fachrichtungen</span>" : "") +
      (b.imTool ? ' <span class="etikett etikett--eigen">vertieft im Tool</span>' : "") +
      '<h3 style="margin-top:var(--bw-space-1)">' + esc(b.titel) + "</h3>" +
      "<p>" + esc(b.kurz) + "</p></a></li>";
  }

  // BERUFENET-Suche der Bundesagentur. Die frühere Route „/berufenet/suche
  // ?text=" gibt es seit dem Relaunch der Anwendung nicht mehr — sie liefert
  // im Browser einen 404 (der Server antwortet als Single-Page-App trotzdem
  // mit 200, deshalb fällt das keinem Link-Checker auf). Aktuell ist
  // „/berufenet/ergebnisseite?suchwoerter=". Der Suchbegriff wird auf die
  // Grundform gekürzt: „Gärtner/in" → „Gärtner", „Pferdepfleger/in (§ 66)"
  // → „Pferdepfleger" — sonst findet die Suche den Schrägstrich-Titel nicht.
  function berufenetUrl(titel) {
    var begriff = String(titel || "").split("/")[0].replace(/\s*\(.*$/, "").trim();
    return "https://web.arbeitsagentur.de/berufenet/ergebnisseite?suchwoerter=" + encodeURIComponent(begriff);
  }

  // Ausbildungsbetriebe-Datenbank des Landes: mit Berufscode vorgefiltert,
  // ohne Code der allgemeine Einstieg (Berufe ohne eigenen Datenbankeintrag).
  function betriebeUrl(code) {
    var basis = window.BETRIEBE_DB || "https://lel.lgl-bw.de/azubi/index.xhtml";
    return code ? basis + "?beruf=" + encodeURIComponent(code) : basis;
  }

  function viewBerufe(params) {
    var B = window.BERUFE;
    if (!B) return platzhalter("Grüne Berufe", "Berufe-Modul nicht geladen.");
    var h = "<h1>Die grünen Berufe</h1>" +
      '<p class="bw-unterzeile">Alle Ausbildungsberufe der zuständigen Stelle in Baden-Württemberg — mit Fachrichtungen, Verordnungen und Ansprechseiten</p>';

    if (params.b) {
      var b = berufVon(params.b);
      if (b) {
        h += '<section class="bw-card beruf-detail" id="beruf-detail" tabindex="-1">' +
          "<h2>" + esc(b.titel) + "</h2>" +
          '<p class="bw-klein"><span class="etikett">' + esc(b.dauer) + "</span> " +
          '<span class="etikett etikett--recht">' + esc(b.verordnung) + "</span>" +
          (b.paragraf66 ? ' <span class="etikett etikett--eigen">§ 66 BBiG</span>' : "") + "</p>" +
          "<p>" + esc(b.kurz) + "</p>";
        // Fachrichtungen: wo die Ausbildungsbetriebe-Datenbank einen eigenen
        // Code führt, wird der Chip zum Direktlink in die gefilterte Liste.
        if ((b.fachrichtungen || []).length) {
          var codes = b.betriebeCodes || {};
          h += "<p><strong>Fachrichtungen:</strong>" +
            (Object.keys(codes).length ? ' <span class="bw-klein bw-leise">(Klick zeigt die Ausbildungsbetriebe im Land)</span>' : "") +
            "</p><ul class=\"chipzeile\">" +
            b.fachrichtungen.map(function (f) {
              if (!codes[f]) return '<li><span class="chip">' + esc(f) + "</span></li>";
              return '<li><a class="chip" href="' + esc(betriebeUrl(codes[f])) + '" target="_blank" rel="noopener" ' +
                'title="Ausbildungsbetriebe ' + esc(b.titel) + " — " + esc(f) + ' in Baden-Württemberg">' +
                esc(f) + ' <span aria-hidden="true">↗</span></a></li>';
            }).join("") + "</ul>";
          // Fachrichtungen, die die Datenbank kennt, die Berufsliste aber
          // nicht einzeln führt (Sammeltext beim Fachwerker, Reitweisen beim
          // Pferdewirt) — als eigene, gleich aussehende Zeile.
          var offen = Object.keys(codes).filter(function (fr) { return b.fachrichtungen.indexOf(fr) < 0; });
          if (offen.length) {
            h += "<p><strong>Ausbildungsbetriebe nach Fachrichtung:</strong></p><ul class=\"chipzeile\">" +
              offen.map(function (fr) {
                return '<li><a class="chip" href="' + esc(betriebeUrl(codes[fr])) + '" target="_blank" rel="noopener" ' +
                  'title="Ausbildungsbetriebe ' + esc(b.titel) + " — " + esc(fr) + ' in Baden-Württemberg">' +
                  esc(fr) + ' <span aria-hidden="true">↗</span></a></li>';
              }).join("") + "</ul>";
          }
        }
        // Verordnungs-Ziel: verifizierter Direktlink, lokales PDF (Gärtner)
        // oder die Regelungs-Übersicht des Bildungsservers Agrar.
        var verordnungZiel = b.verordnungUrl ||
          (b.id === "gaertner" ? "formulare/gesetze/gaertnausbv.pdf" :
           // GBFWVO: Direkteinstieg über die juris-Kurzbezeichnung — die
           // Portal-Startseite zeigte die Verordnung nicht.
           b.id === "gartenbaufachwerker" ? "https://www.landesrecht-bw.de/jportal/?quelle=jlink&query=FWerkGartAusbV+BW&psml=bsbawueprod.psml&max=true" :
           "https://www.bildungsserveragrar.de/bildungswege/ausbildung/rechtliche-regelungen-fuer-die-ausbildung/");
        var verordnungLokal = verordnungZiel.indexOf("http") !== 0;
        h += '<div class="export-aktionen">' +
          '<a class="bw-btn" href="' + esc(b.url) + '" target="_blank" rel="noopener">' + esc(b.quelleTitel) + " ↗</a>" +
          '<a class="bw-btn bw-btn--sekundaer" href="' + esc(verordnungZiel) + '" target="_blank"' + (verordnungLokal ? "" : ' rel="noopener"') + ">Verordnung " + (verordnungLokal ? "(PDF)" : "↗") + "</a>" +
          '<a class="bw-btn bw-btn--sekundaer" href="' + esc(berufenetUrl(b.titel)) + '" target="_blank" rel="noopener">BERUFENET ↗</a>' +
          // Anerkannte Ausbildungsbetriebe im Land — vorgefiltert, wo möglich.
          '<a class="bw-btn bw-btn--sekundaer" href="' + esc(betriebeUrl(b.betriebeCode)) + '" target="_blank" rel="noopener">Ausbildungsbetriebe in BW ↗</a>';
        if (berufsTitelListe().indexOf(b.titel) >= 0) {
          h += '<button class="bw-btn bw-btn--gelb" id="beruf-vorlagen" type="button" data-beruf="' + esc(b.titel) + '">E-Mail-Vorlagen für diesen Beruf</button>';
        }
        if (b.imTool && b.id === "gaertner") h += ' <a class="bw-btn bw-btn--sekundaer" href="#/wissen">Wissensdatenbank öffnen</a>';
        if (b.imTool && b.id === "gartenbaufachwerker") h += ' <a class="bw-btn bw-btn--sekundaer" href="#/wissen?thema=fachwerker">Fachwerker-Themenbereich</a>';
        h += "</div>" +
          '<p class="bw-klein bw-leise">Schnellnachschlag und Rechner (Urlaub, Vergütung, Fristen, Teilzeit) gelten berufsübergreifend für alle grünen Berufe.</p>' +
          "</section>";
      }
    }

    var normale = B.berufe.filter(function (x) { return !x.paragraf66 && !x.sonderweg; });
    var sechsundsechzig = B.berufe.filter(function (x) { return x.paragraf66; });
    var sonder = B.berufe.filter(function (x) { return x.sonderweg; });
    h += "<h2>Ausbildungsberufe nach BBiG</h2><ul class=\"karten\">" + normale.map(berufKarte).join("") + "</ul>";
    h += "<h2>§ 66-Ausbildungen (Menschen mit Behinderung)</h2><ul class=\"karten\">" + sechsundsechzig.map(berufKarte).join("") + "</ul>";
    if (sonder.length) h += "<h2>Verwandte Qualifikationen</h2><ul class=\"karten\">" + sonder.map(berufKarte).join("") + "</ul>";
    h += '<p class="stand-hinweis">' + esc(B.hinweis) + " Stand der Erhebung: " + esc(B.stand) + ".</p>";
    return h;
  }

  function berufeVerhalten(root, params) {
    if (params.b) {
      var d = $("#beruf-detail", root);
      if (d) setTimeout(function () { d.scrollIntoView({ block: "start" }); d.focus({ preventScroll: true }); }, 0);
      var b = berufVon(params.b);
      if (b) zuletztMerken("#/berufe?b=" + b.id, b.titel, "Beruf");
      // Automatik: Beruf in die Vorlagen übernehmen — Fachrichtung wird
      // verworfen, wenn sie zum neuen Beruf nicht passt.
      var knopf = $("#beruf-vorlagen", root);
      if (knopf) {
        knopf.addEventListener("click", function () {
          var werte = werteLesen();
          var titel = knopf.getAttribute("data-beruf");
          werte.BERUF = titel;
          if (fachrichtungenFuerBeruf(titel).indexOf(werte.FACHRICHTUNG) < 0) delete werte.FACHRICHTUNG;
          werteSchreiben(werte);
          location.hash = "#/vorlagen";
        });
      }
    }
  }

  /* ---------------- Ansicht: Glossar ------------------------------- */
  var GINDEX = [];
  (function bauenGlossar() {
    var G = window.GLOSSAR;
    if (!G) return;
    G.begriffe.forEach(function (b) {
      GINDEX.push({
        begriff: b,
        felder: [
          [norm(b.b), 5],
          [norm((b.stichworte || []).join(" ")), 4],
          [norm(b.k), 1.5]
        ]
      });
    });
  })();

  function suchenGlossar(q, limit) {
    var tokens = norm(q).split(" ").filter(function (t) { return t && !STOP[t]; });
    if (!tokens.length) return [];
    var treffer = [];
    GINDEX.forEach(function (rec) {
      var summe = 0;
      for (var t = 0; t < tokens.length; t++) {
        var alts = tokenAlternativen(tokens[t]);
        var best = 0;
        for (var f = 0; f < rec.felder.length; f++) {
          for (var x = 0; x < alts.length; x++) {
            var sc = tokenScore(alts[x], rec.felder[f][0]);
            if (sc) best = Math.max(best, sc * rec.felder[f][1] * (x ? 0.8 : 1));
          }
        }
        if (!best) { summe = 0; break; }
        summe += best;
      }
      if (summe > 0) treffer.push({ begriff: rec.begriff, score: summe });
    });
    treffer.sort(function (a, b) { return b.score - a.score; });
    return treffer.slice(0, limit || 2).map(function (t) { return t.begriff; });
  }

  function viewGlossar() {
    var G = window.GLOSSAR;
    if (!G) return platzhalter("Glossar", "Glossar-Modul nicht geladen.");
    var h = "<h1>Glossar</h1>" +
      '<p class="bw-unterzeile">' + G.begriffe.length + " Fachbegriffe der Ausbildung — kurz erklärt, mit Verweisen in die Wissensbasis</p>";
    h += '<div class="bw-search" style="max-width:34rem"><label for="gq" class="bw-skip-link">Begriffe filtern</label>' +
      '<input id="gq" type="search" placeholder="Begriff filtern … (tipptolerant)" aria-label="Begriffe filtern">' +
      '<button type="button" aria-label="Suchen">' + ICON.suche + "</button></div>";
    h += '<div id="glossar-liste"></div>';
    h += '<p class="stand-hinweis">Stand: ' + esc(G.stand) + ".</p>";
    return h;
  }

  function glossarListe(filterQ) {
    var G = window.GLOSSAR;
    var begriffe = G.begriffe.slice().sort(function (a, b) { return a.b.localeCompare(b.b, "de"); });
    if (filterQ) {
      var tokens = norm(filterQ).split(" ").filter(Boolean);
      begriffe = begriffe.filter(function (b) {
        var hay = norm(b.b + " " + (b.stichworte || []).join(" ") + " " + b.k);
        return tokens.every(function (tok) {
          return tokenAlternativen(tok).some(function (al) { return tokenScore(al, hay) > 0; });
        });
      });
    }
    if (!begriffe.length) return '<p class="leer">Kein Begriff passt zum Filter.</p>';
    var h = "", buchstabe = "";
    begriffe.forEach(function (b) {
      var anfang = b.b.charAt(0).toUpperCase();
      if (/\d/.test(anfang)) anfang = "0–9";
      if (anfang !== buchstabe) {
        if (buchstabe) h += "</dl>";
        buchstabe = anfang;
        h += '<h2 class="glossar-buchstabe">' + esc(buchstabe) + '</h2><dl class="glossar">';
      }
      var chips = "";
      (b.artikel || []).forEach(function (id) {
        var a = artikelVon(id);
        if (a) chips += '<a class="chip chip--frage" href="#/artikel/' + esc(id) + '">' + esc(a.titel) + "</a>";
      });
      if (b.quelle && window.QUELLEN) {
        var e = null;
        window.QUELLEN.eintraege.forEach(function (x) { if (x.id === b.quelle) e = x; });
        if (e) {
          var z = quelleZiel(e);
          chips += '<a class="chip" href="' + esc(z.href) + '"' + (z.download ? ' download="' + esc(z.download) + '"' : ' target="_blank" rel="noopener"') + ">" + esc(e.titel) + (z.extern ? " ↗" : "") + "</a>";
        }
      }
      h += '<dt id="g-' + esc(b.id) + '" tabindex="-1">' + esc(b.b) + "</dt>" +
        "<dd>" + fmtInline(b.k) + (chips ? '<span class="chipzeile-frei">' + chips + "</span>" : "") + "</dd>";
    });
    h += "</dl>";
    return h;
  }

  function glossarVerhalten(root, params) {
    var eingabe = $("#gq", root), ziel = $("#glossar-liste", root);
    function zeigen() { mitUebergang(zeigenJetzt); }
    function zeigenJetzt() { ziel.innerHTML = glossarListe(eingabe.value.trim()); }
    eingabe.addEventListener("input", zeigen);
    zeigenJetzt();
    if (params.b) {
      var dt = $("#g-" + params.b, root);
      if (dt) {
        dt.classList.add("glossar-ziel");
        setTimeout(function () { dt.scrollIntoView({ block: "center" }); dt.focus({ preventScroll: true }); }, 0);
      }
    }
  }

  /* ---------------- Ansicht: Eigene Inhalte ------------------------ */
  function eigeneNeuId(prefix) {
    return prefix + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }
  function dateiGroesse(n) {
    if (typeof n !== "number") return "";
    if (n < 1024) return n + " B";
    if (n < 1048576) return Math.round(n / 1024) + " KB";
    return (n / 1048576).toLocaleString("de-DE", { maximumFractionDigits: 1 }) + " MB";
  }
  function heuteDe() { return new Date().toLocaleDateString("de-DE"); }

  function viewEigene() {
    if (!window.LokalDB) return platzhalter("Eigene Inhalte", "Die lokale Datenbank ist in diesem Browser nicht verfügbar.");
    var h = "<h1>Eigene Inhalte</h1>" +
      '<p class="bw-unterzeile">Eigene Artikel, Dokumente und Verträge — direkt im Tool angelegt, gespeichert nur auf diesem Gerät</p>';
    h += '<div class="bw-hinweis"><p><strong>Lokal gespeichert:</strong> Eigene Inhalte liegen in der Browser-Datenbank dieser ' +
      "Arbeitsstation und erscheinen automatisch in Suche, Wissensdatenbank und Download-Center. " +
      "Regelmäßig eine Sicherung (JSON) ablegen — zum Beispiel auf dem Netzlaufwerk.</p></div>";

    /* Eigene Artikel */
    h += '<section aria-labelledby="ea-titel">' +
      '<div class="abschnitt-kopf"><h2 id="ea-titel">Eigene Artikel <span class="etikett">' + EIGENE.artikel.length + "</span></h2>" +
      '<button class="bw-btn" id="ea-neu" type="button">Neuen Artikel anlegen</button></div>';
    h += '<form class="bw-card eigene-form" id="ea-form" hidden aria-label="Artikel anlegen oder bearbeiten">' +
      '<h3 id="ea-form-titel">Neuer Artikel</h3>' +
      '<div class="bw-field"><label for="ea-t">Titel *</label><input id="ea-t" required maxlength="160"></div>' +
      '<div class="zeile">' +
      '<div class="bw-field"><label for="ea-thema">Themenbereich</label><select id="ea-thema">' +
      '<option value="eigene">Eigene Artikel</option>' +
      W.themen.map(function (th) { return '<option value="' + th.id + '">' + esc(th.titel) + "</option>"; }).join("") +
      "</select></div>" +
      '<div class="bw-field"><label for="ea-stich">Stichworte (durch Komma getrennt)</label><input id="ea-stich" placeholder="z. B. Tarif, Muster, intern"></div>' +
      "</div>" +
      '<div class="bw-field"><label for="ea-kurz">Kurzbeschreibung</label><input id="ea-kurz" maxlength="240" placeholder="Ein Satz, der in Liste und Suche erscheint"></div>' +
      '<div class="bw-field"><label for="ea-text">Inhalt *</label>' +
      '<textarea id="ea-text" rows="10" required placeholder="Text des Artikels …"></textarea>' +
      '<p class="bw-klein bw-leise">Leerzeilen trennen Absätze · Zeilen mit „- " werden Aufzählungen · **fett** hebt hervor.</p></div>' +
      '<div class="export-aktionen">' +
      '<button class="bw-btn" type="submit">Artikel speichern</button>' +
      '<button class="bw-btn bw-btn--sekundaer" id="ea-abbrechen" type="button">Abbrechen</button>' +
      '<span class="bw-klein bw-leise" id="ea-status" role="status"></span></div></form>';
    if (EIGENE.artikel.length) {
      h += '<ul class="karten" id="ea-liste">' + EIGENE.artikel.map(function (a) {
        var th = themaVon(a.thema);
        return '<li class="karte"><a class="karte__link" href="#/artikel/' + esc(a.id) + '">' +
          '<span class="etikett">' + esc(th ? th.titel : "") + "</span>" +
          "<h3>" + esc(a.titel) + "</h3><p>" + esc(a.kurz) + "</p>" +
          '<span class="meta"><span class="bw-klein bw-leise">Stand ' + esc(a.stand || "") + "</span></span></a>" +
          '<span class="karte__aktionen">' +
          '<button class="chip" data-ea-bearbeiten="' + esc(a.id) + '" type="button">Bearbeiten</button>' +
          '<button class="chip" data-ea-loeschen="' + esc(a.id) + '" type="button">Löschen</button></span></li>';
      }).join("") + "</ul>";
    } else {
      h += '<p class="leer" id="ea-leer">Noch keine eigenen Artikel — über „Neuen Artikel anlegen" starten.</p>';
    }
    h += "</section>";

    /* Eigene Dokumente */
    h += '<section aria-labelledby="ed-titel">' +
      '<div class="abschnitt-kopf"><h2 id="ed-titel">Eigene Dokumente <span class="etikett">' + EIGENE.dokumente.length + "</span></h2>" +
      '<button class="bw-btn" id="ed-neu" type="button">Dokument hinzufügen</button></div>';
    h += '<form class="bw-card eigene-form" id="ed-form" hidden aria-label="Dokument hinzufügen oder bearbeiten">' +
      '<h3 id="ed-form-titel">Dokument hinzufügen</h3>' +
      '<div class="bw-field"><label for="ed-datei">Datei (PDF, Word, Bild … — max. 12 MB)</label><input id="ed-datei" type="file"></div>' +
      '<div class="zeile">' +
      '<div class="bw-field"><label for="ed-t">Titel *</label><input id="ed-t" required maxlength="160"></div>' +
      '<div class="bw-field"><label for="ed-stich">Stichworte (durch Komma getrennt)</label><input id="ed-stich" placeholder="z. B. Vertrag, Muster, 2026"></div>' +
      "</div>" +
      '<div class="bw-field"><label for="ed-beschreibung">Beschreibung</label><input id="ed-beschreibung" maxlength="240" placeholder="Wofür wird das Dokument verwendet?"></div>' +
      '<div class="export-aktionen">' +
      '<button class="bw-btn" type="submit">Dokument speichern</button>' +
      '<button class="bw-btn bw-btn--sekundaer" id="ed-abbrechen" type="button">Abbrechen</button>' +
      '<span class="bw-klein bw-leise" id="ed-status" role="status"></span></div></form>';
    if (EIGENE.dokumente.length) {
      h += '<ul class="dok-liste" id="ed-liste">' + EIGENE.dokumente.map(function (d) {
        var z = quelleZiel(d);
        return '<li><span class="dok-info"><a href="' + esc(z.href) + '" download="' + esc(z.download || "") + '">' + esc(d.titel) + "</a>" +
          '<span class="bw-klein bw-leise">' + esc(d.dateiName || "") + (d.groesse ? " · " + dateiGroesse(d.groesse) : "") +
          (d.stand ? " · Stand " + esc(d.stand) : "") + (d.beschreibung ? " — " + esc(d.beschreibung) : "") + "</span></span>" +
          '<span class="dok-aktionen">' +
          '<a class="chip" href="' + esc(z.href) + '" download="' + esc(z.download || "") + '">Herunterladen</a>' +
          '<button class="chip" data-ed-bearbeiten="' + esc(d.id) + '" type="button">Bearbeiten</button>' +
          '<button class="chip" data-ed-loeschen="' + esc(d.id) + '" type="button">Löschen</button></span></li>';
      }).join("") + "</ul>";
    } else {
      h += '<p class="leer" id="ed-leer">Noch keine eigenen Dokumente — über „Dokument hinzufügen" hochladen.</p>';
    }
    h += "</section>";

    /* Sicherung */
    h += '<section aria-labelledby="sich-titel"><h2 id="sich-titel">Sicherung</h2><div class="bw-card">' +
      "<p>Den kompletten lokalen Arbeitsstand als eine JSON-Datei sichern oder wiederherstellen: eigene Artikel und Dokumente, " +
      "Aktenvermerke, Artikel-Notizen, Checklisten-Stände sowie Merkliste und gemerkte Vorlagen-Eingaben. " +
      "Beim Einlesen werden Einträge mit gleicher Kennung überschrieben, alle übrigen bleiben erhalten — ideal für Netzlaufwerk-Ablage und Gerätewechsel.</p>" +
      '<div class="export-aktionen">' +
      '<button class="bw-btn bw-btn--sekundaer" id="sich-export" type="button">Sicherung herunterladen (JSON)</button>' +
      '<label class="bw-btn bw-btn--sekundaer" for="sich-import">Sicherung einlesen<input id="sich-import" type="file" accept=".json,application/json" hidden></label>' +
      '<span class="bw-klein bw-leise" id="sich-status" role="status"></span></div></div></section>';
    return h;
  }

  function eigeneVerhalten(root, params) {
    if (!window.LokalDB) return;
    var eaForm = $("#ea-form", root), edForm = $("#ed-form", root);
    var eaStatus = $("#ea-status", root), edStatus = $("#ed-status", root), sichStatus = $("#sich-status", root);

    function neuLaden(meldung, statusFeld) {
      return eigeneLaden().then(function () {
        return rendern();
      }).then(function () {
        if (meldung && statusFeld) {
          var f = $(statusFeld);
          if (f) f.textContent = meldung;
        }
      });
    }

    /* ---- Artikel ---- */
    function eaOeffnen(a) {
      eaForm.hidden = false;
      eaForm.setAttribute("data-id", a ? a.id : "");
      $("#ea-form-titel", root).textContent = a ? "Artikel bearbeiten" : "Neuer Artikel";
      $("#ea-t", root).value = a ? a.titel : "";
      $("#ea-thema", root).value = a ? a.thema : "eigene";
      $("#ea-stich", root).value = a ? (a.stichworte || []).join(", ") : "";
      $("#ea-kurz", root).value = a ? a.kurz : "";
      $("#ea-text", root).value = a ? ((a.abschnitte || []).map(function (x) { return x.text; }).join("\n\n")) : "";
      eaStatus.textContent = "";
      $("#ea-t", root).focus();
      eaForm.scrollIntoView({ block: "nearest" });
    }
    $("#ea-neu", root).addEventListener("click", function () { eaOeffnen(null); });
    $("#ea-abbrechen", root).addEventListener("click", function () { eaForm.hidden = true; });
    eaForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var titel = $("#ea-t", root).value.trim();
      var text = $("#ea-text", root).value.trim();
      if (!titel || !text) { eaStatus.textContent = "Titel und Inhalt ausfüllen."; return; }
      var kurz = $("#ea-kurz", root).value.trim() || (text.replace(/\s+/g, " ").slice(0, 160) + (text.length > 160 ? " …" : ""));
      var vorhandeneId = eaForm.getAttribute("data-id");
      var alt = vorhandeneId ? artikelVon(vorhandeneId) : null;
      var a = {
        id: vorhandeneId || eigeneNeuId("ea"), eigen: true,
        thema: $("#ea-thema", root).value, titel: titel, kurz: kurz,
        stichworte: $("#ea-stich", root).value.split(",").map(function (s) { return s.trim(); }).filter(Boolean),
        abschnitte: [{ t: "Inhalt", d: 1, text: text }],
        stand: heuteDe(), angelegt: alt ? alt.angelegt : Date.now(), geaendert: Date.now()
      };
      eaStatus.textContent = "Speichern …";
      window.LokalDB.speichern("eigeneArtikel", a).then(function () {
        neuLaden("Artikel gespeichert.", "#ea-status");
      }, function (fehler) { eaStatus.textContent = String(fehler && fehler.message || "Speichern fehlgeschlagen."); });
    });
    root.querySelectorAll("[data-ea-bearbeiten]").forEach(function (b) {
      b.addEventListener("click", function () { eaOeffnen(artikelVon(b.getAttribute("data-ea-bearbeiten"))); });
    });
    root.querySelectorAll("[data-ea-loeschen]").forEach(function (b) {
      b.addEventListener("click", function () {
        var a = artikelVon(b.getAttribute("data-ea-loeschen"));
        if (!a || !window.confirm('Artikel „' + a.titel + '" endgültig löschen?')) return;
        window.LokalDB.loeschen("eigeneArtikel", a.id).then(function () { neuLaden("Artikel gelöscht.", "#ea-status"); });
      });
    });
    if (params.artikel) {
      var vorwahl = artikelVon(params.artikel);
      if (vorwahl && vorwahl.eigen) eaOeffnen(vorwahl);
    }
    if (params.neu === "artikel") eaOeffnen(null);

    /* ---- Dokumente ---- */
    function dokumentVon(id) {
      for (var i = 0; i < EIGENE.dokumente.length; i++) if (EIGENE.dokumente[i].id === id) return EIGENE.dokumente[i];
      return null;
    }
    function edOeffnen(d) {
      edForm.hidden = false;
      edForm.setAttribute("data-id", d ? d.id : "");
      $("#ed-form-titel", root).textContent = d ? "Dokument bearbeiten" : "Dokument hinzufügen";
      $("#ed-datei", root).value = "";
      $("#ed-t", root).value = d ? d.titel : "";
      $("#ed-stich", root).value = d ? (d.stichworte || []).join(", ") : "";
      $("#ed-beschreibung", root).value = d ? (d.beschreibung || "") : "";
      edStatus.textContent = d ? "Ohne neue Datei bleibt die vorhandene Datei erhalten." : "";
      edForm.scrollIntoView({ block: "nearest" });
      $("#ed-datei", root).focus();
    }
    $("#ed-neu", root).addEventListener("click", function () { edOeffnen(null); });
    $("#ed-abbrechen", root).addEventListener("click", function () { edForm.hidden = true; });
    $("#ed-datei", root).addEventListener("change", function () {
      var f = this.files && this.files[0];
      if (f && !$("#ed-t", root).value.trim()) {
        $("#ed-t", root).value = f.name.replace(/\.[a-z0-9]+$/i, "").replace(/[-_]+/g, " ");
      }
    });
    edForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var vorhandeneId = edForm.getAttribute("data-id");
      var alt = vorhandeneId ? dokumentVon(vorhandeneId) : null;
      var titel = $("#ed-t", root).value.trim();
      var datei = $("#ed-datei", root).files && $("#ed-datei", root).files[0];
      if (!titel) { edStatus.textContent = "Titel ausfüllen."; return; }
      if (!datei && !alt) { edStatus.textContent = "Datei auswählen."; return; }
      if (datei && datei.size > 12 * 1048576) {
        edStatus.textContent = "Datei ist größer als 12 MB — bitte verkleinern (z. B. PDF komprimieren)."; return;
      }
      function speichern(dataUrl, dateiName, groesse) {
        var d = {
          id: vorhandeneId || eigeneNeuId("ed"), eigen: true, typ: "eigen",
          titel: titel, herausgeber: "Eigene Ablage", stand: heuteDe(),
          beschreibung: $("#ed-beschreibung", root).value.trim(),
          stichworte: $("#ed-stich", root).value.split(",").map(function (s) { return s.trim(); }).filter(Boolean),
          dataUrl: dataUrl, dateiName: dateiName, groesse: groesse,
          datei: null, url: "", angelegt: alt ? alt.angelegt : Date.now(), geaendert: Date.now()
        };
        window.LokalDB.speichern("eigeneDokumente", d).then(function () {
          neuLaden("Dokument gespeichert.", "#ed-status");
        }, function (fehler) { edStatus.textContent = String(fehler && fehler.message || "Speichern fehlgeschlagen."); });
      }
      if (datei) {
        edStatus.textContent = "Datei wird gelesen …";
        var leser = new FileReader();
        leser.onload = function () { speichern(String(leser.result), datei.name, datei.size); };
        leser.onerror = function () { edStatus.textContent = "Datei konnte nicht gelesen werden."; };
        leser.readAsDataURL(datei);
      } else {
        speichern(alt.dataUrl, alt.dateiName, alt.groesse);
      }
    });
    root.querySelectorAll("[data-ed-bearbeiten]").forEach(function (b) {
      b.addEventListener("click", function () { edOeffnen(dokumentVon(b.getAttribute("data-ed-bearbeiten"))); });
    });
    root.querySelectorAll("[data-ed-loeschen]").forEach(function (b) {
      b.addEventListener("click", function () {
        var d = dokumentVon(b.getAttribute("data-ed-loeschen"));
        if (!d || !window.confirm('Dokument „' + d.titel + '" endgültig löschen?')) return;
        window.LokalDB.loeschen("eigeneDokumente", d.id).then(function () { neuLaden("Dokument gelöscht.", "#ed-status"); });
      });
    });
    if (params.neu === "dokument") edOeffnen(null);

    /* ---- Sicherung (Format Version 2: kompletter Arbeitsstand) ----
       Version 1 (nur Artikel + Dokumente) wird beim Einlesen weiter
       akzeptiert. Formatkennung nie umbenennen (Bestandssicherungen). */
    var SICHER_KEYS = ["aw.merkliste", "aw.zuletzt", "aw.vorlagenwerte", "aw.vorlagenhistorie", "aw.detail", "aw.rolle"];
    $("#sich-export", root).addEventListener("click", function () {
      Promise.all([
        window.LokalDB.alle("vermerke").catch(function () { return []; }),
        window.LokalDB.alle("notizen").catch(function () { return []; }),
        window.LokalDB.alle("checklisten").catch(function () { return []; })
      ]).then(function (extra) {
        var einstellungen = {};
        SICHER_KEYS.forEach(function (k) {
          try { var v = localStorage.getItem(k); if (v !== null) einstellungen[k] = v; } catch (e) {}
        });
        var daten = {
          format: "azubi-wissen-sicherung", version: 2, erstellt: new Date().toISOString(),
          artikel: EIGENE.artikel, dokumente: EIGENE.dokumente,
          vermerke: extra[0], notizen: extra[1], checklisten: extra[2],
          einstellungen: einstellungen
        };
        var blob = new Blob([JSON.stringify(daten, null, 2)], { type: "application/json" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "azubi-wissen-sicherung-" + new Date().toISOString().slice(0, 10) + ".json";
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        sichStatus.textContent = "Komplettsicherung heruntergeladen (" + EIGENE.artikel.length + " Artikel, " +
          EIGENE.dokumente.length + " Dokumente, " + extra[0].length + " Vermerke, " + extra[1].length +
          " Notizen, " + extra[2].length + " Checklisten-Stände, Merkliste & Vorlagenwerte).";
      }, function () { sichStatus.textContent = "Sicherung fehlgeschlagen — lokale Datenbank nicht erreichbar."; });
    });
    $("#sich-import", root).addEventListener("change", function () {
      var f = this.files && this.files[0];
      if (!f) return;
      var leser = new FileReader();
      leser.onload = function () {
        var daten;
        try { daten = JSON.parse(String(leser.result)); } catch (e) { sichStatus.textContent = "Datei ist kein gültiges JSON."; return; }
        if (!daten || daten.format !== "azubi-wissen-sicherung" || !Array.isArray(daten.artikel) || !Array.isArray(daten.dokumente)) {
          sichStatus.textContent = "Datei ist keine Sicherung dieses Tools."; return;
        }
        sichStatus.textContent = "Sicherung wird eingelesen …";
        var schreibvorgaenge = [];
        daten.artikel.forEach(function (a) {
          if (a && a.id && a.titel) { a.eigen = true; schreibvorgaenge.push(window.LokalDB.speichern("eigeneArtikel", a)); }
        });
        daten.dokumente.forEach(function (d) {
          if (d && d.id && d.titel) { d.eigen = true; d.typ = "eigen"; schreibvorgaenge.push(window.LokalDB.speichern("eigeneDokumente", d)); }
        });
        var extraZahl = 0;
        [["vermerke", daten.vermerke], ["notizen", daten.notizen], ["checklisten", daten.checklisten]].forEach(function (paar) {
          (Array.isArray(paar[1]) ? paar[1] : []).forEach(function (e) {
            if (e && e.id !== undefined) { extraZahl++; schreibvorgaenge.push(window.LokalDB.speichern(paar[0], e)); }
          });
        });
        var einstellungsZahl = 0;
        if (daten.einstellungen && typeof daten.einstellungen === "object") {
          SICHER_KEYS.forEach(function (k) {
            if (typeof daten.einstellungen[k] === "string") {
              try { localStorage.setItem(k, daten.einstellungen[k]); einstellungsZahl++; } catch (e) {}
            }
          });
        }
        Promise.all(schreibvorgaenge).then(function () {
          neuLaden(daten.artikel.length + " Artikel, " + daten.dokumente.length + " Dokumente" +
            (extraZahl ? ", " + extraZahl + " Vermerke/Notizen/Checklisten-Stände" : "") +
            (einstellungsZahl ? " und Einstellungen (Merkliste, Vorlagenwerte)" : "") + " eingelesen.", "#sich-status");
        }, function (fehler) { sichStatus.textContent = String(fehler && fehler.message || "Einlesen fehlgeschlagen."); });
      };
      leser.readAsText(f);
    });
  }

  /* ---------------- Start ------------------------------------------ */
  function init() {
    document.querySelectorAll("[data-palette]").forEach(function (b) {
      b.addEventListener("click", function () { paletteOeffnen(); });
    });
    window.addEventListener("hashchange", rendern);
    // Sofort rendern — die Startseite darf nie auf die lokale Datenbank
    // warten (eine langsame/blockierte IndexedDB ließ sonst die Seite leer).
    rendern();
    // Eigene Inhalte danach nachladen; nur neu rendern, wenn es welche gibt.
    eigeneLaden().then(function () {
      if (EIGENE.artikel.length || EIGENE.dokumente.length) rendern();
    }, function () { /* ohne lokale Datenbank läuft das Tool trotzdem */ });
  }
  // Erst rendern, wenn alle Modul-Skripte (Assistent, Export) geladen sind.
  // Online-Fassung mit Zugangsschutz: zugang.js führt die entschlüsselten
  // Skripte nacheinander aus und meldet danach „zugang:bereit“.
  if (window.ZUGANG && window.ZUGANG.laedt) window.addEventListener("zugang:bereit", init, { once: true });
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  // Öffentliche Mini-API für Assistent/Export
  window.AzubiApp = {
    suchen: suchen, fmt: fmt, fmtInline: fmtInline, esc: esc,
    norm: norm, tokenAlternativen: tokenAlternativen, tokenScore: tokenScore, stoppwoerter: STOP,
    artikelVon: artikelVon, themaVon: themaVon, quelleZiel: quelleZiel,
    gesetzArtikel: function (schl, nr) { return GESETZ_ARTIKEL[schl + ":" + nr] || []; },
    paletteOeffnen: paletteOeffnen, rendern: rendern,
    // Rechenkerne für den Assistenten (K1)
    miavWert: miavWert, urlaubNachAlter: urlaubNachAlter, urlaubsanspruch: urlaubsanspruch,
    urlaubRegelFuer: urlaubRegelFuer, volleMonateImJahr: volleMonateImJahr, URLAUB_REGELN: URLAUB_REGELN,
    teilzeitDauer: teilzeitDauer, probezeitEnde: probezeitEnde, euro: euro,
    miavJahre: function () { return Object.keys(MIAV).map(Number); }
  };
})();
