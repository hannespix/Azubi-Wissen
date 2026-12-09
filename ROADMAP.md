# ROADMAP — Azubi Wissen

> **Tool-Zweck:** „Azubi Wissen" — Wissensdatenbank und
> Arbeitshilfen der Ausbildungsberatung für alle grünen Berufe: Suche,
> Berufe, Nachschlag mit Rechnern, Checklisten, Vorlagen, Downloads,
> Glossar, eigener Assistent, PDF-Export, Aktenvermerke — komplett offline.
> **Zielgruppe/Ablage:** Ausbildungsberatung, Betriebe, Azubis; Nutzerdaten
> nur lokal im Browser (IndexedDB), keine personenbezogenen Daten im Repo.

## Umgesetzt (v1, Juli 2026)

- **M0 Gerüst** — Vorlage, Theme, Logo, CI-Workflows *(PR #1)*
- **M1 Wissensbasis** — 38 Artikel / 9 Themenbereiche / 83 FAQ, 3 Detailstufen,
  Rollenhinweise, Rechtsgrundlagen, Quellenvermerke *(PR #1, #6)*
- **M2 App & Artikelansicht** — Router, Start, Detailgrad-Umschalter,
  Rollen-Tabs, FAQ-Akkordeon *(PR #2)*
- **M3 Suche** — Strg+K-Palette: fuzzy, Synonyme, Stoppwörter, Tastatur *(PR #2, #3)*
- **M4 KI-Assistent (lokal)** — Retrieval + Antwortsynthese mit Quellen,
  Folgefragen, Fallback *(PR #3)*
- **M5 Export & Vermerk** — PDF-Handout je Zielgruppe, Aktenvermerk-Generator *(PR #4)*
- **M6 Lokale Datenbank** — IndexedDB: Entwürfe, Vermerke, Notizen *(PR #4)*
- **M7 Single-File** — `azubi-wissen-offline.html`, Doppelklick-fähig *(PR #5)*
- **M8 Fachwerker-Themenbereich** — Handreichung Netzwerkfassung 1.2 *(PR #6)*

## Umgesetzt (v1.1): Formulare & Quellen

- **Q1 Infrastruktur** — `assets/js/quellen.js`, Ansicht „Formulare & Quellen",
  Suchpalette-Gruppe (u. a. „bav" → BAV-Vordruck), Verknüpfung in Artikeln
- **Q2 RP-Kernformulare** — BAV (ausfüllbar), Hinweise, Infoblatt, Abmeldung,
  Änderung, Praktikanten-/Kooperationsverträge, ÜBA-Anlagen, Vergütungs-/
  Urlaubstabellen (vendored unter `formulare/`, Herkunft in `QUELLEN.md`)
- **Q3 Ausbildungspläne** — je 7 Fachrichtungen Gärtner + Fachwerker
- **Q4 Gesetze** — BBiG, JArbSchG, ArbZG, BUrlG, EntgFG, GärtnAusbV (amtliche
  PDFs), GBFWVO als Landesrecht-Link
- **Q5–Q8 Externe Quellen** — Arbeitsagentur (BAB, Ausbildungsgeld, AsA flex,
  Reha, BERUFENET, berufe.tv, planet-beruf), SVLFG (Unterweisung, Checklisten,
  Betriebsanweisungen), Berichtsheft-Portale, Pflanzenlisten, Berufsschulen —
  als gekennzeichnete Online-Links

> **Fachwerker-Navigator pausiert** (Beschluss 31.07.2026): kein separates
> Desktop-Tool — dieses Tool ist die eine Wissensdatenbank und Hilfssoftware
> für alle Themen der zuständigen Stelle. Der Ordner `navigator/` bleibt als
> Archiv liegen, wird aber nicht weiterentwickelt.

## Ausbaustufe v2: Hilfssoftware für die zuständige Stelle

- **V1 E-Mail-Vorlagen-Center** ✅ — 14 Vorlagen in 3 Kategorien
  (Vertrag & Eintragung, Prüfung, Beratungsalltag): Vertragsunterlagen,
  Vertragsänderung/-verlängerung, Auflösungsvertrag, AP-Anmeldung,
  Externenprüfung (§ 45 Abs. 2 BBiG) mit Literaturliste, Nachteilsausgleich,
  Teilzeitausbildung, Ausbildung mit Kind, Fachwerker-/Gärtner-Interesse u. a.
  Platzhalter ausfüllen → Vorschau → kopieren oder als E-Mail öffnen;
  passende Anhänge und Hintergrund-Artikel verlinkt. *(PR #11)*
- **V2 Download-Center** ✅ — alle Dokumente als aufklappbare Baumstruktur
  nach Thematik (Verträge, Ausbildungspläne, Tabellen, Gesetze, Prüfung,
  Förderung, Arbeitsschutz, Portale) mit Filter. *(PR #11)*
- **V3 Eigene Inhalte** ✅ — eigene Artikel schreiben und Dokumente/Verträge
  hochladen direkt im Tool (`#/eigene`, IndexedDB): erscheinen in
  Wissensdatenbank (Filter „Eigene Artikel"), Suche/Palette, Download-Baum
  („Eigene Dokumente") und PDF-Export; JSON-Sicherung mit Export/Import.
  *(PR #12)*
- **V4 Schnellnachschlag** ✅ — `#/nachschlag` mit kompakten Karten:
  Mindestvergütung (Beginnjahre 2024–2026), Urlaub nach Alter, Probezeit/
  Kündigung/Fristen, Arbeitszeit Jugendliche vs. Erwachsene, Eigenheiten
  der 7 Fachrichtungen (mit Ausbildungsplan-Links); in Suche und Palette
  integriert. *(PR #13)*
- **V5 Feinschliff & UI 2026** ✅ — Liquid-Glass-Design (Header, Suchpalette,
  Hamburger-Menü mit Blur), weiche Elevation/Schatten, haptische Hover-/
  Press-Zustände, gestaffelte Einblend-Animationen, flüssige Übergänge über
  die View-Transitions-API (Routen und Filter), „Zuletzt angesehen" auf der
  Startseite, Schnellzugriffe nach oben; `prefers-reduced-motion` schaltet
  alle Bewegungen ab. *(PR #13)*
- **PWA** ✅ — installierbar (Manifest) mit Service Worker: Kern-App wird
  vorgecacht und läuft komplett offline; Formulare/PDFs wandern beim ersten
  Abruf in den Cache; nur eigene Ursprünge, keine externen Requests.
  *(PR #13)*

## Weitere Ausbaustufen

- **M9 Interaktive Checklisten** ✅ — `#/checklisten`: Erstberatung
  Fachwerker (12 Schritte + Stopppunkte der Handreichung), Vertragsprüfung &
  Eintragung, Betriebsbesuch, AP-Anmeldung — abhaken mit Fortschrittsbalken,
  Notiz je Vorgang, Stand lokal gespeichert (IndexedDB v3), Druck/PDF für
  die Akte, in Suche/Palette integriert. *(PR #14)*
- **M11 Glossar & §§-Verlinkung** ✅ — `#/glossar` mit 29 Begriffen
  (A–Z, tipptoleranter Filter, Deep-Links, Verweise auf Artikel/Quellen);
  Normzitate wie „§ 21 Abs. 3 BBiG" werden in Artikeln, FAQ, Rechtsboxen
  und Nachschlagkarten automatisch mit den lokalen Gesetzes-PDFs verlinkt.
  Dazu Mobile-Korrekturen: deckendes Hamburger-Menü (Backdrop-Filter-
  Verschachtelung), Touch-Navigation, Suchfeld-Überlauf. *(PR #15)*
- **Kontaktverzeichnis** — bewusst zurückgestellt: personenbezogene Daten
  gehören nicht in dieses Repo.

## Perfektionierung (v3) — Auftrag 31.07.2026

> „Überarbeite, verlinke und verbessere alle Inhalte … eigene Reviews
> (inhaltlich, UI, Erweiterungsvorschläge) … PR für PR."

- **R1 Inhalts-Recherche 2** ✅ — 8 neue Quellen: zentrale RP-Seiten
  (Unterlagen für Ausbildende, Anerkennung mit Fristen 20.04./20.09.),
  Eignungsverordnung GartAusbStEignV, KMK-Rahmenlehrplan (vendored),
  BiBB „Ausbildung gestalten", Infodienst/FAQ Landratsamt Karlsruhe,
  Bürgerdienst AP-Anmeldung; Ausbilder-Artikel um Anerkennungsverfahren
  erweitert; neue Baum-Gruppe „Weitere öffentliche Stellen". *(PR #16)*
- **R2 Inhalts-Review & Querverlinkung** ✅ — automatischer Integritäts-
  Durchgang über alle Datenmodule: Querverweise werden zur Laufzeit
  symmetrisiert (38 fehlende Rückverweise geschlossen, gilt automatisch
  für neue Artikel), fünf Artikel ohne Quellen-Anbindung an BBiG/Abmeldung
  angebunden, Typografie-Reste bereinigt, ROADMAP-Kopf aktualisiert;
  Referenzprüfungen Vorlagen/Checklisten/Glossar ohne Befund. *(PR #23)*
- **R3 UI-Review** ✅ — Screenshot-Durchgang aller 11 Ansichten in 390 px
  und 1280 px; behoben: umbrechender Header-Suchknopf, gequetschte
  Desktop-Navigation (nowrap + adaptive Suchknopf-Breite), Fokus-Rahmen
  auf Überschriften nach Routenwechsel, unterstrichene und bei Umbruch
  fragmentierte Chips. *(PR #17)*
- **R4 Rechner-Module** ✅ — vier interaktive Rechner im Schnellnachschlag
  mit Live-Ergebnis (gelbes Ergebnisfeld mit dunkler Kontur, aria-live):
  Urlaubsrechner (Geburtsdatum → Werktage nach JArbSchG/BUrlG +
  Arbeitstage), Vergütungsrechner (Beginnjahr × Ausbildungsjahr →
  Mindestvergütung), Fristenrechner (Probezeit-Ende, spätestes
  Verlängerungsende nach § 21 Abs. 3), Teilzeitrechner (§ 7a mit
  1,5-fach-Kappung); über die Palette findbar („urlaubsrechner" …).
  *(PR #22)*
- **R5 Weitere Module: Fahrplan & Jahreskreis** ✅ — (1) **Ausbildungs-
  fahrplan-Rechner** im Nachschlag: Beginn, Dauer, Probezeit und
  optional Geburtsdatum → chronologische Terminliste (Eintragung,
  Probezeitende, Jugendschutz-Untersuchungsfristen mit
  Entfällt-ab-18-Logik, Zwischenprüfungs-Fenster, Arbeitsuchend-Meldung
  3 Monate vor Ende, Vertragsende) — jede Station mit Artikel-Querlink
  und verlinkter Rechtsgrundlage. (2) **Jahreskreis der Ausbildungs-
  beratung** (Auftrag 31.07.): 12-Monats-SVG-Timeline nach den
  Infografik-Regeln (Grau-Basis, Gelb nur für den aktuellen Monat mit
  Outline, Rauten für Fixtermine 20.04./20.09./31.12./01.01.) mit
  16 wiederkehrenden Stationen in 4 Gruppen — Prüfungswesen (Anmeldung,
  Zwischenprüfungen, Zulassung/Berichtsheftkontrolle, Prüferschulungen,
  Sommer-/Winterprüfung, Freisprechung, Aufgabenausschüsse), Schulen
  (Besuche der Eingangs- und Abschlussklassen, Klassenbildung),
  Verträge & Betriebe, Jahreswechsel (MiAV-Check, Statistik-Stichtag);
  Zeiträume ohne Fixdatum ausdrücklich als Orientierung markiert;
  vollständige barrierefreie Detailliste mit Querlinks. Tests: mini_r5
  (22) + Regressionen (Zähler aktualisiert) grün. *(PR #30)*
- **R6 Notenrechner & Bestehensregeln** ✅ — Auftrag 31.07.: Wie kommen
  die Prüfungsnoten zustande? Neuer Artikel **„Noten & Bestehen: So wird
  die Abschlussprüfung gewertet"** (39. Artikel) mit Rechenweg,
  Beispielrechnung, Ergänzungsprüfungs-Kapitel und
  Fachrichtungs-Hinweis — amtlich belegt aus § 9 Abs. 5–7 GärtnAusbV
  (Systematik in allen 7 Fachrichtungen identisch, § 11 gegengeprüft).
  Neuer **Notenrechner** im Schnellnachschlag: Gewichtungs-Schaubild
  (Praxis 60 % = 5 Aufgaben à 12 %, Fächer 40 % = 4 Fächer à 10 %,
  CI-konform in Grau mit Outline), 9 Notenfelder, live gerechnetes
  Gesamtergebnis mit ✓/✗-Bestehens-Checkliste (beide Blöcke + Gesamt
  ausreichend, keine Sechs, höchstens eine Fünf) und automatischem
  Hinweis auf die mündliche Ergänzungsprüfung (§ 9 Abs. 5: Antrag,
  Fachwahl durch Prüfling, Gewichtung 2:1) samt Beispielrechnung.
  Tests: mini_r6 (19) + alle Regressionen grün. *(PR #31)*
- **R7 Merkliste & Karten-Druck** ✅ — (1) **Merkliste**: Stern an
  jedem Artikel (Aktionszeile) und jeder Nachschlag-Karte; gemerkte
  Inhalte erscheinen als eigene Sektion oben auf der Startseite
  (lokal in `aw.merkliste`, max. 40 Einträge, aria-pressed,
  aktiver Stern gelb mit dunkler Kontur). (2) **„Karte drucken"**
  an jeder Nachschlag-Karte: druckt genau diese Karte als sauberes
  A4-Handout (Jahreskreis, Fahrplan, Notenrechner-Ergebnis …) —
  Formulare und Navigation werden im Druck ausgeblendet, für
  Schulbesuche und Beratungsgespräche. Tests: mini_r7 (14) + alle
  Regressionen grün. *(PR #32)*
- **R8 Komplettsicherung** ✅ — Sicherungsformat Version 2: neben
  eigenen Artikeln/Dokumenten sichert der Export jetzt Aktenvermerke,
  Artikel-Notizen, Checklisten-Stände und die Einstellungen
  (Merkliste, zuletzt angesehen, Vorlagenwerte/-historie, Detailstufe,
  Rolle) in einer JSON-Datei; der Import stellt alles wieder her und
  liest Version-1-Sicherungen weiterhin ein — für Netzlaufwerk-Ablage
  und Gerätewechsel. Tests: mini_r8 (14, inkl. Export→Import in ein
  frisches Browserprofil). *(PR #33)*
- **R9 UI/A11y-Abschlussreview** ✅ — Screenshot-Review mobil (390 px)
  und desktop aller neuen Module mit drei Fixes: (1) verschachtelte
  Links behoben — Querlinks laufen jetzt vor der §§-Verlinkung und
  normVerlinken lässt bestehende <a> aus ([[id|§ 15 BBiG]] erzeugte
  vorher einen leeren Link im Link); (2) 42-px-Überlauf des
  Kartenkopfs auf Mobil beseitigt (min-width: 0 für die Überschrift);
  (3) Fixtermin-Rauten im Jahreskreis werden am Monatsrand nicht mehr
  angeschnitten. Automatische Prüfschleife: kein horizontaler
  Überlauf, keine Elemente ohne Label, keine leeren/verschachtelten
  Links — zusammen mit allen 10 Testsuiten grün (124 Checks).
  *(PR #34)*
- **R10 Doku-Finale** ✅ — README auf den Endstand gebracht: Titel und
  Beschreibung „Ausbildung Grüne Berufe", vollständiger Modulkatalog
  (Berufe, Nachschlag mit 6 Rechnern, Jahreskreis, Vorlagen-Automatik,
  Merkliste, Karten-Druck, Komplettsicherung, PWA) mit aktuellen
  Zahlen (39 Artikel, 101 FAQ, 86 Quellen, 35 Glossarbegriffe,
  18 Berufe, 33 verlinkte Gesetze/Verordnungen) und
  Querverweis-Pflegehinweisen. *(PR #35)*

- **R11 Mobil-Fix große Systemschrift** ✅ — Screenshot-Report
  (01.08.): Die Filterleiste im Download-Center lief auf dem
  Smartphone über den Rand. Ursache: Suchfeld mit width:100 % als
  Flex-Basis drückte den Such-Knopf bei vergrößerter Systemschrift
  aus dem Container; zusätzlich überliefen Karten-Grids mit festen
  rem-Mindestbreiten ab ~130 % Schrift. Fix: .bw-search-Eingabe auf
  flex-basis 0, alle Auto-Fill-Grids auf minmax(min(100 %, X rem)),
  Umbruch-Absicherung für Karten. Messschleife über alle 12 Routen
  bei 390 px/360 px und 130 % Schrift: null Überläufe; alle
  Regressionen grün. *(PR #36)*

- **K1 Assistent 2.0** ✅ — Auftrag 01.08.: „echter" machen ohne
  Halluzinationsrisiko. (1) **Rechnende Antworten**: berechenbare
  Fragen (Urlaub nach Alter, Mindestvergütung nach Beginnjahr/
  Lehrjahr, Teilzeit-Dauer, Probezeitende mit Datum) beantwortet der
  Assistent jetzt mit dem konkreten Wert, verlinkter Rechtsgrundlage
  und Sprung zum Rechner — die Rechenkerne sind mit den Rechner-
  Karten geteilt (app.js exportiert miavWert/urlaubNachAlter/
  teilzeitDauer/probezeitEnde). (2) **Dialoggedächtnis**: kurze
  Folgefragen („und mit 18?") erben das vorige Thema, transparent
  gekennzeichnet. (3) **Zwei-Artikel-Synthese**: liegt der zweitbeste
  Treffer nah am besten, fließen seine passendsten Fakten mit in die
  Antwort. (4) **Begriffs-/Vergleichsfragen** („Unterschied …?")
  antworten aus dem Glossar mit Wortstamm-Abgleich. (5) Intent-
  gewichtete Satzwahl (Zahlen bei Wieviel/Wann, Regelwörter bei
  Darf/Muss). Tests: mini_k1 (16) + Regressionen grün. *(PR #37)*

- **K2 Assistent kennt das Werkzeug & bietet Dokumente an** ✅ —
  Auftrag 01.08.: „die KI soll auch Dokumente anbieten und die
  Module und Bereiche unseres Tools kennen". (1) **Werkzeug-Katalog**
  (beim ersten Zugriff aus den Datenmodulen aufgebaut, neue Inhalte
  erscheinen automatisch): alle 12 Module/Funktionen, Nachschlag-
  Karten & Rechner, E-Mail-Vorlagen, Checklisten, Themenbereiche und
  alle Download-Einträge. (2) **Navigationsfragen** („Wo finde ich
  …?", „Zeig mir …", „Welche Vorlage/Checkliste …?", „Wie sichere
  ich …?") antworten mit direkten Verweisen — Dateien mit Download-
  Attribut, externe Angebote gekennzeichnet; Existenzfragen („Gibt
  es …?") übernehmen den Werkzeugpfad nur, wenn alle Wörter treffen
  und die Wissensdatenbank nicht besser antwortet. (3) **Übersicht**
  („Was kannst du?"/„Hilfe"): Fähigkeiten + alle Bereiche verlinkt.
  (4) **Passende Dokumente** unter jeder Wissensantwort: Vorlagen
  und Checklisten über ihr artikel-Feld, Formulare über die Anhänge
  passender Vorlagen — der Zweitartikel der Synthese zählt mit.
  (5) Fix aus dem Test: Folgefragen-Anreicherung fällt bei null
  Treffern auf die reine Frage zurück (vorher Fallback-Sackgasse
  nach Themenwechsel). Tests: mini_k2 (23) + mini_k1 (16) grün.
  *(PR #38)*

- **Hotfix Stichwort-Nachschlag** ✅ — Live-Fund: „Bav" antwortete
  mit dem „Nein. …" einer zufällig passenden Ja/Nein-FAQ. Reine
  Stichwörter starten jetzt mit Artikel + Definition und gelten
  nicht mehr als Anschlussfrage. *(PR #39)*

- **K3 Bedeutungssuche — lokales Sprachmodell, optional** ✅ —
  zweite Stufe des KI-Ausbaus (gewählte Option „3 + 2").
  (1) **Vendor** `assets/vendor/semantik/`: transformers.js 4.2
  (Browser-Bundle), ONNX-Runtime-WASM (asyncify) und
  multilingual-e5-small **q8** — die 118-MB-ONNX wegen der
  GitHub-100-MB-Grenze in drei Teilen, die der Loader im Browser
  wieder zusammensetzt (env.fetch-Hook + customCache; Blob wird
  memoisiert). Erkenntnisse dokumentiert im Loader: localModelPath
  muss **relativ** sein (absolute URL ⇒ get_file_metadata übergeht
  den Lokal-Zweig und meldet „Tokenizer fehlt"), und nur
  `transformers.min.js` ist selbständig (das web-Bundle erwartet
  einen Bundler). (2) **Index**: tools/semantik_index_bauen.mjs
  bettet 39 Artikel + 101 FAQ mit „passage:"-Präfix ein →
  assets/daten/semantik-index.json (405 KB, dim 384); Neuaufbau
  nur bei Inhaltsänderungen nötig. (3) **Opt-in-UI** im Assistenten:
  „Bedeutungssuche aktivieren" (≈ 150 MB, bleibt lokal), Fortschritt
  in der Statuszeile, nach Erfolg Autostart über aw.semantik;
  Einzeldatei-Version blendet alles aus. Service Worker legt die
  Modelldateien in den dauerhaften Datei-Cache (überstehen
  App-Updates; kein Doppelspeicher, da useBrowserCache aus).
  (4) **Hybrid-Ranking**: Reciprocal Rank Fusion über die
  Artikel-Einträge; semantische NEUE Kandidaten erst ab Schwelle
  0,80 (sonst kippt Rauschen den ehrlichen Fallback); bei kaum
  Stichwort-Substanz führt der semantisch klare Artikel („Chef
  zahlt zu spät" → Vergütung); FAQ-Schützenhilfe: liegt der
  Artikel der Top-FAQ semantisch vor dem Artikel-Top, genügt die
  niedrige Dominanzschwelle („rauswerfen" → Kündigungs-FAQ statt
  Lernpflicht-Streutreffer). Die kurzen FAQ-Passagen selbst bleiben
  aus Fusion/Rettung draußen (dichtes Rauschband 0,83+).
  Tests: mini_k3 (16, inkl. **Zero-Trust-Assertion: kein einziger
  externer Request beim Modellladen und Antworten**), Regressionen
  mini_k1 (16) + mini_k2 (27), Einzeldatei-Smoke grün. *(PR #40)*

- **S1 Bedeutungssuche kennt das Werkzeug** ✅ — Modulkatalog nach
  `assets/js/module.js` ausgelagert (eine Quelle für Assistent UND
  Embedding-Build); semantik_index_bauen.mjs bettet zusätzlich 42
  Werkzeug-Einträge ein (Module, Nachschlag-Karten, Vorlagen,
  Checklisten; Index-Version 2, 182 Einträge, 528 KB). Wirkung mit
  aktiver Bedeutungssuche: Navigationsfragen ohne Stichworttreffer
  werden semantisch gerettet („Unterstützung beim Formulieren einer
  Nachricht an den Betrieb" → konkrete Vorlage, Schwelle 0,82,
  gekennzeichnet); „Passende Dokumente" ergänzt semantisch klar
  passende Vorlagen/Checklisten/Rechner (≥ 0,84, ohne allgemeine
  Module). Messwerte: Anschreiben→berichtsheft-erinnerung 0,876,
  „womit ausrechnen ob bestanden"→Notenrechner 0,871, „Termine übers
  Jahr"→Jahreskreis 0,877. Tests: mini_s1 (17) + alle Regressionen
  (k1 16, k2 27, k3 16), Einzeldatei-Smoke. *(PR #41)*

- **S2 Quellen-Live-Check 08/2026** ✅ — alle 93 externen URLs aus
  quellen.js/berufe.js geprüft (Status + Redirects) und alle lokalen
  Dateipfade verifiziert. Ergebnis: 3 Funde, alle behoben —
  (1) BA-Seite „Ausbildungsgeld" entfernt → Reha-Übersichtsseite
  (führt Ausbildungsgeld inkl. Online-Antrag); (2) planet-beruf.de
  dauerhaft ins BA-Bildungsportal überführt → Eintrag umbenannt
  („Bildungsportal der Arbeitsagentur, früher planet-beruf.de");
  (3) KMK-Rahmenlehrplan-PDF: Dateipfad der KMK umgezogen. MiAV 2027
  geprüft: Bekanntmachung folgt erst im November 2026 (BIBB/BMBF) —
  2026er-Werte bleiben korrekt. Prüfskript: scratchpad
  quellen_check.mjs; Endlauf 93/93 OK. *(PR #42)*

- **S3 Navigator M1.1 — Inhalts-Sync** ✅ — die Markdown-Wissensbasis
  des Fachwerker-Navigators (navigator/knowledge/) auf den Endstand
  des Browsertools synchronisiert: 39 Artikel (neu ap-noten), alle
  D-Serien-Vertiefungen, 76 Synonymgruppen; export-wissen.mjs löst
  die Querlink-Syntax ([[…]]) jetzt in Klartext auf. Verifiziert:
  Inhalts-Validierung, cargo test navigator-core, Vite-Build.
  Details: navigator/docs/ROADMAP.md (M1.1). *(PR #43)*

- **S4 Verwaltungsvorschriften & BIBB-Empfehlungen** ✅ — Auftrag
  01.08.: „zu jedem Thema, wo vorhanden, die Verwaltungsvorschriften
  recherchieren und praktisch verknüpfen". Neue untergesetzliche
  Ebene mit 14 Quellen (Typen vwv/empfehlung), 12 davon als lokale
  PDFs in formulare/vwv/: **Land BW** — VwV Ausbildungsnachweise &
  Berichtshefte (MLR 16.04.2012), VwVBBiL (ÜBA & Prüfungszulassung,
  21.09.2011), VOAPLandw (Prüfungsdurchführung, Landesrecht-Link),
  BBiG-ZuVO (+ RP-Zuständigkeitstabelle), Arbeitsrichtlinien für
  Ausbildungsberater (08.08.1977); **BIBB-Hauptausschuss** — HA 156
  Ausbildungsnachweise (2020), HA 174 Teilzeit (10.12.2025!), HA 129
  Verkürzung/Verlängerung (2021), HA 120 Musterprüfungsordnung
  (07.10.2025!), HA 96 Externenprüfung, HA 136 Rahmenregelung § 66,
  HA 154 ReZA, HA 162 Eignung der Ausbildungsstätten. Einbindung:
  eigene Baumgruppe im Download-Center (Land/BIBB), Etiketten
  „Verwaltungsvorschrift"/„BIBB-Empfehlung", artikel-Verknüpfung →
  sichtbar unter „Formulare & Links zum Thema" der passenden Artikel
  (berichtsheft, abschlusspruefung, ap-noten, teilzeit-verkuerzung,
  fw-*, ausbilder, eintragung, zustaendige-stelle …); Assistent
  beantwortet „Gibt es eine Verwaltungsvorschrift zu …?"/„Welche
  Empfehlung …?" (Nav-Trigger + Art-Filter). Neu: tools/quellen-md.mjs
  generiert den Herkunftsnachweis formulare/QUELLEN.md (48 lokale
  Dateien). Tests: mini_s4 (17) + Regressionen k1/k2, Offline-Check,
  Einzeldatei-Smoke. *(PR #44)*

- **S5 pflanze-bw.de eingebunden** ✅ — Auftrag 01.08.: das
  Pflanzenkenntnis-Werkzeug bei den Pflanzenlisten ergänzen (bisher
  nur die Karlsruher Listen). Neuer Portal-Eintrag (gekennzeichnet
  als privates, nicht-kommerzielles Lernangebot; ohne Konto/Tracking,
  offline nutzbar; 14 Profile, über 2.100 Arten, alle 7 Fachrichtungen
  + Fachwerker; Prüfmodus mit Prüfungsbögen und Notenschema) —
  verknüpft mit Abschluss-/Zwischenprüfung und Fachwerker-Prüfung,
  als Anhang der Prüfungs-Vorlagen (AP-Anmeldung, Externenprüfung),
  Querverweis in der Pflanzenlisten-Beschreibung. Tests: mini_s4
  erweitert (19), Regression k2, Offline-Check. *(PR #45)*

- **S6 App-Icon „Keimling"** ✅ — eigenes Zeichen statt BW-Löwe:
  zwei Kreisbogen-Blätter, Schwarz auf Gelb, maskable; SVG-Master +
  alle PNG-Größen + ICO generiert (icon_render im Scratchpad).
  *(PR #46)*

- **S7 BBiG im Volltext** ✅ — Auftrag 02.08.: das komplette BBiG
  durchsuchbar und in beide Richtungen verknüpft. Bewusst NICHT als
  Wissensartikel (Suchflutung, Pflege), sondern als eigenes
  Gesetzes-Modul: tools/gesetz_import.py parst das amtliche gii-XML
  von gesetze-im-internet.de (gemeinfrei, § 5 UrhG) deterministisch
  nach assets/js/gesetzestexte.js — **121 Paragrafen** mit voller
  Gliederungshierarchie (Teil › Kapitel › Abschnitt › Unterabschnitt),
  nummerierte Aufzählungen als eingerückte Zeilen, Stand automatisch
  aus den Standangaben (aktuell: Neufassung 16.04.2025, zuletzt
  geändert 28.10.2025). Ansichten: #/gesetz/bbig (Übersicht mit
  Teil-Gruppen + Fuzzy-Filter, direkte §-Nummer trifft immer) und
  #/gesetz/bbig-17 (Wortlaut, Gliederungspfad, ‹/›-Nachbarn,
  Merkliste, amtliche Einzelnorm + Gesamt-PDF). **Verlinkung in beide
  Richtungen:** jedes §-BBiG-Zitat im ganzen Werkzeug (Fakten, FAQ,
  Rechtsgrundlagen-Boxen, Vorlagen, Checklisten, Glossar) springt
  jetzt intern auf die Norm statt aufs PDF (normVerlinken-Zweig);
  Rückrichtung über GESETZ_ARTIKEL (aus den kuratierten
  recht[]-Feldern, inkl. §§-Bereichs-Expansion) → „Behandelt in
  diesen Artikeln" auf jeder Paragrafenseite. Globale Suche:
  eigene Palette-Gruppe „Gesetzestexte" (UND-fuzzy über Nr, Titel,
  Wortlaut). Assistent: „Was steht in § 17 BBiG?" — auch
  absatzgenau („§ 22 Abs. 2 BBiG") — zitiert den Wortlaut (max.
  900 Zeichen) mit Volltext- und Artikel-Verweisen; Modul-Eintrag
  „BBiG im Volltext" in module.js (Werkzeug-Navigation + Semantik-
  Index 183). Dauerpflege: nach Gesetzesänderung
  `python3 tools/gesetz_import.py` erneut ausführen. Tests: mini_s7
  (21) + Regressionen k1/k2/s4/k3, Offline-Check, Einzeldatei-Smoke
  (Volltext funktioniert auch per Doppelklick). *(PR #47)*

- **S8 Menü-Einstieg Gesetze** ✅ — Nav-Punkt „Gesetze" + Startkarte;
  Aktiv-Marker berücksichtigt Unterrouten. *(PR #48)*

- **S9 Neun Gesetze im Volltext** ✅ — Auftrag 02.08.: weitere für
  Azubis wichtige Gesetze einpflegen. Importer-WERKE-Liste erweitert
  um JArbSchG (68 §§), BUrlG (17), ArbZG (27), ArbSchG (29), EntgFG
  (15), KSchG (28), TzBfG (24), AEVO (9) — zusammen mit dem BBiG
  **338 Paragrafen / 450 KB**, alle amtlich aktuell (ArbSchG Stand
  22.12.2025, EntgFG 12.05.2026). Neue Werkübersicht #/gesetz
  (Menüziel), alles generisch: normVerlinken über die
  GESETZ_VOLLTEXT-Map (EFZG→EntgFG-Alias; Werknamen-Kollision
  JArbSchG/ArbSchG über Wortgrenzen + längste zuerst gelöst),
  Rückverweis-Index je Werk (werk:nr), Palette und Assistent-
  Paragrafnachschlag für alle Werke („Was steht in § 19 JArbSchG?",
  „§ 3 BUrlG"). BGB/SGB bleiben bewusst PDF (Umfang, Randbezug).
  Tests: mini_s7 auf 31 Checks erweitert (inkl. Kollisionscheck:
  kein JArbSchG-Zitat zeigt auf ArbSchG), Regressionen k1/k2/
  smoke_start, Offline-Check, Einzeldatei. *(PR #49)*

- **S10 VwV-Ebene auf der Gesetze-Seite** ✅ — Auftrag 02.08.: die
  Verwaltungsvorschriften bei den Gesetzen unterbringen. #/gesetz
  führt unter den Werkkarten alle 14 VwV/BIBB-Empfehlungen als
  beschriftete Listen (Land BW / BIBB-Hauptausschuss) mit
  Hierarchie-Hinweis auf. *(PR #50)*

- **S11 Zentrale VwVs auf Augenhöhe** ✅ — Auftrag 02.08.: die
  wichtigsten VwVs gleichrangig zu den Gesetzen zeigen („logische
  Durchgängigkeit, konsequente intuitive Bedienung — immer daran
  denken!"). Seite heißt jetzt **„Gesetze & Vorschriften"**
  (Startkarte, Dokumenttitel und Krümelpfade einheitlich); sechs
  zentrale Einträge als gleichrangige Karten im selben Karten-Grid
  (VOAPLandw, VwV Berichtsheft, VwVBBiL, BBiG-ZuVO, BIBB-HA 120
  Musterprüfungsordnung, BIBB-HA 156 Ausbildungsnachweise) mit
  Typ-Etikett, PDF-/Extern-Ziel und Herausgeber/Stand; die übrigen
  acht kompakt unter „Weitere Vorschriften & Empfehlungen".
  Nebenbei vereinheitlicht: Gesetzeskarten nutzen jetzt das
  App-weite Kartenmuster (Etikett + h3, AEVO ehrlich als
  „Verordnung" etikettiert). Die Durchgängigkeits-Regel des
  Auftraggebers steht jetzt dauerhaft in `CLAUDE.md` (Arbeitsweise
  Nr. 5). Modul-Katalog + Semantik-Index nachgezogen. Tests:
  mini_s7 auf 39 Checks (2 Grids, Etiketten, PDF-/Extern-Ziele,
  Crumb-Konsistenz), Regressionen k2/s1/smoke_start, Offline-Check.
  *(PR #51)*

- **S12 Rechtliches & Impressum** ✅ — Auftrag 02.08.: „brauchen wir
  kein Impressum oder ähnliches?" Neue Seite `#/rechtliches` (Link im
  Fußbereich jeder Seite, Name = Seitentitel): Anbieterkennzeichnung
  (RP Freiburg, Postanschrift 79083 Freiburg, Zentrale 0761 208-0 —
  live von rpf.baden-wuerttemberg.de verifiziert), Datenschutz
  (Kernaussage: alles lokal, localStorage/IndexedDB erklärt inkl.
  Löschweg; GitHub-Pages-Hinweis für den öffentlichen Testbetrieb),
  Barrierefreiheit (WCAG-2.1-AA-Anspruch, ehrliche Einschränkung:
  gescannte VwV-PDFs, Feedback-Weg, Link auf offizielle Erklärung),
  Urheberrecht & Lizenzen (§ 5 UrhG, Fonts/Logo, transformers.js
  Apache 2.0 + E5-Modell MIT), Haftung. Offene Angaben stehen als
  [Platzhalter] mit sichtbarem Entwurfs-Hinweis — vor offizieller
  Freigabe füllen und mit Pressestelle/Justiziariat abstimmen.
  Modul-Katalog + Semantik-Index (184 Einträge): Assistent
  beantwortet „Wo finde ich das Impressum?". Tests: mini_s12 (13),
  Regressionen s7/k2/smoke_start, Offline-Check. *(PR #52)*

- **S13 Entwicklung & Änderungswünsche** ✅ — Auftrag 02.08.: auch
  die Entwicklerrolle und den Ansprechpartner für Änderungswünsche
  und Updates ausweisen. Neuer Abschnitt auf `#/rechtliches`
  zwischen Anbieter und Datenschutz: Konzeption/Entwicklung/Pflege
  ([Name] als Platzhalter), Meldeweg für Änderungswünsche,
  Fehlermeldungen und Ergänzungsvorschläge ([dienstliche E-Mail]),
  Update-Hinweis (Online-Fassung aktualisiert sich selbst,
  Einzeldatei gelegentlich neu beziehen). Assistent beantwortet
  „Wo finde ich den Ansprechpartner für Änderungswünsche?"
  (Modul-Tokens + Index). Tests: mini_s12 auf 17 Checks erweitert,
  Regression k2, Offline-Check. *(PR #53)*
  Nachtrag: Entwickler namentlich eingetragen (Hannes Pix, auf
  eigene Freigabe). *(PR #54)*

- **S14 Kontaktadressen eingetragen** ✅ — dienstliche Adresse
  `Hannes.Pix@rpf.bwl.de` an allen drei Stellen (Anbieter, Änderungs-
  wünsche, Barrieremeldung) als `mailto:`, die beiden Meldewege mit
  vorbelegtem Betreff; zusätzlich `poststelle@rpf.bwl.de` als
  amtlicher Zugang im Anbieter-Block. Domain und Schema
  Vorname.Nachname@rpf.bwl.de aus dem offiziellen RPF-Impressum
  belegt, nicht geraten. Entwurfs-Hinweis benennt jetzt nur noch den
  einen offenen Punkt (Nachnutzungsregel). Tests: mini_s12 20/20
  (3 neue Checks inkl. „keine offenen Kontakt-Platzhalter"),
  Regression k2, Offline-Check. *(PR #55)*

- **S15 Assistent kennt Kontakt & Impressum** ✅ — Fehlermeldung
  02.08.: „die KI scheint nicht richtig zu funktionieren, die
  E-Mail-Adressen sind noch nicht aktuell". Reproduziert: Fragen wie
  „Impressum", „Wie erreiche ich den Entwickler?", „An wen richte
  ich Änderungswünsche?" landeten im Fallback (der K2-Katalog greift
  nur bei „Wo finde ich …?"), und **„Wie kann ich einen Fehler
  melden?" lieferte die Abschlussprüfungs-Antwort** („melden" ≈
  „anmelden") — dasselbe Muster wie der frühere Bav-Bug. Zwei
  Ursachen, zwei Fixes: (1) neues Datenmodul `kontakt.js`
  (`window.KONTAKT`) als **einzige** Quelle der Anbieter- und
  Kontaktangaben — Rechtliches-Seite und Assistent lesen dort, keine
  Doppelpflege mehr; (2) `kontaktAntwort()` läuft VOR der
  Wissenssuche und beantwortet Impressum/Kontakt/Entwicklung/
  Rückmeldung/Datenschutz/Barrierefreiheit/Lizenz direkt mit Name,
  mailto-Adresse und Seitenlink, mit eigenem Text je Themenlage.
  Abgrenzung über einen Fach-Wächter (vertrag/prüfung/azubi/betrieb/
  berufsschule → keine Kontaktantwort), geprüft an sieben
  Fachfragen („krank melden", „Prüfung anmelden", „Ansprechpartner
  bei der zuständigen Stelle" bleiben fachlich). Tests: mini_s12 auf
  28 Checks, Regressionen k1/k2/s4/s7/smoke_start/Einzeldatei.
  *(PR #56)*

- **S16 Assistent: Small Talk & hilfreicher Fallback** ✅ —
  Fehlermeldung 02.08.: „KI scheint immer auf nicht schlaues Fallback
  zurückzugreifen, kann nichts beantworten wie hallo oder so".
  Reproduziert — teils schlimmer als gemeldet: „Hallo"/„Guten
  Morgen"/„Danke" liefen in den Fallback, **„Wer bist du?" antwortete
  mit der Gärtner-Abschlussprüfung, „ok" mit dem Berichtsheft,
  „Tschüss" mit Fachwerker-Vergütung, „Hi" mit ausbildungsfremden
  Arbeiten** — die Fuzzy-Suche zog aus Kurzwörtern Fehltreffer.
  (1) Neue `sozialAntwort()` ganz vorn in der Kette: Begrüßung, Dank,
  Verabschiedung, Befinden, Quittungen („ok", „alles klar") und
  Selbstauskunft („Wer bist du?", „Bist du ChatGPT?" → ehrlich:
  lokaler Assistent, nur geprüfte Wissensbasis, keine Cloud, keine
  Rechtsberatung). Greift nur bei ≤ 5 Wörtern und **setzt den
  Gesprächskontext nicht zurück** — nach „Danke" wirkt die nächste
  Folgefrage weiter. (2) Fallback bleibt ehrlich („ich rate lieber
  nicht"), hilft aber konkret: knapp verfehlte Treffer als „Meintest
  du?" oder die neun Themenbereiche zum Anklicken, dazu der Hinweis
  auf Rechner, Gesetzestexte, Vorlagen und Formulare — und auf die
  Bedeutungssuche, falls sie noch nicht läuft. Tests: neue Suite
  mini_s16 (19), Regressionen k1/k2/s1/s7/s12, smoke_start,
  Einzeldatei, Offline-Check. *(PR #57)*

- **S17 Ausbildungsbetriebe-Datenbank integriert** ✅ — Auftrag
  02.08.: die Infodienst-Seite „Ausbildungsbetriebe in den Berufen
  der Landwirtschaft" verlinken oder smart einbinden. Kern der Seite
  ist die **Betriebsdatenbank des Landes** (LEL im Auftrag des MLR,
  `lel.lgl-bw.de/azubi`) mit fachrichtungsgenauen Berufscodes — die
  passen 1:1 auf unsere Berufsstruktur. Deshalb nicht nur verlinkt:
  `berufe.js` führt je Beruf `betriebeCode` bzw. `betriebeCodes`
  (15 Berufe, alle Codes am 02.08.2026 aus der Auswahlliste geprüft);
  jede Berufsseite hat den Knopf „Ausbildungsbetriebe in BW", und die
  Fachrichtungs-Chips werden zu Direktlinks in die vorgefilterte
  Liste (Gärtner 031–037, Tierwirt 051–056, Pferdewirt 065–069 inkl.
  Gangreiten/Westernreiten, Gartenbaufachwerker 171–177). Berufe ohne
  Datenbankeintrag (Brenner, Hufbeschlagschmied, Pferdepfleger)
  bekommen den ungefilterten Einstieg. Neuer Assistent-Zweig
  `betriebeAntwort()` erkennt Beruf **und** Fachrichtung in der Frage
  („Wer bildet Tierwirte in der Imkerei aus?" → Code 056) und grenzt
  gegen Fachfragen ab (Anerkennung, Eignung, Pflichten bleiben
  Wissensantworten). Zwei neue Quellen: Betriebsdatenbank und
  **ausbildung.farm** (Ausbildungsbörse der Landjugend für freie
  Plätze/Praktika, Landwirt + Winzer), eigene Download-Gruppe
  „Ausbildungsbetriebe & Platzsuche". Bewusst weggelassen: die
  MLR-Broschüre „Berufsausbildung im Agrarbereich" — Stand 2016, also
  vor der Mindestausbildungsvergütung. Tests: mini_s17 (17),
  Regressionen k2/s12/s16/d5/smoke_start, Offline-Check. *(PR #58)*

- **S18 BERUFENET-Link repariert** ✅ — Fehlermeldung 02.08.:
  „Berufe net 404 Fehler". Ursache: Die Bundesagentur hat BERUFENET
  auf eine Angular-Anwendung umgestellt; die alte Route
  `/berufenet/suche?text=` gibt es nicht mehr. Tückisch: Der Server
  antwortet als Single-Page-App **trotzdem mit HTTP 200**, der 404
  entsteht erst im Browser — ein Link-Checker (auch unser S2-Lauf)
  meldet so etwas nie. Aktuelle Route aus dem Router-Bundle der
  Anwendung ermittelt: `/berufenet/ergebnisseite?suchwoerter=`.
  Neue Hilfsfunktion `berufenetUrl()` kürzt den Suchbegriff zudem auf
  die Grundform („Gärtner/in" → „Gärtner", „Pferdepfleger/in (§ 66)"
  → „Pferdepfleger"), sonst sucht BERUFENET nach dem
  Schrägstrich-Titel. Gegenprobe: alle übrigen
  Arbeitsagentur-Links geprüft (BerufeTV und die BA-Portalseiten
  zeigen auf Wurzeln bzw. serverseitig gerenderte Seiten, sind also
  in Ordnung). Tests: mini_s17 auf 20 Checks, Regressionen d5 und
  smoke_start, Offline-Check. *(PR #59)*

- **S19 Landesrecht-Links repariert & Prüfungsrecht aktualisiert** ✅ —
  Fehlermeldung 02.08. (Screenshot): Der Treffer „Gartenbaufachwerker-
  verordnung (GBFWVO)" öffnete nur die **Startseite** von Landesrecht
  BW. Ursache: Die Adresse war eine Suchadresse (`/bsbw/search?q=…`),
  die die neue Portal-Anwendung nicht kennt. Beim Nachprüfen aller
  Landesrecht-Links fiel ein zweiter Fall auf: Die **VOAPLandw**
  (Prüfungsdurchführung, 2008) landete auf juris.de — sie wird im
  Landesrecht-Bestand nicht mehr geführt; **auch der amtliche
  Infodienst des MLR verlinkt dieses tote Kürzel noch**. An ihrer
  Stelle stehen vier Verwaltungsvorschriften des MLR vom 22.11.2019
  (i. d. F. 08.12.2020). Umgesetzt: GBFWVO über die juris-Kurz-
  bezeichnung `FWerkGartAusbV BW` (serverseitig auf ein Dokument
  auflösbar, gilt für Quelle **und** den Verordnungs-Knopf auf der
  Berufsseite); der Eintrag `vwv-voaplandw` führt jetzt die **VwV
  Abschlussprüfungen Landwirtschaft** (ID bewusst unverändert, damit
  Artikel- und Kartenverweise halten); neu aufgenommen: **VwV
  Zwischenprüfungen**, **VwV Ausbildungsstätten** (Eignung und
  Anerkennung — Grundlage der Betriebsbesuche) und **VwV
  Gutachterausschüsse**. Alle vier serverseitig verifiziert.
  Kartenlabel, Modulbeschreibung und der Fachwerker-Prüfungsartikel
  nachgezogen. Tests: mini_s7 43 (vier neue S19-Checks, u. a. „kein
  Landesrecht-Link zeigt auf Startseite oder Suche"), mini_s4 auf 106
  Quellen aktualisiert, Regressionen k2/s16/s17/d5/smoke_start,
  Offline-Check. *(PR #60)*

- **S20 Externenprüfung: Praxiswissen in die Vorlage** ✅ — Auftrag
  02.08.: eine echte Beratungs-E-Mail (Externenprüfung Gärtner
  Gemüsebau, 09.03.2026) mit Anhängen in die Vorlage übernehmen.
  Aus der Mail übernommen: Anmeldefrist, die **fünf Pflicht-
  unterlagen** (formloser Antrag, Anmeldebogen, Tätigkeitsnachweise,
  Lebenslauf, letztes Schulzeugnis), die 4,5-Jahres-Regel
  **ausdrücklich auch mit Abitur**, der konkrete Prüfungsablauf
  (fünf praktische Aufgaben 3,5–4,5 h, Pflanzenbestimmung 20 Pflanzen
  in 20 Minuten, 60 Minuten mündlich, davor drei schriftliche
  Prüfungen an der Berufsschule) sowie die häufigsten Rückfragen:
  **kein Berichtsheft, kein ÜBA-Nachweis, kein Berufsschulbesuch**,
  Prüfungsniveau wie bei der Gesellenprüfung. Der **Anmeldebogen für
  externe Prüfungsteilnehmer** (RP Freiburg, Stand 09.06.2020, leeres
  Formular) liegt jetzt im Repo und hängt an der Vorlage. Die
  mitgeschickte Buchliste wurde **nicht** übernommen: Sie besteht aus
  Amazon-Produktlinks und teils vergriffenen Ausgaben von 2005–2009 —
  stattdessen stehen die Standardwerke händlerneutral in der Vorlage,
  mit Hinweis auf die aktuelle Auflage. Der mitgeschickte
  Ausbildungsplan Gemüsebau war bereits im Repo. Neu im Wissen: drei
  FAQ im Prüfungsartikel (ohne Ausbildung prüfen, Berichtsheft,
  Ablauf) — damit beantwortet der Assistent die typische Anruferfrage
  „Kann ich ohne Ausbildung die Prüfung machen?" direkt. Keine
  personenbezogenen Daten aus der Mail übernommen. Tests: mini_s20
  (19), mini_s4 auf 107 Quellen, Regressionen k2/d5/smoke_start,
  Offline-Check. *(PR #61)*

- **S21 E-Mail-Vorlagen mit angehängten Anlagen** ✅ — Auftrag 02.08.:
  die Vorlagen-Mail soll die nötigen PDF-Anlagen direkt anhängen. Ein
  `mailto:`-Link kann das prinzipiell nicht (RFC 6068 kennt kein
  Attachment-Feld), deshalb ein Weg, der wirklich trägt: Der Knopf
  **„E-Mail mit Anlagen erzeugen"** lädt die PDF-Anhänge der Vorlage,
  baut daraus eine vollständige RFC-5322-Nachricht (multipart/mixed,
  base64, RFC-2047-kodierter Betreff) und lädt sie als `.eml`
  herunter — mit **`X-Unsent: 1`**, damit Outlook sie als
  **sendefertigen Entwurf** öffnet statt im Lesemodus. Reine
  Online-Quellen der Vorlage hängen als Linkzeile am Text. Beim Bauen
  gefunden und behoben: Browser verwerfen den Dateinamen, sobald
  Sonderzeichen wie „—" darin stehen (die Datei hieße dann „download"
  ohne Endung) — der Name wird jetzt auf ASCII eingedampft. In der
  Einzeldatei-Auslieferung erscheint der Knopf nicht, da dort keine
  PDFs beiliegen. Tests: mini_s21 (16) prüft MIME-Struktur, X-Unsent,
  ASCII-Dateiname und **dekodiert die Anlagen zurück: byte-identisch
  mit den Repo-PDFs**; Regressionen s20/d5/k2/smoke_start/Einzeldatei,
  Offline-Check. *(PR #62)*

- **S22 E-Mail-Erzeugung für alle Vorlagen + Empfängerfeld** ✅ —
  Auftrag 02.08.: die .eml-Erzeugung bei allen Vorlagen anbieten und
  optional ein Empfängerfeld. Der Knopf steht jetzt bei **jeder**
  Vorlage („E-Mail-Datei erzeugen" ohne, „E-Mail mit N Anlagen
  erzeugen" mit Anhängen) — auch ohne Anlagen lohnt er, weil Betreff,
  Umlaute und langer Text zuverlässiger ankommen als über einen
  mailto-Link. Neues optionales Feld **Empfänger-E-Mail**: fließt in
  den `To:`-Kopf der Datei und in den mailto-Link. Es trägt bewusst
  **kein `data-ph`** — die Adresse ist personenbezogen und wird daher
  weder in `aw.vorlagenwerte` noch in der Eingabe-Historie
  gespeichert; unplausible Eingaben werden verworfen statt kaputt
  übernommen. *(PR #63)*
- **S22b Anmeldeschluss der Abschlussprüfungen** ✅ — fachliche
  Korrektur des Auftraggebers: **1. November für die Winter-,
  1. April für die Sommerprüfung**. Eingepflegt in den Prüfungsartikel
  (Fakt + eigene FAQ), in den **Jahreskreis** (die bisherige Angabe
  „Anmeldung Sommerprüfung: Januar–Februar" war falsch; dazu neuer
  Eintrag für die Winteranmeldung) und in die Bearbeitungshinweise
  beider Prüfungsvorlagen — die aus der Praxis-Mail übernommene
  Angabe „31.03." ist damit ersetzt. Die Fristfelder ANMELDESCHLUSS
  und ANTRAGSFRIST werden nun mit dem **nächsten fälligen Termin**
  vorbelegt statt mit „heute + 14 Tage". Tests: mini_s21 auf 26
  Checks (inkl. Vorbelegung, Artikel, Jahreskreis), mini_s20
  nachgezogen, Regressionen k1/d5/smoke_start, Offline-Check. *(PR #63)*

- **S23 Hamburger-Menü auf allen Bildschirmgrößen** ✅ — Auftrag
  02.08.: „immer auf allen screengrößen das hamburger menü statt der
  header links". Die Media-Query um den Hamburger entfällt, die
  Navigation liegt generell im Panel; ab 801px öffnet es als schmales
  Panel rechts unter dem Menüknopf (max. 22rem, gerahmt, ohne
  Deko-Schatten), darunter über die volle Breite. Regel in CLAUDE.md
  3.1 nachgezogen. Geprüft bei 1440/1024/390 px. *(PR #64)*
- **S24 Anlagen frei wählbar** ✅ — Fehlermeldung: „jetzt fehlen die
  wichtigen Anhänge bei der .eml datei". Ursache war kein Fehler,
  sondern eine Lücke: **vier Vorlagen führen gar keine lokale Datei**
  (bei „Anmeldung zur Abschlussprüfung" sind beide empfohlenen
  Anhänge reine Online-Quellen) — die erzeugte Nachricht konnte dort
  nichts anhängen, ohne das zu erklären. Jetzt zeigt jede Vorlage
  einen Abschnitt **„Anlagen für die E-Mail"** mit Auswahlkästchen:
  die vorgeschlagenen Dateien sind vorangehakt, **jedes andere der
  49 lokalen Dokumente** lässt sich dazunehmen (aufklappbar, mit
  Filterfeld), und der Knopf zählt live mit. Vorlagen ohne Vorschlag
  sagen das ausdrücklich und nennen die Online-Quellen, die als Link
  im Text mitgehen. Tests: mini_s21 auf 34 Checks — inklusive
  Nachweis, dass eine frei gewählte Anlage tatsächlich in der Datei
  liegt. *(PR #64)*

- **S25 Anlagen auch in der Einzeldatei** ✅ — Fehlermeldung: „die PDF
  dateien der EML fehlen noch". Diagnose durch Spiegeln des **live
  ausgelieferten Stands**: online/Ordner erzeugt die Nachricht korrekt
  mit beiden PDFs (508 KB) — in der **Einzeldatei** fehlten sie, weil
  dort die Formulare nie beilagen. Genau diese Fassung ist aber die
  empfohlene für Zero-Trust-Arbeitsplätze. `build_singlefile.py`
  bettet deshalb jetzt die an E-Mail-Vorlagen hängenden PDFs als
  data:-URLs ein (8 Dateien, +5 MB → Einzeldatei rund 7 MB); die
  Dateiliste liest der Builder aus `vorlagen.js`/`quellen.js`, damit
  sie automatisch mitwächst. Die App nimmt die Anlage in der
  Einzeldatei direkt aus dem eingebetteten Bestand statt per fetch —
  und das Download-Center bietet diese PDFs dort jetzt **offline als
  Download** an. Tests: neue Suite mini_s25 (7) prüft die erzeugte
  Nachricht aus der echten Einzeldatei und **dekodiert die Anlagen
  zurück: byte-identisch**. *(PR #65)*

**Stand 02.08.2026: Alle beauftragten Ausbaustufen sind umgesetzt.**
Weiterbetrieb über die Dauerpflege-Punkte unten; neue Module über
neue Roadmap-Einträge.

## Ausbau v4: Alle grünen Berufe — Auftrag 31.07.2026

> „Das ganze Tool für alle grünen Berufe umbauen … E-Mail-Vorlagen mit
> Dropdowns, Automatisierung, Eingabe-Historie — einfach, intuitiv, schnell."

- **G1 Berufe-Grundausbau** ✅ — Umbenennung in „Ausbildung Grüne Berufe"
  (Kurzname „Grüne Berufe BW"; Speicher-IDs unverändert für Datenerhalt) —
  **seit 21.09.2026 heißt das Werkzeug „Azubi Wissen"**, die Speicher-IDs
  blieben erneut unverändert;
  neues Datenmodul `berufe.js` mit 18 Berufen (14 BBiG-Berufe inkl.
  Landwirt, Winzer, Fischwirt, Brenner, Tierwirt, Pferdewirt, Forstwirt,
  Hauswirtschafter, Milchtechnologe, Milchw. Laborant, Pflanzentechnologe,
  Revierjäger, Fachkraft Agrarservice; 3 × § 66; Hufbeschlagschmied) mit
  Fachrichtungen, Verordnungen und verifizierten RP-/Infodienst-Links;
  Ansicht `#/berufe` mit Detail-Deep-Links, Palette-Gruppe, Nav-Punkt,
  neue Startseite. *(PR #19)*
- **G2 Vorlagen-Automatisierung** ✅ — typisierte Angaben-Felder statt
  leerer Textfelder: BERUF als Dropdown (17 Berufe, Gärtner/in vorbelegt)
  mit **abhängiger Fachrichtungs-Auswahl** (Beruf ohne Fachrichtungen →
  Feld entfällt, Floskeln werden automatisch bereinigt); Prüfungstermin-
  Dropdown mit Jahresoptionen; Datumsfelder als Datepicker (heute bzw.
  +14 Tage bei Fristen vorbelegt, Ausgabe in de-DE); **Eingabe-Historie**:
  Textfelder schlagen die letzten 8 Werte vor (datalist, gemerkt beim
  Kopieren/Versenden) und bleiben vorlagenübergreifend vorbelegt;
  Externenprüfungs-Vorlage auf [BERUF] generalisiert. *(PR #20)*
- **G3 Inhalte je Beruf vertiefen** ✅ — Berufe-Detail mit drei neuen
  Aktionen: Verordnung (Landwirt: verifizierter gesetze-im-internet-Link,
  Gärtner: lokales PDF, übrige: Regelungs-Übersicht Bildungsserver Agrar),
  BERUFENET-Suchlink je Beruf, **„E-Mail-Vorlagen für diesen Beruf"**
  (übernimmt den Beruf automatisch in die Vorlagen, verwirft unpassende
  Fachrichtung); zwei neue Quellen (Bildungsserver Agrar,
  BW-Rechtsgrundlagen Agrarbereich); Vergütungs-/Urlaubs-Fußnoten
  berufsübergreifend präzisiert. *(PR #24)*
- **G4 RP-Look** ✅ — Kopfzeile im Design von rp.baden-wuerttemberg.de
  (Screenshot-Auftrag): vollgelber Header mit schwarzem Logo und schwarzen
  Symbolen, gestaffeltes Menü-Icon, aktiver Punkt mit schwarzem Marker;
  gelber Seitenrand-Störer „Fragen" (öffnet den Assistenten, mit dunkler
  Kontur); Browser-Statusleiste bleibt weiß. *(PR #21)*

## Detailausbau v5: Inhalte vertiefen & verlinken — Auftrag 31.07.2026

Jeden Artikel und jeden Datensatz ausbauen; Rechtsgrundlagen und Quellen
immer verlinken; Querlinks zwischen Artikeln.

- **D1 Verlinkungs-Infrastruktur** ✅ — §§-Verlinkung deckt jetzt **30
  Werke** ab (BGB, ArbSchG, KSchG, BetrVG, SGB III/IV/IX, BAföG, DSGVO
  mit „Art."-Zitaten, EFZG-Alias sowie alle 14 Ausbildungsordnungen der
  grünen Berufe — Slugs über die amtlichen Teillisten von
  gesetze-im-internet.de verifiziert); Regex versteht Bereichszitate
  („§§ 34–36 BBiG"); **[[artikel-id]]-Querlink-Syntax** in Fakten,
  Abschnitten, FAQ, Rollen und Glossar (Suchindex löst Links zu Klartext
  auf, Druck neutralisiert sie); Berufe-Datensätze mit amtlichen
  Verordnungskürzeln und direkten Volltext-Links (15 neue
  `verordnungUrl`); Download-Baum mit eigener Gruppe
  „Ausbildungsordnungen der grünen Berufe" (14 Einträge) und 9 weiteren
  Gesetzes-Quellen; drei dünne FAQ-Bestände ergänzt. Tests: mini_d1 (20)
  + Regressionen G2/R4/G3/Start grün. *(PR #25)*
- **D2 Artikel-Tranche 1** ✅ — 14 Artikel der Themen Vertrag,
  Azubi-Pflichten und Betriebs-Pflichten vertieft: rund 30 neue
  Querlinks im Fließtext, 8 neue FAQ (u. a. fehlende Eintragung,
  Probezeit-Anrechnung, JArbSchG ab 18, Wegezeiten Schule,
  Kostenklauseln), 3 neue Abschnitte (Änderungsverträge im laufenden
  Verhältnis, Schutzregeln für unter 18-Jährige mit §§ 22/23/29/47
  JArbSchG, elektronischer Ausbildungsnachweis). Neuer Dauertest
  smoke_d2: alle 38 Artikel rendern in Stufe 3 fehlerfrei, alle
  Querlink-Ziele existieren. *(PR #26)*
- **D3 Artikel-Tranche 2** ✅ — 10 Artikel der Themen Vergütung, 
  Arbeitszeit/Urlaub und Schule/Prüfung vertieft: ~34 weitere Querlinks
  (u. a. Zulassungsvoraussetzungen der Abschlussprüfung komplett
  verlinkt, Überstunden ↔ Arbeitszeitgrenzen, Schlechtwetter ↔ Urlaub),
  3 neue FAQ (MiAV-Erhöhung gilt nicht rückwirkend, Lohnsteuer,
  Sachbezugsgrenzen) und neuer Abschnitt „Urlaubsentgelt ist nicht
  Urlaubsgeld". Bestand: 90 Querlink-Verwendungen auf 29 Ziele,
  smoke_d2 komplett grün. *(PR #27)*
- **D4 Artikel-Tranche 3** ✅ — 14 Artikel der Themen Konflikte/Ende,
  Beratung und Fachwerker vertieft: ~45 weitere Querlinks (u. a.
  Zwölf-Schritte-Verfahren der Fachwerkerausbildung komplett auf die
  Detailartikel verlinkt, Mängel-Workflow der Beratung, Wechsel-Wege);
  neue Quelle TzBfG (verifiziert) samt neuer FAQ zur befristeten
  Anschlussbeschäftigung (§ 14 Abs. 2 TzBfG, automatisch verlinkt).
  Bestand: 135 Querlink-Verwendungen auf 36 der 38 Artikel; smoke_d2
  und mini_d1 grün. *(PR #28)*
- **D5 Datensätze** ✅ — Verlinkung wirkt jetzt in JEDEM Datensatz:
  Nachschlag-Tabellen (Grundlage-Spalten klickbar), Karten-Kurztexte
  und Fußnoten, Checklisten-Punkte samt Hinweisen (inkl. Druck) und
  Vorlagen-Hinweise laufen über fmtInline (§§ + Querlinks); Glossar um
  6 Begriffe erweitert (AEVO, Budget für Ausbildung, eAU, JAV,
  Sachbezug, Schlichtungsausschuss); Fristen-Tabelle + Klagefrist und
  Schadensersatz-Frist; neue Quelle AEVO (ausbeignv_2009, verifiziert);
  Checklisten-Punkte verlinken Förderwege und Modelle. Tests: mini_d5
  (14) + smoke_d2/mini_d1/G2/R4 grün. *(PR #29)*

## Tranche S53: Urlaub nach Fachrichtung und Tarif — Auftrag 09.12.2026

> „Urlaubsansprüche bitte je nach Fachrichtungen und Tarifverträgen im Tool
> berücksichtigen! Z. B. gilt im GaLaBau-Tarif 30 Urlaubstage für alle und ab
> 6 Monaten in einem Betrieb immer voller Urlaubsanspruch.“

- **S53 Urlaub je Fachrichtung** ✅ — Grundlage sind die Urlaubstabellen
  der Regierungspräsidien (`formulare/urlaubstabelle-*.pdf`) und deren
  Vergütungstabelle für die Zuordnung: **Garten- und Landschaftsbau →
  Tarif GaLaBau** (30 Arbeitstage für alle Altersstufen); **Baumschule,
  Friedhofsgärtnerei, Gemüsebau, Obstbau, Staudengärtnerei, Zierpflanzenbau
  → Tarif Erwerbsgartenbau BW** (Manteltarifvertrag 22.07.1996: ab 18
  Jahren 24 Arbeitstage bzw. 28 Werktage, Jugendliche nach JArbSchG).
  **Mehr als 6 Monate im Kalenderjahr** (Beginn vor dem 1.7. bzw. Ende nach
  dem 30.6.) → voller Jahresurlaub, sonst Teilurlaub nach Tabelle (ein
  Zwölftel je vollem Monat, ab ½ Tag aufgerundet).
  - **Rechenkern** in `app.js` (`URLAUB_REGELN`, `urlaubsanspruch`,
    `urlaubRegelFuer`, `volleMonateImJahr`) mit den Tabellenwerten — eine
    Quelle für Rechner und Assistent.
  - **Urlaubsrechner:** Fachrichtung (Tarif) aus `berufe.js`, optional
    Ausbildungsbeginn und -ende für das Eintritts- und Austrittsjahr. Er
    nennt den Vergleich zum Gesetz und die GaLaBau-Sonderregeln
    (früherer Arbeitgeber, Ausscheiden durch eigenes Verschulden).
  - **Nachschlag:** neue Karte „Urlaub nach Tarif — Gärtner/in je
    Fachrichtung“ mit Jahres- und Teilurlaub-Tabelle. Karten können jetzt
    mehrere Tabellen tragen (`tabellen`, mit Zwischentitel).
  - **Artikel „Urlaub“:** neuer Abschnitt „Urlaub nach Tarif — die
    Fachrichtung entscheidet“, angepasste Fakten und drei FAQs; **Glossar**
    „Teilurlaub“; **Checkliste** Vertragsprüfung prüft Urlaub nach Tarif der
    Fachrichtung; Quellen mit Stand (02/2024, 09/2009).
  - **Assistent:** beantwortet „Wie viel Urlaub im GaLaBau?“, Alter +
    Fachrichtung und kurze Folgefragen („und im Gemüsebau?“); andere
    Urlaubsfragen mit Fachrichtung („Urlaub in der Berufsschulzeit im
    GaLaBau?“) gehen weiter an die Wissenssuche.
  - Tests: mini_s53 (32 — Tabellenwerte, Rechner, Karte, Suche, Artikel,
    Assistent, Rundgang über 15 Seiten), Selbsttests Aktualitätsprüfung
    22/22 und Zugangsschutz 11/11, `check_offline`, `pdf_metadaten` grün.
    Suchindex 709 Einträge.

## Tranche S52: Login vorerst aus — Auftrag 02.11.2026

> „Aber es soll doch immer automatisch per GitHub Actions einen Page-Deploy
> machen. Bisher ging es auch ohne Secret!“ — „Lass den Login erstmal weg.“ —
> später am Tag: „Habe jetzt doch ein Secret vergeben.“

- **S52 Deploy ohne Secret** ✅
  - Seit S48 brach jeder Pages-Lauf ohne Secret `ZUGANG_PASSWORT` ab
    (Fehler-Mails ab 19.10., online blieb die Fassung vom 15.10.). Jetzt ist
    der Zugangsschutz **optional**: Ohne Secret veröffentlicht der Deploy
    wieder automatisch ohne Login, mit einem Hinweis im Lauf. Mit Secret
    verschlüsselt er wie in S48.
  - Der Datenschutzabschnitt nennt den Zugangsschutz nur noch, wenn die
    Fassung wirklich geschützt ist. README, CLAUDE.md, Workflow- und
    Werkzeug-Kommentare beschreiben den Login als „optional, derzeit aus“.
  - Der Login-Mechanismus (`zugang.js`, `zugang_bauen.py`, Selbsttest in der
    CI) bleibt erhalten; einschalten = Secret anlegen.
  - Noch am 02.11. wurde das Secret angelegt — der Deploy nach dem Merge
    schaltet den Login damit ein.

## Tranche S51: KI-Assistent im Seitenpanel — Auftrag 02.11.2026

> „Kannst du, wenn man im Tool rechts auf die Fahne ‚Fragen' tippt, den
> KI-Assistenten in einem aufklappenden seitlichen Modul einblenden (also
> ähnlich wie ein Modal statt direkt als Seite zu öffnen)?“

- **S51 Seitenpanel** ✅
  - **Panel statt Seitenwechsel:** Die Fahne öffnet den Assistenten von
    rechts. Die Seite bleibt abgedunkelt dahinter, wie bei der Suchpalette
    (gemeinsamer Hintergrund-Stil). Auf breiten Schirmen nimmt das Panel ein
    Drittel der Breite ein, mindestens 24rem; unter 640px die volle Breite.
    Der gelbe Kopf nimmt die Fahne auf und enthält „Als Seite öffnen“ und
    „Schließen“.
  - **Gleicher Assistent:** dieselbe Oberfläche (`renderView` mit
    `kompakt`: ohne Seitenüberschrift, kurzer Hinweis) und derselbe Verlauf
    wie auf `#/assistent`. Die Eingabe bleibt unten stehen.
  - **Barrierefreiheit:** modaler Dialog (`role="dialog"`, `aria-modal`,
    Titel), Fokus ins Fragefeld, Tab-Falle. Escape und Hintergrund-Klick
    schließen, der Fokus geht zurück zur Fahne; die Fahne trägt
    `aria-haspopup="dialog"`. Die Seite scrollt nicht mit, reduzierte
    Bewegung wird beachtet.
  - **Verhalten:** Interne Links in Antworten und „Als Seite öffnen“
    schließen das Panel und zeigen das Ziel. Seitenwechsel wie „Zurück“
    schließen es ebenfalls. Auf der Assistent-Seite fokussiert die Fahne das
    Fragefeld, statt ein zweites Panel zu öffnen. Das Menü führt weiter zur
    ganzen Seite. Beim Schließen wird das Panel geleert, damit keine
    doppelten IDs entstehen.
  - Tests: mini_s51 (19), Einzeldatei und verschlüsselte Fassung (4),
    smoke_bestand, mini_s45/s48/s49/s50 grün. mini_s50 läuft jetzt mit
    fester Uhr, weil die Vorlagen seit dem 1.11. den nächsten Durchgang
    vorschlagen.

## Tranche S50: Anmeldung Abschlussprüfung — Hinweis vom 23.10.2026

> Mailverlauf der Regierungspräsidien: Ein überarbeitetes Anmeldeformular zur
> Abschlussprüfung (u. a. mit Fehlzeiten, Winter-Anmeldeschluss 1.9.) soll auf
> der Seite „Unterlagen für Ausbildende“ erscheinen, sobald alle RPen
> zustimmen. Entscheidung: als angekündigt vormerken; das Formular holen,
> sobald es online ist.

- **S50 Angekündigt vormerken und beobachten** ✅
  - Hinweis „angekündigt“ im Artikel `abschlusspruefung` (Fakten, Abschnitt
    zur gemeinsamen schriftlichen Prüfung, FAQ), im Jahreskreis
    (Nachschlag) und in den Vorlagen `ap-anmeldung` und `externenpruefung`.
    Die Fristberechnung bleibt beim 1. November, bis Formular und Frist
    veröffentlicht sind.
  - Ablaufdaten-Eintrag `winterpruefung-2027-2028` erweitert (Fundstellen,
    Aufgabe, `gueltigBis` 31.03.2027) und mit **`beobachten`**: Die
    Aktualitätsprüfung ruft die Seite ab und meldet „geändert“
    (Handlungsbedarf, Issue-Kommentar), sobald dort ein Anmeldeformular zur
    Abschlussprüfung steht. Die Prüfstand-Seite zeigt den Fund vor dem
    Datum an. Das Muster trifft die Seite heute nicht (geprüft).
  - Selbsttest 22/22 (neu: erschienen / noch nicht erschienen).

## Tranche S49: Fachliche Ausbildereignung — Auftrag 21.10.2026

> „Bitte in ähnlichem Wortlaut als E-Mail-Vorlage und Information ins Tool
> übernehmen (ohne Namen natürlich).“ — Grundlage: eine Praxisantwort per
> E-Mail und zwei Vermerke zur Zuerkennung nach § 30 Abs. 6 BBiG.

- **S49 Ausbilden ohne Meister?** ✅
  - **E-Mail-Vorlage** `ausbildereignung-ohne-meister` (Kategorie
    Ausbildungsbetriebe), im Wortlaut der Praxisantwort: LwHwPrüfAnerkV,
    § 28 und § 30 Abs. 1, 4, 6 BBiG, äußerste Ausnahme nur bei absehbarem
    Nachholen der Meisterprüfung oder als befristete Härtefall-Übergangslösung.
    Ohne Namen, Signatur und Anlass. Weiterführende Links auf die
    Verordnung und die Seite zur Meisterprüfung. „Kurzmeister“ ist durch
    „Meisterprüfung ablegen“ ersetzt, weil das Angebot nicht belegt ist.
  - **Wissensartikel** `ausbildereignung-ausnahme`: Warum der Meister die
    Regel ist (§§ 1–3 LwHwPrüfAnerkV, an der Primärquelle geprüft),
    Ausnahme nach § 30 Abs. 6, diskutierte Antragskriterien (AEVO,
    Betriebsführung, Härtefall, Fachgespräch, Befristung), Zuständigkeit und
    Praxis in BW (Zuständigkeit MLR/RP offen, landeseinheitliche Abstimmung
    angestrebt), Alternativen (§ 28 Abs. 2 und 3 BBiG). Die Vermerke sind
    verallgemeinert: keine Personen, keine Termine, keine Positionen
    einzelner Behörden. Der Artikel „Ausbilder/in & Eignung“ verweist darauf.
  - **Quellen** LwHwPrüfAnerkV (Aktualitätsprüfung über
    gesetze-im-internet.de) und Meisterprüfung im Gartenbau. **Glossar**
    „LwHwPrüfAnerkV“. Suchindex jetzt 706 Einträge, Nachbarn neu.
  - Tests: mini_s49 (19), smoke_bestand (16; Selbstverweis-Prüfung jetzt
    mit exakter ID), mini_s41–s45, mini_s48 grün.

## Tranche S48: Zugangsschutz — Auftrag 15.10.2026

> „Können wir ein Login-Fenster einführen, damit man nur mit Eingabe eines
> Passworts in das Tool reinkommt … Ein Hinweis mit einer E-Mail-Adresse an
> Hannes Pix oder Christoph Zilz, wenn man Zugang braucht. Und der Login soll
> gespeichert werden, damit das Passwort pro Gerät nur einmal eingegeben
> werden muss.“

- **S48 Zugangsschutz** ✅ — statischer Hoster, also keine Server-Anmeldung:
  Die Online-Fassung wird beim Deploy **verschlüsselt** (`tools/zugang_bauen.py`,
  AES-256-GCM, Schlüssel per PBKDF2-SHA-256 aus dem Secret `ZUGANG_PASSWORT`).
  Verschlüsselt: alle Inhalts- und Programmskripte als ein Paket
  (`assets/daten/inhalt.azw`, Klartext-Dateien gelöscht), Suchindex, alle
  Dateien unter `formulare/`, Offline-Datei (Hülle mit Anmeldefenster).
  `assets/js/zugang.js`: Anmeldefenster im Landesdesign, Passwortprüfung
  lokal über eine Probe, Schlüssel je Gerät im localStorage (Passwort nur
  einmal), „Abmelden“ im Menü, Hinweis bei Passwortwechsel, Dateien im
  Download-Center und E-Mail-Anlagen werden beim Abruf entschlüsselt.
  Hinweis „Noch keinen Zugang?“ mit Hannes Pix, Christoph Zilz und
  azubiwissen@pix-el.de (`kontakt.js` → `zugang`). Impressum ohne Anmeldung
  (`assets/js/rechtliches.js`, aus app.js herausgelöst; Datenschutz um den
  Zugangsschutz ergänzt). `noindex` für Suchmaschinen. Lokal/Repo bleibt
  der Schutz aus. Tests: Selbsttest 11/11 (CI), mini_s48 (28) +
  mini_s45/s43/s42/s41/smoke_bestand grün.
  **Grenze:** Solange das Repo öffentlich ist, sind die Inhalte im
  Quelltext lesbar — wirksam erst mit privatem Repo (Pages braucht dann
  GitHub Pro).

## Tranche S45–S47: Aktualitätsprüfung — Auftrag 15.10.2026

- **S45 Prüfwerkzeug und Workflow** ✅ — `tools/aktualitaet_pruefen.py`
  (nur Standardbibliothek + pypdf) prüft per Abruf, ob alles noch aktuell
  ist: **96 Links** aus allen Datenmodulen und dem Code (erreichbar,
  dauerhaft umgezogen, vorübergehend weitergeleitet, Fehlerseite trotz
  „200 OK“, optionale Kennwörter je Quelle; Startseiten-Weiterleitungen
  zählen nicht als Umzug), **50 lokale PDFs** gegen ihre Online-Fassung per
  **Textvergleich** (Seitenfüße herausgefiltert — sonst meldet jede
  Seitenverschiebung eine „neue Fassung“), **33 Gesetze** über den Stand im
  amtlichen XML von gesetze-im-internet.de (die 9 hinterlegten Volltexte
  direkt, die übrigen gegen die letzte Prüfung), **Vordrucke ohne
  Online-Fassung** nach Alter (5 Jahre) mit Bestätigungsfeld
  `bestaetigt: "JJJJ-MM"` (12 Monate Ruhe). Für 40 Dokumente, deren Link
  nur auf eine Übersichtsseite zeigte, hat `--pdf-suchen` die direkte
  PDF-Adresse gefunden (alle mit 100 % Textgleichheit) — erst damit
  vergleicht die Prüfung 50 statt 10 Dokumente. Kennwort für die
  Antragstermine der Betriebsanerkennung („20. April“, „20. September“):
  ändert das RP die Termine, meldet die Prüfung das.
  Workflow `aktualitaet.yml`: Knopf „Run workflow“ + montags 04:17 UTC;
  Selbsttest → Prüfung → Issue „Aktualitätsprüfung“ (Checkliste, Kommentar
  bei Handlungsbedarf, schließt sich bei „alles aktuell“) →
  `pruefstand.js` auf main (Pages-Lauf wird ausdrücklich angestoßen, weil
  Pushes des Workflow-Tokens keine anderen Workflows starten).
  Selbsttest (12 Fälle gegen einen lokalen Testserver) läuft auch in der CI.
  **Erster echter Lauf (15.10.2026):** 1 mit Handlungsbedarf — die
  amtliche BBiG-Fassung enthält einen neuen Hinweis: Mindestvergütung ab
  1.1.2027 bekannt gemacht (Bek. v. 30.9.2026 I Nr. 287); 6 zu beachten
  (alte Vordrucke ohne Online-Fassung: Anmeldebogen Externe 2020,
  Gewerbeaufsicht-Liste 2010, Merkblatt 2010, drei VwV); alle 9 Volltexte
  auf amtlichem Stand, alle übrigen 49 PDFs textgleich, kein defekter Link.
- **S46 Aktualisierungs-PRs und Prüfstand im Werkzeug** ✅ —
  `--aktualisieren` übernimmt, was maschinell geht: Gesetzes-Volltexte neu
  importieren (`gesetz_import.py`, danach Suchindex neu), neue PDF-Fassungen
  laden (Dateikopf bereinigt, Stand aus dem PDF nachgezogen), dauerhaft
  umgezogene Links eintragen. Der Workflow baut danach Herkunftsnachweis
  und Offline-Datei, prüft Offline-Gate und Dateiköpfe und öffnet den PR
  (Fallback: Branch + Link im Issue). In einer Repo-Kopie getestet: die
  neue BBiG-Fassung wird übernommen, Stand „10/2026“.
  Im Werkzeug: Seite **„Prüfstand“** (#/pruefstand; drei Kennzahlen,
  Handlungsbedarf, Zu beachten, Gesetzestabelle, Ablaufdaten,
  Funktionsweise), Prüfzeile und Etiketten im **Download-Center** und in den
  **Quellenkarten**, Link in der Fußzeile. Die Einzeldatei zeigt den
  Prüfstand ihres Baudatums und sagt das.
- **S47 Ablaufdaten** ✅ — `assets/js/ablaufdaten.js` führt zeitgebundene
  Inhalte mit `gueltigBis` und Fundstellen: MiAV-Tabelle (bis Beginnjahr
  2026), Infoblatt 2026, Termine der schriftlichen Prüfung Winter 2026/27,
  GOÄ-Hinweis „frühestens 2027“, angekündigte Verlegung der Winterprüfung
  ab 2027/28 (samt Fristberechnung in app.js). Die Prüfung meldet 60 Tage
  vorher „läuft bald ab“, danach „abgelaufen“; die Prüfstand-Seite rechnet
  das live gegen das heutige Datum.
  Tests: `mini_s45` (22, u. a. Selbsttest, Workflow-Bausteine, Etiketten,
  Zeitreise auf den 01.03.2027 → MiAV abgelaufen, Einzeldatei),
  `mini_s41`–`mini_s43`, `smoke_bestand` grün.
- **Nachbesserung nach dem ersten Lauf auf GitHub** ✅ — Der erste echte
  Lauf (15.10.2026) brach nach 60 Minuten ab: Von den GitHub-Servern aus
  antworteten Behördenserver kaum (Links 31 min, PDFs 10 min, Gesetzes-XML
  über 20 min). Jetzt hat jeder Abruf eine Gesamtfrist (Seiten 45 s,
  Dateien 150 s; auch gegen tröpfelnde Server). Nach einer
  Zeitüberschreitung gibt es keinen zweiten Versuch. Ein Server, der
  zweimal in Folge schweigt, wird für den Lauf übersprungen. Nach
  30 Minuten Netzzeit ist Schluss. Für Nicht-Erreichbares gilt das Ergebnis
  der letzten Prüfung, die durchkam (mit Datum, auch bei Gesetzen, deren
  Stand gegen den Volltext neu verglichen wird). Bericht, Prüfstand-Seite
  und Protokoll („Abrufe je Server“) nennen die betroffenen Server.
  Selbsttest 19/19 (neu: schweigender und tröpfelnder Server, Überspringen,
  Übernahme, Bericht). *(PR #90)*
- **Zweiter Lauf auf GitHub (15.10.2026)** ✅ — Der Lauf brauchte jetzt
  2 Minuten und legte Issue #91 an. Vom GitHub-Server aus ist
  **www.gesetze-im-internet.de nicht erreichbar** (72 Abrufe); alles andere
  antwortet. Dabei fiel eine Lücke auf: Die BBiG-Neufassung (PDF-Vergleich)
  ging verloren, weil Link und Gesetzesstand derselben Quelle durchkamen.
  Die Übernahme gilt jetzt **je Prüfart**: Der Prüfstand speichert, aus
  welcher Prüfart ein Befund stammt (`art`), und dieser Befund bleibt
  stehen, solange genau diese Prüfart nicht durchkommt. Auch Gesetze ohne
  Änderungsstand werden übernommen. Selbsttest 20/20; Simulation „Gesetzesserver
  gesperrt“ hält die BBiG-Neufassung und übernimmt 33/33 Gesetzesstände.
  Den vollständigen Prüfstand hat ein lokaler Lauf wiederhergestellt; die
  dabei gefundene **neue BBiG-Fassung** (Hinweis auf die
  Mindestvergütung ab 1.1.2027) ist übernommen: Dateikopf bereinigt,
  Stand 10/2026, Herkunftsnachweis und Offline-Datei neu gebaut. Danach:
  0 mit Handlungsbedarf · 6 zu beachten · 143 aktuell.

## Tranche S44: Impressum vervollständigt — Auftrag 15.10.2026

- **S44 Anbieterangaben aus pix-el.de übernommen** ✅ — das Impressum
  der Projektseite pix-el.de ist die Vorlage: Die Rechtliches-Seite nennt
  jetzt die **Angaben gemäß § 5 DDG** (Hannes Pix, Eisenbahnstraße 19,
  79241 Ihringen am Kaiserstuhl), die **E-Mail azubiwissen@pix-el.de**
  (klickbar, auch in den Antworten des Assistenten), den Link auf
  **pix-el.de**, **redaktionell verantwortlich nach § 18 Abs. 2 MStV**
  und die Erklärung zur **Verbraucherstreitbeilegung** — Wortlaut wie auf
  pix-el.de. GitHub-Issues bleiben als zweiter Rückmeldeweg. Alles liegt
  weiter in `kontakt.js` als einziger Quelle. Bewusst **nicht**
  übernommen: Umsatzsteuer- und Gewerbeangaben (gehören zu pix·el, nicht
  zwingend zu diesem Werkzeug). Verbliebener Platzhalter:
  Nachnutzungsregel für eigene Inhalte.
  Tests: `mini_s43` (26, u. a. § 5 DDG, Anschrift, mailto-Link, MStV),
  `mini_s42`, `smoke_bestand` grün.

## Tranche S43: Verantwortlicher Hannes Pix — Auftrag 15.10.2026

- **S43 Anbieterkennzeichnung auf Hannes Pix umgestellt** ✅ — das
  Werkzeug tritt als **privat entwickeltes Fachprojekt** auf; das
  Regierungspräsidium und „die Verwaltung“ werden nirgends mehr als
  Anbieter genannt. Fachliche Inhalte, die das Regierungspräsidium als
  **zuständige Stelle beschreiben** (Rechtslage), bleiben unverändert.
  Umgestellt: `kontakt.js` (einzige Quelle — Anbieter Hannes Pix,
  Einordnung „kein amtliches Angebot“, Rückmeldeweg GitHub-Issues; die
  Behördenfelder, die dienstliche E-Mail-Adresse @rpf.bwl.de und die
  Links auf Impressum/Datenschutz/Barrierefreiheit der Behörde sind
  entfernt), die komplette **Rechtliches-Seite** (Anbieter, © Hannes
  Pix, Haftung „privat gepflegte Fachinformation — keine Rechtsberatung,
  kein amtliches Angebot“), die **Kontakt-Antworten des Assistenten**,
  der **PDF-Export** (Fußnote und Aktenvermerk-Kopf ohne Behörde,
  Deckblatt „Wissensdatenbank für die grünen Berufe“), Fenstertitel und
  `site.webmanifest` („Azubi Wissen“ statt „— RP Freiburg“), Kopfzeile
  („Ausbildung grüne Berufe“), Fußzeile („kein amtliches Angebot“) und
  die README.
  **Offen beim Anbieter:** Welche E-Mail-Adresse öffentlich ins
  Impressum soll, ist bewusst Platzhalter („E-Mail-Kontakt wird
  ergänzt“) — bis dahin läuft Kontakt über GitHub-Issues. Die
  Nachnutzungsregel für eigene Inhalte bleibt ebenfalls Platzhalter.
  Tests: `mini_s43` (21, u. a. Rechtliches ohne Behördennennung, keine
  @rpf.bwl.de-Adresse, Manifest/Titel, Einzeldatei), `mini_s42`
  (Wortmarken-Zeile angepasst), `mini_s41`, `smoke_bestand` grün.

## Tranche S42: Öffentliches Repo ohne geschützte Inhalte — Auftrag 15.10.2026

- **S42 Geschützte Schriften und Logos ersetzt** ✅ — das Repo ist
  öffentlich, die bisherigen Assets waren es nicht: Die Web-EULA der
  Landes-CD-Schriften **BaWue Sans/Serif** (Luzi Type) verbietet die
  öffentliche Verteilung, Landeswappen und RPF-Logo sind geschützt. Ein
  Umschalter hätte nichts geholfen — die Dateien hätten weiter im Repo
  gelegen. Deshalb Ersatz statt Schalter:
  **Schriften:** Source Sans 3 (400/400i/600/600i/700/700i) und Source
  Serif 4 (400/700) von Adobe, SIL Open Font License 1.1 — frei
  verteilbar, stilistisch nah am bisherigen Bild (humanistische Sans +
  kräftige Serif), als woff2 lokal vendored (Latin-Umfang mit deutschen
  Anführungszeichen), OFL-Volltexte liegen bei. Theme-Variablen und
  @font-face in `bw-theme.css` umgestellt; die 16 BaWue-Dateien sind
  gelöscht.
  **Zeichen:** Das ohnehin eigene Favicon-Motiv „Keimling“ ist jetzt das
  Zeichen des Werkzeugs (`assets/logo/azubi-wissen-zeichen.svg`,
  abgerundete Kachel). Kopf- und Fußzeile tragen es mit der Wortmarke
  „Azubi Wissen“ als HTML-Text (`.bw-wortmarke` — Text bewusst nicht im
  SVG, damit er die Theme-Schriften nutzt); die drei RPF-Logodateien sind
  gelöscht. Der PDF-Export übernimmt das Zeichen automatisch.
  Angepasst: sw.js-Cache, Rechtliches-Seite (OFL-Hinweis statt
  BaWue/RPF), beide LIZENZ.md, README, CLAUDE.md §1/§3/§6 (neue
  Dauerregel: geschützte Landes-Assets niemals einchecken, auch nicht
  hinter einem Schalter).
  **Wichtig, offen:** Die Git-Historie enthält die geschützten Dateien
  weiterhin (alle Commits bis #84). Bereinigen hieße Historie neu
  schreiben (force-push auf main) — nur auf ausdrücklichen Wunsch;
  Alternative: Repo wieder privat stellen. Amtliche Vordrucke unter
  `formulare/` bleiben unverändert, sie sind zur Weitergabe bestimmt.
  Tests: `mini_s42` (19, u. a. Schriften wirklich geladen, keine
  BaWue-/RPF-Reste in Code und Einzeldatei), `mini_s41`, `smoke_bestand`
  grün. Einzeldatei 8,1 MB (schlanker: 8 statt 16 Fontdateien).

## Inhaltstranche S41: Duales Studium Landschaftsbau — Auftrag 14.10.2026

- **S41 Duales Studium Landschaftsbau (HSWT) eingepflegt** ✅ — die
  Studiengangsseite der Hochschule Weihenstephan-Triesdorf (Abschnitt
  „Landschaftsbau dual studieren“) ist ausgewertet und als neuer Artikel
  `verbundstudium-landschaftsbau` im Themenbereich „Vertrag &
  Ausbildungsstart“ eingepflegt — wie die EQ ein Weg in die Ausbildung,
  nur hochschulseitig. Der Artikel erklärt das **Verbundstudium** (4,5
  Jahre, zwei Abschlüsse: Gärtner/in Fachrichtung GaLaBau nach 3,5 Jahren
  am Ende des 5. Studiensemesters, Bachelor of Engineering nach dem 7.),
  den **Ablauf Jahr für Jahr** (Online-Bewerbung ab Mai; Zulassung im
  August; Ausbildungsbeginn 1. August mit 14 Monaten Vollzeit; erneute
  Bewerbung 1. Mai–1. Juli des Folgejahres; Einschreibung im September
  nur mit Fortführungsnachweis des Betriebs; Studienstart 1. Oktober;
  Semesterferien und Praxissemester im Betrieb — zusammen 24 Monate
  Praxis inkl. ÜBA und Berufsschule) und die **Zuständigkeiten**, auf die
  es in der Beratung ankommt: Der Betrieb kann in fast allen
  Bundesländern liegen — er braucht die Anerkennung als
  Ausbildungsbetrieb und den Kooperationsvertrag mit der HSWT, der
  Vertrag läuft über den HSWT-Vordruck „dual“ und muss **vor der
  Bewerbung vom zuständigen Amt bestätigt** sein; die überbetriebliche
  Ausbildung findet bei der **DEULA in Freising** statt, die beruflichen
  Prüfungen **in Bayern** — nicht bei der zuständigen Stelle des
  Betriebssitzes. Wie sich das im Einzelfall mit der Eintragung verzahnt,
  soll die Beratung mit der HSWT klären — der Artikel sagt das offen.
  Dazu Studienaufbau (7 Semester bzw. Teilzeit, kein NC, Vorpraktikum
  entfällt im dualen Modell), die Variante „Dual mit vertiefter Praxis“,
  die Verstetigungs-Vereinbarung zur Sozialversicherung, Rollenhinweise
  und 6 FAQ. Namen der HSWT-Ansprechpersonen bewusst nicht übernommen.
  Neu außerdem: Quelle `hswt-landschaftsbau` (Link auf die
  Studiengangsseite mit allen Vordrucken) und Glossarbegriff
  **„Verbundstudium (duales Studium)“**.
  **Nebenbefund des neuen Konsistenztests:** Drei ältere Quellen
  (`pflanze-bw`, `ihk-fehlzeiten`, `infodienst-gaertner`) erschienen in
  keiner Gruppe des Download-Baums — jetzt eingeordnet; `smoke_bestand`
  prüft ab sofort, dass **jede** Quelle im Baum auftaucht, und löst
  zusätzlich alle Nachbar-Verweise auf. (Die Testsammlung war mit dem
  Container verloren gegangen und ist als `smoke_bestand` (16) +
  `mini_s41` (26) neu aufgebaut.)
  Bestand danach: 42 Artikel, 134 FAQ, 137 Quellen, 39 Glossarbegriffe,
  Index 690 → 698 Einträge. *(PR #84)*

## Inhaltstranche S40: Anerkennungsverfahren als Vorlage — Auftrag 01.10.2026

- **S40 Praxis-E-Mail „Anerkennungsverfahren Ausbildungsbetrieb + Ausbilder“
  als allgemeine Vorlage** ✅ — die Beratung hat ihre E-Mail an einen Betrieb,
  der erstmals ausbilden will, samt allen Anlagen geliefert (Outlook-.msg).
  Daraus wurde die Vorlage `anerkennung-ausbildungsbetrieb`, jetzt
  **„Anerkennung als Ausbildungsbetrieb & Ausbilder/in — Unterlagen und
  Verfahren“**. Sie ersetzt den Entwurf aus S39, der mangels Vordruck nur
  Verfahren und Fristen nannte; zwei fast gleiche Vorlagen hätte niemand
  auseinanderhalten können. Aufbau wie im Original: (1) Anerkennung als
  Ausbildungsstätte, (2) Anerkennung als Ausbilder/in, (3) weiterer Ablauf
  mit Begehung durch den Gutachterausschuss, Bescheiden und erst danach
  Vertragsunterlagen. Verallgemeinert: Anrede, Beruf und Fachrichtung als
  Platzhalter, der Ausbildungsplan der gewählten Fachrichtung statt fest
  GaLaBau. **Keine Namen** aus der E-Mail (Empfänger, Dritte, Firma,
  Signatur). Ergänzt und belegt: die **Unbedenklichkeitsbescheinigung der
  Berufsgenossenschaft**, höchstens ein Jahr alt (§ 2 Abs. 6
  GartAusbStEignV, amtlicher Wortlaut geprüft; auch Nr. 9 des Antrags), die
  **Bilanzen der letzten drei Jahre** bzw. die Steuerbüro-Bestätigung (Blatt
  aus den Anlagen), die Antragstermine 20. April / 20. September, „keine
  Einstellung vor der Anerkennung“ (§ 27 Abs. 1 und 3 BBiG) und die Eintragung
  unverzüglich nach Vertragsschluss (§ 36 BBiG). Der Abschnitt zur Ausbilderin
  bzw. zum Ausbilder übernimmt wörtlich die Unterlagenliste und die
  § 30a-BZRG-Bestätigung aus S38. Das Hinweisfeld sagt, wann Abschnitt 2
  entfällt, und benennt eine offene Frage: Der Vordruck von 2006 verlangt
  unter Nr. 9 auch ein Führungszeugnis des Ausbildenden, die Praxis-E-Mail
  nicht.
  **Sechs neue Dokumente** unter `formulare/anerkennung/`: Antrag auf
  Anerkennung der Ausbildungsstätte (ausfüllbar, Stand 12/2006 — endlich der
  in S39 vermisste Vordruck), Merkblatt zur Anerkennung (08/2010),
  Bilanzen/Steuerbüro-Bestätigung (02/2018), Einverständniserklärung zur
  Veröffentlichung im Ausbildungsstättenverzeichnis (08/2010),
  Datenschutzhinweise der Regierungspräsidien (19.11.2020) und die Anschriften
  der Gewerbeaufsicht im Regierungsbezirk (12/2010 — die Quelle verlinkt die
  aktuellen Kontakte der Gewerbeaufsicht BW). Merkblatt und Einverständnis
  lagen als Word-Datei vor und sind als PDF ausgegeben; im Merkblatt ist
  dabei die persönliche E-Mail-Adresse im Fuß entfallen. Ausbilder-Antrag und
  GaLaBau-Plan aus der E-Mail sind mit dem Bestand identisch bzw. textgleich.
  Im Download-Center stehen alle sieben Unterlagen in der neuen Gruppe
  **„Anerkennung als Ausbildungsbetrieb & Ausbilder/in“** direkt nach
  „Verträge & Anträge“ (der Ausbilder-Antrag ist dorthin umgezogen); an der
  Vorlage hängen sie vorab angehakt, in der Einzeldatei eingebettet.
  Artikel `ausbilder`: Abschnitt zur Betriebsanerkennung mit § 27 Abs. 3
  BBiG, Unterlagen, Begehung und Bescheiden; FAQ erweitert, neue FAQ zum
  Unterlagenpaket. Die Ausbilder-Vorlage verweist auf die Gesamtvorlage.
  **Datenschutz-Fund:** Alle gelieferten PDFs trugen im Dateikopf (Autor,
  XMP) Namen oder Benutzerkürzel von Mitarbeitenden — und **zwölf schon
  eingecheckte Dateien** ebenso, darunter der Ausbilder-Antrag aus S38, die
  EQ-Unterlagen aus S36 und zwei Fachwerker-Pläne. Neu: `tools/pdf_metadaten.py`
  prüft alle PDFs und bereinigt einzelne Dateien (Autor und XMP raus, Text,
  Seiten und Formularfelder nachweislich unverändert, Darstellung
  pixelgleich geprüft). Alle 72 PDFs sind jetzt sauber; das **CI weist neue
  Dateien mit Personenangaben im Dateikopf zurück**. Ältere Fassungen bleiben
  in der Git-Historie.
  Bestand danach: 136 Quellen, 72 lokale PDFs, 17 Vorlagen, Index 683 → 690
  Einträge, Einzeldatei 8,5 MB.
  Tests: `mini_s40` (52), `mini_s38`/`mini_s39` auf Gesamtvorlage und neue
  Gruppe angepasst, `mini_s36`/`mini_s37`/`smoke_bestand` grün.

## Inhaltstranche S39: Vorlagen-Kategorien — Auftrag 01.10.2026

- **S39 Vorlagen nach dem Ausbildungsverlauf geordnet** ✅ — die drei alten
  Kategorien trennten nicht sauber: „Beratungsalltag“ sammelte vom
  Erstkontakt bis zur Berichtsheft-Erinnerung alles, „Vertragsangelegenheiten“
  mischte Vertragsstart, Auflösung und Ausbilderanerkennung. Neu sind **fünf
  Kategorien in der Reihenfolge, in der die Fälle auftreten**:
  **Vor der Ausbildung** (Interesse Gärtner/in und Fachwerker/in,
  Teilzeitausbildung, Ausbildung mit Kind) · **Ausbildungsbetriebe** (auf
  Wunsch der Beratung ergänzt: Anerkennung als Ausbildungsbetrieb,
  Anerkennung als Ausbilder/in, Betriebsbesuch) · **Vertrag &
  Ausbildungsstart** (Vertragsunterlagen, fehlende Unterlagen) · **Während
  der Ausbildung** (Vertragsänderung, Berichtsheft, Auflösungsvertrag) ·
  **Prüfung & Abschluss** (AP-Anmeldung, Externenprüfung, Stellungnahme
  zum Ausbildungsstand, Nachteilsausgleich, Verlängerung bei
  Nichtbestehen). `vorlagen.js` steht in derselben Reihenfolge, mit einem
  Abschnittskommentar je Kategorie. Den Umbau sichert ein Vergleich ab:
  Text, Betreff, Anlagen und Hinweise der 16 bisherigen Vorlagen sind
  unverändert, nur Kategorie und Reihenfolge sind neu.
  **Neue Vorlage „Anerkennung als Ausbildungsbetrieb — Verfahren &
  Fristen“** (17.) — die Antwort an Betriebe, die erstmals ausbilden wollen:
  Antrag bis 20. April bzw. 20. September, Begutachtung durch den
  Gutachterausschuss nach der Eignungsverordnung, wer welche Eignung
  nachweist, und der Satz, auf den es ankommt: Vor der amtlichen
  Anerkennung darf kein Ausbildungsverhältnis eingegangen und kein Platz
  zugesagt werden. Alles aus dem Bestand belegt (RP-Quelle
  `rp-anerkennung`, Artikel `ausbilder`, Fristenkalender). Anlagen: Antrag
  auf Anerkennung als Ausbilder/in, GartAusbStEignV, Verfahrensseite der
  Regierungspräsidien und der Ausbildungsplan der gewählten Fachrichtung.
  Einen Vordruck für die Betriebsanerkennung selbst kennt das Werkzeug
  nicht; das Hinweisfeld bittet, ihn nachzureichen, falls das RP einen
  verwendet.
  **Durchgängigkeit:** Das Kategorie-Etikett auf den Karten erscheint nur
  noch unter „Alle“; ist eine Kategorie gewählt, wiederholt es nur den
  Filter. Dieselbe Regel gilt jetzt in der Wissensdatenbank (Ausnahme
  „Eigene“, die Themen mischt) und bei Formulare & Quellen (Typ-Etikett).
  **Alte Lesezeichen:** `?kat=vertrag` und `?kat=pruefung` gibt es weiter;
  `?kat=beratung` und unbekannte Werte führen auf „Alle“, die Adresse wird
  bereinigt. Startseite und Modulbeschreibung nennen den neuen Bogen „vom
  Erstkontakt über Betrieb und Vertrag bis zur Prüfung“.
  Bestand danach: 17 Vorlagen, Index 682 → 683 Einträge.
  Tests: `mini_s39` (36), `mini_s38` auf die neue Kategorie angepasst,
  `mini_s36`/`mini_s37`/`smoke_bestand` grün.

## Inhaltstranche S38: Anerkennung als Ausbilder/in — Auftrag 30.09.2026

- **S38 Vorlage und Formular „Anerkennung als Ausbilder/in im Gartenbau"** ✅ —
  der Vordruck des RP Freiburg (Stand 12/2016) liegt jetzt unter
  `formulare/antrag-anerkennung-ausbilder-gartenbau.pdf`, erscheint im
  Download-Center unter „Verträge & Anträge", in der Suche und unter
  „Formulare & Links" im Artikel `ausbilder`. Online ist er nicht als PDF
  veröffentlicht; die Quelle verlinkt deshalb die Verfahrensbeschreibung der
  Regierungspräsidien und sagt das auch.
  Die **16. E-Mail-Vorlage** entstand aus dem Entwurf der Beratung und hängt
  das Formular an. Gegen den Vordruck geprüft und präzisiert: Der Lebenslauf
  braucht die Praxiszeiten **mit den jeweiligen Betrieben**, die fachliche
  Eignung belegt das Meister-, Techniker- oder Hochschulzeugnis. Dazu ein
  Satz, der die Vorlage erst praxistauglich macht: Das **erweiterte**
  Führungszeugnis stellt das Bürgerbüro nur gegen eine schriftliche
  Aufforderung der verlangenden Stelle aus (**§ 30a Abs. 2 BZRG**, im Wortlaut
  geprüft) — die E-Mail enthält diese Bestätigung gleich mit. Von der
  RP-Seite übernommen: Die Anerkennung gilt persönlich, beim Betriebswechsel
  ist keine neue nötig. Für die Beratung im Hinweisfeld: die Löschpflicht
  nach § 30a Abs. 3 BZRG.
  Artikel `ausbilder`: neuer Abschnitt zum Antragsverfahren (Betriebsleitung
  weist nur die persönliche Eignung nach, Ausbilder/in persönliche und
  fachliche), eine FAQ, § 30a BZRG als Rechtsgrundlage, BZRG als Linkquelle.
  **Aufgeräumt:** Die GartAusbStEignV stand seit S36 **doppelt** in
  `quellen.js` — beim Anlegen damals übersehen, dass es die ID schon gab.
  Zusammengeführt. Ebenso zwei Selbstverweise im Artikel `abschlusspruefung`
  (einer aus S35) entfernt. `smoke_bestand` prüft beides ab jetzt: keine
  doppelten IDs in irgendeinem Datenmodul, kein Artikel verlinkt auf sich.
  Bestand danach: 130 Quellen, 16 Vorlagen, 66 lokale PDFs. Index 679 → 682
  Einträge, Einzeldatei 7,7 MB (das Formular ist eingebettet, damit die
  E-Mail mit Anlage auch offline entsteht).
  Tests: `mini_s38` (32), `smoke_bestand` (28). *(PR #81)*

## Inhaltstranche S37: Fehlzeiten & Zulassung — Auftrag 15.09.2026

- **S37 Fehlzeiten & Zulassung zur Abschlussprüfung** ✅ — neuer Artikel
  `fehlzeiten-zulassung` (15 Abschnitte, 8 Fakten, 9 FAQ) im Themenbereich
  „Berufsschule & Prüfungen". Er räumt mit drei verbreiteten Irrtümern auf:
  Das BBiG nennt **keine Höchstzahl an Fehltagen**; der 10-%-Richtwert ist
  weder ein Anspruch auf Fehltage noch eine Ablehnungsgrenze; **Berufsschul-
  und Lehrgangstage sind selbst Ausbildungszeit** (§ 15 BBiG) und gehören
  nicht in die Fehlzeitenübersicht. Dazu die Zählregeln mit Rechenbeispiel
  (fünf statt sieben Tagen bei einer Wochen-Krankschreibung), was die
  Einzelfallprüfung bewertet, wer entscheidet (§ 46 Abs. 1 BBiG) und die für
  die Beratung zentrale Abgrenzung: **Nichtzulassung ist nicht Nichtbestehen**
  — § 21 Abs. 3 BBiG greift nur nach einer abgelegten Prüfung, sonst bleibt
  nur der Antrag nach § 8 Abs. 2 BBiG, den die **auszubildende Person** stellt.
  **Die örtliche 66/75-Tage-Staffel des RP Freiburg steht ausdrücklich als
  Praxisangabe im Artikel, nicht als Rechtsnorm** — für die 75-Tage-Schwelle
  gibt es keine öffentlich zugängliche Regelung, und § 46 Abs. 1 BBiG kann den
  Prüfungsausschuss auch darunter erforderlich machen.
  Neu außerdem: die **sechste Checkliste** „Fehlzeiten & Prüfungszulassung
  prüfen" (26 Punkte, beginnt bewusst mit der Zählweise), die **15. E-Mail-
  Vorlage** „Stellungnahme zum Ausbildungsstand anfordern" (fragt die fünf
  Leitfragen ab und erklärt dem Betrieb die Zählregeln), der Glossarbegriff
  und zwei Quellen (GärtnAusbV Anlage 3a, IHK-Rechenweise mit dem Hinweis auf
  die fehlende Zuständigkeit für die grünen Berufe).
  Alle Normzitate gegen den vendorierten Volltext geprüft; § 65 Abs. 2 Satz 2
  BBiG kam dabei als Fund dazu. Bestehende Kurzstellen in `krankmeldung` und
  `abschlusspruefung` verweisen jetzt auf den Tiefenartikel.
  Bestand danach: 41 Artikel, 126 FAQ, 129 Quellen, 38 Glossarbegriffe,
  6 Checklisten, 15 Vorlagen. Index 665 → 679 Einträge.
  Tests: `mini_s37` (44), `smoke_bestand` (18). *(PR #79)*

## Inhaltstranche S36: Einstiegsqualifizierung — Auftrag 09.09.2026

- **S36 Einstiegsqualifizierung (§ 54a SGB III)** ✅ — neuer Artikel
  `einstiegsqualifizierung` (12 Abschnitte, 8 Fakten, 8 FAQ) im Themenbereich
  „Vertrag & Ausbildungsstart". Kern ist die Frage, die in der Beratung am
  häufigsten falsch beantwortet wird: Für eine **geförderte** EQ ist die
  Eignung von Ausbildungsstätte und Ausbildungspersonal nach §§ 27–33 BBiG
  **keine Fördervoraussetzung** — der Betrieb muss also weder anerkannt sein
  noch einen Meister beschäftigen. Der rechtliche Grund steht in
  § 68 Abs. 2 BBiG; die Fachlichen Weisungen der BA sagen es wörtlich.
  Gegenprobe im Artikel: Wo die Anerkennung sehr wohl gebraucht wird (reguläre
  Ausbildung, § 27 Abs. 3 BBiG mit GartAusbStEignV) und was der Betrieb
  trotzdem können muss.
  **Acht Dokumente vendort** (`formulare/einstiegsqualifizierung/`): EQ-Vertrag,
  Qualifizierungsbausteine GaLaBau/Obstbau/Zierpflanzenbau, Ausbildungsnachweis,
  betriebliches Zeugnis, Praktikantenvertrag zur Berufsorientierung und die
  Fachlichen Weisungen der BA (**Anlage 1 zur Weisung 202607008, gültig ab
  15.07.2026**). Dazu drei Linkquellen (MiLoG, EQFAO, GartAusbStEignV) und die
  drei Werke in `GESETZ_QUELLE`, damit die §§-Zitate klicken.
  Neu außerdem: Glossarbegriff und die **fünfte Checkliste** „Einstiegs-
  qualifizierung prüfen" (22 Punkte) — ihr Maßstab ist ausdrücklich die
  **Durchführbarkeit**, nicht die Anerkennung, weil die Agentur für Arbeit im
  Zweifelsfall genau diese Einschätzung bei der zuständigen Stelle einholt.
  Alle Angaben gegen die Primärquellen geprüft (§ 54a SGB III, § 22 MiLoG,
  §§ 26/27/68 BBiG im Volltext, BA-Weisung im Wortlaut).
  Bestand danach: 40 Artikel, 117 FAQ, 127 Quellen, 37 Glossarbegriffe,
  5 Checklisten. Index 644 → 665 Einträge.
  Tests: `mini_s36` (37), `smoke_bestand` (18). *(PR #78)*

## Ausbaustufe v6: Bedeutungsnetz — Auftrag 10.08.2026

**Grundgedanke.** Eine Volltextsuche findet Wörter; gefragt wird aber nach
Sachverhalten. „Was gilt, wenn ein Azubi die Prüfung nicht besteht?" muss
bei § 21 Abs. 3 BBiG landen, auch ohne ein gemeinsames Wort. Genau das
leisten Vektoren: Zwei Texte über dasselbe Thema liegen nah beieinander,
alles Weitere ist Abstandsrechnung.

**Der Hebel ist, dass der Index schon existiert.** Aus K3/S1 liegt
`assets/daten/semantik-index.json` bereit (multilingual-e5-small, 384
Dimensionen, normalisierte Vektoren, Kosinus-Ähnlichkeit über
`AzubiSemantik.rang`). Er wird bisher für **eine** Funktion genutzt. Die
folgenden Stufen holen die übrigen aus demselben Index — ohne neue
Abhängigkeit, ohne zweiten Download.

- **N1 Gesetze im Bedeutungsnetz** ✅ — **335 Paragrafen** im Index (338
  minus drei aufgehobene). Der Assistent bietet klar passende Normen als
  Sprungziel an; der Trefferkorb wuchs von 16 auf 40, damit die Normen die
  Artikel nicht verdrängen. Index 554 → 1.529 KB.
  Belege: „Azubi durchgefallen, Ausbildung verlängern" → **§ 21 BBiG auf
  Platz 1** (kein gemeinsames Wort mit dem Normtext), „Probezeit" → § 20
  BBiG, „Urlaub 16-jährig" → § 19 JArbSchG. Der Schwellenwert **0,84** ist
  gemessen, nicht geraten: abseitige Fragen erreichen höchstens 0,813,
  treffende liegen darüber. Breite Fragen („was gilt, wenn jemand nicht
  besteht") führen erwartungsgemäß zu den allgemeinen Prüfungsnormen —
  dort trägt der Artikel die Auskunft und verlinkt § 21 selbst.
  Test: `mini_n1` (25). *(PR #72)*
- **N2 Verwandte Inhalte ohne Modell** ✅ — die nächsten Nachbarn jedes
  Eintrags werden **beim Bauen** gerechnet und als reine Schlüsselliste
  abgelegt (`assets/js/nachbarn.js`, **40 KB**, 458 Einträge). Titel und
  Ziel löst die Oberfläche aus den Datenmodulen auf — deshalb bleibt die
  Datei klein und ein geänderter Titel überall gleich. **„Passt inhaltlich
  dazu"** steht damit an Artikeln, Paragrafen, Vorlagen, Checklisten,
  Nachschlag-Karten und Dokumentkarten — **ohne den 150-MB-Download und
  auch in der Einzeldatei**, wo die Bedeutungssuche abgeschaltet ist.
  Geprüfte Verweise stehen darüber und werden nicht doppelt gezeigt.
  Damit Dokumente überhaupt Nachbarn haben können, wanderten die **116
  Quellen** in den Index (528 → 644 Einträge, 1.529 → 1.870 KB); der
  Trefferkorb des Assistenten wuchs mit (40 → 48), damit die Normen aus N1
  darin Platz behalten — `mini_n1` bestätigt das unverändert (§ 21 BBiG
  weiter auf Platz 1).
  Auswahl: höchstens 6 Nachbarn, davon 2 je Art (sonst hängen an einem
  Prüfungsartikel sechs Paragrafen und keine Vorlage). Schwelle **0,90**,
  gemessen: zwei beliebige Einträge ähneln sich im Median mit 0,840, im
  99. Perzentil mit 0,919 — die Auswahl trifft also die Rangfolge, die
  Schwelle schneidet den Rest ab; in den Stichproben liegt der letzte
  brauchbare Treffer bei 0,899, der erste unpassende bei 0,898.
  Zwei Regeln halten die Zeile brauchbar statt bloß rechnerisch richtig:
  an einer Dokumentkarte steht höchstens **ein** weiteres Dokument (sonst
  verweist ein Ausbildungsplan auf zwei Ausbildungspläne statt zurück in
  die Wissensbasis), und eine Zeile, die **nur** auf Dokumente derselben
  Sorte führt, entfällt ganz — die 14 Ausbildungsordnungen ähneln einander
  nur, weil sie Ausbildungsordnungen sind. Auf der Paragrafenseite fallen
  Vorgänger und Nachfolger heraus, weil sie schon als Knöpfe darüber stehen.
  Werkzeug: `tools/nachbarn_bauen.mjs` (kein Modell, Sekunden; läuft am
  Ende von `semantik_index_bauen.mjs` automatisch mit).
  Test: `mini_n2` (33). *(PR #76)*
- **N3 Verknüpfungs-Vorschläge** ✅ — `tools/verknuepfungen_pruefen.mjs`
  meldet vier Sorten offener Verbindungen: **Artikelpaare ohne
  Querverweis** (14), **Normen, die ein naher Artikel nie nennt** (9
  Artikel), **Dokumente ohne `artikel:`-Zuordnung** (5) und die
  Themen-Drift aus N4. Redaktionswerkzeug für die Inhaltspflege, **nicht**
  in der Oberfläche: es ändert nichts und schlägt nur vor. Kein Modell,
  keine npm-Abhängigkeit, Laufzeit Sekunden — es rechnet auf den fertigen
  Vektoren. `--top N` kürzt, `--md` gibt Markdown aus.
  Zitate erkennt es in allen Schreibweisen des Werkzeugs (`§ 8 JArbSchG`,
  `§ 22 Abs. 1 BBiG`, `§§ 34–36 BBiG`, `§§ 22, 23 JArbSchG`) — inklusive
  der Rechtsgrundlagen-Liste, sonst meldet der Bericht zitierte Normen als
  fehlend.
  Die Schwellen sind nicht gesetzt, sondern **gemessen und im Bericht
  ausgewiesen**: jede der drei Vergleichsarten bekommt ihre Verteilung
  (Median, 90 %, 99 %, Maximum) und das Perzentil der eingestellten
  Schwelle. Artikelpaare 0,90 (93,9. Perzentil), Normen 0,91 (99,5.),
  Dokumente 0,90 (99,6.). Bei 0,92 meldet der Artikelabschnitt **nichts**
  mehr — die Querverlinkung aus R2 sitzt.
  Test: `mini_n3` (21). *(PR #77)*
- **N4 Themen-Cluster** — **Wartungsbericht ✅, sichtbare Ansicht weiter
  offen.** Automatische Gruppen konkurrieren mit den neun fachlich
  gesetzten Themenbereichen; in der Oberfläche wäre das ein Rückschritt.
  Als Abschnitt 4 von N3s Werkzeug beantwortet der Bericht die nützliche
  Hälfte: Welcher Artikel liegt im Schnitt näher an einem fremden
  Themenbereich als an seinem eigenen? 18 Artikel driften, am deutlichsten
  „Nachteilsausgleich, Fachpraktiker & Förderwege" (+0,043 Richtung
  Fachwerker) und „Überstunden & Mehrarbeit" (+0,034 Richtung Arbeitszeit).
  Das sind Redaktionshinweise, keine Umsortierung — die **Entscheidung über
  eine sichtbare Cluster-Ansicht bleibt beim Fachbereich**.
- **N5 Belegte Antworten (RAG)** *(gesperrt — Bedingungen unten)* — die
  Retrieval-Hälfte läuft bereits: `assistent.js` sucht die nächstliegenden
  Inhalte und setzt die Antwort aus Bausteinen mit §§-Quellenangaben
  zusammen. Es fehlt allein der generative Teil. Der ist **heute nicht
  zulässig**:
  - Ein Cloud-Modell verstößt gegen die Zero-Trust-Vorgabe (`CLAUDE.md` §2,
    keine externen Requests) und scheidet bei Personenbezug ohnehin aus
    (§2.1: produktiv nur über BITBW/LVN).
  - Ein lokales generatives Modell wäre mehrere GB — das Embedding-Modell
    mit 150 MB ist bereits opt-in.
  - Fachlich wiegt schwerer: Das Werkzeug sagt an jeder Stelle
    „Fachinformation, keine Rechtsberatung". Ein Modell, das aus §§ frei
    formuliert, erzeugt genau das Gegenteil — unter dem Namen der
    Ausbildungsberatung.

  *Bedingung für die Freigabe:* ein im LVN gehostetes Modell über BITBW.
  Dann ist der Anschluss klein, weil das Retrieval steht. *DoD (später):*
  Antworten ausschließlich aus belegten Fundstellen, jede Aussage mit
  Quelle, Verweigerung bei fehlendem Beleg, Protokollierung der Fundstellen.

**Warum die Reihenfolge so ist.** N1 verbessert die bestehende Suche
sofort. N2 macht daraus eine zweite Funktion ohne Zusatzkosten. N3/N4
richten sich an die Inhaltspflege und ändern nichts an der Oberfläche.
N5 wartet auf eine Entscheidung, die nicht hier fällt.

**Unterschiede zur Vorlage aus dem anderen Projekt.** Dort wachsen Notizen
frei und mehrere Personen teilen sich einen Bestand; hier sind die Inhalte
amtlich, fest und werden beim Bauen eingebettet — kein Nachrechnen zur
Laufzeit, kein Aktualitätsproblem, kein geteilter Bestand. Die
Sub-Brain-Architektur (Bereiche herausnehmen, Vektoren dabei löschen) wird
erst relevant, wenn **eigene Inhalte** eingebettet werden sollen: Die
stehen nicht im gebauten Index und lägen als Vektoren in der lokalen
Datenbank. Dann gilt: Inhalt gelöscht = Vektor gelöscht. Für die
Repo-Inhalte braucht es das nicht, sie sind öffentlich und ohne
Personenbezug.

## Dauerpflege

- Mindestvergütung jährlich (Bundesanzeiger) · Stand-Datum in `wissen.js`
- Handreichungs-Fassungen nachziehen (Quellenvermerke!)
- Bei Gesetzesänderungen (BBiG, JArbSchG, BUrlG, ArbZG, ArbSchG, EntgFG,
  KSchG, TzBfG, AEVO): `python3 tools/gesetz_import.py` (Volltext-Modul)
- Nach jeder Inhaltsänderung: `build_singlefile.py --release` + Commit
  (bei neuen Artikeln/FAQ zusätzlich `node tools/semantik_index_bauen.mjs`;
  einmalig `npm i @huggingface/transformers` — reines Build-Werkzeug, zur
  Laufzeit bleibt alles vendored. Seit N1 gehört auch `gesetzestexte.js`
  zu den eingelesenen Modulen, ein Lauf dauert rund zehn Minuten.)
