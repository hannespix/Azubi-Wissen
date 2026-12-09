// wissen.js — Wissensbasis „Rechte & Pflichten in der Berufsausbildung“.
// Fachlich gepflegte, statische Datenbasis (keine personenbezogenen Daten).
//
// PFLEGEHINWEISE
//  - Stand-Datum unten aktualisieren, wenn Inhalte geprüft/geändert werden.
//  - Mindestausbildungsvergütung (Artikel "mindestverguetung"): Werte werden
//    jährlich im Bundesanzeiger bekannt gegeben -> Tabelle ergänzen.
//  - Textformat in `text`-Feldern: Absätze durch Leerzeile, Aufzählungen mit
//    "- " am Zeilenanfang, **fett** für Hervorhebungen. Kein HTML.
//  - Querverweise: [[artikel-id]] oder [[artikel-id|Linktext]] in fakten,
//    abschnitte.text, faq.a und rollen erlaubt — NICHT im kurz-Feld
//    (Trefferlisten zeigen kurz unformatiert). Normzitate („§ 20 BBiG“,
//    „§§ 34–36 BBiG“) werden automatisch verlinkt, wenn das Werk in
//    GESETZ_QUELLE (app.js) eingetragen ist.
//  - Detailstufen: kurz+fakten = Stufe 1 (Kurzübersicht); Abschnitte mit d:2
//    ab Stufe "Standard"; d:3 nur in Stufe "Ausführlich".
window.WISSEN = {
  stand: "Oktober 2026",
  hinweis: "Fachinformation der Ausbildungsberatung — sorgfältig geprüft, aber keine Rechtsberatung im Einzelfall. Maßgeblich sind Gesetz, Ausbildungsordnung und Tarifvertrag in der jeweils geltenden Fassung.",

  themen: [
    { id: "vertrag",         titel: "Vertrag & Ausbildungsstart",      kurz: "Vom Ausbildungsvertrag über die Eintragung bis zur Probezeit — so beginnt die Ausbildung rechtssicher." },
    { id: "pflichten-azubi", titel: "Pflichten der Auszubildenden",    kurz: "Lernpflicht, Berichtsheft, Berufsschule, Krankmeldung — was Azubis leisten müssen." },
    { id: "pflichten-betrieb", titel: "Pflichten der Ausbildenden",    kurz: "Planmäßig ausbilden, freistellen, kostenlose Ausbildungsmittel, Zeugnis — die Pflichten des Betriebs." },
    { id: "verguetung",      titel: "Vergütung & Geld",                kurz: "Mindestausbildungsvergütung, Überstunden, Fortzahlung, Sachbezüge und Sozialversicherung." },
    { id: "arbeitszeit",     titel: "Arbeitszeit, Pausen & Urlaub",    kurz: "Arbeitszeitgesetz und Jugendarbeitsschutz, Pausen, freie Tage und Urlaubsansprüche." },
    { id: "schule-pruefung", titel: "Berufsschule & Prüfungen",        kurz: "Zwischen- und Abschlussprüfung, Zulassung, Wiederholung und Verlängerung der Ausbildung." },
    { id: "konflikt-ende",   titel: "Konflikte, Kündigung & Ende",     kurz: "Konflikte lösen, Kündigungsregeln, Aufhebung, Betriebswechsel und das Ende der Ausbildung." },
    { id: "beratung",        titel: "Ausbildungsberatung & Aufsicht",  kurz: "Zuständige Stelle, Aufgaben der Ausbildungsberatung, Aktenvermerke und Förderwege." },
    { id: "fachwerker",      titel: "Fachwerker-Ausbildung Gartenbau", kurz: "Die § 66-Ausbildung für Menschen mit Behinderung: Voraussetzungen, Verfahren, Modelle, Prüfungen und Förderung." }
  ],

  artikel: [

  /* =================== Vertrag & Ausbildungsstart =================== */
  {
    id: "ausbildungsvertrag",
    thema: "vertrag",
    titel: "Der Berufsausbildungsvertrag",
    kurz: "Vor Beginn der Ausbildung schließen Ausbildende und Azubi einen Berufsausbildungsvertrag. Sein wesentlicher Inhalt muss spätestens vor Ausbildungsbeginn niedergelegt werden — seit 2025 auch digital in Textform.",
    stichworte: ["Vertrag", "Ausbildungsvertrag", "Niederschrift", "Vertragsinhalt", "unterschreiben", "Textform", "digital", "Vertragsstrafe", "Eltern", "minderjährig"],
    recht: [
      { n: "§ 10 BBiG", t: "Vertrag" },
      { n: "§ 11 BBiG", t: "Vertragsniederschrift" },
      { n: "§ 12 BBiG", t: "Nichtige Vereinbarungen" }
    ],
    fakten: [
      "Der Vertrag kommt formfrei zustande — die **Niederschrift des wesentlichen Inhalts** ist aber Pflicht, spätestens vor Beginn der Ausbildung (§ 11 BBiG).",
      "Seit 2025 genügt statt Papier auch die **Textform** (z. B. PDF), wenn das Dokument für die Azubis zugänglich, speicher- und ausdruckbar ist.",
      "Bei **[[jugendliche|Minderjährigen]]** müssen die gesetzlichen Vertreter (i. d. R. beide Elternteile) den Vertrag mit abschließen.",
      "**Vertragsstrafen sind nichtig** — ebenso Abreden, die Schadensersatz ausschließen oder Azubis nach dem Ende binden (§ 12 BBiG).",
      "Azubis (und gesetzliche Vertreter) erhalten eine **Ausfertigung der Niederschrift**."
    ],
    abschnitte: [
      { t: "Was in den Vertrag gehört", d: 2, text: "Die Niederschrift muss mindestens enthalten (§ 11 Abs. 1 BBiG):\n\n- Art, sachliche und zeitliche Gliederung sowie **Ziel** der Ausbildung (Berufsbezeichnung)\n- **Beginn und Dauer** der Ausbildung\n- Ausbildungsmaßnahmen **außerhalb der Ausbildungsstätte** (z. B. überbetriebliche Lehrgänge)\n- **tägliche Ausbildungszeit**\n- Dauer der **Probezeit**\n- **Zahlung und Höhe der Vergütung** sowie deren Zusammensetzung, auch die Vergütung oder der Ausgleich von Überstunden\n- Dauer des **Urlaubs**\n- Voraussetzungen einer **Kündigung**\n- Hinweis auf anwendbare **Tarifverträge, Betriebs- oder Dienstvereinbarungen**\n- **Form des Ausbildungsnachweises** (schriftlich oder elektronisch)" },
      { t: "Formulare der zuständigen Stelle", d: 2, text: "Für die grünen Berufe stellt die zuständige Stelle (in Baden-Württemberg das Regierungspräsidium) Musterverträge bereit. Sie enthalten alle Pflichtangaben und den betrieblichen Ausbildungsplan als Anlage. Wer die Muster nutzt, vermeidet Rückfragen bei der [[eintragung|Eintragung]]." },
      { t: "Nichtige Vereinbarungen (§ 12 BBiG)", d: 3, text: "Nichtig sind insbesondere:\n\n- Vereinbarungen, die Azubis **für die Zeit nach dem Ende** der Ausbildung in ihrer beruflichen Tätigkeit beschränken. Ausnahme: Innerhalb der **letzten sechs Monate** darf vereinbart werden, dass im Anschluss ein Arbeitsverhältnis eingegangen wird.\n- **Vertragsstrafen** jeder Art\n- der **Ausschluss oder die Beschränkung von Schadensersatzansprüchen**\n- **Pauschalierungen** von Schadensersatz\n\nSolche Klauseln sind unwirksam, auch wenn sie unterschrieben wurden — der übrige Vertrag bleibt bestehen." },
      { t: "Digitaler Vertragsschluss seit 2025", d: 3, text: "Mit dem Vierten Bürokratieentlastungsgesetz genügt seit 1. Januar 2025 die **Textform** für die Vertragsniederschrift: Der Vertrag kann z. B. als PDF übermittelt werden. Voraussetzung ist, dass das Dokument den Azubis zugänglich ist, gespeichert und gedruckt werden kann und der Empfang nachweisbar ist. Die klassische Papierform mit Unterschrift bleibt zulässig und ist in der Praxis weiterhin verbreitet." },
      { t: "Änderungen im laufenden Ausbildungsverhältnis", d: 3, text: "Wesentliche Änderungen — etwa [[teilzeit-verkuerzung|Verkürzung, Verlängerung oder Wechsel in Teilzeit]], eine neue Fachrichtung oder ein [[ausbilder|Ausbilderwechsel]] — werden als **Änderungsvertrag** schriftlich festgehalten und der zuständigen Stelle unverzüglich zur [[eintragung|Nachtragung im Verzeichnis]] gemeldet (§ 36 Abs. 1 BBiG). So bleiben Verzeichnis, Vergütungsstaffel und Prüfungstermin stimmig. Mündliche Nebenabreden vermeiden: Was nicht niedergelegt ist, führt später zu Beweisproblemen." }
    ],
    rollen: {
      azubi: "Unterschreibe nichts, was du nicht verstanden hast — die Ausbildungsberatung erklärt dir den Vertrag kostenlos. Prüfe besonders Beginn, Dauer, Vergütung und Urlaub. Du bekommst eine eigene Ausfertigung: gut aufbewahren.",
      betrieb: "Verwenden Sie den Mustervertrag der zuständigen Stelle und reichen Sie ihn **vor Ausbildungsbeginn** mit Ausbildungsplan zur Eintragung ein. Bei Minderjährigen: Unterschriften beider Elternteile und ärztliche Erstuntersuchung nicht vergessen.",
      beratung: "Typische Mängel bei der Vertragsprüfung: fehlende Überstundenregelung, Vergütung unter Mindestniveau, unzulässige Kostenklauseln (z. B. Lehrgangskosten bei Abbruch), fehlende Unterschrift eines Elternteils. Vor Eintragung beanstanden und Korrektur anfordern."
    },
    faq: [
      { f: "Muss der Ausbildungsvertrag schriftlich sein?", a: "Der Vertrag selbst kommt formfrei zustande, aber der wesentliche Inhalt muss spätestens vor Ausbildungsbeginn niedergelegt werden — klassisch auf Papier mit Unterschrift oder seit 2025 in Textform (z. B. als PDF). Ohne Niederschrift verstößt der Betrieb gegen § 11 BBiG; der Vertrag bleibt trotzdem gültig." },
      { f: "Wer muss bei Minderjährigen unterschreiben?", a: "Der Vertrag mit einer/einem minderjährigen Auszubildenden braucht die Zustimmung der gesetzlichen Vertreter — in der Regel unterschreiben beide Elternteile." },
      { f: "Sind Vertragsstrafen im Ausbildungsvertrag erlaubt?", a: "Nein. Vertragsstrafen sind nach § 12 Abs. 2 BBiG nichtig — ebenso Klauseln, die Schadensersatz ausschließen oder pauschalieren." },
      { f: "Was gilt, wenn der Betrieb den Vertrag nicht einreicht?", a: "Der Vertrag bleibt wirksam — aber ohne [[eintragung|Eintragung]] fehlt am Ende die Zulassungsgrundlage für die Abschlussprüfung, und der Betrieb verletzt seine Pflicht aus § 36 BBiG. Azubis sollten nachfragen und sich notfalls an die [[ausbildungsberatung|Ausbildungsberatung]] wenden — sie fordert die Unterlagen beim Betrieb an." }
    ],
    verwandt: ["eintragung", "probezeit", "mindestverguetung"]
  },

  {
    id: "eintragung",
    thema: "vertrag",
    titel: "Eintragung & zuständige Stelle",
    kurz: "Jedes Ausbildungsverhältnis wird in das Verzeichnis der Berufsausbildungsverhältnisse eingetragen. Für die grünen Berufe ist in Baden-Württemberg das Regierungspräsidium die zuständige Stelle.",
    stichworte: ["Eintragung", "Verzeichnis", "Lehrlingsrolle", "anmelden", "Registrierung", "zuständige Stelle", "Regierungspräsidium", "Unterlagen"],
    recht: [
      { n: "§§ 34–36 BBiG", t: "Verzeichnis der Berufsausbildungsverhältnisse" },
      { n: "§ 32 JArbSchG", t: "Ärztliche Erstuntersuchung" },
      { n: "§§ 27–30 BBiG", t: "Eignung von Ausbildungsstätte und Personal" }
    ],
    fakten: [
      "Der Ausbildende beantragt **unverzüglich nach Vertragsschluss** die Eintragung (§ 36 BBiG).",
      "Eingetragen wird nur, wenn der Vertrag dem BBiG entspricht und **Ausbildungsstätte und Ausbildungspersonal geeignet** sind.",
      "Bei Minderjährigen muss die Bescheinigung über die **[[jugendliche|ärztliche Erstuntersuchung]]** vorliegen — fehlt sie, kann nicht eingetragen werden. Findet der Betrieb keine untersuchende Praxis, hilft der Abschnitt „Wenn keine Praxis untersuchen will“ weiter.",
      "Die **Eintragung ist für Azubis gebührenfrei** (§ 36 Abs. 2 BBiG).",
      "**Änderungen** (Ausbilderwechsel, Verkürzung, vorzeitige Lösung …) sind der zuständigen Stelle unverzüglich mitzuteilen."
    ],
    abschnitte: [
      { t: "Benötigte Unterlagen", d: 2, text: "Zur Eintragung gehören üblicherweise:\n\n- der unterschriebene **[[ausbildungsvertrag|Berufsausbildungsvertrag]]** (alle Ausfertigungen)\n- der **betriebliche Ausbildungsplan** (sachliche und zeitliche Gliederung)\n- bei Minderjährigen die **[[jugendliche|ärztliche Erstuntersuchung]]** (§ 32 JArbSchG)\n- Angaben zur **[[ausbilder|Ausbildereignung]]**, falls noch nicht bekannt\n- ggf. Nachweise zu **[[teilzeit-verkuerzung|Verkürzung]]** oder Teilzeitausbildung" },
      { t: "Im Gartenbau: Ausfertigungen und Anlagen", d: 3, text: "Das Hinweisblatt der zuständigen Stelle legt die Stückzahlen fest — sie unterscheiden sich nach Fachrichtung:\n\n- **Berufsausbildungsvertrag: 3-fach**\n- **Anlage überbetriebliche Ausbildung: 4-fach** — im Garten- und Landschaftsbau die AuGaLa-Anlage, in allen übrigen Fachrichtungen die DEULA-Anlage\n- **betrieblicher Ausbildungsplan** (ausgefüllt): 1-fach\n- **Zeugnis des letzten allgemeinbildenden Schulabschlusses** als Kopie\n- bei Verbund- oder kooperativer Ausbildung: **Kooperationsvertrag**\n- bei unter 18-Jährigen: **ärztliche Bescheinigung über die Erstuntersuchung** (§ 32 Abs. 1 JArbSchG)\n- bei Verkürzung: **Zeugnis der Hochschulreife** bzw. Abschlusszeugnis der vorherigen Berufsausbildung (Kopie)\n\nDrei Stolpersteine aus der Praxis: Im ausfüllbaren Vertragsformular ist **zuerst der Beruf im Dropdown** zu wählen (bei dualem Studium zusätzlich das Feld „gekoppelt mit“). Die **achtstellige Betriebsnummer der Ausbildungsstätte** (§ 18i Abs. 1 / § 18k Abs. 1 SGB IV) gehört zwingend in den Vertrag (§ 34 Abs. 2 Nr. 10 BBiG). Und der **Urlaubsanspruch ist für jedes Kalenderjahr getrennt** einzutragen — bei Minderjährigen unterschreiben außerdem **beide Elternteile bzw. alle gesetzlichen Vertreter**." },
      { t: "Zuständige Stelle für die grünen Berufe", d: 2, text: "Für die Berufsbildung in der Landwirtschaft einschließlich **Gartenbau** ist in Baden-Württemberg das **Regierungspräsidium** zuständige Stelle nach dem BBiG. Es führt das Verzeichnis, überwacht und berät die Ausbildungsbetriebe (§ 76 BBiG), organisiert die Prüfungen und registriert die Ausbildungsverträge. Für Industrie-, Handels- und Handwerksberufe sind dagegen IHK bzw. Handwerkskammer zuständig." },
      { t: "Prüfung vor Eintragung", d: 3, text: "Vor der Eintragung prüft die zuständige Stelle insbesondere:\n\n- Entspricht der Vertrag dem **BBiG und der Ausbildungsordnung** (Berufsbezeichnung, Dauer, Vergütung, Urlaub)?\n- Ist die **Ausbildungsstätte geeignet** (§ 27 BBiG) — nach Art und Einrichtung, und steht die Zahl der Azubis in angemessenem Verhältnis zur Zahl der Fachkräfte?\n- Sind Ausbildende und Ausbilder **persönlich und fachlich geeignet** (§§ 28–30 BBiG)?\n\nWird ein Mangel festgestellt, fordert die zuständige Stelle zur Nachbesserung auf; die Eintragung kann bis dahin zurückgestellt werden." }
    ],
    rollen: {
      azubi: "Frag nach, ob dein Vertrag eingetragen ist — die Eintragung ist Voraussetzung für die Zulassung zur Abschlussprüfung. Deine Ansprechstelle bei Fragen ist die Ausbildungsberatung des Regierungspräsidiums.",
      betrieb: "Reichen Sie den Vertrag unmittelbar nach Abschluss ein — nicht erst nach Ausbildungsbeginn. Melden Sie jede Änderung (Ausbilderwechsel, Adresse, vorzeitige Lösung) unverzüglich, sonst stimmen Verzeichnis und Prüfungsunterlagen nicht.",
      beratung: "Bei der Eintragungsprüfung auf das Fachkräfte-Azubi-Verhältnis, aktuelle Ausbildereignung und Vollständigkeit des Ausbildungsplans achten. Rückfragen dokumentieren — sie sind oft der erste Kontaktpunkt für spätere Beratungsfälle."
    },
    faq: [
      { f: "Wo wird der Ausbildungsvertrag im Gartenbau angemeldet?", a: "Bei der zuständigen Stelle für die grünen Berufe — in Baden-Württemberg beim Regierungspräsidium. Es trägt den Vertrag in das Verzeichnis der Berufsausbildungsverhältnisse ein." },
      { f: "Kostet die Eintragung etwas?", a: "Für die Auszubildenden ist die Eintragung gebührenfrei (§ 36 Abs. 2 BBiG)." },
      { f: "Was passiert, wenn der Vertrag Mängel hat?", a: "Die zuständige Stelle beanstandet den Mangel (z. B. Vergütung unter Mindestniveau, fehlende Überstundenregelung, unzulässige Kostenklausel) und fordert die Korrektur an — die Eintragung wird bis zur Nachbesserung zurückgestellt. Typische Stolperstellen zeigt der Artikel zum [[ausbildungsvertrag|Berufsausbildungsvertrag]]." }
    ],
    verwandt: ["ausbildungsvertrag", "zustaendige-stelle", "ausbilder"]
  },

  {
    id: "probezeit",
    thema: "vertrag",
    titel: "Die Probezeit",
    kurz: "Jede Ausbildung beginnt mit einer Probezeit von mindestens einem und höchstens vier Monaten. In dieser Zeit können beide Seiten jederzeit ohne Frist und ohne Angabe von Gründen schriftlich kündigen.",
    stichworte: ["Probezeit", "Probemonate", "kündigen Probezeit", "Anfang", "testen", "Verlängerung Probezeit"],
    recht: [
      { n: "§ 20 BBiG", t: "Probezeit" },
      { n: "§ 22 Abs. 1 BBiG", t: "Kündigung während der Probezeit" }
    ],
    fakten: [
      "Dauer: **mindestens 1, höchstens 4 Monate** — die genaue Länge steht im Vertrag.",
      "Kündigung in der Probezeit: **jederzeit, ohne Frist, ohne Gründe** — aber zwingend **schriftlich**.",
      "Die Probezeit dient beiden Seiten: Eignung für den Beruf und Zusammenarbeit prüfen.",
      "Wird die Ausbildung während der Probezeit **um mehr als ein Drittel unterbrochen** (z. B. Krankheit), kann eine vertragliche Verlängerung um den Unterbrechungszeitraum vereinbart sein."
    ],
    abschnitte: [
      { t: "Kündigung in der Probezeit", d: 2, text: "Die Kündigung muss **schriftlich** erfolgen (Papier mit Unterschrift — E-Mail genügt nicht). Bei minderjährigen Azubis muss die Kündigung des Betriebs den **gesetzlichen Vertretern** zugehen; kündigen die Azubis selbst, brauchen sie deren Zustimmung. Ein Grund muss nicht angegeben werden. Besonderer Kündigungsschutz (z. B. Mutterschutz, Schwerbehinderung) gilt aber auch in der Probezeit." },
      { t: "Probezeit sinnvoll nutzen", d: 3, text: "Die Probezeit ist kein Wartezeitraum, sondern Arbeitsphase:\n\n- **Betrieb:** früh Rückmeldung geben, Ausbildungsplan von Anfang an umsetzen, bei Zweifeln das Gespräch suchen — nicht bis zur letzten Woche warten.\n- **Azubi:** Fragen stellen, das [[berichtsheft|Berichtsheft]] von Beginn an führen, bei Problemen früh die [[ausbildungsberatung|Ausbildungsberatung]] einschalten.\n\nEine Kündigung „auf den letzten Drücker“ kurz vor Ablauf ist zulässig, sorgt aber regelmäßig für Konflikte — die Ausbildungsberatung kann vorher vermitteln." },
      { t: "Verlängerung bei langer Unterbrechung", d: 3, text: "Das BBiG sieht keine automatische Verlängerung vor. Die Rechtsprechung erlaubt aber Vertragsklauseln, nach denen sich die Probezeit **um den Zeitraum einer Unterbrechung verlängert**, wenn die Ausbildung um mehr als ein Drittel der Probezeit unterbrochen war (z. B. längere Krankheit). Maßgeblich ist die konkrete Vertragsklausel." }
    ],
    rollen: {
      azubi: "Eine Kündigung in der Probezeit trifft dich ohne Vorwarnung? Lass Datum des Zugangs und Schriftform prüfen — und sprich mit der Ausbildungsberatung über einen schnellen Wechselbetrieb, damit keine Lücke entsteht.",
      betrieb: "Führen Sie in der Probezeit mindestens ein dokumentiertes Zwischengespräch. Wenn Sie kündigen: schriftlich, nachweisbarer Zugang, bei Minderjährigen an die Eltern. Melden Sie die Lösung der zuständigen Stelle.",
      beratung: "Probezeitkündigungen kurz vor Ablauf sind ein häufiger Beratungsanlass. Prüfpunkte: Schriftform, Zugang (bei Minderjährigen an gesetzliche Vertreter), Datum, besonderer Kündigungsschutz. Bei Vermittlungswunsch schnell handeln — Wechsel in einen anderen Betrieb mit Anrechnung der Zeit ist oft die beste Lösung."
    },
    faq: [
      { f: "Wie lange darf die Probezeit in der Ausbildung dauern?", a: "Mindestens einen Monat, höchstens vier Monate (§ 20 BBiG). Üblich sind drei bis vier Monate." },
      { f: "Kann mir in der Probezeit einfach so gekündigt werden?", a: "Ja — in der Probezeit können beide Seiten jederzeit ohne Frist und ohne Begründung kündigen. Die Kündigung muss aber schriftlich erfolgen, und besonderer Kündigungsschutz (z. B. bei Schwangerschaft oder Schwerbehinderung) bleibt bestehen. Nach der Probezeit gelten die deutlich strengeren Regeln der [[kuendigung|Kündigung]]." },
      { f: "Zählt die Probezeit zur Ausbildungszeit?", a: "Ja — die Probezeit ist der erste Abschnitt des Ausbildungsverhältnisses, wird voll vergütet und zählt komplett zur Ausbildungsdauer. Auch das [[berichtsheft|Berichtsheft]] wird ab dem ersten Tag geführt." }
    ],
    verwandt: ["kuendigung", "ausbildungsvertrag", "konflikte"]
  },

  {
    id: "jugendliche",
    thema: "vertrag",
    titel: "Minderjährige Azubis: ärztliche Untersuchung & Schutz",
    kurz: "Wer unter 18 ist, darf die Ausbildung nur mit ärztlicher Erstuntersuchung beginnen. Nach dem ersten Jahr ist eine Nachuntersuchung Pflicht — sonst gilt ein Beschäftigungsverbot.",
    stichworte: ["minderjährig", "unter 18", "Jugendliche", "ärztliche Untersuchung", "Erstuntersuchung", "Nachuntersuchung", "Jugendarbeitsschutz", "U18"],
    recht: [
      { n: "§ 32 JArbSchG", t: "Ärztliche Erstuntersuchung" },
      { n: "§ 33 JArbSchG", t: "Erste Nachuntersuchung" },
      { n: "§ 44 JArbSchG", t: "Kosten der Untersuchungen" },
      { n: "JArbSchG", t: "Besondere Schutzvorschriften für Jugendliche" }
    ],
    fakten: [
      "**Erstuntersuchung:** vor Beginn der Ausbildung, Bescheinigung darf bei Aufnahme **nicht älter als 14 Monate** sein.",
      "**Nachuntersuchung:** vor Ablauf des ersten Beschäftigungsjahres; liegt die Bescheinigung 14 Monate nach Beginn nicht vor, gilt ein **Beschäftigungsverbot**. Der zuständigen Stelle ist sie **bis zur Anmeldung zur Zwischenprüfung** zur Einsicht vorzulegen (§ 35 Abs. 2 BBiG).",
      "Die Untersuchungen sind für Jugendliche **kostenfrei** — das Land trägt die Kosten (§ 44 JArbSchG). Nötig ist dafür der **Untersuchungsberechtigungsschein** der zuständigen Behörde (in der Regel die Gemeinde).",
      "**Praxislage:** Immer mehr Arztpraxen lehnen die Untersuchung ab. Die erstattungsfähige Gebühr liegt seit 1976 bei **23,32 €**, marktüblich sind über 80 €. Eine Pflicht zur Durchführung besteht für Ärztinnen und Ärzte nicht.",
      "Für unter 18-Jährige gelten zusätzlich die **besonderen Arbeitszeit- und Schutzregeln** des JArbSchG."
    ],
    abschnitte: [
      { t: "Ablauf in der Praxis", d: 2, text: "Die Untersuchung führt eine Ärztin/ein Arzt eigener Wahl durch (Berechtigungsschein über die Gemeinde). Der Betrieb erhält nur die **Bescheinigung**, nicht die medizinischen Details. Der Betrieb muss die Bescheinigung aufbewahren und bei der Eintragung des Vertrags vorlegen." },
      { t: "Wenn keine Praxis untersuchen will", d: 2, text: "Seit einiger Zeit lehnen viele Praxen die Jugendarbeitsschutzuntersuchung ab. Grund ist die Gebühr: Erstattungsfähig sind **23,32 €** — ein Satz von 1976, während marktüblich über 80 € aufgerufen werden. Ohne Untersuchung darf der oder die Jugendliche nicht beschäftigt werden, und wir können den Vertrag nicht eintragen. Das trifft im Sommer ganze Jahrgänge.\n\nWas in dieser Lage hilft:\n\n- **Alle Fachrichtungen dürfen untersuchen.** Es gibt keine rechtliche Begrenzung auf Kinder- und Jugendmedizin — auch Hausarztpraxen, Betriebsärztinnen und -ärzte sowie der Öffentliche Gesundheitsdienst kommen in Frage. Die Arztwahl ist frei, also lohnt die Suche über die Kinderarztpraxis hinaus.\n- **Ablehnen ist erlaubt.** Eine Pflicht zur Durchführung lässt sich aus keiner Vorschrift ableiten; eine Praxis kann jederzeit absagen. Streit darüber führt nicht weiter.\n- **Privat abrechnen ist zulässig.** Praxen dürfen die Untersuchung als Selbstzahlerleistung anbieten (üblich rund 81,62 €, 3,5-facher Steigerungssatz der GOÄ). Sie müssen vorher **wirtschaftlich aufklären** — der Preis muss also vor dem Termin auf dem Tisch liegen.\n- **Der Betrieb darf die Rechnung übernehmen.** Nach Auskunft der Bundesärztekammer ist das möglich. Für viele Betriebe der schnellste Weg, den Ausbildungsstart zu retten.\n\nDer **Landesausschuss für Berufsbildung** empfiehlt der Landesregierung, die Gebührenerstattung auf 96,60 € anzuheben; der Entwurf der neuen Gebührenordnung für Ärzte sieht 96,90 € vor, tritt aber frühestens 2027 in Kraft. Bis dahin soll eine Übergangslösung zwischen Kassenärztlichen Vereinigungen und Kostenträgern gefunden werden. Die vollständige Empfehlung mit Handreichung liegt im Download-Center." },
      { t: "Fristen im Blick behalten", d: 3, text: "- Erstuntersuchung: Bescheinigung bei **Ausbildungsbeginn nicht älter als 14 Monate**.\n- Nachuntersuchung: **im letzten Monat des ersten Beschäftigungsjahres** vorlegen lassen; spätestens **14 Monate nach Beginn** muss sie vorliegen, sonst darf der/die Jugendliche nicht weiterbeschäftigt werden.\n- Der Betrieb soll rechtzeitig (etwa 9 Monate nach Beginn) schriftlich an die Nachuntersuchung erinnern.\n\nWird der/die Azubi während der Ausbildung 18, entfallen künftige Nachuntersuchungen." },
      { t: "Weitere Schutzregeln für unter 18-Jährige", d: 3, text: "Neben den Untersuchungen enthält das JArbSchG eigene Schutzstandards:\n\n- **[[arbeitszeit-jugendliche|Arbeitszeit, Pausen und Nachtruhe]]** sind enger begrenzt als bei Erwachsenen\n- **gefährliche Arbeiten** (§ 22 JArbSchG) sind verboten, soweit sie nicht unter Aufsicht zum Ausbildungsziel gehören — im grünen Bereich relevant etwa bei Pflanzenschutzmitteln, Motorsäge und bestimmten Maschinen\n- **Akkord- und tempoabhängige Arbeiten** sind untersagt (§ 23 JArbSchG)\n- vor Beginn und bei wesentlichen Änderungen ist über **Unfall- und Gesundheitsgefahren zu unterweisen** (§ 29 JArbSchG)\n\nDer Betrieb muss das JArbSchG und die Aufsichtsbehörde im Betrieb **aushängen**, wenn Jugendliche beschäftigt werden (§ 47 JArbSchG)." }
    ],
    rollen: {
      azubi: "Die Untersuchung kostet dich nichts — den Berechtigungsschein bekommst du bei deiner Gemeinde. Findet deine Kinderarztpraxis keinen Termin oder lehnt sie ab: Jede Arztpraxis darf untersuchen, auch die Hausarztpraxis. Ohne Nachuntersuchung darfst du nach 14 Monaten nicht mehr beschäftigt werden, also kümmere dich rechtzeitig um den Termin.",
      betrieb: "Ohne Erstuntersuchung dürfen Sie Jugendliche gar nicht erst beschäftigen; ohne Nachuntersuchung endet die Beschäftigungserlaubnis 14 Monate nach Beginn. Erinnerungsfristen ins Fristenbuch aufnehmen. Wenn keine Praxis untersuchen will: über die Kinderarztpraxis hinaus suchen (jede Fachrichtung darf), notfalls die private Rechnung übernehmen — das ist zulässig und rettet oft den Ausbildungsstart.",
      beratung: "Bei Betriebsbesuchen Bescheinigungen zeigen lassen. Fehlende Nachuntersuchung ist ein klassischer, schnell behebbarer Mangel — schriftlich mit Frist anfordern und Wiedervorlage setzen. Bei Meldungen „kein Arzt untersucht“ die vier Wege aus der LAB-Handreichung durchgehen, statt die Eintragung schlicht zu vertagen."
    },
    faq: [
      { f: "Braucht jeder Azubi eine ärztliche Untersuchung?", a: "Nur Jugendliche unter 18 Jahren: vor Ausbildungsbeginn die Erstuntersuchung (§ 32 JArbSchG) und vor Ablauf des ersten Jahres die Nachuntersuchung (§ 33 JArbSchG). Volljährige brauchen keine Untersuchung nach dem JArbSchG." },
      { f: "Keine Arztpraxis will die Untersuchung machen — was jetzt?", a: "Erstens: Die Suche nicht auf Kinder- und Jugendmedizin beschränken. Untersuchen darf jede Ärztin und jeder Arzt, unabhängig von der Fachrichtung — auch Hausarztpraxen, Betriebsärztinnen und -ärzte und der Öffentliche Gesundheitsdienst; die Arztwahl ist frei. Zweitens: Absagen sind rechtlich zulässig, eine Pflicht zur Durchführung gibt es nicht. Drittens: Die Praxis darf die Untersuchung als Selbstzahlerleistung anbieten (üblich rund 81,62 €) und muss dabei vorher über die Kosten aufklären. Hintergrund ist die erstattungsfähige Gebühr von 23,32 €, die seit 1976 nicht angepasst wurde." },
      { f: "Darf der Betrieb die Arztrechnung übernehmen?", a: "Ja. Rechnet die Praxis privat ab, kann der Ausbildungsbetrieb die Rechnung übernehmen — die Bundesärztekammer hat das ausdrücklich bestätigt. Für viele Betriebe ist das der schnellste Weg, wenn der Ausbildungsbeginn sonst am fehlenden Nachweis scheitert. Der reguläre Weg bleibt der Untersuchungsberechtigungsschein der Gemeinde: Damit trägt das Land die Kosten (§ 44 JArbSchG)." },
      { f: "Was passiert, wenn die Nachuntersuchung fehlt?", a: "14 Monate nach Ausbildungsbeginn gilt ohne Nachweis ein Beschäftigungsverbot — der Betrieb darf die/den Jugendlichen nicht weiterbeschäftigen, bis die Bescheinigung vorliegt." },
      { f: "Gelten die Schutzregeln auch nach dem 18. Geburtstag?", a: "Nein — mit Volljährigkeit endet der Anwendungsbereich des JArbSchG. Ab dann gelten die allgemeinen Regeln des Arbeitszeitgesetzes ([[arbeitszeit-erwachsene|Arbeitszeit für Erwachsene]]); nur die Anrechnungs- und Freistellungsregeln für Berufsschule und Prüfungen gelten über § 15 BBiG für alle Azubis weiter." }
    ],
    verwandt: ["arbeitszeit-jugendliche", "eintragung", "ausbildungsvertrag"]
  },

  {
    id: "einstiegsqualifizierung",
    thema: "vertrag",
    titel: "Einstiegsqualifizierung (EQ) — der Weg vor der Ausbildung",
    kurz: "Die betriebliche Einstiegsqualifizierung nach § 54a SGB III bereitet vier bis zwölf Monate lang auf eine Ausbildung vor. Sie ist keine Berufsausbildung — deshalb muss der Betrieb dafür weder anerkannt sein noch einen Meister beschäftigen.",
    stichworte: ["EQ", "Einstiegsqualifizierung", "54a", "Praktikum", "Langzeitpraktikum", "EQ Plus", "Vorbereitung", "Qualifizierungsbausteine", "Praktikantenvertrag", "Agentur für Arbeit", "vor der Ausbildung"],
    recht: [
      { n: "§ 54a SGB III", t: "Einstiegsqualifizierung" },
      { n: "§ 26 BBiG", t: "Andere Vertragsverhältnisse" },
      { n: "§ 68 BBiG", t: "Berufsausbildungsvorbereitung" },
      { n: "§ 22 MiLoG", t: "Ausnahme vom Mindestlohn" },
      { n: "§ 8 BBiG", t: "Verkürzung nach der EQ" }
    ],
    fakten: [
      "**Vier bis höchstens zwölf Monate**, in Vollzeit oder in Teilzeit ab **20 Wochenstunden** (§ 54a Abs. 2 SGB III).",
      "Grundlage ist ein Vertrag nach **§ 26 BBiG** — also **keine Berufsausbildung**, sondern ein anderes Vertragsverhältnis.",
      "**Der Betrieb muss kein anerkannter Ausbildungsbetrieb sein und keinen Meister beschäftigen**: Die Eignung nach §§ 27–33 BBiG ist ausdrücklich **keine Fördervoraussetzung**. Die Agentur für Arbeit will damit auch nicht oder nicht mehr ausbildende Betriebe gewinnen.",
      "Fachlich muss der Betrieb trotzdem liefern können — die vereinbarten **Qualifizierungsbausteine** müssen echt vermittelt werden.",
      "Der Vertragsabschluss wird der **zuständigen Stelle angezeigt**; in Baden-Württemberg trägt das [[zustaendige-stelle|Regierungspräsidium]] ihn in das **Verzeichnis der Praktikantenverhältnisse** ein.",
      "Über die **Förderung entscheidet die Agentur für Arbeit** — Zuschuss zur Vergütung höchstens **276 € im Monat** plus pauschalierter Sozialversicherungsbeitrag.",
      "Zum Schluss: **betriebliches Zeugnis** vom Betrieb, auf Antrag zusätzlich das **Zertifikat der zuständigen Stelle**.",
      "Eine EQ verkürzt die spätere Ausbildung **nicht automatisch** — die Verkürzung wird nach [[teilzeit-verkuerzung|§ 8 BBiG]] gesondert beantragt."
    ],
    abschnitte: [
      { t: "Was die EQ ist — und was nicht", d: 2, text: "Die Einstiegsqualifizierung ist ein **betriebliches Langzeitpraktikum mit Förderung**, das gezielt auf einen anerkannten Ausbildungsberuf vorbereitet. Sie steht im **Vorfeld** der Ausbildung und gehört zur Berufsausbildungsvorbereitung.\n\nDaraus folgt die wichtigste Abgrenzung für die Beratung:\n\n- Der Vertrag ist **kein [[ausbildungsvertrag|Berufsausbildungsvertrag]]**, sondern ein Vertrag nach § 26 BBiG.\n- Es entsteht **kein Ausbildungsverhältnis** und kein Arbeitsverhältnis.\n- Die Zeit wird **nicht automatisch** auf eine spätere Ausbildung angerechnet.\n\nÜber § 26 BBiG gelten aber viele Ausbildungsregeln entsprechend — unter anderem die Pflicht zu einer angemessenen Vergütung (§ 17 Abs. 1 BBiG), die Regeln zu Probezeit und Kündigung sowie das [[zeugnis|Zeugnis]]." },
      { t: "Der Betrieb muss nicht anerkannt sein", d: 2, text: "Das ist die Frage, die in der Beratung am häufigsten falsch beantwortet wird. Die Fachlichen Weisungen der Bundesagentur für Arbeit sagen es wörtlich:\n\n> Um mit der EQ-Förderung auch nicht oder nicht mehr ausbildende Betriebe für die Ausbildung zu gewinnen, ist das Vorliegen der Eignung der Ausbildungsstätte und des Ausbildungspersonals im Sinne der §§ 27–33 BBiG nicht Voraussetzung für eine Förderung.\n\nEin Gartenbaubetrieb kann also eine EQ durchführen, obwohl er **noch nie ausgebildet hat**, **nicht als Ausbildungsstätte anerkannt ist** oder **derzeit keinen Ausbilder nach §§ 28–30 BBiG** beschäftigt. Die fehlende Anerkennung allein ist kein Ablehnungsgrund.\n\nDer rechtliche Grund steht in **§ 68 Abs. 2 BBiG**: Die §§ 27 bis 33 BBiG gelten nur für Berufsausbildungsvorbereitung, die **nicht** im Rahmen des SGB III oder einer vergleichbaren öffentlich geförderten Maßnahme durchgeführt wird. Bei einer geförderten EQ greifen sie deshalb nicht. Bei einem rein privaten Praktikum ohne Förderung können sie sehr wohl entsprechend gelten — deshalb lohnt zu Beginn die Frage: **echte EQ nach § 54a SGB III oder einfach ein Praktikum?**" },
      { t: "Was der Betrieb trotzdem können muss", d: 2, text: "„Nicht anerkannt“ heißt nicht „egal“. Inhalt und Vermittlung müssen geeignet sein, auf den Ausbildungsberuf vorzubereiten, und die geplanten **Qualifizierungsbausteine** gehören in den Vertrag. Der baden-württembergische Vordruck verlangt außerdem eine **verantwortliche Praktikumsleitung** namentlich.\n\nFür die fachliche Einschätzung durch die Ausbildungsberatung sind vier Fragen praktisch:\n\n- Wer leitet die Person im Alltag an, und welche gärtnerische Qualifikation oder Berufserfahrung bringt diese Person mit?\n- Welche Tätigkeiten stehen im Betrieb tatsächlich an?\n- Kann der Betrieb die angekreuzten Bausteine über die vereinbarte Dauer wirklich abdecken?\n- Läuft die EQ auf einen [[ausbildungsvertrag|Ausbildungsvertrag]] zu, oder ersetzt sie einen?\n\nDas ist eine **Qualitätsprüfung der Maßnahme**, keine Anerkennungsprüfung nach §§ 27–30 BBiG. Die Bewertungsmaßstäbe sind unterschiedlich, und dieser Unterschied sollte im Vermerk auch benannt werden." },
      { t: "Wenn die Agentur für Arbeit nachfragt", d: 2, text: "Der Arbeitgeber bestätigt im Förderantrag, dass er den EQ-Vertrag der zuständigen Stelle angezeigt hat. Bestehen Zweifel daran **oder an den Voraussetzungen des Betriebs, eine EQ im Sinne des Gesetzes durchführen zu können**, soll die Agentur für Arbeit eine **Bestätigung bzw. Einschätzung der zuständigen Stelle** einholen.\n\nGenau an dieser Stelle kommt die Ausbildungsberatung ins Spiel. Die Frage lautet dann **nicht** „Erfüllt der Betrieb alle Voraussetzungen für eine Anerkennung als Ausbildungsbetrieb?“, sondern: **„Ist dieser Betrieb fachlich und organisatorisch in der Lage, die vereinbarte Einstiegsqualifizierung sinnvoll durchzuführen?“**" },
      { t: "Vertrag, Anzeige und Unterlagen in Baden-Württemberg", d: 2, text: "Für Gärtner/in stellen die Regierungspräsidien einen eigenen **Einstiegsqualifizierungsvertrag nach § 54a SGB III** bereit — **3-fach** auszufertigen. Er enthält Beginn und Ende, Probezeit (in Wochen), Vergütung und abgeführten Sozialversicherungsbeitrag, tägliche und wöchentliche Qualifizierungszeit, Urlaub nach BUrlG bzw. JArbSchG, den vorgesehenen Berufsschulbesuch, die zuständige Agentur für Arbeit und die verantwortliche Praktikumsleitung. Oben trägt das Regierungspräsidium die **Nummer im Verzeichnis der Praktikantenverhältnisse** ein.\n\nDazu gehören je Fachrichtung die **Qualifizierungsbausteine** als Anlage — im Garten- und Landschaftsbau sind aus zwanzig Bausteinen (Rasenpflege, Pflege von Beeten und Pflanzungen, Pflasterarbeiten, wassergebundene Decken, Entwässerung, Teichbau, Trockenmauerbau, Gehölzschnitt, Bodenkunde, Staudenverwendung u. a.) **mindestens drei** anzukreuzen; für Obstbau und Zierpflanzenbau gibt es eigene Formulare.\n\n**Die Registrierung des EQ-Vertrags ist keine Anerkennung des Betriebs als Ausbildungsstätte.** Das gehört in jedes Beratungsgespräch, damit später niemand überrascht ist." },
      { t: "Wer gefördert werden kann", d: 3, text: "§ 54a Abs. 4 SGB III nennt drei Gruppen:\n\n- bei der Agentur gemeldete **Ausbildungsbewerberinnen und -bewerber mit eingeschränkten Vermittlungsperspektiven**, die auch nach den Nachvermittlungsaktionen keine Stelle haben\n- **Ausbildungsuchende, die noch nicht in vollem Maße über die Ausbildungsreife verfügen**\n- **lernbeeinträchtigte und sozial benachteiligte** Ausbildungsuchende\n\nFür **Menschen mit Behinderungen** kann eine EQ auch gefördert werden, wenn sie auf eine Ausbildung nach [[fw-grundlagen|§ 66 BBiG]] vorbereitet — für die Fachwerkerausbildung im Gartenbau ist die EQ deshalb ein regulärer Zugangsweg.\n\nDie Zugehörigkeit zum förderfähigen Personenkreis stellt **die Agentur für Arbeit** fest, nicht das Regierungspräsidium — auch dann, wenn der Betrieb die Person selbst gefunden hat.\n\nDie Anordnung des BA-Verwaltungsrats (EQFAO) setzt zwei Vorrangregeln: Die Vermittlung in eine **betriebliche Ausbildung geht der EQ vor**, und die Förderung soll **vorrangig Ausbildungsuchenden ohne (Fach-)Abitur** zugutekommen — bei (Fach-)Abitur ist sie nur im begründeten Einzelfall möglich (befristet bis 31.12.2029)." },
      { t: "Ausschlüsse", d: 3, text: "Nach § 54a Abs. 5 SGB III ist eine Förderung ausgeschlossen, wenn die Person\n\n- bereits eine EQ **im selben Betrieb oder Unternehmen** durchlaufen hat oder\n- in den **letzten drei Jahren** vor Beginn im Unternehmen oder einem verbundenen Unternehmen **versicherungspflichtig beschäftigt** war.\n\nDasselbe gilt, wenn die EQ **im Betrieb der Eltern, Ehegatten oder Lebenspartner** stattfindet. Für vorzeitig gelöste Ausbildungsverhältnisse sieht das Gesetz eine Ausnahme vor." },
      { t: "Dauer, Beginn und Zeit im Betrieb", d: 3, text: "Gefördert werden **vier bis zwölf Monate**. Nach der EQFAO müssen grundsätzlich **mindestens 70 Prozent der Gesamtzeit im Betrieb** stattfinden; nimmt die Person an einem erforderlichen Berufssprachkurs teil, kann dieser Anteil sinken.\n\nBeim Beginn wirkt der Vorrang der Ausbildungsvermittlung nach: Für Bewerberinnen und Bewerber nach § 54a Abs. 4 Nr. 1 SGB III soll die Förderung in der Regel **nicht vor dem 1. Oktober** beginnen, für die übrigen Gruppen **nicht vor dem 1. August**. Die EQ soll im Regelfall **im Monat vor dem nächsten Ausbildungsjahr enden** — damit der Übergang in die Ausbildung passt." },
      { t: "Berufsschule", d: 3, text: "Die EQ ist kein Ausbildungsvertrag, aber die Schule bleibt wichtig. Auf die Einhaltung einer bestehenden **Berufsschulpflicht** ist hinzuwirken; darüber hinaus wird ausdrücklich empfohlen, die Teilnehmenden in der **entsprechenden Fachklasse mitlaufen** zu lassen. Der BW-Vertrag hat dafür ein eigenes Feld.\n\nDas zahlt sich doppelt aus: Der Übergang in die Ausbildung fällt leichter, und eine spätere [[teilzeit-verkuerzung|Verkürzung]] wird plausibler. Bei schulpflichtigen Teilnehmenden die schulrechtliche Einordnung **früh** klären, nicht erst im November." },
      { t: "Geld: Zuschuss, Vergütung, Mindestlohn", d: 3, text: "Der Arbeitgeber kann einen Zuschuss zur vereinbarten Vergütung erhalten — **höchstens 276 Euro monatlich** (§ 54a Abs. 1 SGB III) — zuzüglich des pauschalierten Anteils am Gesamtsozialversicherungsbeitrag. Den **aktuellen Förderbetrag** veröffentlicht die BA gesondert; die tatsächlich gezahlte Vergütung kann höher liegen, tarifliche Regelungen sind einzuhalten. Der Zuschuss ist **vor Beginn** zu beantragen.\n\nDer **gesetzliche Mindestlohn gilt für die EQ nicht** (§ 22 Abs. 1 Satz 2 Nr. 4 MiLoG) — ebenso wenig für ein Orientierungspraktikum bis zu drei Monaten. Die [[mindestverguetung|Mindestausbildungsvergütung]] der regulären Ausbildung ist damit ausdrücklich **nicht** der Maßstab; über § 26 BBiG bleibt es aber bei einer **angemessenen** Vergütung.\n\nWährend der EQ besteht Versicherungspflicht in Kranken-, Pflege-, Renten- und Arbeitslosenversicherung sowie in der gesetzlichen Unfallversicherung. Bei Minderjährigen gilt das [[arbeitszeit-jugendliche|Jugendarbeitsschutzgesetz]] — im Gartenbau besonders bei Maschinen, Fahrzeugen, Pflanzenschutzmitteln und Arbeitszeiten." },
      { t: "Zeugnis, Zertifikat und der Weg in die Ausbildung", d: 3, text: "Nach § 54a Abs. 3 SGB III bescheinigt der Betrieb die vermittelten Fertigkeiten, Kenntnisse und Fähigkeiten. Empfohlen ist ein **betriebliches Zeugnis mit differenzierter Leistungsbeurteilung** — es ist die Grundlage für das **Zertifikat**, das die zuständige Stelle **auf Antrag des Arbeitgebers oder der teilnehmenden Person** ausstellt. Beide sind darauf hinzuweisen, dass sie es beantragen müssen; von allein kommt es nicht.\n\nEine erfolgreiche EQ führt **nicht automatisch** ins zweite Ausbildungsjahr. Richtig ist: Auszubildende und Ausbildende können nach **§ 8 Abs. 1 BBiG gemeinsam eine Verkürzung beantragen**; die zuständige Stelle kürzt, wenn zu erwarten ist, dass das Ausbildungsziel in der kürzeren Zeit erreicht wird. Der EQ-Vertrag sagt es selbst: Über die Anrechnung entscheidet die zuständige Stelle.\n\nSobald die reguläre Ausbildung beginnen soll, gelten die normalen Regeln vollständig — die Ausbildungsstätte muss nach **§ 27 Abs. 3 BBiG** anerkannt sein (für Gärtner/in nach der GartAusbStEignV), und es braucht einen persönlich und fachlich geeigneten [[ausbilder|Ausbilder]]. Ein Meistertitel ist dafür der klassische, aber nicht der einzige Weg (§ 30 BBiG). **Wer die EQ als Einstieg plant, klärt die Anerkennung am besten schon während der EQ** — sie braucht Vorlauf." },
      { t: "Vier Sätze, die in der Beratung häufig falsch fallen", d: 3, text: "**„Der Betrieb ist nicht anerkannt, also geht keine EQ.“** — Falsch. Die Eignung nach §§ 27–33 BBiG ist keine Fördervoraussetzung.\n\n**„Ohne Meister keine EQ.“** — Falsch. Eine formale Ausbildereignung nach §§ 28–30 BBiG verlangt die EQ nicht.\n\n**„Dann kann also jeder Betrieb eine EQ machen.“** — Ebenfalls falsch. Der Betrieb muss die vereinbarten Inhalte tatsächlich vermitteln können; bei Zweifeln holt die Agentur die Einschätzung der zuständigen Stelle ein.\n\n**„Nach der EQ bildet der Betrieb einfach weiter aus.“** — Falsch. Vor der regulären Ausbildung müssen Anerkennung der Ausbildungsstätte und Ausbildereignung vorliegen." }
    ],
    rollen: {
      azubi: "Eine EQ ist kein verlorenes Jahr, sondern ein Türöffner: vier bis zwölf Monate im Betrieb, mit Vergütung und Sozialversicherung. Geh möglichst in die Berufsschulklasse mit und führe den Ausbildungsnachweis von Anfang an — beides hilft dir, wenn es um den Ausbildungsvertrag und eine Verkürzung geht. Und denk daran: Das Zertifikat der zuständigen Stelle bekommst du nur auf Antrag.",
      betrieb: "Sie müssen für eine EQ weder anerkannter Ausbildungsbetrieb sein noch einen Meister beschäftigen. Beantragen Sie den Zuschuss **vor Beginn** bei der Agentur für Arbeit, kreuzen Sie mindestens drei Qualifizierungsbausteine an und reichen Sie den Vertrag 3-fach beim Regierungspräsidium ein. Wenn Sie danach ausbilden wollen: Anerkennung als Ausbildungsstätte und Ausbildereignung rechtzeitig während der EQ klären.",
      beratung: "Zuerst klären: echte EQ nach § 54a SGB III oder nur ein Praktikum? Danach nicht die Anerkennungsvoraussetzungen prüfen, sondern die Durchführbarkeit — Praktikumsleitung, tatsächliche Tätigkeiten, Bausteine, Dauer. Auf Substitution achten: Hat der Betrieb seine Ausbildungstätigkeit verringert und durch EQ-Plätze ersetzt? Die Einschätzung für die Agentur für Arbeit sauber begründen und den Maßstabsunterschied im Vermerk benennen."
    },
    faq: [
      { f: "Muss der Betrieb für eine Einstiegsqualifizierung anerkannter Ausbildungsbetrieb sein?", a: "Nein. Bei einer geförderten EQ nach § 54a SGB III ist die Eignung von Ausbildungsstätte und Ausbildungspersonal nach §§ 27–33 BBiG ausdrücklich **keine Fördervoraussetzung** — die Bundesagentur will damit auch nicht oder nicht mehr ausbildende Betriebe für die Ausbildung gewinnen. Fachlich muss der Betrieb die vereinbarten Qualifizierungsbausteine aber tatsächlich vermitteln können." },
      { f: "Braucht der Betrieb einen Gärtnermeister für die EQ?", a: "Nein. Weder ein Meistertitel noch eine formale Ausbildereignung nach §§ 28–30 BBiG ist für die EQ erforderlich. Der BW-Vertrag verlangt allerdings eine namentlich benannte **verantwortliche Praktikumsleitung** — jemand muss die Person im Alltag anleiten." },
      { f: "Wie lange dauert eine Einstiegsqualifizierung?", a: "Vier bis höchstens zwölf Monate, in Vollzeit oder in Teilzeit mit mindestens 20 Wochenstunden (§ 54a Abs. 2 SGB III). Mindestens 70 Prozent der Zeit müssen grundsätzlich im Betrieb stattfinden." },
      { f: "Wird die EQ auf die Ausbildung angerechnet?", a: "Nicht automatisch. „Zwölf Monate EQ = Einstieg ins zweite Lehrjahr“ ist falsch. Auszubildende und Ausbildende können nach § 8 Abs. 1 BBiG gemeinsam eine **Verkürzung beantragen**; die zuständige Stelle entscheidet, ob das Ausbildungsziel in der kürzeren Zeit zu erwarten ist. Ein Berufsschulbesuch während der EQ macht den Antrag deutlich plausibler." },
      { f: "Gilt für die EQ der Mindestlohn?", a: "Nein — § 22 Abs. 1 Satz 2 Nr. 4 MiLoG nimmt die Einstiegsqualifizierung ausdrücklich aus. Über § 26 BBiG bleibt es aber bei einer angemessenen Vergütung; die Agentur für Arbeit bezuschusst sie mit höchstens 276 Euro monatlich zuzüglich pauschaliertem Sozialversicherungsbeitrag." },
      { f: "Wo wird der EQ-Vertrag angezeigt?", a: "Bei der zuständigen Stelle — für Gärtner/in in Baden-Württemberg beim [[zustaendige-stelle|Regierungspräsidium]]. Es trägt den Vertrag in das **Verzeichnis der Praktikantenverhältnisse** ein. Diese Registrierung ist ausdrücklich **keine** Anerkennung des Betriebs als Ausbildungsstätte." },
      { f: "Wer stellt das Zertifikat über die EQ aus?", a: "Die zuständige Stelle — aber nur **auf Antrag** des Arbeitgebers oder der teilnehmenden Person, und nur gegen Vorlage des betrieblichen Zeugnisses. Beide Seiten sollten früh darauf hingewiesen werden, sonst bleibt am Ende nur das Betriebszeugnis." },
      { f: "Kann eine EQ auf eine Fachwerkerausbildung vorbereiten?", a: "Ja. § 54a Abs. 2 SGB III lässt die Förderung für Menschen mit Behinderungen ausdrücklich auch zu, wenn die EQ auf eine Ausbildung nach [[fw-grundlagen|§ 66 BBiG]] vorbereitet — im Gartenbau also auf die Fachwerkerausbildung." }
    ],
    verwandt: ["ausbildungsvertrag", "foerderung", "fw-grundlagen"]
  },

  {
    id: "verbundstudium-landschaftsbau",
    thema: "vertrag",
    titel: "Duales Studium Landschaftsbau — Ausbildung plus Bachelor (HSWT)",
    kurz: "Die Hochschule Weihenstephan-Triesdorf bietet den Bachelor Landschaftsbau als Verbundstudium an: In 4,5 Jahren entstehen zwei Abschlüsse — Gärtner/in der Fachrichtung Garten- und Landschaftsbau und Bachelor of Engineering. Die betriebliche Ausbildung ist in anerkannten, kooperierenden Betrieben fast aller Bundesländer möglich — auch bei uns; überbetriebliche Ausbildung und berufliche Prüfungen finden in Bayern statt.",
    stichworte: ["duales Studium", "Verbundstudium", "dual", "HSWT", "Weihenstephan", "Triesdorf", "Hochschule", "Bachelor", "Landschaftsbau", "B.Eng.", "studieren", "Studium", "GaLaBau", "Doppelabschluss", "Kooperationsvertrag"],
    recht: [
      { n: "§ 27 Abs. 3 BBiG", t: "Anerkennung der Ausbildungsstätte" },
      { n: "§§ 34–36 BBiG", t: "Eintragung des Ausbildungsvertrags" }
    ],
    fakten: [
      "**4,5 Jahre, zwei Abschlüsse:** Berufsabschluss Gärtner/in Fachrichtung Garten- und Landschaftsbau **und** Bachelor of Engineering (Verbundstudium).",
      "**Start am 1. August** mit **14 Monaten Vollzeit-Ausbildung** im Betrieb — das Studium beginnt erst zum 1. Oktober des Folgejahres.",
      "Der Ausbildungsbetrieb kann in **fast allen Bundesländern** liegen — er muss **anerkannter Ausbildungsbetrieb** sein und einen **Kooperationsvertrag** mit der Hochschule schließen.",
      "**Überbetriebliche Ausbildung bei der DEULA in Freising, berufliche Prüfungen in Bayern** — nicht an den gewohnten Standorten der zuständigen Stelle.",
      "Insgesamt **24 Monate praktische Ausbildung** (inkl. überbetrieblicher Ausbildung und Berufsschule): 14 Monate am Stück, dann Semesterferien und das Praxissemester im Betrieb.",
      "Die **Abschlussprüfung** zur Gärtnerin/zum Gärtner fällt ans **Ende des 5. Studiensemesters** — nach 3,5 Jahren; **kein NC**, das Vorpraktikum entfällt im dualen Modell."
    ],
    abschnitte: [
      { t: "Was das Verbundstudium ist", d: 2, text: "Der Bachelorstudiengang **Landschaftsbau** der Hochschule Weihenstephan-Triesdorf (HSWT) dauert regulär **sieben Semester**: vier Theoriesemester, ein Praxissemester, zwei Schwerpunktsemester (auch als Teilzeitstudium mit 14 Semestern möglich, Beginn immer zum Wintersemester am 1. Oktober). Inhalte sind u. a. Bautechnik, Bauleitung und Kalkulation, Pflanzenverwendung und Vegetationstechnik, Vermessung und CAD, Projektmanagement, Betriebswirtschaft sowie VOB-, Vergabe- und Vertragsrecht.\n\nAls **Verbundstudium (duales Studium)** kombiniert die HSWT dieses Studium mit der Ausbildung zur Gärtnerin/zum Gärtner der Fachrichtung **Garten- und Landschaftsbau**: in insgesamt 4,5 Jahren entstehen der Berufsabschluss **und** der „Bachelor of Engineering“, dazu ein Zertifikat über das duale Studium. Daneben gibt es die Variante **„Dual mit vertiefter Praxis“** — längere Praxisphasen im Betrieb ohne eigenen Berufsabschluss; Einzelheiten dazu bei der HSWT." },
      { t: "So läuft es ab — Jahr für Jahr", d: 2, text: "1. **Betrieb finden:** Die Bewerberin/der Bewerber organisiert selbst einen **kooperationsbereiten, anerkannten Ausbildungsbetrieb** für den Garten- und Landschaftsbau.\n2. **Online-Bewerbung ab Mai** bei der HSWT — mit Kopie des unterschriebenen, **vom zuständigen Amt bestätigten** Ausbildungsvertrags, dem **Kooperationsvertrag** zwischen Hochschule und Betrieb (zweifach) und der Hochschulzugangsberechtigung. Leitfaden und Vordrucke (u. a. „Berufsausbildungsvertrag dual“) stehen auf der Studiengangsseite.\n3. **Zulassung im August:** Der Bescheid kommt per Post — **gut aufbewahren**, er wird im Folgejahr wieder gebraucht.\n4. **1. August: Ausbildungsbeginn** — zunächst 14 Monate Vollzeit im Betrieb, noch ohne Einschreibung.\n5. **1. Mai bis 1. Juli des Folgejahres:** erneute kurze Bewerbung unter Vorlage des letztjährigen Zulassungsbescheids — damit ist der Studienplatz gesichert.\n6. **September: Einschreibung** — mit dem Nachweis des Betriebs, dass die Berufsausbildung fortgeführt wird; sonst verfällt der Studienplatz.\n7. **1. Oktober: Studienbeginn.** Semesterferien und das 5. Semester (Praxissemester) gehören dem Betrieb.\n8. **Ende des 5. Semesters** (nach 3,5 Jahren): **Abschlussprüfung** zur Gärtnerin/zum Gärtner, Fachrichtung Garten- und Landschaftsbau.\n9. **Nach dem 7. Semester** (4,5 Jahre): **Bachelor of Engineering** plus Zertifikat über das duale Studium." },
      { t: "Zuständigkeiten: Was für Betriebe aus dem Regierungsbezirk gilt", d: 2, text: "Auch ein Betrieb aus Baden-Württemberg kann Verbundstudierende ausbilden. Drei Dinge unterscheiden sich von der normalen Ausbildung:\n\n- **Betrieb und Vertrag:** Der Betrieb muss [[ausbilder|anerkannter Ausbildungsbetrieb]] sein und zusätzlich den **Kooperationsvertrag** mit der HSWT schließen. Für den Ausbildungsvertrag verwendet die Hochschule einen eigenen Vordruck („Berufsausbildungsvertrag dual“); die Bewerbung braucht ihn **vom zuständigen Amt bestätigt** — die [[eintragung|Eintragung]] also rechtzeitig vor der Bewerbungsfrist anstoßen.\n- **Überbetriebliche Ausbildung und Prüfung:** Die überbetriebliche Ausbildung findet bei der **DEULA in Freising** statt, die beruflichen Prüfungen **in Bayern** — nicht bei der zuständigen Stelle des Betriebssitzes. Bewerberinnen und Bewerber sollten die Wege dorthin bei der Betriebswahl mitbedenken.\n- **Sozialversicherung:** Für die Vergütung während der Studienphasen stellt die HSWT eine Vereinbarung zur **„Verstetigung“** bereit (Download auf der Studiengangsseite).\n\nWie Eintragung, Berufsschule und Prüfungszuständigkeit im Einzelfall zusammenspielen, klären Betrieb und Bewerber/in am besten **vor Vertragsschluss** mit der Ausbildungsberatung und der Studiengangsassistenz der HSWT." },
      { t: "Für wen sich das Modell eignet", d: 3, text: "Das Verbundstudium richtet sich an Interessierte, die sich **nicht zwischen Ausbildung und Studium entscheiden** wollen: theoretisch tiefgehende Inhalte plus hoher Praxisanteil. Nach dem Abschluss arbeiten Absolventinnen und Absolventen z. B. in **Bauleitung und Projektsteuerung** von GaLaBau-, Tiefbau- und Ingenieurunternehmen, in Landschaftsarchitekturbüros, in der **öffentlichen Verwaltung** (Gartenämter, Naturschutz-, Straßenbau- und Wasserwirtschaftsbehörden) oder in Verbänden und Industrie. Wer entsprechende Sprachkenntnisse mitbringt, kann an der HSWT parallel den **deutsch-französischen Doppelabschluss** erwerben.\n\nEin **Vorpraktikum** ist keine Pflicht; empfohlen wird es trotzdem — im dualen Modell und mit abgeschlossener einschlägiger Ausbildung entfällt es. Eine **Zulassungsbeschränkung (NC)** gibt es nicht." }
    ],
    rollen: {
      azubi: "Du willst beides — Baustelle und Hörsaal? Dann suche dir früh einen anerkannten GaLaBau-Betrieb, der mitzieht: Die Online-Bewerbung läuft ab Mai, dein erster Ausbildungstag ist der 1. August. Bedenke, dass überbetriebliche Lehrgänge in Freising und die Gärtnerprüfung in Bayern stattfinden.",
      betrieb: "Sie gewinnen eine Nachwuchskraft, die nach 3,5 Jahren den Gärtnerabschluss und nach 4,5 Jahren den Bachelor mitbringt — interessant für künftige Bauleitung. Voraussetzungen: Ihre Anerkennung als Ausbildungsbetrieb, der Kooperationsvertrag mit der HSWT und der bestätigte Ausbildungsvertrag vor der Bewerbungsfrist. Planen Sie die Studienphasen in Ihre Personalplanung ein — Semesterferien und Praxissemester gehören dem Betrieb.",
      beratung: "Bei Anfragen die Fristenkette im Blick behalten: Bewerbung ab Mai, Zulassung im August, Ausbildungsstart 1. August, erneute Bewerbung 1. Mai–1. Juli des Folgejahres, Einschreibung im September. Der Vertrag läuft über den HSWT-Vordruck „dual“ und braucht die Bestätigung vor der Bewerbung; ÜBA und Prüfungen liegen in Bayern — wie sich das mit der Eintragung beim Betriebssitz verzahnt, im Einzelfall mit der HSWT klären und das Ergebnis vermerken."
    },
    faq: [
      { f: "Kann ein Betrieb aus unserem Regierungsbezirk Verbundstudierende ausbilden?", a: "Ja — die betriebliche Ausbildung ist in anerkannten, kooperierenden Betrieben fast aller Bundesländer möglich. Der Betrieb braucht die Anerkennung als Ausbildungsbetrieb und den Kooperationsvertrag mit der HSWT. Zu bedenken: Die überbetriebliche Ausbildung findet in Freising statt, die beruflichen Prüfungen in Bayern." },
      { f: "Welche Abschlüsse gibt es im Verbundstudium — und wann?", a: "Nach 3,5 Jahren (Ende des 5. Studiensemesters) die Abschlussprüfung zur Gärtnerin/zum Gärtner, Fachrichtung Garten- und Landschaftsbau; nach 4,5 Jahren der „Bachelor of Engineering“ — dazu ein Zertifikat, das die Kombination aus Studium und Berufsausbildung bescheinigt." },
      { f: "Wie viel betriebliche Praxis steckt im Verbundstudium?", a: "Insgesamt 24 Monate einschließlich überbetrieblicher Ausbildung und Berufsschule: zuerst 14 Monate Vollzeit ab dem 1. August, danach die Semesterferien und das komplette 5. Semester (Praxissemester) im Betrieb." },
      { f: "Welche Unterlagen braucht die Bewerbung an der Hochschule?", a: "Die Online-Bewerbung ab Mai braucht die Kopie des unterschriebenen, vom zuständigen Amt bestätigten Ausbildungsvertrags, den Kooperationsvertrag zwischen HSWT und Betrieb in zweifacher Ausführung und die Hochschulzugangsberechtigung. Leitfaden und alle Vordrucke stehen auf der Studiengangsseite der HSWT." },
      { f: "Was ist der Unterschied zwischen Verbundstudium und „Dual mit vertiefter Praxis“?", a: "Das Verbundstudium führt zu zwei Abschlüssen — Gärtner/in und Bachelor. „Dual mit vertiefter Praxis“ verbindet das Studium mit längeren Praxisphasen im Betrieb, ohne eigenen Berufsabschluss; Einzelheiten erklärt die HSWT." },
      { f: "Braucht es ein Vorpraktikum oder einen bestimmten Notenschnitt?", a: "Nein. Eine Zulassungsbeschränkung (NC) gibt es nicht, und ein Pflichtpraktikum vor dem Studium ist nicht vorgesehen — empfohlen wird ein Vorpraktikum trotzdem. Im dualen Modell und mit abgeschlossener einschlägiger Ausbildung entfällt es ganz." }
    ],
    verwandt: ["ausbilder", "eintragung", "abschlusspruefung"]
  },

  {
    id: "teilzeit-verkuerzung",
    thema: "vertrag",
    titel: "Teilzeit, Verkürzung & Verlängerung der Ausbildung",
    kurz: "Die Ausbildungsdauer ist flexibel: Sie kann in Teilzeit absolviert, bei guter Vorbildung oder Leistung verkürzt und in besonderen Fällen verlängert werden.",
    stichworte: ["Teilzeit", "Teilzeitausbildung", "verkürzen", "Verkürzung", "Verlängerung", "Abitur", "Vorbildung", "vorzeitige Prüfung", "Dauer"],
    recht: [
      { n: "§ 7a BBiG", t: "Teilzeitberufsausbildung" },
      { n: "§ 8 BBiG", t: "Abkürzung und Verlängerung der Ausbildungszeit" },
      { n: "§ 45 Abs. 1 BBiG", t: "Vorzeitige Zulassung zur Abschlussprüfung" }
    ],
    fakten: [
      "**Teilzeit** steht seit 2020 allen offen: Kürzung der täglichen/wöchentlichen Zeit um bis zu **50 %**; die Gesamtdauer verlängert sich entsprechend, höchstens auf das **1,5-Fache**.",
      "**Verkürzung** (§ 8 Abs. 1): auf gemeinsamen Antrag von Betrieb und Azubi, wenn das Ausbildungsziel in kürzerer Zeit erreichbar ist (z. B. wegen Schulabschluss oder Vorkenntnissen).",
      "**Vorzeitige Zulassung** zur Abschlussprüfung (§ 45 Abs. 1): bei überdurchschnittlichen Leistungen, nach Anhörung von Betrieb und Berufsschule.",
      "**Verlängerung** (§ 8 Abs. 2): auf Antrag der Azubis, wenn sie erforderlich ist, um das Ausbildungsziel zu erreichen.",
      "Alle Änderungen laufen über die **zuständige Stelle** und werden im Verzeichnis vermerkt."
    ],
    abschnitte: [
      { t: "Teilzeitausbildung praktisch", d: 2, text: "Teilzeit wird im Vertrag oder durch Änderungsvertrag vereinbart und der zuständigen Stelle gemeldet. Die **Vergütung darf entsprechend der Kürzung angepasst** werden (§ 17 Abs. 5 BBiG), die Mindestvergütung gilt anteilig mindestens im Verhältnis der Zeit. Klassische Anlässe: Kindererziehung, Pflege von Angehörigen, gesundheitliche Gründe, Leistungssport — ein besonderer Grund ist aber **nicht mehr erforderlich**." },
      { t: "Übliche Verkürzungsgrößen", d: 3, text: "Orientierungswerte der Praxis (Entscheidung im Einzelfall durch die zuständige Stelle):\n\n- **Fachhochschulreife/Abitur:** bis zu 12 Monate\n- **Mittlerer Bildungsabschluss:** bis zu 6 Monate\n- **einschlägige Berufsausbildung oder Berufserfahrung:** je nach Umfang\n- **Alter über 21:** Verkürzung möglich\n\nMehrere Gründe können kombiniert werden; eine Mindestausbildungszeit muss erhalten bleiben. Der Antrag sollte möglichst früh gestellt werden — am besten schon mit dem Ausbildungsvertrag." },
      { t: "Verlängerung in besonderen Fällen", d: 3, text: "Eine Verlängerung nach § 8 Abs. 2 BBiG kommt in Betracht bei längerer Krankheit, erheblichen Fehlzeiten oder wenn Förderbedarf besteht. Antragsberechtigt sind die **Auszubildenden** (bei Minderjährigen die gesetzlichen Vertreter); der Betrieb ist zu hören. Daneben verlängert sich die Ausbildung auf Verlangen automatisch [[nichtbestehen|nach nicht bestandener Abschlussprüfung]] (§ 21 Abs. 3 BBiG). Für Teilzeit-, Verkürzungs- und Verlängerungsberechnungen stehen die [[foerderung|Förderwege]] und die **Rechner im Schnellnachschlag** bereit." }
    ],
    rollen: {
      azubi: "Mit Abitur oder Vorerfahrung kannst du oft verkürzen — stell den Antrag zusammen mit deinem Betrieb bei der zuständigen Stelle. Bei sehr guten Noten geht auch die vorzeitige Prüfung. Umgekehrt gilt: Eine Verlängerung ist keine Strafe, sondern sichert dir das Erreichen des Abschlusses.",
      betrieb: "Prüfen Sie Verkürzungsmöglichkeiten schon beim Vertragsschluss, dann stimmen Vergütungsstaffel und Prüfungstermin von Anfang an. Teilzeitmodelle können helfen, motivierte Bewerber/innen mit familiären Pflichten zu gewinnen.",
      beratung: "Bei Verkürzungsanträgen auf realistische Zielerreichung achten (Leistungsstand Berufsschule einbeziehen). Teilzeitfälle: Vergütungsanpassung und Ende der Ausbildungszeit sauber berechnen und im Verzeichnis nachführen."
    },
    faq: [
      { f: "Kann ich meine Ausbildung verkürzen?", a: "Ja — auf gemeinsamen Antrag von dir und deinem Betrieb bei der zuständigen Stelle, wenn das Ausbildungsziel in kürzerer Zeit erreichbar ist (§ 8 BBiG). Übliche Gründe: höherer Schulabschluss, einschlägige Vorbildung, gute Leistungen. Bei überdurchschnittlichen Leistungen ist zusätzlich die vorzeitige Zulassung zur Abschlussprüfung möglich (§ 45 BBiG)." },
      { f: "Geht eine Ausbildung auch in Teilzeit?", a: "Ja, seit 2020 für alle: Die tägliche oder wöchentliche Ausbildungszeit kann um bis zu 50 % gekürzt werden; die Gesamtdauer verlängert sich entsprechend, höchstens auf das Anderthalbfache (§ 7a BBiG). Bei Teilzeit darf die [[mindestverguetung|Vergütung]] anteilig angepasst werden." },
      { f: "Wer entscheidet über Verkürzung oder Verlängerung?", a: "Die [[zustaendige-stelle|zuständige Stelle]] — in Baden-Württemberg das Regierungspräsidium. Sie prüft den Antrag (bei Verkürzung den gemeinsamen Antrag von Betrieb und Azubi), hört die Beteiligten an und trägt die Änderung ins Verzeichnis ein." }
    ],
    verwandt: ["abschlusspruefung", "nichtbestehen", "mindestverguetung"]
  },

  /* =================== Pflichten der Auszubildenden ================= */
  {
    id: "lernpflicht",
    thema: "pflichten-azubi",
    titel: "Lernpflicht, Sorgfalt & Weisungen",
    kurz: "Kernpflicht der Azubis ist das Lernen: sich ernsthaft bemühen, die berufliche Handlungsfähigkeit zu erwerben, Aufgaben sorgfältig ausführen und Weisungen der Ausbilder folgen.",
    stichworte: ["Pflichten Azubi", "lernen", "Lernpflicht", "Weisung", "Anweisung", "Sorgfalt", "Betriebsordnung", "Verschwiegenheit", "Geheimnis", "Werkzeug", "Verhalten"],
    recht: [
      { n: "§ 13 BBiG", t: "Verhalten während der Berufsausbildung" }
    ],
    fakten: [
      "Azubis müssen sich **bemühen, das Ausbildungsziel zu erreichen** — geschuldet ist ernsthaftes Lernen, kein Prüfungserfolg.",
      "**Weisungen** von Ausbildenden, Ausbildern und anderen weisungsberechtigten Personen sind zu befolgen, soweit sie der Ausbildung dienen.",
      "Aufgaben sind **sorgfältig** auszuführen; Werkzeuge, Maschinen und sonstige Einrichtungen sind **pfleglich zu behandeln**.",
      "Die **Betriebsordnung** ist einzuhalten; über **Betriebs- und Geschäftsgeheimnisse** ist Stillschweigen zu wahren.",
      "An Berufsschule und Prüfungen ist **teilzunehmen**, der **Ausbildungsnachweis** ist zu führen."
    ],
    abschnitte: [
      { t: "Die Pflichten im Einzelnen (§ 13 BBiG)", d: 2, text: "Auszubildende haben:\n\n- die ihnen übertragenen **Aufgaben sorgfältig** auszuführen\n- an Maßnahmen teilzunehmen, für die sie **freigestellt** werden (Berufsschule, Prüfungen, überbetriebliche Ausbildung)\n- den **Weisungen** weisungsberechtigter Personen zu folgen\n- die **Ordnung der Ausbildungsstätte** zu beachten (Arbeitszeiten, Sicherheitsregeln, Rauch-/Handyregeln)\n- Werkzeug, Maschinen und Einrichtungen **pfleglich zu behandeln**\n- über Betriebs- und Geschäftsgeheimnisse **Stillschweigen** zu wahren\n- einen schriftlichen oder elektronischen [[berichtsheft|Ausbildungsnachweis]] zu führen" },
      { t: "Grenzen der Weisungspflicht", d: 3, text: "Weisungen müssen der Ausbildung dienen und zumutbar sein. **Nicht gedeckt** sind:\n\n- dauerhaft [[ausbildungspflicht|ausbildungsfremde Tätigkeiten]] (z. B. wochenlang nur Hof kehren, privates Auto des Chefs waschen)\n- Aufgaben, die die **körperlichen Kräfte übersteigen** oder gegen Arbeitsschutzvorschriften verstoßen\n- Weisungen, die gegen Gesetze verstoßen\n\nWer eine Weisung für unzulässig hält, sollte das Gespräch suchen und sich an die [[ausbildungsberatung|Ausbildungsberatung]] wenden — eigenmächtige Arbeitsverweigerung eskaliert den Konflikt und kann selbst zur Pflichtverletzung werden." },
      { t: "Folgen von Pflichtverletzungen", d: 3, text: "Bei Pflichtverletzungen kommen — abgestuft — in Betracht: Ermahnung, **Abmahnung** und bei schweren oder wiederholten Verstößen die [[kuendigung|Kündigung aus wichtigem Grund]] (§ 22 Abs. 2 Nr. 1 BBiG). Eine Kündigung wegen Verhaltens setzt in aller Regel eine vorherige, einschlägige Abmahnung voraus. Schadensersatz richtet sich nach den Grundsätzen des innerbetrieblichen Schadensausgleichs — bei leichter Fahrlässigkeit haften Azubis regelmäßig nicht oder nur anteilig." }
    ],
    rollen: {
      azubi: "Du schuldest ernsthaftes Bemühen, keine Bestnoten. Wenn dir Aufgaben dauerhaft sinnlos für deine Ausbildung erscheinen, sprich es an — erst im Betrieb, dann bei der Ausbildungsberatung. Sicherheitsanweisungen gelten immer.",
      betrieb: "Weisungsberechtigte Personen klar benennen (wer darf dem Azubi Anweisungen geben?). Abmahnungen konkret formulieren: Datum, Verhalten, verletzte Pflicht, Hinweis auf Konsequenzen — pauschale Rügen tragen im Streitfall nicht.",
      beratung: "Bei Beschwerden über Weisungen zuerst den Ausbildungsplan heranziehen: Dient die Tätigkeit dem Berufsbild? Einzelne Hilfstätigkeiten sind zulässig, prägende ausbildungsfremde Beschäftigung nicht. Gesprächsergebnisse im Vermerk festhalten."
    },
    faq: [
      { f: "Muss ich als Azubi alles machen, was mir gesagt wird?", a: "Du musst Weisungen folgen, die der Ausbildung dienen und zumutbar sind (§ 13 BBiG). Dauerhaft ausbildungsfremde Arbeiten, gefährliche oder rechtswidrige Aufgaben sind nicht gedeckt — sprich sie an und hole dir notfalls Unterstützung bei der Ausbildungsberatung." },
      { f: "Hafte ich, wenn ich im Betrieb etwas kaputt mache?", a: "Bei leichter Fahrlässigkeit in der Regel nicht oder nur anteilig — es gelten die Grundsätze des innerbetrieblichen Schadensausgleichs. Volle Haftung droht nur bei Vorsatz oder grober Fahrlässigkeit. Ein pauschaler Haftungsausschluss zulasten des Azubis im Vertrag wäre ohnehin nichtig (§ 12 BBiG)." }
    ],
    verwandt: ["ausbildungspflicht", "berichtsheft", "kuendigung"]
  },

  {
    id: "berichtsheft",
    thema: "pflichten-azubi",
    titel: "Ausbildungsnachweis (Berichtsheft)",
    kurz: "Der Ausbildungsnachweis dokumentiert den Ausbildungsverlauf. Er kann schriftlich oder elektronisch geführt werden, gehört in die Ausbildungszeit — und ist Zulassungsvoraussetzung für die Abschlussprüfung.",
    stichworte: ["Berichtsheft", "Ausbildungsnachweis", "Wochenbericht", "dokumentieren", "Heft", "elektronisch führen", "Zulassung"],
    recht: [
      { n: "§ 13 Nr. 7 BBiG", t: "Pflicht zum Führen des Ausbildungsnachweises" },
      { n: "§ 14 Abs. 2 BBiG", t: "Führen während der Ausbildungszeit" },
      { n: "§ 43 Abs. 1 Nr. 2 BBiG", t: "Zulassungsvoraussetzung zur Abschlussprüfung" }
    ],
    fakten: [
      "Form: **schriftlich oder elektronisch** — die Form wird im Ausbildungsvertrag festgelegt.",
      "Azubis erhalten **Gelegenheit, den Nachweis während der Ausbildungszeit zu führen** (§ 14 Abs. 2 BBiG) — nicht am Feierabend.",
      "Ausbilder/innen müssen den Nachweis **regelmäßig durchsehen** und abzeichnen.",
      "Ohne ordnungsgemäß geführten Nachweis **keine Zulassung** zur Abschlussprüfung (§ 43 BBiG).",
      "Der Nachweis ist **kostenfrei** bereitzustellen (Vordrucke/Software zählen zu den Ausbildungsmitteln)."
    ],
    abschnitte: [
      { t: "So wird richtig geführt", d: 2, text: "Bewährt hat sich:\n\n- **mindestens wöchentlich** eintragen (Tätigkeiten, Unterweisungen, Berufsschulthemen), stichwortartig genügt\n- vom Azubi **datieren und unterzeichnen**, von der Ausbilderin/dem Ausbilder **regelmäßig gegenzeichnen** lassen\n- Vorlagen der zuständigen Stelle nutzen (Papier oder digital)\n\nDie zuständige Stelle kann Vorgaben zur Führung machen — im Zweifel dort nachfragen." },
      { t: "Häufige Probleme", d: 3, text: "- **Monatelang nichts eingetragen:** Nacharbeiten ist mühsam und fällt bei der Zulassungsprüfung auf. Ausbilder sollten Rückstände früh ansprechen — das regelmäßige Durchsehen ist ihre Pflicht.\n- **Führen nur in der Freizeit verlangt:** unzulässig. Das Führen gehört seit 2020 ausdrücklich in die Ausbildungszeit (§ 14 Abs. 2 BBiG).\n- **Streit über die Form:** Maßgeblich ist die im [[ausbildungsvertrag|Ausbildungsvertrag]] festgelegte Form; eine Umstellung (z. B. auf digital) sollte schriftlich vereinbart und der zuständigen Stelle mitgeteilt werden." },
      { t: "Elektronisch führen", d: 3, text: "Der elektronische Ausbildungsnachweis ist dem Papierheft gleichgestellt: zulässig sind einfache Textdateien und Tabellen ebenso wie Berichtsheft-Apps — entscheidend ist, dass die **Form im Vertrag festgelegt** ist, Einträge **datiert und den Azubis zurechenbar** sind und die **Gegenzeichnung** (auch elektronisch, z. B. per Freigabe-Klick) nachvollziehbar bleibt. Die Vordrucke im [[eintragung|Download-Center der zuständigen Stelle]] lassen sich am Bildschirm ausfüllen; Software und Lizenzkosten zählen zu den kostenlosen [[ausbildungsmittel|Ausbildungsmitteln]]." },
      { t: "Woher das Berichtsheft kommt", d: 2, text: "Der Betrieb stellt das Heft, nicht die/der Azubi — und zwar **ab Ausbildungsbeginn**. Bezogen wird es je nach Fachrichtung an unterschiedlichen Stellen:\n\n- **Erwerbsgartenbau** (Baumschule, Friedhofsgärtnerei, Gemüsebau, Obstbau, Staudengärtnerei, Zierpflanzenbau): **kostenpflichtig** über die Förderungsgesellschaft Gartenbau mbH (FGG), Claire-Waldorff-Str. 7, 10117 Berlin, berichtsheft@derdeutschegartenbau.de, Tel. 030 200065-13 — oder im Internetshop g-plus.de/shop. Mitglieder der ZVG-Landesverbände und des Bundes deutscher Baumschulen zahlen **43,50 € netto**, Nichtmitglieder **53,50 € netto**, jeweils zuzüglich Versand.\n- **Garten- und Landschaftsbau, umlagepflichtig:** Der Betrieb schickt eine Kopie des von beiden Seiten unterschriebenen Ausbildungsvertrags an die AuGaLa in 53602 Bad Honnef (augala.de, Fax 02224 7707-938). Der Versand des Berichtshefts wird dann **kostenlos** veranlasst.\n- **Garten- und Landschaftsbau, nicht umlagepflichtig** (etwa Kommunen und Bildungsträger): über die GaLaBau-Service GmbH (GBS), 53602 Bad Honnef, Tel. 02224 7707-14, Fax 02224 7707-914 (galabau.de), zuzüglich Versandkosten.\n\nDie im Hinweisblatt genannten Ansprechpartnerinnen stehen dort namentlich — die aktuelle Fassung liegt im Download-Center. Wichtig für die Beratung: Der **Bezug kostet den Betrieb Geld, das Heft die Auszubildenden nichts**. Wer im GaLaBau umlagepflichtig ist, bekommt es ohnehin nur über den eingereichten Vertrag." }
    ],
    rollen: {
      azubi: "Trag wöchentlich ein — fünf Minuten reichen. Das Berichtsheft ist deine Eintrittskarte zur Abschlussprüfung und dein Beweis, was dir beigebracht wurde (oder was nicht).",
      betrieb: "Planen Sie feste Zeiten für das Berichtsheft ein und zeichnen Sie regelmäßig gegen. Lücken im Nachweis fallen auf den Betrieb zurück, wenn die Zulassung wackelt.",
      beratung: "Das Berichtsheft ist in Konfliktfällen die wichtigste Erkenntnisquelle: Es zeigt, welche Ausbildungsinhalte tatsächlich vermittelt wurden. Bei Betriebsbesuchen vorlegen lassen; fehlende Gegenzeichnung als Mangel ansprechen."
    },
    faq: [
      { f: "Woher bekommt der Betrieb das Berichtsheft?", a: "Im **Erwerbsgartenbau** kostenpflichtig über die Förderungsgesellschaft Gartenbau mbH (FGG, Berlin) oder deren Internetshop g-plus.de/shop — 43,50 € netto für Mitglieder der ZVG-Landesverbände und des Bundes deutscher Baumschulen, 53,50 € netto für Nichtmitglieder, jeweils zuzüglich Versand. Im **Garten- und Landschaftsbau** genügt bei umlagepflichtigen Betrieben eine Kopie des unterschriebenen Ausbildungsvertrags an die AuGaLa (Bad Honnef); das Heft kommt dann kostenlos. Nicht umlagepflichtige Betriebe — etwa Kommunen und Bildungsträger — wenden sich an die GaLaBau-Service GmbH. Für die Auszubildenden ist das Heft in jedem Fall kostenlos (§ 14 Abs. 1 Nr. 3 BBiG)." },
      { f: "Reichen Tagesberichte für die Prüfungszulassung?", a: "Ja — die **regelmäßig geführten Tagesberichte** sind die Mindestanforderung für die Zulassung zur Abschlussprüfung. Sie dürfen elektronisch geführt werden, müssen dann aber **ausgedruckt und von Ausbilder/in und Azubi unterschrieben** werden. Wer mehr will, kann das vollständige Führen des Berichtshefts über eine **Zusatzvereinbarung zum Ausbildungsvertrag** rechtsverbindlich vereinbaren." },
      { f: "Muss ich das Berichtsheft zu Hause schreiben?", a: "Nein. Du bekommst Gelegenheit, den Ausbildungsnachweis während der Ausbildungszeit zu führen (§ 14 Abs. 2 BBiG). Der Betrieb darf das Schreiben nicht in deine Freizeit verlagern." },
      { f: "Was passiert, wenn das Berichtsheft fehlt oder unvollständig ist?", a: "Ohne ordnungsgemäß geführten Ausbildungsnachweis wirst du nicht zur [[abschlusspruefung|Abschlussprüfung]] zugelassen (§ 43 Abs. 1 Nr. 2 BBiG). Lücken solltest du deshalb früh nacharbeiten — und der Betrieb muss dich dabei unterstützen." }
    ],
    verwandt: ["abschlusspruefung", "lernpflicht", "ausbildungsmittel"]
  },

  {
    id: "berufsschulpflicht",
    thema: "pflichten-azubi",
    titel: "Berufsschule: Teilnahmepflicht",
    kurz: "Der Besuch der Berufsschule ist Pflicht — sie ist gleichberechtigter Lernort neben dem Betrieb. In Baden-Württemberg gilt die Berufsschulpflicht für Azubis grundsätzlich bis zum Ende der Ausbildung, auch über 18.",
    stichworte: ["Berufsschule", "Schulpflicht", "schwänzen", "Blockunterricht", "Fehlzeiten Schule", "Teilnahmepflicht", "Schule"],
    recht: [
      { n: "§ 13 Nr. 2 BBiG", t: "Teilnahmepflicht am Berufsschulunterricht" },
      { n: "§ 15 BBiG", t: "Freistellung durch den Betrieb" },
      { n: "SchG BW", t: "Berufsschulpflicht in Baden-Württemberg" }
    ],
    fakten: [
      "Azubis müssen am **Berufsschulunterricht teilnehmen** — auch wenn sie volljährig sind.",
      "Der Betrieb muss für die Schule **freistellen** und darf die Zeit nicht mit Arbeit „verrechnen“ — die Anrechnung regelt § 15 BBiG.",
      "**Fehlzeiten** in der Schule sind zu entschuldigen; der Betrieb ist zu informieren.",
      "Unentschuldigtes Fehlen ist eine **Pflichtverletzung** gegenüber Schule und Betrieb — und gefährdet Wissen, Noten und im Extremfall die Ausbildung."
    ],
    abschnitte: [
      { t: "Zusammenspiel Betrieb — Schule", d: 2, text: "Die duale Ausbildung lebt vom Zusammenspiel: Der Betrieb vermittelt die Praxis, die Berufsschule die Theorie (im Gartenbau z. B. Pflanzenkunde, Bodenkunde, Wirtschaft und Gemeinschaftskunde). Beide Seiten informieren sich gegenseitig — viele Schulen melden auffällige Fehlzeiten aktiv an die Betriebe. Das Berufsschulzeugnis fließt nicht in die Abschlussprüfung ein, ist aber Leistungsindikator, etwa für die vorzeitige Zulassung." },
      { t: "Wenn der Betrieb vom Schulbesuch abhält", d: 3, text: "Immer wieder verlangen Betriebe, bei Personalengpässen statt der Schule zu arbeiten. Das ist **unzulässig**: Die [[freistellung|Freistellungspflicht]] des § 15 BBiG ist zwingend; Verstöße sind eine Ordnungswidrigkeit (§ 102 BBiG) und ein klassischer Fall für die [[ausbildungsberatung|Ausbildungsberatung]]. Azubis geraten dabei in eine Zwickmühle — sie sollten den Konflikt nicht selbst austragen, sondern die Beratung einschalten." }
    ],
    rollen: {
      azubi: "Schule ist Ausbildungszeit, kein Urlaub und kein Bonus. Wenn dein Betrieb dich zum Arbeiten statt zur Schule schicken will, muss er das nicht dürfen — melde dich bei der Ausbildungsberatung, das klären wir mit dem Betrieb.",
      betrieb: "Planen Sie Schultage und Blockwochen fest in die Personalplanung ein. Vom Unterricht „freikaufen“ geht nicht — auch nicht in der Saison. Bei Zweifeln an der Beschulung (Fahrtwege, Klassenzuweisung) hilft die zuständige Stelle.",
      beratung: "Meldungen der Schulen über Fehlzeiten ernst nehmen und früh mit Betrieb und Azubi klären — hohe Fehlzeiten sind der stärkste Frühindikator für Vertragslösungen und gefährden die Prüfungszulassung."
    },
    faq: [
      { f: "Muss ich als volljähriger Azubi noch in die Berufsschule?", a: "Ja. Die Teilnahmepflicht aus § 13 BBiG gilt unabhängig vom Alter, und in Baden-Württemberg besteht die Berufsschulpflicht für Auszubildende grundsätzlich bis zum Ende der Ausbildung." },
      { f: "Darf mein Chef mich statt zur Schule in den Betrieb holen?", a: "Nein. Der Betrieb muss dich für den Berufsschulunterricht [[freistellung|freistellen]] (§ 15 BBiG). Ein Verstoß ist eine Ordnungswidrigkeit — wende dich an die Ausbildungsberatung." },
      { f: "Zählt der Weg zwischen Schule und Betrieb zur Ausbildungszeit?", a: "Ja — angerechnet werden Unterrichtszeit einschließlich Pausen sowie die Wegezeit zwischen Berufsschule und Betrieb. Details und Rechenbeispiele stehen im Artikel [[freistellung|Freistellung & Anrechnung]]." }
    ],
    verwandt: ["freistellung", "krankmeldung", "abschlusspruefung"]
  },

  {
    id: "krankmeldung",
    thema: "pflichten-azubi",
    titel: "Krankheit & Fehlzeiten richtig melden",
    kurz: "Wer krank ist, meldet sich unverzüglich im Betrieb — an Schultagen auch in der Berufsschule. Die Vergütung läuft bei Arbeitsunfähigkeit bis zu sechs Wochen weiter.",
    stichworte: ["krank", "Krankmeldung", "Krankschreibung", "AU", "eAU", "Attest", "Arzt", "Fehlzeiten", "Entgeltfortzahlung", "arbeitsunfähig"],
    recht: [
      { n: "§ 5 EFZG", t: "Anzeige- und Nachweispflicht" },
      { n: "§ 3 EFZG", t: "Entgeltfortzahlung im Krankheitsfall" },
      { n: "§ 19 Abs. 1 Nr. 2 BBiG", t: "Fortzahlung der Vergütung" }
    ],
    fakten: [
      "**Unverzüglich melden:** vor Arbeitsbeginn im Betrieb Bescheid geben (Anruf/vereinbarter Weg) — an Berufsschultagen auch der Schule.",
      "**Nachweis:** spätestens ab dem 4. Kalendertag ist eine ärztliche AU-Feststellung nötig; der Betrieb kann sie **schon ab dem 1. Tag** verlangen.",
      "Gesetzlich Versicherte: Der Betrieb ruft die **elektronische AU (eAU)** bei der Krankenkasse ab — die Pflicht, sich zu melden und untersuchen zu lassen, bleibt.",
      "**Entgeltfortzahlung:** bis zu **6 Wochen** volle Vergütung (nach 4 Wochen Betriebszugehörigkeit), danach Krankengeld der Kasse.",
      "Hohe Fehlzeiten können die **Zulassung zur Abschlussprüfung** gefährden — Verlängerung rechtzeitig prüfen."
    ],
    abschnitte: [
      { t: "Der richtige Ablauf", d: 2, text: "1. **Sofort melden** — telefonisch oder auf dem im Betrieb vereinbarten Weg, mit voraussichtlicher Dauer.\n2. **Ärztin/Arzt aufsuchen**, wenn die Krankheit länger dauert oder der Betrieb einen Nachweis verlangt.\n3. **Folgebescheinigung** nicht vergessen, wenn die Krankheit länger dauert als bescheinigt.\n4. An **Berufsschultagen zusätzlich die Schule** informieren und die Entschuldigung nach deren Regeln nachreichen.\n\nMinderjährige: Eltern kümmern sich mit — die Meldepflicht trifft aber den Azubi selbst." },
      { t: "Fehlzeiten und Prüfungszulassung", d: 3, text: "Für die Zulassung zur [[abschlusspruefung|Abschlussprüfung]] muss die Ausbildungszeit „zurückgelegt“ sein (§ 43 BBiG). Als Faustregel der Praxis gelten Fehlzeiten von **mehr als etwa 10 %** der Ausbildungszeit als kritisch — entscheidend ist der Einzelfall (Lage, Gründe, Leistungsstand). Bei absehbar hohen Fehlzeiten (lange Krankheit, Reha): früh mit der zuständigen Stelle sprechen; eine [[teilzeit-verkuerzung|Verlängerung nach § 8 Abs. 2 BBiG]] sichert den Abschluss. Wie gezählt und bewertet wird, welche Unterlagen die Entscheidung tragen und wer sie trifft, steht ausführlich unter [[fehlzeiten-zulassung|Fehlzeiten & Zulassung zur Abschlussprüfung]].", },
      { t: "Krank in der Probezeit / im Urlaub", d: 3, text: "- **Probezeit:** Entgeltfortzahlung gibt es erst nach vier Wochen Betriebszugehörigkeit (§ 3 Abs. 3 EFZG); die Krankmeldungspflichten gelten ab dem ersten Tag.\n- **Im Urlaub:** ärztlich bescheinigte Krankheitstage werden **nicht auf den Urlaub angerechnet** (§ 9 BUrlG) — Attest ab dem ersten Tag besorgen.\n- **Arzttermine:** möglichst außerhalb der Ausbildungszeit legen; unaufschiebbare Termine sind Freistellungsfälle (§ 616 BGB)." }
    ],
    rollen: {
      azubi: "Melde dich **vor** Arbeitsbeginn, nicht erst mittags — Zuspätmelden ist der häufigste vermeidbare Ärger. Denk an Schule **und** Betrieb, und bei längerer Krankheit an die Folgebescheinigung.",
      betrieb: "Legen Sie den Meldeweg schriftlich fest (wer, bis wann, wie). Die eAU rufen Sie bei der Kasse ab; verlangen Sie den Nachweis ab dem ersten Tag nur mit klarer Regelung. Fehlzeiten dokumentieren und bei Häufung das Gespräch suchen, nicht die Abmahnungskaskade.",
      beratung: "Bei drohender Nichtzulassung wegen Fehlzeiten: Fehltage, Gründe und Leistungsstand zusammentragen, Verlängerungsantrag nach § 8 Abs. 2 BBiG anregen. Wiederholtes „Blaumachen“ ist dagegen ein Verhaltensproblem — Stufenplan mit Betrieb und ggf. Schule vereinbaren."
    },
    faq: [
      { f: "Ab wann brauche ich eine Krankschreibung?", a: "Spätestens, wenn du länger als drei Kalendertage krank bist — dann muss die ärztliche Feststellung am vierten Tag vorliegen. Dein Betrieb darf den Nachweis aber auch schon ab dem ersten Tag verlangen (§ 5 EFZG). Melden musst du dich in jedem Fall sofort." },
      { f: "Bekomme ich als Azubi Geld, wenn ich krank bin?", a: "Ja — deine Ausbildungsvergütung läuft bei Arbeitsunfähigkeit bis zu sechs Wochen weiter (§ 3 EFZG, § 19 BBiG), wenn dein Ausbildungsverhältnis schon mindestens vier Wochen besteht. Danach zahlt die Krankenkasse Krankengeld. Details im Artikel [[fortzahlung|Fortzahlung der Vergütung]]." },
      { f: "Was ist, wenn ich am Berufsschultag krank bin?", a: "Betrieb und Berufsschule informieren — beide. Die Entschuldigung reichst du nach den Regeln der Schule nach; der Betrieb bekommt Meldung und ggf. AU-Nachweis wie an jedem anderen Tag." }
    ],
    verwandt: ["fortzahlung", "urlaub", "nichtbestehen"]
  },

  /* =================== Pflichten der Ausbildenden =================== */
  {
    id: "ausbildungspflicht",
    thema: "pflichten-betrieb",
    titel: "Planmäßig ausbilden — keine ausbildungsfremden Arbeiten",
    kurz: "Der Betrieb muss die berufliche Handlungsfähigkeit planmäßig, sachlich und zeitlich gegliedert vermitteln. Azubis dürfen nur Aufgaben erhalten, die dem Ausbildungszweck dienen und ihren Kräften angemessen sind.",
    stichworte: ["Ausbildungspflicht", "Ausbildungsplan", "ausbildungsfremd", "Hilfsarbeiter", "kehren", "putzen", "Ausbildungsordnung", "planmäßig", "Ausbildungsziel"],
    recht: [
      { n: "§ 14 Abs. 1 Nr. 1 BBiG", t: "Pflicht zur planmäßigen Ausbildung" },
      { n: "§ 14 Abs. 3 BBiG", t: "Nur dem Ausbildungszweck dienende Aufgaben" },
      { n: "§ 14 Abs. 1 Nr. 5 BBiG", t: "Charakterliche Förderung, Schutz vor Gefährdung" }
    ],
    fakten: [
      "Grundlage ist die **Ausbildungsordnung** des Berufs und der **betriebliche Ausbildungsplan** — er ist Vertragsbestandteil.",
      "Aufgaben müssen dem **Ausbildungszweck dienen** und den **körperlichen Kräften angemessen** sein (§ 14 Abs. 3 BBiG).",
      "Gelegentliche Hilfstätigkeiten (Aufräumen, Reinigen des eigenen Arbeitsplatzes) sind zulässig — **prägend** dürfen sie nicht werden.",
      "Der Betrieb muss Azubis **charakterlich fördern** und vor sittlicher und körperlicher **Gefährdung schützen** (§ 14 Abs. 1 Nr. 5).",
      "Dauerhafte ausbildungsfremde Beschäftigung ist ein **Kündigungsgrund für die Azubis** und kann zu Aufsichtsmaßnahmen führen."
    ],
    abschnitte: [
      { t: "Was heißt „planmäßig“?", d: 2, text: "Die Ausbildung folgt der sachlichen und zeitlichen Gliederung: Alle Inhalte der Ausbildungsordnung müssen im vorgesehenen Zeitraum tatsächlich vermittelt werden — im Gartenbau z. B. Kulturführung, Pflanzenschutz, Bodenbearbeitung, Maschinenkunde, betriebliche Abläufe. Kann der Betrieb einzelne Inhalte nicht selbst vermitteln (z. B. bestimmte Kulturen oder Technik), sind **Verbundausbildung oder überbetriebliche Lehrgänge** der richtige Weg." },
      { t: "Abgrenzung: zulässige Mitarbeit vs. ausbildungsfremd", d: 3, text: "**Zulässig:** produktive Mitarbeit im Rahmen der Ausbildung (Azubis lernen durch Arbeiten), saisonale Schwerpunkte, gelegentliche Hilfstätigkeiten, die zum Betriebsalltag gehören.\n\n**Nicht zulässig:**\n\n- über Wochen nur ungelernte Tätigkeiten (nur Unkraut jäten, nur Spülen/Kehren, reine Fahrertätigkeit)\n- regelmäßige **private Erledigungen** für Inhaber oder Führungskräfte\n- Einsatz als **billige Vollzeitkraft** ohne Anleitung, insbesondere in der Saison\n- Aufgaben, die gegen **Jugendarbeitsschutz** oder Arbeitsschutz verstoßen\n\nMaßstab ist immer: Bringt die Tätigkeit die Ausbildung voran und bleibt das Ausbildungsziel erreichbar?" },
      { t: "Konsequenzen bei Verstößen", d: 3, text: "Wird planwidrig oder ausbildungsfremd „ausgebildet“, kann die [[ausbildungsberatung|zuständige Stelle]] beraten, **Auflagen** machen und Fristen setzen (§ 76 BBiG); bei fortgesetzten schweren Mängeln kommt die **Untersagung des Einstellens und Ausbildens** durch die zuständige Behörde in Betracht (§ 33 BBiG). Azubis können aus wichtigem Grund [[kuendigung|kündigen]] (§ 22 Abs. 2 Nr. 1 BBiG) und haben dann ggf. einen **Schadensersatzanspruch** (§ 23 BBiG)." }
    ],
    rollen: {
      azubi: "Führ dein Berichtsheft ehrlich — es zeigt schwarz auf weiß, wenn du monatelang nur Hilfsarbeiten machst. Sprich das Problem an und hol dir die Ausbildungsberatung dazu, bevor du hinschmeißt.",
      betrieb: "Hängen Sie den Ausbildungsplan nicht in den Ordner, sondern in den Arbeitsalltag: Wer vermittelt wann welche Inhalte? Saisonspitzen sind erlaubt, dürfen die Ausbildung aber nicht ersetzen. Fehlende Inhalte über Lehrgänge oder Partnerbetriebe abdecken.",
      beratung: "Beschwerden über ausbildungsfremde Beschäftigung mit Berichtsheft und Ausbildungsplan abgleichen, Betrieb anhören, konkrete schriftliche Vereinbarung mit Frist treffen (welche Inhalte bis wann). Wiedervorlage setzen und Verlauf im Vermerk dokumentieren."
    },
    faq: [
      { f: "Darf ich als Azubi zum Putzen und Kehren eingeteilt werden?", a: "Gelegentlich ja — das gehört zum Betriebsalltag. Unzulässig wird es, wenn solche ausbildungsfremden Tätigkeiten deine Ausbildung prägen und du die eigentlichen Inhalte nicht lernst (§ 14 BBiG). Dein [[berichtsheft|Berichtsheft]] belegt das — und die [[ausbildungsberatung|Ausbildungsberatung]] hilft." },
      { f: "Mein Betrieb kann bestimmte Inhalte gar nicht vermitteln — was nun?", a: "Der Betrieb muss die Lücke schließen, z. B. über überbetriebliche Lehrgänge, Verbundausbildung oder Praxisphasen in einem Partnerbetrieb. Die zuständige Stelle berät dazu — notfalls ist die Eignung der Ausbildungsstätte zu überprüfen." }
    ],
    verwandt: ["lernpflicht", "ausbilder", "ausbildungsberatung"]
  },

  {
    id: "ausbilder",
    thema: "pflichten-betrieb",
    titel: "Ausbilder/in & Eignung des Betriebs",
    kurz: "Ausbilden darf nur, wer persönlich und fachlich geeignet ist. Der Betrieb muss geeignet sein, eine verantwortliche Ausbilderin oder einen Ausbilder bestellen und Wechsel der zuständigen Stelle melden.",
    stichworte: ["Ausbilder", "Ausbildereignung", "Meister", "AEVO", "Eignung", "Fachkraft", "Betreuungsschlüssel", "Ausbilderwechsel", "Anerkennung", "Ausbildungsbetrieb werden"],
    recht: [
      { n: "§§ 27–30 BBiG", t: "Eignung von Ausbildungsstätte und Personal" },
      { n: "LwHwPrüfAnerkV", t: "Fachliche Eignung in den Berufen der Landwirtschaft" },
      { n: "§ 30a BZRG", t: "Erweitertes Führungszeugnis" },
      { n: "§ 76 BBiG", t: "Überwachung durch die zuständige Stelle" }
    ],
    fakten: [
      "**Persönlich geeignet** ist nicht, wer Kinder und Jugendliche nicht beschäftigen darf oder wiederholt schwer gegen das BBiG verstoßen hat (§ 29 BBiG).",
      "**Fachlich geeignet** ist, wer die beruflichen Fertigkeiten und die **berufs- und arbeitspädagogische Eignung** besitzt — im Gartenbau klassisch über die **Meisterprüfung**.",
      "Das Verhältnis von **Fachkräften zu Azubis** muss angemessen sein (§ 27 BBiG).",
      "Die Ausbilderin/der Ausbilder muss die Ausbildung **unmittelbar, verantwortlich und in wesentlichem Umfang** selbst durchführen oder überwachen.",
      "**Ausbilderwechsel und längere Abwesenheit** (Ausscheiden, Elternzeit, Krankheit) sind der zuständigen Stelle unverzüglich zu melden.",
      "**Anerkennung des Betriebs:** Anträge bis **20. April** (Frühsommertermin) bzw. **20. September** (Herbsttermin) beim Regierungspräsidium — vor der amtlichen Anerkennung darf **kein Ausbildungsverhältnis** begonnen werden."
    ],
    abschnitte: [
      { t: "Wer darf im Gartenbau ausbilden?", d: 2, text: "Regelfall ist die **Gärtnermeisterin/der Gärtnermeister** der jeweiligen Fachrichtung — die Meisterprüfung schließt die berufs- und arbeitspädagogische Qualifikation ein. Auch Absolventinnen und Absolventen einschlägiger **Techniker-, Fachagrarwirt- oder Hochschulabschlüsse** können fachlich geeignet sein; die pädagogische Eignung ist dann gesondert nachzuweisen. Gesellenbrief und Berufserfahrung reichen in den grünen Berufen nicht (LwHwPrüfAnerkV); eine Ausnahme nach § 30 Abs. 6 BBiG gibt es nur im Einzelfall — siehe [[ausbildereignung-ausnahme|Ausbilden ohne Meister?]]. Über die Anerkennung entscheidet die **zuständige Stelle** — vor der ersten Eintragung dort klären.", },
      { t: "Anerkennung als Ausbilder/in: Antrag und Unterlagen", d: 2, text: "Wer selbst ausbilden soll, lässt seine **persönliche und fachliche Eignung** beim Regierungspräsidium anerkennen — mit dem Formular „Antrag auf Anerkennung als Ausbilder/in im Gartenbau“. Die **Betriebsleitung** weist dagegen nur ihre **persönliche** Eignung nach; bildet sie nicht selbst aus, bestellt sie eine anerkannte Ausbilderin oder einen anerkannten Ausbilder.\n\nDem Antrag liegen bei:\n\n- **tabellarischer Lebenslauf** — mit allen Zeiten der gärtnerischen Berufspraxis und den jeweiligen Betrieben\n- Kopie des **Meisterprüfungszeugnisses** bzw. des **Techniker- oder Hochschulabschlusses**\n- Nachweis der **Ausbildereignung** (AEVO), soweit sie nicht im Abschluss enthalten ist — in der Gärtnermeisterprüfung ist sie es, bei Hochschulabschlüssen nicht\n- **aktuelles erweitertes Führungszeugnis**\n\n**Stolperstein Führungszeugnis:** Das erweiterte Führungszeugnis stellt das Bürgerbüro nur gegen eine **schriftliche Aufforderung** der Stelle aus, die es verlangt (§ 30a Abs. 2 BZRG). Die E-Mail-Vorlage „Anerkennung als Ausbilder/in im Gartenbau — Antragsformular“ enthält diese Aufforderung gleich mit — wer sie verschickt, erspart der Person einen zweiten Weg.\n\nDie Anerkennung gilt **für die Person**: Wer später in einen anderen Betrieb wechselt, braucht keine neue." },
      { t: "Anerkennung als Ausbildungsbetrieb", d: 2, text: "In den Berufen der Landwirtschaft — dazu gehört der Gartenbau — ist eine Ausbildungsstätte nur geeignet, wenn die zuständige Behörde sie **als Ausbildungsstätte anerkannt** hat (§ 27 Abs. 3 BBiG). Vorher darf der Betrieb keine Auszubildenden einstellen. Erstmalige Ausbildungsbetriebe stellen deshalb beim Regierungspräsidium den **Antrag auf Anerkennung der Ausbildungsstätte** (Fachrichtung ankreuzen); die Person, die ausbilden soll, stellt parallel ihren eigenen Antrag (siehe oben). Maßstab ist die Eignungsverordnung (GartAusbStEignV — Anforderungen je Fachrichtung: Kulturen, Flächen, Technik).\n\nDem Antrag liegen bei:\n\n- eine **Unbedenklichkeitsbescheinigung der Berufsgenossenschaft** — für Gartenbaubetriebe die SVLFG — über die Einhaltung der Unfallverhütungsvorschriften, **nicht älter als ein Jahr** (§ 2 Abs. 6 GartAusbStEignV)\n- die **Bilanzen der letzten drei Jahre** oder ersatzweise eine **Bestätigung des Steuerbüros** im Wortlaut, den das Regierungspräsidium vorgibt — der Betrieb muss nach betriebswirtschaftlichen Grundsätzen geführt werden und seine Ergebnisse buchführungsmäßig erfassen (§ 2 Abs. 2 GartAusbStEignV)\n\nSind die Unterlagen vollständig, folgt eine **Begehung vor Ort** mit dem **Gutachterausschuss** — je eine Vertretung der Arbeitgeber- und der Arbeitnehmerseite des Berufsstands. Liegen die Voraussetzungen vor, erhalten Betrieb und Ausbilder/in ihre **Anerkennungsbescheide**; erst danach können Vertragsunterlagen angefordert und Auszubildende eingestellt werden. Antragstermine: bis **20. April** für den Frühsommer, bis **20. September** für den Herbst; später eingehende Anträge rutschen ins nächste Halbjahr. Bereits anerkannte Ausbilder/innen brauchen bei einem Betriebswechsel keine erneute persönliche Anerkennung." },
      { t: "Wenn die Ausbilderin/der Ausbilder ausfällt", d: 3, text: "Scheidet die Ausbilderin/der Ausbilder aus oder fällt länger aus, muss der Betrieb **unverzüglich** eine geeignete Nachfolge benennen und der [[zustaendige-stelle|zuständigen Stelle]] melden. Gelingt das nicht in angemessener Zeit, ist die ordnungsgemäße Ausbildung nicht mehr gesichert — die zuständige Stelle berät zu Lösungen (externe Ausbilder, Verbund, Betriebswechsel der Azubis) und muss notfalls die Eignung der Ausbildungsstätte neu bewerten. Die Meldung fließt in das [[eintragung|Verzeichnis]] ein." }
    ],
    rollen: {
      azubi: "Du hast Anspruch auf eine benannte, erreichbare Ausbilderin oder einen Ausbilder. Wenn niemand mehr für deine Ausbildung verantwortlich ist (z. B. nach Kündigung des Meisters), informiere die Ausbildungsberatung.",
      betrieb: "Melden Sie Ausbilderwechsel sofort — nicht erst bei der nächsten Eintragung. Prüfen Sie den Betreuungsschlüssel, bevor Sie zusätzliche Azubis einstellen, und halten Sie die pädagogische Qualifikation aktuell.",
      beratung: "Bei Eignungszweifeln strukturiert prüfen: Qualifikationsnachweise, Fachkräftezahl, tatsächliche Anleitung im Alltag (Betriebsbesuch). Übergangslösungen befristen und schriftlich festhalten; Fristablauf aktiv nachverfolgen. Das erweiterte Führungszeugnis nur für die Eignungsentscheidung verwenden und nach § 30a Abs. 3 BZRG löschen, sobald die Person die Tätigkeit nicht ausübt — spätestens sechs Monate nach ihrer letzten Ausübung."
    },
    faq: [
      { f: "Wer darf Azubis im Gartenbau ausbilden?", a: "Persönlich und fachlich Geeignete — im Regelfall Gärtnermeister/innen der Fachrichtung. Andere Qualifikationen (Techniker, Studium) können anerkannt werden; das entscheidet die zuständige Stelle, in Baden-Württemberg das Regierungspräsidium." },
      { f: "Unser Ausbilder hat gekündigt — dürfen wir weiter ausbilden?", a: "Nur, wenn unverzüglich eine geeignete neue Ausbilderin oder ein Ausbilder bestellt und der zuständigen Stelle gemeldet wird. Ohne verantwortliche Ausbilderperson ist die Ausbildung nicht mehr ordnungsgemäß — sprechen Sie sofort mit der Ausbildungsberatung." },
      { f: "Welche Unterlagen brauche ich für die Anerkennung als Ausbilder/in?", a: "Das Antragsformular des Regierungspräsidiums, einen tabellarischen Lebenslauf mit allen Praxiszeiten und Betrieben, eine Kopie des Meisterprüfungszeugnisses bzw. des Techniker- oder Hochschulabschlusses, den Nachweis der Ausbildereignung (entfällt nach der Gärtnermeisterprüfung) und ein aktuelles **erweitertes** Führungszeugnis. Für Letzteres braucht das Bürgerbüro eine schriftliche Aufforderung der zuständigen Stelle (§ 30a Abs. 2 BZRG) — die bekommen Sie mit dem Formular." },
      { f: "Wie wird unser Betrieb anerkannter Ausbildungsbetrieb?", a: "Den Antrag auf Anerkennung der Ausbildungsstätte beim Regierungspräsidium stellen — bis 20. April für den Frühsommer- oder bis 20. September für den Herbsttermin. Beizufügen sind eine Unbedenklichkeitsbescheinigung der Berufsgenossenschaft (SVLFG), höchstens ein Jahr alt, und die Bilanzen der letzten drei Jahre oder eine Bestätigung des Steuerbüros; die ausbildende Person stellt ihren eigenen Antrag auf Anerkennung als Ausbilder/in. Geprüft wird bei einer Begehung mit dem Gutachterausschuss. Erst nach der Anerkennung darf ein Ausbildungsverhältnis beginnen." },
      { f: "Was schickt die Ausbildungsberatung einem Betrieb, der erstmals ausbilden will?", a: "Ein Paket aus beiden Anträgen (Ausbildungsstätte und Ausbilder/in), dem Merkblatt zur Anerkennung, dem Blatt zur Steuerbüro-Bestätigung, dem betrieblichen Ausbildungsplan der Fachrichtung, den Datenschutzhinweisen, der freiwilligen Einverständniserklärung zur Veröffentlichung im Ausbildungsstättenverzeichnis und den Anschriften der Gewerbeaufsicht. Alles liegt im Download-Center unter „Anerkennung als Ausbildungsbetrieb & Ausbilder/in“ und hängt an der gleichnamigen E-Mail-Vorlage." }
    ],
    verwandt: ["eintragung", "ausbildungspflicht", "zustaendige-stelle", "ausbildereignung-ausnahme"]
  },

  {
    id: "ausbildereignung-ausnahme",
    thema: "pflichten-betrieb",
    titel: "Ausbilden ohne Meister? Fachliche Eignung und Ausnahme nach § 30 Abs. 6 BBiG",
    kurz: "In den grünen Berufen verlangt die LwHwPrüfAnerkV für die fachliche Eignung grundsätzlich die Meisterprüfung oder einen gleichgestellten Fachschul- bzw. Hochschulabschluss — Gesellenbrief und Berufserfahrung reichen nicht. § 30 Abs. 6 BBiG erlaubt nur im Einzelfall eine widerrufliche Zuerkennung, als Härtefall- oder Übergangslösung.",
    stichworte: ["Ausbildereignung", "fachliche Eignung", "ohne Meister", "Ausbilden ohne Meister", "Meister", "Meisterpflicht", "Geselle", "Gärtnergeselle", "Zuerkennung", "§ 30 Abs. 6", "Ausnahme", "Härtefall", "Übergangslösung", "LwHwPrüfAnerkV", "Ausbilder ausgefallen"],
    recht: [
      { n: "§ 28 BBiG", t: "Eignung von Ausbildenden und Ausbilder/innen" },
      { n: "§ 30 BBiG", t: "Fachliche Eignung — Abs. 4 höhere Anforderungen, Abs. 6 Zuerkennung im Einzelfall" },
      { n: "§§ 1–3 LwHwPrüfAnerkV", t: "Fachliche Eignung in den Berufen der Landwirtschaft und Hauswirtschaft" },
      { n: "AEVO", t: "Berufs- und arbeitspädagogische Eignung" }
    ],
    fakten: [
      "**Grundregel (§ 28 Abs. 1 BBiG):** Ausbilden darf nur, wer **persönlich und fachlich** geeignet ist. Die persönliche Eignung wird mit dem **erweiterten Führungszeugnis** nachgewiesen.",
      "**Fachlich geeignet** ist, wer die beruflichen sowie die berufs- und arbeitspädagogischen Fertigkeiten, Kenntnisse und Fähigkeiten besitzt, die für die Vermittlung der Ausbildungsinhalte erforderlich sind (§ 30 Abs. 1 BBiG).",
      "**Die grünen Berufe sind strenger geregelt** als viele Handwerksberufe: Statt Abschlussprüfung plus Berufspraxis (§ 30 Abs. 2 BBiG) verlangt die **LwHwPrüfAnerkV** vom 1. August 2005 eine **Meisterprüfung**, einen anerkannten **Fachschulabschluss** (z. B. Techniker/in) oder einen einschlägigen **Hochschulabschluss** mit angemessener Praxis.",
      "**Gesellenbrief und Berufserfahrung genügen nicht** — auch nicht nach vielen Jahren im Beruf.",
      "**Ausnahme (§ 30 Abs. 6 BBiG):** Die nach Landesrecht zuständige Behörde kann die fachliche Eignung nach Anhörung der zuständigen Stelle **widerruflich zuerkennen** — nur im Einzelfall, nie als Dauerlösung.",
      "**Mitwirken ohne Ausbildereignung** ist erlaubt: Fachkräfte können **unter der Verantwortung** einer geeigneten Ausbilderin oder eines Ausbilders an der Ausbildung mitwirken (§ 28 Abs. 3 BBiG)."
    ],
    abschnitte: [
      { t: "Warum in den grünen Berufen der Meister die Regel ist", d: 2, text: "Nach § 30 Abs. 2 BBiG reichen in vielen Berufen die bestandene **Abschlussprüfung** im Ausbildungsberuf und eine angemessene Zeit **praktischer Tätigkeit**. § 30 Abs. 4 BBiG erlaubt dem zuständigen Fachministerium aber, für einzelne Berufe **höhere Anforderungen** festzulegen. Davon hat der Verordnungsgeber für die Berufe der Landwirtschaft — der Gartenbau gehört dazu — mit der **LwHwPrüfAnerkV** Gebrauch gemacht (Verordnung über die Anforderung an die fachliche Eignung und die Anerkennung von Prüfungen zum Nachweis der fachlichen Eignung für die Berufsausbildung in den Berufen der Landwirtschaft und der Hauswirtschaft vom 1. August 2005).\n\nFachlich geeignet ist danach nur, wer\n\n- eine anerkannte **Meisterprüfung** bestanden hat — für Gärtner/innen die Gärtnermeisterprüfung (Anlage 1),\n- einen anerkannten **Fachschulabschluss** in der entsprechenden Fachrichtung hat — Bildungsgänge mit mindestens 2.400 Unterrichtsstunden, etwa staatlich geprüfte Techniker/innen im Gartenbau (Anlage 2, § 3), oder\n- einen **Hochschulabschluss** in einer entsprechenden Fachrichtung hat und eine angemessene Zeit praktisch tätig war.\n\nAndere Prüfungen erkennt die zuständige Stelle nur an, wenn sie nach Anhörung des Berufsbildungsausschusses die **Gleichwertigkeit** bescheinigt (§ 2 Abs. 2). Die **berufs- und arbeitspädagogische Eignung** ist in der Gärtnermeisterprüfung enthalten; Techniker/innen und Hochschulabsolvent/innen weisen sie mit der **Ausbildereignungsprüfung** (AEVO) gesondert nach. Ein Abschluss im Ausbildungsberuf — auch Gärtner/in — und anschließende Berufserfahrung genügen für die Anerkennung als Ausbilderin oder Ausbilder **nicht**." },
      { t: "Die Ausnahme: Zuerkennung nach § 30 Abs. 6 BBiG", d: 2, text: "„Die nach Landesrecht zuständige Behörde kann Personen, die die Voraussetzungen des Absatzes 2, 4 oder 5 nicht erfüllen, die fachliche Eignung nach Anhörung der zuständigen Stelle widerruflich zuerkennen.“ Die LwHwPrüfAnerkV lässt diese Möglichkeit ausdrücklich unberührt (§ 2 Abs. 2 Satz 2).\n\nGesetzesbegründung und Kommentare sehen die Vorschrift **nur für Ausnahmefälle** vor, um Härten zu vermeiden. Maßgeblich ist immer der Einzelfall; ein **auf Dauer angelegtes Abweichen** von der Regel darf es nicht geben — die Meisteranforderung der Verordnung soll nicht ausgehöhlt und der **Meisterabschluss nicht entwertet** werden.\n\nIn Betracht kommt die Zuerkennung vor allem,\n\n- wenn jemand aus **nachvollziehbaren Gründen** daran gehindert ist, zeitnah die Meisterprüfung abzulegen, sie aber **in absehbarer Zeit nachholen** wird, oder\n- wenn in einem **Härtefall** eine **zeitlich begrenzte Übergangslösung** nötig ist, damit Auszubildende keine Nachteile haben — typisch: Ein Betrieb verliert **unverschuldet** seine Ausbilderin oder seinen Ausbilder während einer laufenden Ausbildung, und die Ausbildung soll bis zu ihrem Ende fortgeführt werden.\n\nSo wird die Vorschrift auch in Hessen gehandhabt: grundsätzlich keine Zuerkennung, Ausnahmen nur in besonders begründeten Fällen wie dem Ausbilderausfall." },
      { t: "Was ein Antrag darlegen sollte", d: 3, text: "Landeseinheitliche Kriterien gab es zuletzt nicht. In der Abstimmung der zuständigen Stellen werden — weil die Qualität der Ausbildung Vorrang hat — insbesondere diese Voraussetzungen diskutiert:\n\n- **Ausbildereignungsprüfung (AEVO):** Die berufs- und arbeitspädagogische Eignung ist in jedem Fall nachzuweisen — darauf wird nicht verzichtet.\n- **Berufliche Eignung:** eine einschlägige abgeschlossene Berufsausbildung, möglichst mit anschließender **Fachschule**, dazu Belege für eine **langjährige erfolgreiche Führung** eines Landwirtschafts-, Weinbau- oder Gartenbaubetriebs — in der Regel die letzten drei Buchführungsabschlüsse.\n- **Härtefall:** glaubhaft und nachvollziehbar dargelegt — warum die Meisterprüfung **bisher nicht möglich** war und **auch künftig nicht möglich** sein wird, warum im Betrieb **unbedingt ausgebildet** werden soll und warum **kein anderes fachlich geeignetes Ausbildungspersonal** eingestellt werden kann.\n\nOb Kenntnisse und Fähigkeiten auf „meisterlichem“ Niveau liegen, ließe sich in einem **Fachgespräch** mit zwei erfahrenen Prüferinnen oder Prüfern klären, das auch persönliche, berufliche und betriebliche Hintergründe einbezieht. Die Zuerkennung wäre auf einen **überschaubaren Zeitraum zu befristen**, in dem der Betrieb wieder geordnete Verhältnisse beim Ausbildungspersonal herstellt — und sie bleibt **widerruflich**.\n\nKriterienkataloge des Berufsstands können als **Leitfaden** dienen, ersetzen aber die Prüfung im Einzelfall nicht — etwa, warum keine Ausbilderin und kein Ausbilder mit Meisterabschluss verfügbar ist und worin genau die Härte besteht." },
      { t: "Zuständigkeit und Praxis in Baden-Württemberg", d: 3, text: "Zuerkennen darf die **„nach Landesrecht zuständige Behörde“** — nach **Anhörung der zuständigen Stelle**, für die grünen Berufe also der Regierungspräsidien. Ob diese Behörde in Baden-Württemberg das Ministerium für Ernährung, Ländlichen Raum und Verbraucherschutz (**MLR**) oder das **Regierungspräsidium** ist, war zuletzt nicht abschließend geklärt.\n\nIn der Praxis wurde § 30 Abs. 6 BBiG bislang kaum angewandt, obwohl in den Berufen **Landwirt/in** und **Gärtner/in** immer wieder danach gefragt wird. Der Berufsstand wünscht ein **landeseinheitliches Vorgehen**; angestrebt ist eine Abstimmung zwischen den Regierungspräsidien und dem MLR — nicht nur für den Gartenbau, sondern für **alle grünen Berufe**. Vor einer Auskunft im Einzelfall deshalb den aktuellen Stand mit der [[zustaendige-stelle|zuständigen Stelle]] klären." },
      { t: "Was stattdessen geht", d: 2, text: "- **Meisterprüfung ablegen** — der sichere Weg, auch für künftige Auszubildende. Zulassung, Fachrichtungen und Anmeldung beschreiben die Regierungspräsidien auf ihrer Seite zur Meisterprüfung im Gartenbau.\n- **Eine geeignete Ausbilderin oder einen Ausbilder bestellen:** Wer selbst nicht fachlich geeignet ist, darf Auszubildende einstellen, wenn eine persönlich und fachlich geeignete Person die Ausbildungsinhalte **unmittelbar, verantwortlich und in wesentlichem Umfang** vermittelt (§ 28 Abs. 2 BBiG) — siehe [[ausbilder|Ausbilder/in & Eignung des Betriebs]].\n- **Fachkräfte wirken mit:** Gesellinnen und Gesellen können unter der Verantwortung der Ausbilderin oder des Ausbilders an der Ausbildung mitwirken (§ 28 Abs. 3 BBiG).\n- **Ausbilder fällt aus:** Nachfolge sofort benennen und der zuständigen Stelle melden; nur wenn das nicht gelingt, kommt eine befristete Ausnahme nach § 30 Abs. 6 BBiG in Betracht." }
    ],
    rollen: {
      azubi: "Fällt deine Ausbilderin oder dein Ausbilder weg, melde dich bei der Ausbildungsberatung. Damit du deine Ausbildung abschließen kannst, gibt es Lösungen — von einer neuen Ausbilderin bis zu einer befristeten Ausnahme für deinen Betrieb.",
      betrieb: "Ohne Meisterprüfung oder gleichgestellten Abschluss können Sie nicht selbst als Ausbilder/in anerkannt werden — auch nicht mit langer Berufserfahrung. Planen Sie die Meisterprüfung rechtzeitig oder bestellen Sie eine geeignete Ausbilderin bzw. einen geeigneten Ausbilder. Eine Ausnahme nach § 30 Abs. 6 BBiG gibt es nur im begründeten Einzelfall: Legen Sie dann glaubhaft dar, warum die Meisterprüfung nicht möglich ist und warum kein anderes geeignetes Personal zur Verfügung steht.",
      beratung: "Anfragen zu § 30 Abs. 6 BBiG weder pauschal ablehnen noch zusagen: den Einzelfall aufnehmen (Qualifikation, AEVO, Betriebsführung, Härte, Alternativen), Zuständigkeit und aktuellen Abstimmungsstand mit dem MLR klären und das Ergebnis schriftlich festhalten. Eine Zuerkennung nur befristet und widerruflich; den Fristablauf aktiv nachverfolgen. Für allgemeine Anfragen („Darf ich ohne Meister ausbilden?“) gibt es die E-Mail-Vorlage „Ausbilden ohne Meister? — fachliche Ausbildereignung“."
    },
    faq: [
      { f: "Darf ich als Gärtnergesellin oder Gärtnergeselle mit langer Berufserfahrung ausbilden?", a: "Nicht als verantwortliche Ausbilderin oder verantwortlicher Ausbilder. In den grünen Berufen verlangt die LwHwPrüfAnerkV die Meisterprüfung, einen anerkannten Fachschulabschluss (z. B. Techniker/in) oder einen einschlägigen Hochschulabschluss mit Praxis — jeweils mit Ausbildereignung. Mitwirken dürfen Sie unter der Verantwortung einer geeigneten Ausbilderin oder eines geeigneten Ausbilders (§ 28 Abs. 3 BBiG)." },
      { f: "Gibt es Ausnahmen vom Meistererfordernis?", a: "Nur im Einzelfall: Nach § 30 Abs. 6 BBiG kann die nach Landesrecht zuständige Behörde die fachliche Eignung nach Anhörung der zuständigen Stelle widerruflich zuerkennen — etwa, wenn die Meisterprüfung in absehbarer Zeit nachgeholt wird, oder als befristete Übergangslösung, damit Auszubildende ihre Ausbildung abschließen können. Der Härtefall ist glaubhaft und nachvollziehbar darzulegen." },
      { f: "Warum ist das im Gartenbau strenger als im Handwerk?", a: "Weil eine Bundesverordnung — die LwHwPrüfAnerkV von 2005 — für die Berufe der Landwirtschaft und Hauswirtschaft höhere Anforderungen festlegt, als § 30 Abs. 2 BBiG sie allgemein vorsieht. § 30 Abs. 4 BBiG erlaubt das ausdrücklich." },
      { f: "Unsere Ausbilderin ist mitten in der Ausbildung ausgefallen — was nun?", a: "Sofort die zuständige Stelle informieren und eine geeignete Nachfolge benennen. Gelingt das nicht, kann eine befristete Ausnahme nach § 30 Abs. 6 BBiG in Betracht kommen, damit die laufende Ausbildung bis zum Ende fortgeführt werden kann — ein typischer Härtefall, wenn der Betrieb den Ausfall nicht verschuldet hat." }
    ],
    verwandt: ["ausbilder", "zustaendige-stelle", "eintragung"]
  },

  {
    id: "ausbildungsmittel",
    thema: "pflichten-betrieb",
    titel: "Kostenlose Ausbildungsmittel",
    kurz: "Werkzeuge, Werkstoffe und Fachliteratur, die für die Ausbildung und für Prüfungen nötig sind, stellt der Betrieb kostenlos — auch die Materialien für die Prüfungsstücke.",
    stichworte: ["Ausbildungsmittel", "Werkzeug", "Kosten", "Fachliteratur", "Bücher", "Arbeitskleidung", "Schutzkleidung", "PSA", "bezahlen", "Prüfungsmaterial"],
    recht: [
      { n: "§ 14 Abs. 1 Nr. 3 BBiG", t: "Kostenlose Ausbildungsmittel" },
      { n: "§ 3 Abs. 3 ArbSchG", t: "Kosten des Arbeitsschutzes trägt der Arbeitgeber" }
    ],
    fakten: [
      "Kostenlos bereitzustellen sind die **Ausbildungsmittel**: Werkzeuge, Maschinen, Werkstoffe und **Fachliteratur**, die für Ausbildung sowie **Zwischen- und Abschlussprüfung** erforderlich sind.",
      "**Persönliche Schutzausrüstung** (Schnittschutz, Gehörschutz, Sicherheitsschuhe bei Gefährdung) zahlt der Arbeitgeber — Kosten dürfen nicht auf Azubis umgelegt werden.",
      "**Normale Arbeitskleidung** ohne Schutzfunktion können Azubis selbst zu tragen haben, sofern nichts anderes vereinbart oder tariflich geregelt ist.",
      "Kostenklauseln, die Azubis Ausbildungsmittel oder Lehrgänge in Rechnung stellen, sind regelmäßig **unwirksam**."
    ],
    abschnitte: [
      { t: "Typische Streitfälle", d: 2, text: "- **Berufsschulbücher/Lernmittel:** Materialien für den Schulunterricht sind keine betrieblichen Ausbildungsmittel; hier gelten die schulischen Lernmittelregeln. Fachliteratur, die der **Betrieb** für die Ausbildung voraussetzt, zahlt der Betrieb.\n- **Prüfungsmaterial:** Werkstoffe und Pflanzen für Prüfungsstücke sind seit der BBiG-Reform 2020 ausdrücklich erfasst — der Betrieb stellt sie für die [[abschlusspruefung|Prüfungen]] kostenlos.\n- **Werkzeugverlust:** Bei leicht fahrlässigem Verlust haften Azubis nicht oder nur anteilig — es gelten die Grundsätze des innerbetrieblichen Schadensausgleichs aus dem Artikel [[lernpflicht|Lernpflicht & Sorgfalt]].\n- **Fahrtkosten** zur Berufsschule oder zu Lehrgängen: keine Ausbildungsmittel; ggf. Tarifvertrag, [[foerderung|Förderprogramme]] oder Zuschüsse prüfen." }
    ],
    rollen: {
      azubi: "Du musst weder Schere noch Fachbuch fürs Prüfungsstück selbst kaufen, wenn der Betrieb sie für die Ausbildung verlangt. Lass dir Anschaffungen nicht vom Lohn abziehen — solche Abreden sind meist unwirksam.",
      betrieb: "Stellen Sie eine Grundausstattung je Azubi zusammen (Werkzeug, PSA, Fachbuch) und dokumentieren Sie die Übergabe. Das vermeidet Streit und zeigt der zuständigen Stelle geordnete Verhältnisse.",
      beratung: "Kostenabreden im Vertrag (Lehrgangskosten, „Ausbildungsgebühren“, Kaution) bei der Eintragung beanstanden. Bei PSA-Verstößen auf Arbeitsschutzrecht verweisen — hier ist die Rechtslage eindeutig."
    },
    faq: [
      { f: "Muss ich meine Arbeitskleidung selbst bezahlen?", a: "Normale Arbeitskleidung ohne Schutzfunktion in der Regel ja (sofern kein Tarifvertrag anderes sagt). Persönliche Schutzausrüstung — etwa Sicherheitsschuhe oder Schnittschutz — muss dagegen der Betrieb stellen und bezahlen." },
      { f: "Wer zahlt das Material für mein Prüfungsstück?", a: "Der Ausbildungsbetrieb. Ausbildungsmittel, die für die Zwischen- und Abschlussprüfung erforderlich sind, sind kostenlos bereitzustellen (§ 14 Abs. 1 Nr. 3 BBiG)." },
      { f: "Darf der Betrieb Lehrgangskosten zurückverlangen, wenn ich abbreche?", a: "Nein — Vereinbarungen, die Azubis zur Erstattung von Ausbildungskosten verpflichten, sind nach § 12 BBiG nichtig. Solche Klauseln beanstandet die zuständige Stelle schon bei der Vertragsprüfung; mehr dazu im Artikel [[ausbildungsvertrag|Berufsausbildungsvertrag]]." }
    ],
    verwandt: ["ausbildungspflicht", "berichtsheft", "abschlusspruefung"]
  },

  {
    id: "freistellung",
    thema: "pflichten-betrieb",
    titel: "Freistellung & Anrechnung: Berufsschule, Prüfungen",
    kurz: "Der Betrieb muss für Berufsschule, Prüfungen und den Arbeitstag vor der schriftlichen Abschlussprüfung freistellen. Seit 2020 gelten die Anrechnungsregeln für alle Azubis — nicht nur für Jugendliche.",
    stichworte: ["Freistellung", "Anrechnung", "Berufsschultag", "Blockunterricht", "nach der Schule arbeiten", "Prüfungstag", "Tag vor der Prüfung", "9 Uhr"],
    recht: [
      { n: "§ 15 BBiG", t: "Freistellung, Anrechnung" },
      { n: "§§ 9, 10 JArbSchG", t: "Berufsschule und Prüfungen bei Jugendlichen" },
      { n: "§ 19 Abs. 1 Nr. 1 BBiG", t: "Vergütungsfortzahlung bei Freistellung" }
    ],
    fakten: [
      "Freizustellen ist für **Berufsschulunterricht**, **Prüfungen** und Ausbildungsmaßnahmen **außerhalb der Ausbildungsstätte**.",
      "**Vor 9 Uhr beginnender Unterricht:** vorher keine Beschäftigung — gilt für Jugendliche **und** volljährige Berufsschulpflichtige (§ 9 JArbSchG).",
      "**Ein Berufsschultag mit mehr als 5 Unterrichtsstunden** (à 45 min) wird **einmal pro Woche** mit der durchschnittlichen täglichen Ausbildungszeit angerechnet — danach kein Rückruf in den Betrieb.",
      "**Blockunterricht** (planmäßig mind. 25 Stunden an mind. 5 Tagen) zählt mit der durchschnittlichen **wöchentlichen** Ausbildungszeit; zusätzliche betriebliche Ausbildung max. 2 Stunden/Woche.",
      "**Der Arbeitstag unmittelbar vor der schriftlichen Abschlussprüfung** ist frei — bei voller Vergütung.",
      "Die Vergütung wird für alle Freistellungszeiten **weitergezahlt** (§ 19 BBiG)."
    ],
    abschnitte: [
      { t: "Rechenbeispiele", d: 2, text: "- **Ein Schultag, 6 Unterrichtsstunden, Betrieb mit 8-Stunden-Tag:** Der Tag zählt als 8 Stunden — der Azubi muss danach nicht mehr in den Betrieb (einmal pro Woche; ein zweiter langer Schultag in derselben Woche wird nur mit Unterrichtszeit inkl. Pausen und Wegezeiten angerechnet).\n- **Schultag mit 4 Unterrichtsstunden:** Angerechnet werden Unterrichtszeit und Wege — für den Rest des Tages kann der Betrieb die Rückkehr verlangen, wenn sich der Einsatz noch lohnt und Wegezeiten das zulassen.\n- **Blockwoche:** Die Woche gilt als volle Ausbildungswoche. Der Betrieb darf zusätzlich höchstens 2 Stunden betriebliche Ausbildung ansetzen — in der Praxis selten sinnvoll.", },
      { t: "Jugendliche: strengere Regeln", d: 3, text: "Für unter 18-Jährige gilt § 9 JArbSchG: Ein Berufsschultag mit mehr als 5 Unterrichtsstunden wird generell mit 8 Stunden angerechnet (einmal pro Woche), Blockwochen mit 40 Stunden. Nach dem Unterricht dürfen Jugendliche an solchen Tagen **nicht mehr beschäftigt** werden. Für Prüfungen gilt § 10 JArbSchG: Freistellung auch **am Arbeitstag unmittelbar vor der schriftlichen Abschlussprüfung**. Die übrigen Zeitgrenzen stehen im Artikel [[arbeitszeit-jugendliche|Arbeitszeit für Jugendliche]]." },
      { t: "Häufige Verstöße", d: 3, text: "- Rückruf in den Betrieb nach dem vollen Schultag („kommst du noch für zwei Stunden?“)\n- Beschäftigung **vor** frühem Unterricht\n- Arbeit am Tag vor der schriftlichen Abschlussprüfung\n- „Nacharbeiten“ von Schulzeiten am Wochenende\n\nAlle vier Konstellationen verstoßen gegen § 15 BBiG bzw. §§ 9, 10 JArbSchG und sind bußgeldbewehrt (§ 102 BBiG, § 58 JArbSchG)." }
    ],
    rollen: {
      azubi: "Merk dir zwei Regeln: Nach einem vollen Schultag (mehr als 5 Stunden Unterricht, einmal pro Woche) ist Feierabend, und der Arbeitstag vor deiner schriftlichen Abschlussprüfung ist zum Lernen frei. „Nacharbeiten“ musst du Schulzeit nie.",
      betrieb: "Rechnen Sie Schulzeiten korrekt an — die Anrechnungsregeln gelten seit 2020 für alle Azubis. Faustregel: langer Schultag = ganzer Ausbildungstag (1× pro Woche). Planen Sie den Tag vor der schriftlichen Abschlussprüfung von vornherein frei.",
      beratung: "Freistellungsverstöße sind häufig Unwissen, nicht böser Wille — § 15 BBiG in der Fassung seit 2020 erläutern (viele kennen nur die alte JArbSchG-Logik). Bei Wiederholung schriftlich beanstanden; Ordnungswidrigkeit ansprechen."
    },
    faq: [
      { f: "Muss ich nach der Berufsschule noch in den Betrieb?", a: "An einem Schultag mit mehr als fünf Unterrichtsstunden (einmal pro Woche): nein — der Tag ist mit der vollen Ausbildungszeit angerechnet. An kürzeren Schultagen kann der Betrieb die Rückkehr verlangen; angerechnet werden Unterricht, Pausen und Wegezeiten." },
      { f: "Habe ich vor der Abschlussprüfung frei?", a: "Ja — der Arbeitstag, der der schriftlichen Abschlussprüfung unmittelbar vorausgeht, ist bezahlt frei (§ 15 Abs. 1 Nr. 4 BBiG; für Jugendliche § 10 JArbSchG). Die Prüfungstage selbst sind ebenfalls freigestellt." },
      { f: "Mein Unterricht beginnt um 8 Uhr — darf ich vorher arbeiten?", a: "Nein. Vor einem vor 9 Uhr beginnenden Unterricht dürfen Azubis nicht beschäftigt werden — das gilt auch für volljährige Berufsschulpflichtige (§ 9 Abs. 1 JArbSchG)." }
    ],
    verwandt: ["berufsschulpflicht", "arbeitszeit-jugendliche", "abschlusspruefung"]
  },

  {
    id: "zeugnis",
    thema: "pflichten-betrieb",
    titel: "Das Ausbildungszeugnis",
    kurz: "Am Ende der Ausbildung haben Azubis Anspruch auf ein schriftliches Zeugnis — auf Verlangen mit Angaben zu Verhalten und Leistung (qualifiziertes Zeugnis).",
    stichworte: ["Zeugnis", "Arbeitszeugnis", "Ausbildungszeugnis", "qualifiziert", "Beurteilung", "Ende", "Bewerbung"],
    recht: [
      { n: "§ 16 BBiG", t: "Zeugnis" }
    ],
    fakten: [
      "Das Zeugnis ist **bei Beendigung** des Ausbildungsverhältnisses auszustellen — unaufgefordert.",
      "**Schriftform ist Pflicht**, die elektronische Form ist ausgeschlossen (§ 16 Abs. 1 BBiG).",
      "Inhalt des einfachen Zeugnisses: Art, Dauer und **Ziel der Ausbildung**, erworbene Fertigkeiten und Kenntnisse.",
      "**Auf Verlangen** sind Angaben zu **Verhalten und Leistung** aufzunehmen (qualifiziertes Zeugnis).",
      "Das Zeugnis muss **wahr und wohlwollend** formuliert sein — versteckte Negativcodes sind unzulässig."
    ],
    abschnitte: [
      { t: "Einfaches oder qualifiziertes Zeugnis?", d: 2, text: "Für Bewerbungen ist das **qualifizierte Zeugnis** Standard — Azubis sollten es aktiv verlangen. Es bewertet Leistung, Arbeitsweise und Sozialverhalten in der bekannten Zeugnissprache. Wer mit der Bewertung nicht einverstanden ist, kann Korrektur verlangen; Maßstab ist eine durchschnittliche („befriedigende“) Leistung — für Schlechteres trägt der Betrieb, für Besseres der/die Azubi die Beweislast." },
      { t: "Abgrenzung: Zeugnisse und Bescheinigungen", d: 3, text: "- **Ausbildungszeugnis des Betriebs** (§ 16 BBiG) — hier behandelt\n- **Prüfungszeugnis der zuständigen Stelle** (§ 37 Abs. 2 BBiG) — dokumentiert das Ergebnis der [[abschlusspruefung|Abschlussprüfung]]\n- **Berufsschulzeugnis** der Schule\n\nAlle drei sind eigenständig. Endet die Ausbildung vorzeitig — etwa durch [[kuendigung|Kündigung]] oder [[aufhebung|Aufhebungsvertrag]] — besteht der Anspruch auf das betriebliche Zeugnis ebenso, ohne negative Hinweise auf den Beendigungsgrund." }
    ],
    rollen: {
      azubi: "Verlange ausdrücklich ein **qualifiziertes** Zeugnis und prüfe es: vollständige Ausbildungsinhalte, keine Auslassungen, keine doppeldeutigen Formulierungen. Für Bewerbungen zählt es mehr, als viele denken.",
      betrieb: "Stellen Sie das Zeugnis mit dem letzten Ausbildungstag aus — auf Firmenpapier, unterschrieben, ohne Flüchtigkeitsfehler. Ein faires, konkretes Zeugnis ist auch Werbung für Ihren Betrieb als Ausbildungsadresse.",
      beratung: "Bei Zeugnisstreit zunächst auf Korrekturanspruch und Zeugnissprache hinweisen; Musterformulierungen bereithalten. Durchsetzung ist Sache der Arbeitsgerichte — vorher ggf. Schlichtungsausschuss."
    },
    faq: [
      { f: "Bekomme ich auch ein Zeugnis, wenn ich vorzeitig aufhöre?", a: "Ja — der Zeugnisanspruch besteht bei jeder Beendigung des Ausbildungsverhältnisses, auch nach Kündigung oder Aufhebungsvertrag. Der Beendigungsgrund darf nicht negativ hervorgehoben werden." },
      { f: "Was ist der Unterschied zwischen einfachem und qualifiziertem Zeugnis?", a: "Das einfache Zeugnis nennt Art, Dauer und Ziel der Ausbildung sowie die erworbenen Fertigkeiten. Das qualifizierte Zeugnis enthält zusätzlich Angaben zu Verhalten und Leistung — du bekommst es auf Verlangen (§ 16 BBiG) und solltest es für Bewerbungen immer anfordern." }
    ],
    verwandt: ["ende-uebernahme", "abschlusspruefung", "kuendigung"]
  },

  /* =================== Vergütung & Geld ============================= */
  {
    id: "mindestverguetung",
    thema: "verguetung",
    titel: "Angemessene Vergütung & Mindestausbildungsvergütung",
    kurz: "Azubis haben Anspruch auf eine angemessene Vergütung, die jährlich steigt. Absolute Untergrenze ist die gesetzliche Mindestausbildungsvergütung; Tarifverträge — auch im Gartenbau — liegen meist darüber.",
    stichworte: ["Vergütung", "Gehalt", "Lohn", "Geld", "Mindestvergütung", "Mindestausbildungsvergütung", "Azubi-Mindestlohn", "Tarif", "Bezahlung", "verdienen", "Ausbildungsvergütung"],
    recht: [
      { n: "§ 17 BBiG", t: "Vergütungsanspruch und Mindestvergütung" },
      { n: "§ 18 BBiG", t: "Fälligkeit" }
    ],
    fakten: [
      "Die Vergütung muss **angemessen** sein und **mit fortschreitender Ausbildung steigen** — mindestens jährlich (§ 17 Abs. 1 BBiG).",
      "**Mindestausbildungsvergütung (1. Ausbildungsjahr):** Ausbildungsbeginn 2024: 649,00 € · 2025: 682,00 € · 2026: 724,00 € monatlich.",
      "Aufschläge auf den Startwert des **Beginnjahres**: 2. Jahr **+18 %**, 3. Jahr **+35 %**, 4. Jahr **+40 %**.",
      "**Tarifgebundene Betriebe** wenden ihren Tarifvertrag an; ohne Tarifbindung gilt: nicht mehr als **20 % unter** der einschlägigen tariflichen Vergütung — und nie unter der Mindestvergütung.",
      "Die Vergütung ist **spätestens am letzten Arbeitstag des Monats** zu zahlen (§ 18 BBiG)."
    ],
    abschnitte: [
      { t: "Mindestvergütung nach Beginnjahr (Tabelle)", d: 2, text: "Maßgeblich ist das Jahr des **Ausbildungsbeginns**; die Prozentaufschläge beziehen sich auf den Startwert dieses Jahres:\n\n- **Beginn 2024:** 649,00 € / 765,82 € / 876,15 € / 908,60 €\n- **Beginn 2025:** 682,00 € / 804,76 € / 920,70 € / 954,80 €\n- **Beginn 2026:** 724,00 € / 854,32 € / 977,40 € / 1.013,60 €\n\n(je 1.–4. Ausbildungsjahr, brutto pro Monat. Die Werte werden jährlich im Bundesanzeiger bekannt gegeben — **Stand: Juli 2026**, vor Auskünften aktuelle Bekanntmachung prüfen.)" },
      { t: "Tarifvergütung im Gartenbau", d: 2, text: "Für den Gartenbau bestehen Tarifverträge mit eigenen Ausbildungsvergütungen, die regelmäßig **über** der gesetzlichen Mindestvergütung liegen. Tarifgebundene Betriebe müssen sie anwenden; nicht tarifgebundene Betriebe dürfen die einschlägige tarifliche Vergütung um höchstens 20 % unterschreiten (§ 17 Abs. 4 BBiG). Aktuelle Tarifwerte bei der Ausbildungsberatung oder den Tarifpartnern erfragen." },
      { t: "Was zählt zur Vergütung?", d: 3, text: "- Die Vergütung ist **brutto** vereinbart; die Abzüge erklärt der Artikel [[sachbezuege-sozialvers|Abrechnung & Sozialversicherung]].\n- **Sachleistungen** (z. B. Kost und Wohnung) können angerechnet werden — höchstens bis 75 % der Bruttovergütung und nur zu den amtlichen Sachbezugswerten (§ 17 Abs. 6 BBiG).\n- **Zulagen und Prämien** können on top kommen (Tarif/Vertrag).\n- Bei [[teilzeit-verkuerzung|Teilzeitausbildung]] darf die Vergütung anteilig gekürzt werden (§ 17 Abs. 5 BBiG).\n- [[ueberstunden|Überstunden]] sind zusätzlich zu vergüten oder durch Freizeit auszugleichen (§ 17 Abs. 7 BBiG).\n- Zu niedrig vereinbarte Vergütung? Der Anspruch auf die angemessene Höhe besteht kraft Gesetzes — Differenzen können (rückwirkend, Verjährung beachten) nachgefordert werden." }
    ],
    rollen: {
      azubi: "Vergleiche deine Abrechnung mit der Tabelle: Beginnjahr suchen, Ausbildungsjahr ablesen. Liegt dein Betrieb im Tarif, gilt der (höhere) Tarifwert. Zu wenig gezahlt? Erst nachfragen, dann hilft die Ausbildungsberatung beim Nachfordern.",
      betrieb: "Prüfen Sie jährlich zum Jahreswechsel und zum Ausbildungsjahresbeginn Ihre Vergütungen gegen Mindestvergütung und Tarif. Anpassungen nicht vergessen — Unterschreitungen fallen bei der Eintragung und bei Prüfungen auf und können nachgefordert werden.",
      beratung: "Bei der Vertragsprüfung: Beginnjahr, Staffel und Tarifbindung abgleichen; die 80-%-Grenze nur bei einschlägigem, räumlich-fachlich passendem Tarif anwenden. Nachforderungsfälle dokumentieren und auf Ausschluss-/Verjährungsfristen hinweisen."
    },
    faq: [
      { f: "Wie hoch ist die Mindestvergütung für Azubis?", a: "Für Ausbildungsbeginn 2026: 724,00 € brutto im ersten Ausbildungsjahr, dann +18 % (854,32 €), +35 % (977,40 €) und +40 % (1.013,60 €) — bezogen auf den Startwert des Beginnjahres. Bei Beginn 2025 sind es 682,00 € im ersten Jahr, bei Beginn 2024 649,00 €. Tarifverträge (z. B. Gartenbau) liegen meist darüber. (Stand: Juli 2026)" },
      { f: "Wann muss meine Ausbildungsvergütung gezahlt werden?", a: "Spätestens am letzten Arbeitstag des laufenden Monats (§ 18 BBiG). Verspätete Zahlung ist ein Vertragsverstoß — bei wiederholtem Zahlungsverzug kann sogar ein wichtiger Kündigungsgrund vorliegen." },
      { f: "Darf mein Betrieb Kost und Wohnung vom Gehalt abziehen?", a: "Anrechnen ja — aber nur zu den amtlichen Sachbezugswerten und höchstens bis 75 % der Bruttovergütung (§ 17 Abs. 6 BBiG). Ein Rest von mindestens 25 % ist immer auszuzahlen. Details im Artikel [[sachbezuege-sozialvers|Abrechnung & Sachbezüge]]." },
      { f: "Steigt meine Vergütung, wenn die Mindestvergütung erhöht wird?", a: "Nicht automatisch — für die gesetzliche Mindestvergütung bleibt das **Jahr deines Ausbildungsbeginns** maßgeblich; spätere Erhöhungen gelten für neue Jahrgänge. Deine Vergütung steigt aber mit jedem Ausbildungsjahr (Staffel) und bei Tarifbindung mit jeder Tariferhöhung. Unabhängig davon muss sie immer „angemessen“ bleiben (§ 17 Abs. 1 BBiG)." }
    ],
    verwandt: ["ueberstunden", "fortzahlung", "sachbezuege-sozialvers"]
  },

  {
    id: "ueberstunden",
    thema: "verguetung",
    titel: "Überstunden & Mehrarbeit",
    kurz: "Überstunden sind in der Ausbildung die Ausnahme: Sie müssen besonders vergütet oder durch Freizeit ausgeglichen werden. Für Jugendliche ist Mehrarbeit grundsätzlich unzulässig.",
    stichworte: ["Überstunden", "Mehrarbeit", "länger arbeiten", "Freizeitausgleich", "Saison", "Ernte", "ausgleichen", "umsonst arbeiten"],
    recht: [
      { n: "§ 17 Abs. 7 BBiG", t: "Vergütung oder Freizeitausgleich für Überstunden" },
      { n: "§ 8 JArbSchG", t: "Arbeitszeitgrenzen für Jugendliche" },
      { n: "§ 21 JArbSchG", t: "Ausnahmen und Ausgleich" }
    ],
    fakten: [
      "Jede Beschäftigung **über die vereinbarte Ausbildungszeit hinaus** ist besonders zu vergüten **oder** durch entsprechende Freizeit auszugleichen (§ 17 Abs. 7 BBiG).",
      "Überstunden dürfen den **Ausbildungszweck nicht gefährden** — Azubis sind zum Lernen im Betrieb, nicht als Personalreserve.",
      "**Jugendliche:** höchstens 8 Stunden täglich, 40 pro Woche; Ausnahmen nur eng begrenzt (z. B. Landwirtschaft zur Erntezeit, ab 16: bis 9 Stunden/85 Stunden in der Doppelwoche) — stets mit **Ausgleich**.",
      "Überstunden **anordnen** darf der Betrieb bei Azubis nur in engen Grenzen; verlangt werden kann Mehrarbeit regelmäßig nicht.",
      "**Aufzeichnen:** Betriebe müssen über die werktägliche Arbeitszeit hinausgehende Zeiten dokumentieren."
    ],
    abschnitte: [
      { t: "Saisonspitzen im Gartenbau", d: 2, text: "Frühjahr und Ernte bringen lange Tage — trotzdem gilt: Bei **volljährigen** Azubis ([[arbeitszeit-erwachsene|ArbZG-Grenzen]]) sind gelegentliche Überstunden nur mit Ausgleich (Geld oder Freizeit) zulässig und sollten die Ausnahme bleiben. Bei **Jugendlichen** ([[arbeitszeit-jugendliche|JArbSchG-Grenzen]]) erlaubt § 8 Abs. 2 JArbSchG in der Landwirtschaft zur Erntezeit für über 16-Jährige bis zu 9 Stunden täglich und 85 Stunden in der Doppelwoche — der Ausgleich auf durchschnittlich 40 Wochenstunden ist zwingend. Dauerhafte Überstunden sind ein Warnsignal für die Ausbildungsqualität." },
      { t: "Ausgleich richtig handhaben", d: 3, text: "- **Freizeitausgleich** bedeutet echte Freistellung in der Ausbildungszeit — nicht das Streichen von Berufsschulzeiten.\n- **Vergütung:** angemessener Zuschlag ist die Regel, mindestens aber die anteilige Vergütung je Stunde; Tarifverträge enthalten oft konkrete Zuschlagssätze.\n- **Pauschalklauseln** („Überstunden sind mit der Vergütung abgegolten“) sind bei Azubis unwirksam.\n- Ohne zeitnahe Dokumentation lassen sich Ansprüche schwer durchsetzen: Azubis sollten Zeiten selbst notieren (Datum, Beginn, Ende, Anlass)." }
    ],
    rollen: {
      azubi: "Schreib deine Überstunden auf (Datum, von–bis, was du gemacht hast) und kläre zeitnah, ob es Freizeit oder Geld gibt. „Gehört halt dazu“ gilt nicht — schon gar nicht, wenn du unter 18 bist.",
      betrieb: "Planen Sie die Saison mit Fachkräften, nicht mit Azubi-Überstunden. Wenn es doch länger wird: dokumentieren, zeitnah ausgleichen, Jugendliche strikt in den JArbSchG-Grenzen halten — Verstöße sind bußgeldbewehrt.",
      beratung: "Bei Beschwerden Stundenaufzeichnungen beider Seiten anfordern. Häufiges Muster: unbezahlte „Einspringdienste“ am Wochenende. Auf § 17 Abs. 7 BBiG und JArbSchG-Grenzen hinweisen; bei Jugendlichen zusätzlich Gewerbeaufsicht einbeziehen, wenn keine Abhilfe erfolgt."
    },
    faq: [
      { f: "Müssen Überstunden in der Ausbildung bezahlt werden?", a: "Ja — Beschäftigung über die vereinbarte Ausbildungszeit hinaus ist besonders zu vergüten oder durch Freizeit auszugleichen (§ 17 Abs. 7 BBiG). Eine Klausel, die Überstunden pauschal mit dem Gehalt abgilt, ist bei Azubis unwirksam." },
      { f: "Darf ich als 17-Jährige/r Überstunden machen?", a: "Grundsätzlich nein: Für Jugendliche gelten 8 Stunden am Tag und 40 Stunden pro Woche als Obergrenze. In der Landwirtschaft sind zur Erntezeit für über 16-Jährige bis zu 9 Stunden/85 Stunden in der Doppelwoche zulässig — mit zwingendem Freizeitausgleich (§ 8 JArbSchG)." }
    ],
    verwandt: ["arbeitszeit-jugendliche", "arbeitszeit-erwachsene", "mindestverguetung"]
  },

  {
    id: "fortzahlung",
    thema: "verguetung",
    titel: "Fortzahlung der Vergütung",
    kurz: "Die Vergütung läuft weiter, wenn Azubis freigestellt sind (Berufsschule, Prüfungen), bei Krankheit bis zu sechs Wochen und bei kurzer persönlicher Verhinderung wie unaufschiebbaren Terminen.",
    stichworte: ["Fortzahlung", "Entgeltfortzahlung", "Lohnfortzahlung", "krank Geld", "Feiertag", "Arzttermin", "frei bezahlt", "Ausfall"],
    recht: [
      { n: "§ 19 BBiG", t: "Fortzahlung der Vergütung" },
      { n: "§ 3 EFZG", t: "Entgeltfortzahlung im Krankheitsfall" },
      { n: "§ 616 BGB", t: "Vorübergehende Verhinderung" },
      { n: "§ 2 EFZG", t: "Feiertagsvergütung" }
    ],
    fakten: [
      "[[freistellung|Freistellungen]] (Berufsschule, Prüfungen, Tag vor der schriftlichen Abschlussprüfung): Vergütung läuft weiter (§ 19 Abs. 1 Nr. 1 BBiG).",
      "**Krankheit:** bis zu **6 Wochen** volle Vergütung (§ 3 EFZG) — die Meldepflichten stehen im Artikel [[krankmeldung|Krankmeldung]] —, danach Krankengeld.",
      "**Ausbildungsausfall ohne eigenes Verschulden** (z. B. Betriebsstörung, Auftragsmangel, Wetter): Vergütung bis zu **6 Wochen** weiterzahlen (§ 19 Abs. 1 Nr. 2 BBiG) — „Frostfrei ohne Geld“ gibt es für Azubis nicht.",
      "**Gesetzliche Feiertage:** bezahlt frei (§ 2 EFZG).",
      "**Persönliche Verhinderung** (§ 616 BGB): kurze, unvermeidbare Anlässe wie unaufschiebbare Arztbesuche, Behördentermine, Todesfall in der Familie — bezahlt freizustellen."
    ],
    abschnitte: [
      { t: "Der Sonderfall Schlechtwetter", d: 2, text: "Im Gartenbau relevant: Fällt die Ausbildung wegen Frost, Dauerregen oder Auftragslage aus, tragen **nicht die Azubis** das Risiko. Der Betrieb muss die Vergütung bis zu sechs Wochen fortzahlen (§ 19 Abs. 1 Nr. 2 BBiG) — unbezahlte „Zwangspausen“ oder das Abbummeln von Ausfallzeiten zulasten des [[urlaub|Urlaubs]] sind unzulässig. Sinnvoll: Ausfallzeiten für Theorie, Maschinenpflege, [[berichtsheft|Berichtsheft]] und Prüfungsvorbereitung nutzen." },
      { t: "Arzttermine richtig legen", d: 3, text: "Grundsatz: Termine **außerhalb der Ausbildungszeit** vereinbaren, wo möglich. Unaufschiebbare Termine (akute Beschwerden, nur zu Praxiszeiten möglich, Facharzt mit langem Vorlauf) sind Fälle des § 616 BGB — bezahlte Freistellung für die erforderliche Zeit. Der Betrieb kann einen Nachweis über die Erforderlichkeit verlangen. Für Jugendliche gilt zusätzlich: ärztliche **Untersuchungen nach dem JArbSchG** sind immer bezahlte Freistellung (§ 43 JArbSchG)." }
    ],
    rollen: {
      azubi: "Merke: Berufsschule, Prüfungen, Krankheit (6 Wochen), Feiertage und echte Notfalltermine — dein Geld läuft weiter. Lass dir Ausfalltage nicht als Urlaub abziehen.",
      betrieb: "Kalkulieren Sie die Fortzahlungspflichten ein — auch für witterungsbedingte Ausfälle. Wer Ausfallzeiten mit sinnvoller Ausbildung füllt (Theorie, Technik, Berichtsheft), verliert nichts.",
      beratung: "Häufige Beschwerde im Winterhalbjahr: unbezahlte Freistellung wegen Wetterlage. § 19 Abs. 1 Nr. 2 BBiG zitieren und Nachzahlung anregen; bei Weigerung auf Schlichtung/Klageweg und ggf. Aufsichtsmaßnahmen hinweisen."
    },
    faq: [
      { f: "Bekomme ich Geld, wenn der Betrieb wegen Frost nichts zu tun hat?", a: "Ja. Fällt die Ausbildung aus Gründen aus, die in der Sphäre des Betriebs liegen (auch Witterung oder Auftragsmangel), läuft deine Vergütung bis zu sechs Wochen weiter (§ 19 Abs. 1 Nr. 2 BBiG). Unbezahlt nach Hause schicken ist nicht zulässig." },
      { f: "Muss der Betrieb mich für einen Arzttermin bezahlt freistellen?", a: "Wenn der Termin unaufschiebbar ist und sich nicht außerhalb der Ausbildungszeit legen lässt: ja, für die erforderliche Zeit (§ 616 BGB). Planbare Termine gehören aber grundsätzlich in die Freizeit." }
    ],
    verwandt: ["krankmeldung", "mindestverguetung", "urlaub"]
  },

  {
    id: "sachbezuege-sozialvers",
    thema: "verguetung",
    titel: "Abrechnung, Sachbezüge & Sozialversicherung",
    kurz: "Azubis sind ab dem ersten Tag voll sozialversichert. Die Abrechnung zeigt Brutto, Abzüge und angerechnete Sachbezüge — Kost und Logis dürfen nur begrenzt angerechnet werden.",
    stichworte: ["Abrechnung", "Lohnabrechnung", "brutto netto", "Sozialversicherung", "Krankenkasse", "Rente", "Sachbezug", "Kost und Logis", "Unterkunft", "Kindergeld"],
    recht: [
      { n: "§ 17 Abs. 6 BBiG", t: "Anrechnung von Sachleistungen" },
      { n: "SGB IV/V/VI/XI", t: "Sozialversicherungspflicht" },
      { n: "SvEV", t: "Amtliche Sachbezugswerte" }
    ],
    fakten: [
      "Azubis sind **kranken-, pflege-, renten-, arbeitslosen- und unfallversichert** — die Beiträge teilen sich Betrieb und Azubi (Unfallversicherung zahlt der Betrieb allein).",
      "Bei sehr niedriger Vergütung (bis zur **Geringverdienergrenze von 325 €**) trägt der Betrieb die Sozialbeiträge allein.",
      "**Sachbezüge** (Kost, Wohnung) werden zu den **amtlichen Werten** angerechnet — höchstens bis 75 % der Bruttovergütung.",
      "Azubis erhalten eine **schriftliche Abrechnung**; Fehler sollten sofort reklamiert werden.",
      "**Kindergeld** läuft während der ersten Ausbildung grundsätzlich bis zum 25. Lebensjahr weiter."
    ],
    abschnitte: [
      { t: "Die Abrechnung lesen", d: 2, text: "Auf der Abrechnung stehen: Bruttovergütung, angerechnete Sachbezüge, Steuerabzüge (bei Azubi-Vergütungen oft 0 €), Sozialversicherungsbeiträge und der Auszahlungsbetrag. Wohnt der/die Azubi im Betrieb (im Gartenbau nicht selten), erscheint die Unterkunft als Sachbezug: Sie erhöht das sozialversicherungspflichtige Brutto und mindert die Auszahlung — aber nur zu den amtlichen Sachbezugswerten und in den Grenzen des § 17 Abs. 6 BBiG." },
      { t: "Weitere Leistungen und Förderungen", d: 3, text: "- **Vermögenswirksame Leistungen**: je nach Tarifvertrag\n- **Berufsausbildungsbeihilfe (BAB)** der Agentur für Arbeit: bei auswärtiger Unterbringung und geringem Einkommen — früh beantragen; Überblick im Artikel [[foerderung|Förderwege]]\n- **Wohn-/Fahrtkostenzuschüsse**: regionale Programme und ggf. tarifliche Regelungen prüfen\n- **Deutschlandticket/Jugendtickets**: Landes-/Verbundangebote für Azubis nutzen\n\nDie [[ausbildungsberatung|Ausbildungsberatung]] kennt die üblichen Anlaufstellen und verweist weiter." }
    ],
    rollen: {
      azubi: "Heb deine Abrechnungen auf (Rente!), prüfe Sachbezugsabzüge gegen die amtlichen Werte und stelle bei auswärtiger Unterbringung früh einen BAB-Antrag — das Geld gibt es nicht rückwirkend für verpasste Monate.",
      betrieb: "Melden Sie Azubis ab dem ersten Tag zur Sozialversicherung an und rechnen Sie Sachbezüge korrekt ab. Bei Unterbringung im Betrieb: Standards und Werte transparent in den Vertrag aufnehmen.",
      beratung: "Bei Beschwerden über hohe Abzüge zunächst Sachbezugsanrechnung prüfen (75-%-Grenze, amtliche Werte). Für Härtefälle BAB und regionale Förderwege parat haben."
    },
    faq: [
      { f: "Bin ich als Azubi krankenversichert?", a: "Ja — mit Ausbildungsbeginn wirst du eigenständiges Mitglied der gesetzlichen Kranken- und Pflegeversicherung; dazu kommen Renten-, Arbeitslosen- und Unfallversicherung. Die Beiträge teilen sich Betrieb und Azubi; bis 325 € Vergütung zahlt der Betrieb allein." },
      { f: "Wie viel darf der Betrieb für Zimmer und Verpflegung abziehen?", a: "Nur die amtlichen Sachbezugswerte, und insgesamt dürfen Sachleistungen höchstens 75 % deiner Bruttovergütung ausmachen (§ 17 Abs. 6 BBiG) — mindestens 25 % müssen ausgezahlt werden. Die Untergrenzen der Vergütung selbst stehen im Artikel [[mindestverguetung|Mindestausbildungsvergütung]]." },
      { f: "Zahle ich als Azubi Lohnsteuer?", a: "Nur, wenn deine Vergütung über dem steuerlichen Grundfreibetrag liegt — bei typischen Ausbildungsvergütungen fällt in Steuerklasse I meist keine oder kaum Lohnsteuer an. Sozialversicherungsbeiträge werden dagegen ab dem ersten Euro fällig (Ausnahme: bis 325 € trägt sie der Betrieb allein). Ein Blick auf die Abrechnung lohnt trotzdem." }
    ],
    verwandt: ["mindestverguetung", "fortzahlung", "foerderung"]
  },

  /* =================== Arbeitszeit, Pausen & Urlaub ================= */
  {
    id: "arbeitszeit-erwachsene",
    thema: "arbeitszeit",
    titel: "Arbeitszeit & Pausen ab 18 (ArbZG)",
    kurz: "Für volljährige Azubis gilt das Arbeitszeitgesetz: grundsätzlich 8 Stunden am Werktag, feste Ruhepausen und 11 Stunden Ruhezeit. Sonn- und Feiertagsarbeit ist nur in Ausnahmebranchen wie der Landwirtschaft zulässig.",
    stichworte: ["Arbeitszeit", "8 Stunden", "10 Stunden", "Pause", "Ruhezeit", "Sonntagsarbeit", "Feiertag", "volljährig", "ArbZG", "Wochenende"],
    recht: [
      { n: "§ 3 ArbZG", t: "Werktägliche Arbeitszeit" },
      { n: "§ 4 ArbZG", t: "Ruhepausen" },
      { n: "§ 5 ArbZG", t: "Ruhezeit" },
      { n: "§§ 9–11 ArbZG", t: "Sonn- und Feiertagsruhe" }
    ],
    fakten: [
      "**8 Stunden** werktäglich sind der Standard; bis **10 Stunden** sind zulässig, wenn im Schnitt von 6 Monaten 8 Stunden eingehalten werden.",
      "**Pausen:** mindestens 30 Minuten bei mehr als 6 Stunden, 45 Minuten bei mehr als 9 Stunden — spätestens nach 6 Stunden; Pausen sind keine Arbeitszeit.",
      "**Ruhezeit:** mindestens **11 Stunden** ununterbrochen zwischen Feierabend und Beginn.",
      "**Sonn- und Feiertage** sind grundsätzlich frei; Ausnahmen gelten u. a. für die **Landwirtschaft** (Versorgung von Tieren und Pflanzen) — mit Ersatzruhetagen.",
      "Mindestens **15 Sonntage im Jahr** müssen beschäftigungsfrei bleiben.",
      "Die Ausbildungszeit selbst steht im **Vertrag** — meist unter den gesetzlichen Höchstgrenzen (z. B. 39 oder 40 Stunden nach Tarif)."
    ],
    abschnitte: [
      { t: "Vertragliche vs. gesetzliche Arbeitszeit", d: 2, text: "Das ArbZG setzt nur die **Obergrenzen**. Wie lange tatsächlich ausgebildet wird, bestimmen Vertrag und Tarif — Mehrzeit darüber hinaus ist Thema des Artikels [[ueberstunden|Überstunden & Mehrarbeit]] (§ 17 Abs. 7 BBiG). Wichtig für die Praxis: Auch in der Saison bleiben die 10-Stunden-Grenze, die Pausen und die 11-Stunden-Ruhezeit hart — sie schützen vor Übermüdung und Unfällen, gerade beim Maschineneinsatz." },
      { t: "Sonn- und Feiertagsarbeit in grünen Betrieben", d: 3, text: "In der Landwirtschaft und bei der Versorgung lebender Pflanzen und Tiere erlaubt § 10 ArbZG Sonn- und Feiertagsarbeit, soweit die Arbeiten nicht an Werktagen vorgenommen werden können (Gießen, Lüften, Tierversorgung, Frostschutz). Dann gilt: **Ersatzruhetag** innerhalb von zwei Wochen und mindestens 15 freie Sonntage pro Jahr. Verkaufsoffene Sonntage im Einzelhandel (Gärtnereien mit Laden) richten sich nach Landesrecht und bleiben die Ausnahme." }
    ],
    rollen: {
      azubi: "Deine Grenzen: 10 Stunden absolutes Tagesmaximum, Pausen nach spätestens 6 Stunden, 11 Stunden Ruhe bis zum nächsten Start. Sonntagsdienst (Gießen, Tiere) ist im grünen Bereich möglich — aber nur mit Ersatzruhetag.",
      betrieb: "Dokumentieren Sie Arbeitszeiten sauber und achten Sie in der Saison auf die 10-Stunden-Grenze und Ruhezeiten — Verstöße sind bußgeldbewehrt und bei Unfällen ein Haftungsrisiko. Sonntagsdienste fair rotieren und Ersatzruhe einplanen.",
      beratung: "Bei Arbeitszeitbeschwerden Volljähriger: ArbZG-Grenzen mit den Aufzeichnungen abgleichen; systematische Überschreitungen an die Gewerbeaufsicht (Arbeitsschutzbehörde) abgeben, Ausbildungsqualität parallel im Blick behalten."
    },
    faq: [
      { f: "Wie lange darf ich als volljähriger Azubi täglich arbeiten?", a: "Grundsätzlich 8 Stunden am Werktag; bis zu 10 Stunden sind erlaubt, wenn innerhalb von sechs Monaten der 8-Stunden-Schnitt eingehalten wird (§ 3 ArbZG). Dazu kommen Pausen: 30 Minuten ab 6 Stunden, 45 Minuten ab 9 Stunden." },
      { f: "Muss ich am Sonntag gießen kommen?", a: "In Betrieben der Landwirtschaft/des Gartenbaus ist Sonntagsarbeit zur Versorgung der Pflanzen zulässig, wenn sie nicht auf Werktage verschoben werden kann (§ 10 ArbZG). Du bekommst dafür einen Ersatzruhetag innerhalb von zwei Wochen; mindestens 15 Sonntage im Jahr bleiben frei. Für Jugendliche gelten die strengeren Regeln aus dem Artikel [[arbeitszeit-jugendliche|Arbeitszeit unter 18]]." }
    ],
    verwandt: ["arbeitszeit-jugendliche", "ueberstunden", "urlaub"]
  },

  {
    id: "arbeitszeit-jugendliche",
    thema: "arbeitszeit",
    titel: "Arbeitszeit & Schutz unter 18 (JArbSchG)",
    kurz: "Jugendliche arbeiten höchstens 8 Stunden am Tag und 40 Stunden in der Woche — an 5 Tagen. Es gelten längere Pausen, 12 Stunden Ruhezeit, Nachtruhe und besondere Wochenendregeln, mit Ausnahmen für die Landwirtschaft.",
    stichworte: ["Jugendarbeitsschutz", "unter 18", "minderjährig Arbeitszeit", "Nachtruhe", "5-Tage-Woche", "Samstag", "Sonntag", "Pausen Jugendliche", "gefährliche Arbeiten", "Akkord"],
    recht: [
      { n: "§ 8 JArbSchG", t: "Dauer der Arbeitszeit" },
      { n: "§ 11 JArbSchG", t: "Ruhepausen" },
      { n: "§§ 13–17 JArbSchG", t: "Ruhezeit, Nachtruhe, 5-Tage-Woche, Wochenendruhe" },
      { n: "§§ 22–23 JArbSchG", t: "Gefährliche Arbeiten, Akkordverbot" }
    ],
    fakten: [
      "**Höchstens 8 Stunden täglich, 40 Stunden wöchentlich**, verteilt auf **5 Tage**. (Erntezeit, Landwirtschaft, über 16: bis 9 Stunden/85 Stunden in der Doppelwoche.)",
      "**Im Gartenbau liegt der Tarif unter der gesetzlichen Grenze:** Garten- und Landschaftsbau **39 Stunden** (allgemeinverbindlich), Produktionsgartenbau **39,5 Stunden** je Woche — der Vertrag darf die 40 Stunden des JArbSchG also gar nicht ausschöpfen.",
      "**Pausen:** 30 Minuten bei 4,5–6 Stunden, **60 Minuten** bei mehr als 6 Stunden; erste Pause spätestens nach 4,5 Stunden.",
      "**Ruhezeit:** mindestens **12 Stunden** nach Feierabend; **Nachtruhe** 20–6 Uhr (Landwirtschaft ab 16: ab 5 Uhr oder bis 21 Uhr zulässig).",
      "**Samstag und Sonntag** sind grundsätzlich frei; Ausnahmen (u. a. Landwirtschaft, Verkaufsstellen) verlangen Ersatzruhetage — mindestens **zwei Samstage und zwei Sonntage im Monat** sollen frei bleiben.",
      "**Gefährliche Arbeiten** (bestimmte Maschinen, Gefahrstoffe/Pflanzenschutzmittel) sind verboten oder nur unter Aufsicht zu Ausbildungszwecken erlaubt; **Akkordarbeit** ist untersagt."
    ],
    abschnitte: [
      { t: "Was gilt am Wochenende?", d: 2, text: "Grundmodell: 5-Tage-Woche mit zwei aufeinanderfolgenden freien Tagen, möglichst am Wochenende. In der Landwirtschaft (einschließlich Gartenbau-Produktionsbetrieben) und in Verkaufsstellen dürfen Jugendliche samstags bzw. eingeschränkt sonntags beschäftigt werden — dann ist ein **Ersatzruhetag in derselben Woche** zu geben, und mindestens zwei Samstage und zwei Sonntage im Monat bleiben frei." },
      { t: "Gefährliche Arbeiten im grünen Bereich", d: 3, text: "Verboten oder nur eingeschränkt zulässig sind für Jugendliche insbesondere:\n\n- Arbeiten mit **erhöhter Unfallgefahr** (z. B. Motorsäge, bestimmte Bodenfräsen) — zulässig nur, soweit es das Ausbildungsziel erfordert und **unter Aufsicht** einer fachkundigen Person\n- Umgang mit **Gefahrstoffen**, insbesondere Pflanzenschutzmitteln — Anwendung setzt zudem Sachkunde voraus, die Azubis erst erwerben\n- Arbeiten unter extremer **Hitze/Kälte/Nässe** ohne Schutz\n- **Akkord- und tempoabhängige Arbeiten** (§ 23 JArbSchG)\n\nGrundlage jeder Beschäftigung: die **Gefährdungsbeurteilung** vor Aufnahme der Tätigkeit und die dokumentierte Unterweisung. Zu Untersuchungen und Aushangpflichten siehe [[jugendliche|Minderjährige Azubis]]." },
      { t: "Ausnahmen mit Augenmaß", d: 3, text: "Das JArbSchG kennt Öffnungen für die Landwirtschaft (Arbeitszeit zur Erntezeit, frühere/spätere Nachtgrenzen ab 16). Sie sind **eng auszulegen**: Sie decken saisonale Notwendigkeiten der Produktion, nicht dauerhafte Personalplanung. Der Ausgleich (Durchschnitt 40 Stunden, Ersatzruhetage) ist zwingend und sollte dokumentiert werden — zur Vergütungsseite siehe [[ueberstunden|Überstunden & Mehrarbeit]]." }
    ],
    rollen: {
      azubi: "Unter 18 gilt: spätestens um 20 Uhr Feierabend (Ausnahme Landwirtschaft ab 16: bis 21 Uhr), eine volle Stunde Pause ab 6 Stunden Arbeit und grundsätzlich zwei freie Tage pro Woche. Motorsäge & Pflanzenschutz nur zu Ausbildungszwecken unter Aufsicht — verlang die Unterweisung.",
      betrieb: "Führen Sie für jugendliche Azubis eine eigene Einsatzplanung: Arbeitszeitgrenzen, Pausen, Nachtruhe, Wochenendrotation mit Ersatzruhetagen, Verbotskatalog nach § 22 JArbSchG samt Gefährdungsbeurteilung. Die Gewerbeaufsicht prüft genau das.",
      beratung: "JArbSchG-Verstöße konsequent aufnehmen (Datum, Zeiten, Tätigkeit) und mit dem Betrieb klären; bei Gefährdungen sofortige Abhilfe verlangen und die Arbeitsschutzbehörde einschalten. Aufklärung wirkt: Viele Betriebe kennen die Erntezeit-Ausnahmen nur ungenau."
    },
    faq: [
      { f: "Bis wann darf ich mit 16 abends arbeiten?", a: "Grundsätzlich nur bis 20 Uhr (Nachtruhe 20–6 Uhr). In der Landwirtschaft dürfen über 16-Jährige ausnahmsweise ab 5 Uhr oder bis 21 Uhr beschäftigt werden (§ 14 JArbSchG)." },
      { f: "Wie viel Pause steht mir unter 18 zu?", a: "30 Minuten bei mehr als 4,5 Stunden, 60 Minuten bei mehr als 6 Stunden Arbeitszeit — die erste Pause spätestens nach 4,5 Stunden (§ 11 JArbSchG)." },
      { f: "Darf ich als Azubi unter 18 mit Pflanzenschutzmitteln arbeiten?", a: "Nur sehr eingeschränkt: Der Umgang mit Gefahrstoffen ist Jugendlichen grundsätzlich verboten und nur zu Ausbildungszwecken unter Aufsicht einer fachkundigen Person zulässig (§ 22 JArbSchG). Die eigentliche Anwendung setzt außerdem die Pflanzenschutz-Sachkunde voraus." }
    ],
    verwandt: ["jugendliche", "ueberstunden", "freistellung"]
  },

  {
    id: "urlaub",
    thema: "arbeitszeit",
    titel: "Urlaub in der Ausbildung",
    kurz: "Volljährige Azubis haben mindestens 24 Werktage Urlaub, Jugendliche je nach Alter 25 bis 30 Werktage. Im Gartenbau gilt je nach Fachrichtung mehr: Tarif GaLaBau 30 Arbeitstage für alle, Tarif Erwerbsgartenbau ab 18 Jahren 24 Arbeitstage. Der Urlaub soll möglichst in die Berufsschulferien gelegt werden.",
    stichworte: ["Urlaub", "Ferien", "Urlaubstage", "Urlaubsanspruch", "frei nehmen", "Resturlaub", "Werktage", "Arbeitstage", "Urlaubsantrag", "Tarif", "GaLaBau", "Erwerbsgartenbau", "Fachrichtung", "Teilurlaub", "anteilig", "Eintrittsjahr"],
    recht: [
      { n: "§ 19 JArbSchG", t: "Urlaub für Jugendliche" },
      { n: "§ 3 BUrlG", t: "Mindesturlaub" },
      { n: "§§ 4–5 BUrlG", t: "Wartezeit und Teilurlaub" },
      { n: "§ 7 BUrlG", t: "Zeitpunkt, Übertragung, Abgeltung" },
      { n: "§ 9 BUrlG", t: "Erkrankung während des Urlaubs" }
    ],
    fakten: [
      "**Jugendliche** (Alter zu Jahresbeginn): unter 16 → **30 Werktage**, unter 17 → **27**, unter 18 → **25 Werktage**.",
      "**Volljährige:** mindestens **24 Werktage** (= 4 Wochen; Werktage = Mo–Sa) = 20 Arbeitstage in der 5-Tage-Woche.",
      "**Gärtner/in — die Fachrichtung entscheidet über den Tarif:** Garten- und Landschaftsbau → **Tarif GaLaBau: 30 Arbeitstage für alle**, unabhängig vom Alter. Alle anderen Fachrichtungen → **Tarif Erwerbsgartenbau BW: ab 18 Jahren 24 Arbeitstage**, Jugendliche nach JArbSchG (25 · 23 · 21).",
      "Urlaub soll **in den Berufsschulferien** genommen werden (§ 19 Abs. 3 JArbSchG); außerhalb der Ferien besteht Anspruch auf einen Urlaubstag je Berufsschultag während des Urlaubs.",
      "**Volle Vergütung** während des Urlaubs; ärztlich nachgewiesene Krankheitstage werden **nicht angerechnet**.",
      "Während des Urlaubs ist **Erwerbsarbeit unzulässig** — Urlaub dient der Erholung.",
      "**Mehr als 6 Monate im Kalenderjahr** (Beginn vor dem 1. Juli bzw. Ende nach dem 30. Juni) → **voller Jahresurlaub**, auch im Eintritts- und Austrittsjahr. Sonst gibt es **ein Zwölftel je vollem Monat** (§ 5 BUrlG; Tarife ebenso)."
    ],
    abschnitte: [
      { t: "Werktage vs. Arbeitstage", d: 2, text: "Gesetzlich wird in **Werktagen** (Montag–Samstag) gerechnet: 24 Werktage entsprechen 4 Wochen. Arbeitet der Betrieb in der 5-Tage-Woche, entsprechen dem **20 Arbeitstage**. Für Jugendliche entsprechen 30/27/25 Werktage also 25/22,5/21 Arbeitstagen (Bruchteile werden praktisch aufgerundet). Viele Tarifverträge rechnen direkt in Arbeitstagen — entscheidend ist, dass die Mindestdauer nicht unterschritten wird." },
      { t: "Urlaub nach Tarif — die Fachrichtung entscheidet", d: 2, text: "Für Gärtner/innen gibt es in Baden-Württemberg zwei Tarifbereiche — wie bei der Vergütung:\n\n- **Garten- und Landschaftsbau → Tarif GaLaBau:** **30 Arbeitstage** im Jahr für alle Azubis, gleich welchen Alters. Wer im Kalenderjahr mehr als 6 Monate im Betrieb ist, bekommt den vollen Urlaub.\n- **Baumschule, Friedhofsgärtnerei, Gemüsebau, Obstbau, Staudengärtnerei, Zierpflanzenbau → Tarif Erwerbsgartenbau BW** (Manteltarifvertrag vom 22.07.1996): ab 18 Jahren **24 Arbeitstage** (28 Werktage in der 6-Tage-Woche); für Jugendliche gilt das höhere JArbSchG mit 25 · 23 · 21 Arbeitstagen.\n\n**Eintritts- und Austrittsjahr:** Liegen mehr als 6 Monate der Ausbildung im Kalenderjahr — Beginn vor dem 1. Juli bzw. Ende nach dem 30. Juni —, steht der **volle Jahresurlaub** zu. Sonst gibt es ein Zwölftel je vollem Monat, ab einem halben Tag aufgerundet: bei Beginn am 1. August (5 volle Monate) also 13 Arbeitstage im GaLaBau, 10 im Erwerbsgartenbau ab 18. Endet die Ausbildung nach dem 30. Juni — etwa mit der bestandenen Prüfung im Juli —, steht auch im letzten Jahr der volle Urlaub zu; endet sie vorher, gibt es anteilig.\n\n**Besonderheiten GaLaBau:** Im Eintrittsjahr zählt der Urlaub nur, soweit nicht schon ein früherer Arbeitgeber für dieses Jahr Urlaub gewährt hat. Endet die Ausbildung durch **eigenes Verschulden, fristlose Kündigung oder vorzeitige Lösung**, gilt bei Ende nach dem 30. Juni nur der gesetzliche Mindesturlaub (20 Arbeitstage), davor der anteilige Wert.\n\nDer Tarif gilt, wenn er auf das Ausbildungsverhältnis anwendbar ist — durch Tarifbindung oder einen Verweis im Vertrag. Sonst gilt der gesetzliche Mindesturlaub. Alle Werte stehen in der Nachschlagekarte „Urlaub nach Tarif“ und in den Urlaubstabellen der Regierungspräsidien; der Urlaubsrechner rechnet sie je Fachrichtung aus." },
      { t: "Urlaub beantragen und festlegen", d: 3, text: "Urlaub wird vom Betrieb **auf Antrag festgelegt**; die Wünsche der Azubis sind zu berücksichtigen, dringende betriebliche Belange (Saisonspitzen!) können entgegenstehen. Betriebsferien sind zulässig. Der Urlaub ist im laufenden Kalenderjahr zu nehmen; Übertragung ins Folgejahr nur bei dringenden Gründen — dann bis **31. März**. Eine **Abgeltung in Geld** ist nur zulässig, wenn Urlaub wegen Beendigung nicht mehr genommen werden kann (§ 7 Abs. 4 BUrlG)." },
      { t: "Urlaubsentgelt ist nicht Urlaubsgeld", d: 3, text: "Zwei Begriffe, die oft verwechselt werden:\n\n- **Urlaubsentgelt** = die normale [[fortzahlung|Fortzahlung der Vergütung]] während des Urlaubs. Sie steht jeder/jedem Azubi kraft Gesetzes zu.\n- **Urlaubsgeld** = eine **zusätzliche** Zahlung zum Urlaub. Sie gibt es nur, wenn Tarifvertrag, Betriebsvereinbarung oder Ausbildungsvertrag sie vorsehen — ein gesetzlicher Anspruch besteht nicht.\n\nWer wissen will, ob Urlaubsgeld zusteht: in den [[ausbildungsvertrag|Vertrag]] und den anwendbaren Tarifvertrag schauen; die Ausbildungsberatung hilft beim Einordnen." },
      { t: "Typische Konflikte", d: 3, text: "- **„Urlaub nur im Winter“:** Saisonbetriebe dürfen lenken, aber nicht den gesamten Anspruch faktisch entwerten; die Ferienbindung für Berufsschüler bleibt zu beachten.\n- **Urlaubssperre in der Blockschulzeit:** [[berufsschulpflicht|Blockunterricht]] ist keine Urlaubszeit — Urlaub während der Schule ist unzulässig.\n- **Krank im Urlaub:** Attest ab dem ersten Tag sichern, Tage werden gutgeschrieben (§ 9 BUrlG) — Meldewege im Artikel [[krankmeldung|Krankmeldung]].\n- **Verfall:** Der Betrieb muss auf drohenden Verfall **hinweisen** — ohne Hinweis verfällt Urlaub nach der Rechtsprechung nicht ohne Weiteres." }
    ],
    rollen: {
      azubi: "Plane Urlaub in die Schulferien und stelle Anträge früh — gerade vor der Saison. Wirst du im Urlaub krank, geh zum Arzt: Mit Attest bekommst du die Tage zurück. Resturlaub nicht verfallen lassen, rechtzeitig ansprechen.",
      betrieb: "Legen Sie eine transparente Urlaubsplanung auf (Saison, Betriebsferien, Schulferien) und weisen Sie schriftlich auf Resturlaub hin. Urlaub in der Berufsschulzeit dürfen Sie nicht anordnen.",
      beratung: "Bei Urlaubsstreit und bei der Vertragsprüfung zuerst rechnen: Alter am 1.1., Fachrichtung (GaLaBau 30 Arbeitstage, Erwerbsgartenbau ab 18 24), Werk- vs. Arbeitstage, Monate im Eintrittsjahr. Häufige Mängel: gesetzlicher statt tariflicher Urlaub im Vertrag, pauschale Winter-Urlaubssperren, Urlaubsanordnung während Blockunterricht, falsche anteilige Berechnung im Eintritts- oder Austrittsjahr."
    },
    faq: [
      { f: "Wie viele Urlaubstage habe ich als Azubi?", a: "Gesetzlich: unter 18 (Alter am 1. Januar) 30 Werktage (unter 16), 27 (unter 17) bzw. 25 (unter 18); ab 18 mindestens 24 Werktage = 20 Arbeitstage in der 5-Tage-Woche. Im Gartenbau gilt der Tarif der Fachrichtung: Garten- und Landschaftsbau 30 Arbeitstage für alle, die anderen Fachrichtungen (Tarif Erwerbsgartenbau) ab 18 Jahren 24 Arbeitstage." },
      { f: "Wie viel Urlaub habe ich im Garten- und Landschaftsbau?", a: "Nach dem Tarif GaLaBau 30 Arbeitstage im Jahr — für alle Azubis, unabhängig vom Alter. Bist du im Kalenderjahr mehr als 6 Monate im Betrieb (Beginn vor dem 1. Juli bzw. Ende nach dem 30. Juni), gibt es den vollen Urlaub; sonst anteilig 2,5 Tage je vollem Monat, aufgerundet (z. B. Beginn 1. August: 13 Tage)." },
      { f: "Bekomme ich im ersten Ausbildungsjahr schon vollen Urlaub?", a: "Nur, wenn die Ausbildung vor dem 1. Juli beginnt. Beginnt sie später — meist am 1. August oder 1. September —, gibt es im ersten Kalenderjahr ein Zwölftel des Jahresurlaubs je vollem Monat: bei Beginn am 1. September (4 Monate) also 10 Arbeitstage im GaLaBau, 8 im Erwerbsgartenbau ab 18. Ab dem nächsten Kalenderjahr gilt der volle Urlaub." },
      { f: "Darf mein Betrieb Urlaub während der Berufsschulzeit anordnen?", a: "Nein — während des Berufsschulunterrichts (auch Blockwochen) ist Urlaub unzulässig; der Urlaub soll in die Schulferien gelegt werden (§ 19 Abs. 3 JArbSchG)." },
      { f: "Was passiert mit meinem Urlaub, wenn ich im Urlaub krank werde?", a: "Mit ärztlichem Attest nachgewiesene Krankheitstage zählen nicht als Urlaub (§ 9 BUrlG) — sie werden wieder gutgeschrieben. Wichtig: sofort zum Arzt und den Betrieb informieren." }
    ],
    verwandt: ["arbeitszeit-jugendliche", "krankmeldung", "fortzahlung"]
  },

  /* =================== Berufsschule & Prüfungen ===================== */
  {
    id: "zwischenpruefung",
    thema: "schule-pruefung",
    titel: "Zwischenprüfung",
    kurz: "Etwa zur Mitte der Ausbildung zeigt die Zwischenprüfung den Leistungsstand. Die Teilnahme ist Pflicht und Voraussetzung für die Zulassung zur Abschlussprüfung — das Ergebnis selbst zählt dort aber nicht hinein.",
    stichworte: ["Zwischenprüfung", "Leistungsstand", "Mitte der Ausbildung", "Prüfung"],
    recht: [
      { n: "§ 48 BBiG", t: "Zwischenprüfung" },
      { n: "§ 43 Abs. 1 Nr. 1 BBiG", t: "Teilnahme als Zulassungsvoraussetzung" },
      { n: "§ 15 BBiG / § 10 JArbSchG", t: "Freistellung für Prüfungen" }
    ],
    fakten: [
      "Zweck: **Leistungsstand ermitteln** — für Azubi, Betrieb und Berufsschule.",
      "**Teilnahme ist Pflicht** und Zulassungsvoraussetzung für die Abschlussprüfung; „durchfallen“ kann man nicht.",
      "Der Betrieb stellt für die Prüfung **bezahlt frei** und meldet die Azubis an.",
      "Ein schwaches Ergebnis ist ein **Warnsignal**: Förderbedarf klären (Betrieb, Schule, ggf. AsA/Verlängerung)."
    ],
    abschnitte: [
      { t: "Im Gartenbau", d: 2, text: "Die zuständige Stelle lädt zur Zwischenprüfung; geprüft werden praxisnahe Aufgaben und Grundlagenwissen der ersten Ausbildungshälfte (z. B. Pflanzenkenntnisse, Bodenbearbeitung, Arbeitssicherheit). Das Ergebnis wird mitgeteilt und sollte im Betrieb ausgewertet werden: Wo stehen wir gegenüber dem Ausbildungsplan?" },
      { t: "Nach einem schwachen Ergebnis", d: 3, text: "Kein Grund zur Panik, aber zum Handeln:\n\n- Lücken konkret benennen (welche Themen?)\n- betrieblichen Ausbildungsplan nachsteuern, Übungsphasen einbauen\n- Unterstützung nutzen: Nachhilfe über die [[foerderung|Assistierte Ausbildung (AsA flex)]], Lerngruppen der Berufsschule\n- in schweren Fällen früh über **Verlängerung** (§ 8 Abs. 2 BBiG) sprechen\n\nDie [[ausbildungsberatung|Ausbildungsberatung]] unterstützt bei der Einordnung und vermittelt Fördermöglichkeiten." }
    ],
    rollen: {
      azubi: "Nimm die Zwischenprüfung ernst — sie kostet nichts und zeigt dir ohne Risiko, wo du stehst. Ein schlechtes Ergebnis hat keine direkten Folgen, wohl aber eine Botschaft: Jetzt gegensteuern, nicht erst vor der Abschlussprüfung.",
      betrieb: "Melden Sie fristgerecht an, stellen Sie bezahlt frei und werten Sie das Ergebnis gemeinsam mit dem Azubi aus. Die Zwischenprüfung ist Ihr kostenloser Ausbildungscontrolling-Termin.",
      beratung: "Schwache Zwischenprüfungsergebnisse systematisch nachfassen (Betrieb kontaktieren, Förderwege anbieten) — hier entscheidet sich oft, ob die Abschlussprüfung gelingt oder das Verhältnis vorzeitig scheitert."
    },
    faq: [
      { f: "Kann ich durch die Zwischenprüfung fallen?", a: "Nein — die Zwischenprüfung hat kein Bestehen oder Nichtbestehen und zählt nicht für die Abschlussprüfung. Aber: Ohne Teilnahme wirst du nicht zur Abschlussprüfung zugelassen (§ 43 BBiG)." },
      { f: "Was ist, wenn ich die Zwischenprüfung krankheitsbedingt verpasse?", a: "Sofort krankmelden und Attest einreichen — die zuständige Stelle bietet dann einen Nachhol- oder Ersatztermin an. Wichtig ist, dass die Teilnahme vor der [[abschlusspruefung|Abschlussprüfung]] nachgeholt wird, denn sie bleibt Zulassungsvoraussetzung (§ 43 Abs. 1 Nr. 1 BBiG). Unentschuldigtes Fernbleiben dagegen gefährdet die Zulassung." }
    ],
    verwandt: ["abschlusspruefung", "freistellung", "nichtbestehen"]
  },

  {
    id: "abschlusspruefung",
    thema: "schule-pruefung",
    titel: "Abschlussprüfung: Zulassung & Ablauf",
    kurz: "Die Abschlussprüfung stellt fest, ob die berufliche Handlungsfähigkeit erworben wurde. Zugelassen wird, wer die Ausbildungszeit zurückgelegt, an der Zwischenprüfung teilgenommen und den Ausbildungsnachweis geführt hat.",
    stichworte: ["Abschlussprüfung", "Zulassung", "Prüfungstermin", "anmelden Prüfung", "praktische Prüfung", "schriftliche Prüfung", "Gesellenprüfung", "bestehen"],
    recht: [
      { n: "§§ 37–39 BBiG", t: "Abschlussprüfung, Prüfungsausschüsse" },
      { n: "§ 43 BBiG", t: "Zulassung" },
      { n: "§ 45 BBiG", t: "Zulassung in besonderen Fällen" },
      { n: "§ 21 BBiG", t: "Beendigung mit Bestehen" }
    ],
    fakten: [
      "**Zulassung** (§ 43): Ausbildungszeit zurückgelegt (oder Ende innerhalb von 2 Monaten nach dem Prüfungstermin), [[zwischenpruefung|Zwischenprüfung]] absolviert, [[berichtsheft|Ausbildungsnachweis]] geführt, Vertrag [[eintragung|eingetragen]].",
      "Die Prüfung ist für Azubis **gebührenfrei** (§ 37 Abs. 4 BBiG).",
      "Der Betrieb **meldet an** und stellt für Prüfungstage sowie den **Arbeitstag vor der schriftlichen Abschlussprüfung** bezahlt frei.",
      "**Anmeldeschluss in Baden-Württemberg:** **1. November** für die Winterprüfung, **1. April** für die Sommerprüfung — gilt auch für Wiederholende und für die Externenprüfung nach § 45 Abs. 2 BBiG. Verspätete Anmeldungen rutschen in den nächsten Durchgang. **Angekündigt:** Winter-Anmeldeschluss künftig **1. September** (Abstimmung läuft).",
      "**Bestehen beendet** das Ausbildungsverhältnis — schon vor dem vertraglichen Ende, mit Bekanntgabe des Ergebnisses (§ 21 Abs. 2 BBiG).",
      "**Vorzeitige Zulassung** bei überdurchschnittlichen Leistungen ist möglich (§ 45 Abs. 1 BBiG)."
    ],
    abschnitte: [
      { t: "Ablauf im Gartenbau", d: 2, text: "Die Prüfung besteht aus **praktischen Aufgaben** (u. a. Arbeitsaufgaben aus der Fachrichtung, Pflanzenkenntnisse) und **schriftlichen Bereichen** (fachtheoretische Aufgaben, Wirtschafts- und Sozialkunde). Prüfungssprache, Hilfsmittel und Gewichtungen ergeben sich aus Ausbildungsordnung und Prüfungsordnung der zuständigen Stelle. Die Einladung kommt von der zuständigen Stelle; Ort sind Prüfbetriebe, überbetriebliche Einrichtungen oder Schulen." },
      { t: "Wenn die Zulassung wackelt", d: 3, text: "Häufigste Stolpersteine:\n\n- [[berichtsheft|Berichtsheft unvollständig]] → rechtzeitig nacharbeiten und gegenzeichnen lassen; ohne Nachweis keine Zulassung\n- **hohe Fehlzeiten** → Einzelfallentscheidung der zuständigen Stelle; ggf. [[teilzeit-verkuerzung|Verlängerung beantragen]] statt Nichtzulassung riskieren ([[fehlzeiten-zulassung|Zählweise, Richtwerte und Unterlagen im Detail]])\n- [[zwischenpruefung|fehlende Zwischenprüfung]] → Nachholtermin klären\n- Vertrag nicht [[eintragung|eingetragen]] → sofort mit der zuständigen Stelle klären\n\nGegen eine ablehnende Zulassungsentscheidung ist rechtliches Gehör und der Verwaltungsrechtsweg eröffnet — meist lässt sich vorher eine Lösung finden." },
      { t: "Rund um den Prüfungstag", d: 3, text: "- **Krank am Prüfungstag:** sofort Attest besorgen und die zuständige Stelle informieren — dann gilt die Prüfung als nicht unternommen und wird nachgeholt.\n- **Rücktritt/Abbruch** ohne wichtigen Grund: Die Prüfung gilt als nicht bestanden — danach gelten die Regeln aus [[nichtbestehen|Prüfung nicht bestanden]].\n- [[foerderung|Nachteilsausgleich]] (§ 65 BBiG) für Menschen mit Behinderung **vorab beantragen** (z. B. Zeitzuschlag, Hilfsmittel).\n- Ergebnis und **Prüfungszeugnis** stellt die zuständige Stelle aus; das [[zeugnis|Ausbildungszeugnis des Betriebs]] kommt zusätzlich." },
      { t: "Der schriftliche Teil läuft gemeinsam mit der Berufsschule", d: 2, text: "Der schriftliche Teil der Abschlussprüfung wird als **gemeinsame schriftliche Abschlussprüfung von Berufsschule und Wirtschaft** geschrieben — landeseinheitlich, gesteuert von der Koordinierungsstelle am Institut für Bildungsanalysen (IBBW). Die Schulen bestellen die Aufgabensätze im elektronischen Prüfungsmanagement ePM (iKOOS); die Sätze kommen versiegelt und dürfen erst zum Prüfungsbeginn geöffnet werden.\n\nFür die Beratung zählen vor allem drei Dinge:\n\n- **Externe Prüfungsteilnehmende schreiben mit.** Wer über § 45 Abs. 2 BBiG zur Externenprüfung zugelassen ist, nimmt an derselben schriftlichen Prüfung teil. Die **Zulassung spricht die zuständige Stelle aus** — eine gesonderte Zulassung durch die Berufsschule braucht es nicht. Namen und Anschriften gehen von der zuständigen Stelle an die Schulen.\n- **Zwischen Prüfungstag und Ergebnis liegt Zeit.** Die Schulen liefern die Ergebnisse bis zu einem festen Eingangsdatum an die zuständigen Stellen; entlassen werden die Prüfungsteilnehmenden frühestens einen Tag danach.\n- **Die Winterprüfung wandert.** Ab dem Schuljahr **2027/2028** finden die Prüfungen im Bereich Haus- und Landwirtschaft dauerhaft im **November** statt, der Januartermin entfällt. **Angekündigt** ist dazu ein früherer Anmeldeschluss für die Winterprüfung — der **1. September** — und ein überarbeitetes Anmeldeformular, das u. a. Fehlzeiten abfragt. Die Abstimmung der Regierungspräsidien läuft (Stand 23.10.2026); bis Formular und Frist veröffentlicht sind, gilt der **1. November**.\n\nDer Durchgang **Winter 2026/2027** wird am **12. und 13. Januar 2027** geschrieben (Gemeinschaftskunde, Deutsch, Wirtschafts- und Sozialkunde für alle Berufe; berufsbezogene Bereiche am zweiten Tag), Noteneingang bei den zuständigen Stellen bis **17. Februar 2027**. Für Gärtner/in im Garten- und Landschaftsbau sind das **Betriebliche Zusammenhänge** (90 Minuten) und **Pflanzenkenntnisse** (40 Minuten). Vorschau: Sommer 2027 am 10./11. Mai, Fachwerker- und Helferberufe am 22./23. Juni, Winter 2027 bereits am **9./10. November 2027**." },
      { t: "Wie korrigiert und bewertet wird", d: 3, text: "Die Korrektur- und Bewertungsrichtlinien der Koordinierungsstelle sind **verbindlich** — auch für die Beratung nützlich, wenn Prüflinge ihr Ergebnis nicht nachvollziehen können:\n\n- **Erstkorrektur rot** (Fehler unterstreichen, Korrekturzeichen an den rechten Rand), **Zweitkorrektur grün** über den linken Rand; die Zweitkorrektur kennzeichnet nur, was übersehen wurde oder anders bewertet wird.\n- **Bemerkungen, Noten oder Handzeichen der Lehrkraft sind nicht zulässig**, und die Korrekturpunkte werden **nicht in die Arbeit eingetragen** — das sichert die Unabhängigkeit beider Korrekturen.\n- Vergeben werden nur **ganze und halbe Punkte**. Für Verstöße gegen Form, Gliederung und Sprache dürfen insgesamt bis zu **10 %** der erreichten Punktzahl abgezogen werden. Ein **Denkfehler** kostet mindestens 50 % der Teilpunkte; Rechen-, Grafik-, Symbol- und Fachsprachfehler höchstens zwei Punkte.\n- **Abweichende Lösungen sind anzuerkennen**, wenn sie der Aufgabenstellung entsprechen und fachlich richtig sind — der amtliche Lösungsvorschlag ist keine Schablone.\n- Die Punkte werden auf einen **100-Punkte-Schlüssel** umgerechnet und über eine feste Tabelle in eine Dezimalnote überführt (100 Punkte = 1,0; 50 = 3,5; 20 = 5,0; 0 = 6,0).\n\n**Pflanzenbestimmung** (mit dem MLR abgestimmt): In der Regel 20 Pflanzen, je **2 Punkte** — einer für den botanischen Namen (Gattung und Art), einer für den deutschen. Die Familie wird nicht verlangt. Rechtschreibfehler kosten **50 % des jeweiligen Teils**: „Corylus awelana, Gemeine Hasel“ ergibt 1,75 von 2 Punkten, ein falscher deutscher Name streicht dessen Punkt ganz." },
    ],
    rollen: {
      azubi: "Checke ein halbes Jahr vorher: Berichtsheft vollständig? Zwischenprüfung erledigt? Dann bleibt Zeit zum Nacharbeiten. Der Tag vor der schriftlichen Prüfung ist bezahlt frei — nutze ihn zum Lernen, nicht für den Betrieb.",
      betrieb: "Melden Sie fristgerecht an, halten Sie Prüfungstage und den Vortag der schriftlichen Prüfung frei und stellen Sie Material für die praktischen Aufgaben (kostenlos, § 14 BBiG). Ein Prüfungs-Countdown im Betrieb (Wiederholung, Probeaufgaben) zahlt sich aus.",
      beratung: "Zulassungsprobleme früh erkennen: Bei Meldungen über Fehlzeiten oder Berichtsheftlücken proaktiv auf Betrieb und Azubi zugehen. Nachteilsausgleiche rechtzeitig mit dem Prüfungswesen koordinieren."
    },
    faq: [
      { f: "Welche Voraussetzungen brauche ich für die Zulassung zur Abschlussprüfung?", a: "Zurückgelegte Ausbildungszeit (bzw. Ende innerhalb von zwei Monaten nach dem Prüfungstermin), Teilnahme an der Zwischenprüfung, geführte Ausbildungsnachweise und ein eingetragener Ausbildungsvertrag (§ 43 BBiG)." },
      { f: "Was passiert, wenn ich am Prüfungstag krank bin?", a: "Sofort ärztliches Attest besorgen und die zuständige Stelle informieren. Mit Nachweis gilt die Prüfung als nicht unternommen und du bekommst einen Nachholtermin — ohne Nachweis gilt sie als nicht bestanden." },
      { f: "Bis wann muss zur Abschlussprüfung angemeldet werden?", a: "In Baden-Württemberg gelten feste Anmeldeschlüsse: **1. November** für die Winterprüfung und **1. April** für die Sommerprüfung. Angekündigt ist, den Anmeldeschluss für die Winterprüfung auf den **1. September** vorzuziehen, sobald die Prüfung in den November wandert (Abstimmung der Regierungspräsidien läuft) — bis zur Veröffentlichung gilt der 1. November. Das gilt für die reguläre Anmeldung durch den Betrieb ebenso wie für Wiederholende und externe Prüfungsteilnehmende. Wer die Frist verpasst, kann erst im nächsten Durchgang antreten — deshalb Berichtsheft, Zwischenprüfung und Eintragung rechtzeitig davor prüfen." },
      { f: "Kann ich die Abschlussprüfung ohne Ausbildung machen?", a: "Ja — über die Externenprüfung nach § 45 Abs. 2 BBiG. Voraussetzung ist, dass du mindestens das Anderthalbfache der Ausbildungsdauer einschlägig gearbeitet hast, bei drei Jahren Ausbildung also 4,5 Jahre (auch mit Abitur, es gibt hier keine Verkürzung). Wird die Zeit nicht ganz erreicht, kann sie entfallen, wenn du die berufliche Handlungsfähigkeit glaubhaft machst; Tätigkeiten und Abschlüsse aus dem Ausland zählen mit. Einzureichen sind formloser Antrag, Anmeldebogen, Nachweise über alle einschlägigen Tätigkeiten, Lebenslauf und das letzte Schulzeugnis." },
      { f: "Muss ich als externe Prüfungsteilnehmerin ein Berichtsheft vorlegen?", a: "Nein. Bei der Externenprüfung nach § 45 Abs. 2 BBiG entfallen Berichtsheft und Nachweis überbetrieblicher Lehrgänge (z. B. DEULA) — verlangt werden der Zulassungsantrag, der Anmeldebogen, Nachweise über sämtliche einschlägigen Tätigkeiten, ein tabellarischer Lebenslauf und das letzte Schulzeugnis. Auch die Berufsschule wird vorher nicht besucht; ohne Ausbildungsvertrag ist das gar nicht möglich." },
      { f: "Wie läuft die Externenprüfung im Gartenbau ab?", a: "Wie die reguläre Prüfung: fünf praktische Aufgaben (zusammen 3,5–4,5 Stunden), Pflanzenbestimmung (20 Pflanzen in 20 Minuten) und 60 Minuten mündliche Prüfung; die drei schriftlichen Bereiche (Betriebliche Zusammenhänge, Wirtschafts- und Sozialkunde, Pflanzenkenntnisse) werden vorher an der Berufsschule geschrieben und fließen ins Abschlusszeugnis ein. Das Niveau entspricht dem der Gesellenprüfung." },
      { f: "Endet meine Ausbildung mit der bestandenen Prüfung?", a: "Ja — mit Bekanntgabe des Ergebnisses endet das Ausbildungsverhältnis, auch wenn der Vertrag eigentlich länger liefe (§ 21 Abs. 2 BBiG). Arbeitest du danach einfach weiter, entsteht ein unbefristetes Arbeitsverhältnis (§ 24 BBiG) — mehr im Artikel [[ende-uebernahme|Ende & Übernahme]]." }
    ],
    verwandt: ["zwischenpruefung", "nichtbestehen", "ende-uebernahme"]
  },

  {
    id: "fehlzeiten-zulassung",
    thema: "schule-pruefung",
    titel: "Fehlzeiten & Zulassung zur Abschlussprüfung",
    kurz: "Hohe Fehlzeiten schließen niemanden automatisch von der Abschlussprüfung aus. Sie lösen aber eine genauere Prüfung aus, ob genug Ausbildung stattgefunden hat — bewertet werden Umfang und Lage der Ausfälle zusammen mit dem erreichten Ausbildungsstand.",
    stichworte: ["Fehlzeiten", "Fehltage", "krank", "Krankheit", "Zulassung", "10 Prozent", "66 Tage", "75 Tage", "Nichtzulassung", "Verlängerung", "Ausbildungsstand", "Nachholplan", "Stellungnahme"],
    recht: [
      { n: "§ 43 BBiG", t: "Zulassung zur Abschlussprüfung" },
      { n: "§ 46 BBiG", t: "Entscheidung über die Zulassung" },
      { n: "§ 8 Abs. 2 BBiG", t: "Verlängerung auf Antrag" },
      { n: "§ 21 Abs. 3 BBiG", t: "Verlängerung nach nicht bestandener Prüfung" },
      { n: "§ 15 BBiG", t: "Freistellung und Anrechnung" }
    ],
    fakten: [
      "**Das BBiG nennt keine Höchstzahl an Fehltagen.** Weder 66 noch 75 Tage stehen im Gesetz, und auch die 10 % sind dort nicht als Grenze verankert.",
      "§ 43 Abs. 1 BBiG verlangt, dass die **Ausbildungsdauer zurückgelegt** ist — gemeint ist nicht nur der Kalender, sondern dass die Ausbildung im Wesentlichen **tatsächlich stattgefunden** hat.",
      "In der Zulassungspraxis gelten Fehlzeiten bis etwa **10 % der maßgeblichen Ausbildungszeit** als geringfügig; darüber wird im Einzelfall bewertet.",
      "**Entschuldigt heißt nicht folgenlos:** Eine ärztliche Bescheinigung erklärt den Ausfall, ersetzt aber nicht die ausgefallene Ausbildung.",
      "**Berufsschule und überbetriebliche Lehrgänge sind selbst Ausbildungszeit** (§ 15 BBiG) — wer dort ist, fehlt nicht. Nur tatsächlich versäumte Tage zählen.",
      "Entschieden wird von der **zuständigen Stelle**; hält sie die Voraussetzungen für nicht gegeben, entscheidet der **Prüfungsausschuss** (§ 46 Abs. 1 BBiG). Der Betrieb liefert eine Einschätzung, keine Entscheidung.",
      "Reicht die Zeit für fehlende Inhalte nicht, kommt eine **[[teilzeit-verkuerzung|Verlängerung nach § 8 Abs. 2 BBiG]]** in Betracht — **auf Antrag der Auszubildenden**, der Betrieb wird nur angehört.",
      "**Nichtzulassung ist etwas anderes als Nichtbestehen** — der Verlängerungsanspruch aus § 21 Abs. 3 BBiG gilt nur nach einer nicht bestandenen Prüfung."
    ],
    abschnitte: [
      { t: "Was § 43 BBiG wirklich verlangt", d: 2, text: "Zur Abschlussprüfung ist zuzulassen, wer\n\n- die **Ausbildungsdauer zurückgelegt** hat oder dessen Ausbildungsdauer spätestens **zwei Monate nach dem Prüfungstermin** endet,\n- an der vorgeschriebenen [[zwischenpruefung|Zwischenprüfung]] teilgenommen und den [[berichtsheft|Ausbildungsnachweis]] über den Betrieb vorgelegt hat und\n- dessen Ausbildungsverhältnis **[[eintragung|eingetragen]]** ist (oder aus einem Grund nicht, den weder Azubi noch gesetzliche Vertreter zu vertreten haben).\n\nDer erste Punkt ist der, an dem Fehlzeiten hängen. „Zurückgelegt“ meint nicht bloß, dass die Vertragszeit im Kalender abgelaufen ist — die Ausbildung muss im Wesentlichen auch **stattgefunden** haben. Deshalb können umfangreiche Ausfälle selbst dann eine Rolle spielen, wenn sie vollständig entschuldigt waren.\n\nEine Sonderregel gilt für **Menschen mit Behinderungen**: Nach § 65 Abs. 2 Satz 2 BBiG sind sie zur Abschlussprüfung auch dann zuzulassen, wenn die Voraussetzungen nach § 43 Abs. 1 Nr. 2 und 3 nicht vorliegen." },
      { t: "Der 10-%-Richtwert — und was er nicht ist", d: 2, text: "Fehlzeiten bis etwa **10 % der maßgeblichen Ausbildungszeit** bleiben bei der Zulassung in der Regel unberücksichtigt; so beschreibt es auch die Gartenbau-Ausbildungsberatung des Landwirtschaftsamts Karlsruhe. Oberhalb davon wird genauer hingesehen.\n\nDrei Missverständnisse dazu:\n\n- Der Richtwert ist **kein Anspruch** auf eine bestimmte Zahl freier Fehltage.\n- Er ist **keine automatische Ablehnungsgrenze** — über 10 % heißt „genauer prüfen“, nicht „nicht zugelassen“.\n- Er bezieht sich auf die **gesamte maßgebliche Ausbildungszeit**, nicht nur auf das letzte Ausbildungsjahr.\n\n**Woher die oft genannten 66 Tage kommen:** Rechnet man pauschal mit 220 Ausbildungstagen im Jahr, ergeben drei Ausbildungsjahre 660 Tage — davon 10 % sind 66 Tage. Diese Rechenweise verwenden zum Beispiel Industrie- und Handelskammern; sie ist für die Gärtnerausbildung **keine verbindliche Berechnungsvorgabe**. Bei Verkürzung, Teilzeit, angerechneten Zeiten oder einem früheren Bewertungsstichtag ist die Bezugsgröße eine andere. Welcher Zeitraum im konkreten Fall gilt, klärt die zuständige Stelle." },
      { t: "Örtliche Praxis in Freiburg: 66 und 75 Tage", d: 2, text: "Für den Beratungsablauf der Ausbildungsberatung Gartenbau am **Regierungspräsidium Freiburg** gelten diese Orientierungswerte (reguläre dreijährige Ausbildung):\n\n- **bis etwa 10 %, im genannten Modell rund 66 Tage** — in der Regel keine vertiefte Fehlzeitenprüfung, sofern die übrigen Voraussetzungen vorliegen\n- **ab etwa 66 Tagen bzw. über 10 %** — genauere Prüfung der Ausfälle und des erreichten Ausbildungsstands\n- **mehr als 75 Tage** — der Prüfungsausschuss befasst sich mit der Zulassungsentscheidung\n\n**Quellenstatus:** Das ist eine **örtliche Praxisangabe der Ausbildungsberatung des RP Freiburg (Stand 15.09.2026)** — keine landesweit veröffentlichte Vorschrift. Für die 75-Tage-Schwelle ließ sich keine öffentlich zugängliche Regelung finden. Wer sich darauf beruft, sollte das wissen und die Werte nicht als Rechtsnorm zitieren.\n\nUnabhängig von dieser Staffelung gilt **§ 46 Abs. 1 BBiG**: Hält die zuständige Stelle die Zulassungsvoraussetzungen für nicht gegeben, entscheidet der Prüfungsausschuss — das kann auch bei **weniger** als 75 Fehltagen der Fall sein." },
      { t: "Welche Zeiten zählen — und welche nicht", d: 2, text: "Zu erfassen sind versäumte Ausbildungszeiten **im Betrieb und in der Berufsschule**, entschuldigt wie unentschuldigt. **Urlaub gehört nicht dazu.**\n\nBesonders oft falsch gezählt wird der Berufsschul- und Lehrgangsbesuch: Beides ist nach § 15 BBiG **selbst Ausbildungszeit**. Wer einen überbetrieblichen Lehrgang besucht, fehlt nicht in der Ausbildung, nur weil er an diesem Tag nicht im Betrieb steht. Versäumte Lehrgangstage gehören dagegen gesondert dokumentiert.\n\nFür eine belastbare Übersicht:\n\n- **Tatsächlich ausgefallene Ausbildungstage** erfassen — nicht ungeprüft die Kalendertage einer Krankschreibung übernehmen.\n- **Wochenenden und Feiertage** nicht mitzählen, nur weil sie im bescheinigten Zeitraum liegen.\n- Jeden Ausfall dem **vorgesehenen Lernort** zuordnen (Betrieb, Schule, Lehrgang).\n- **Teilweise versäumte Tage** zunächst in Stunden festhalten; die Umrechnung mit der zuständigen Stelle abstimmen.\n- **Doppelzählungen bereinigen:** Derselbe ausgefallene Schultag ist nicht zusätzlich ein ganzer betrieblicher Fehltag.\n- **Elternzeit** gesondert ausweisen — § 46 Abs. 2 BBiG verbietet ausdrücklich, dass daraus bei der Zulassung ein Nachteil erwächst.\n\n**Zählbeispiel:** Krankschreibung von Montag bis Sonntag. Vorgesehen waren vier betriebliche Tage und ein Berufsschultag; am Wochenende hätte keine Ausbildung stattgefunden. Zu dokumentieren sind **fünf** ausgefallene Ausbildungstage — vier im Betrieb, einer in der Schule. Nicht sieben." },
      { t: "Krankheit wird nicht hinterfragt", d: 2, text: "Bei der fachlichen Einschätzung werden Erkrankungen **weder angezweifelt noch medizinisch bewertet**. Die Frage ist allein, welche Ausbildungsinhalte tatsächlich vermittelt und erworben wurden.\n\nDas ist keine Schuldzuweisung, sondern die Trennung zweier Fragen: **War die Abwesenheit entschuldigt?** Und: **Konnten die erforderlichen Inhalte trotzdem erlernt werden?** Die erste Frage beantwortet das Attest, die zweite nicht.\n\nFür die Einschätzung anhand von Fehlzeiten und Ausbildungsstand sind **Diagnosen und Krankheitsgeschichten regelmäßig nicht erforderlich**. Eine betriebliche Stellungnahme beschreibt fachliche Fähigkeiten und Lücken — keine medizinischen Vermutungen. Werden für andere Anliegen Nachweise gebraucht (etwa für einen [[foerderung|Nachteilsausgleich]] oder zur Begründung eines Verlängerungsantrags), sind diese **zweckbezogen** mit der zuständigen Stelle abzustimmen. Eine allgemeine Aufforderung, Krankenunterlagen einzureichen, folgt daraus nicht." },
      { t: "Was bei der Einzelfallprüfung bewertet wird", d: 3, text: "Die Bewertung verbindet **Umfang und Lage der Ausfälle** mit dem **belegbaren Ausbildungsstand**. Eine positive Einschätzung erklärt deshalb nachvollziehbar, was trotz der Abwesenheit gelernt und wie Versäumtes nachgeholt wurde.\n\nFünf Leitfragen für die Aufbereitung:\n\n1. Welche Ausbildungsabschnitte und Tätigkeiten waren von den Ausfällen betroffen?\n2. Welche Inhalte wurden inzwischen nachgeholt — wann, wie, unter wessen Anleitung?\n3. Welche Tätigkeiten gelingen bereits **selbstständig und sicher**?\n4. Wo fehlen noch Anleitung, Übung oder praktische Erfahrung?\n5. Welche Lücken lassen sich in der verbleibenden Zeit realistisch schließen?\n\nIm Mittelpunkt steht die praktische Seite — gemeint ist, dass die für den Beruf erforderlichen Tätigkeiten ausreichend erlernt und eingeübt wurden. Ein eigenständiger Zulassungstatbestand ist das nicht: Die berufliche Handlungsfähigkeit nach § 38 BBiG umfasst Fertigkeiten, Kenntnisse **und** den wesentlichen Berufsschulstoff. Eine gute Praxiseinschätzung ersetzt deshalb nicht die vollständige Prüfung der Zulassungsvoraussetzungen.\n\n**Im Gartenbau kommt die Jahreszeit dazu:** Pflanz-, Schnitt- oder Pflegearbeiten lassen sich nicht zu jedem Termin nachholen. Ein Nachholplan muss das berücksichtigen — sonst steht dort etwas, das im Februar niemand einlösen kann." },
      { t: "Beispiele aus dem Garten- und Landschaftsbau", d: 3, text: "Maßgeblich sind der Ausbildungsrahmenplan der **GärtnAusbV** (für den GaLaBau die Anlage 3a) und der betriebliche Ausbildungsplan. Diese Tätigkeitsbereiche lohnen den gezielten Blick — die Fragen richten sich an den Ausbildungsbetrieb:\n\n- **Baustellenvorbereitung und Vermessung:** Kann die Person Pläne nutzen, Maße übertragen, Arbeitsabläufe vorbereiten?\n- **Erdarbeiten und Entwässerung:** Boden bearbeiten, Höhen und Gefälle berücksichtigen, bei Entwässerungsarbeiten fachgerecht mitwirken?\n- **Wege, Plätze und bauliche Anlagen:** Welche Arbeiten an Unterbau, Belägen, Einfassungen wurden praktisch ausgeführt?\n- **Pflanzarbeiten und Vegetationstechnik:** Pflanzen standortgerecht verwenden, Pflanz- und Rasenflächen fachgerecht anlegen?\n- **Pflege und Maschinen:** Welche Pflegearbeiten und Geräteeinsätze beherrscht sie unter Beachtung des [[arbeitszeit-jugendliche|Arbeitsschutzes]]?\n\nDas ist eine Arbeitshilfe, keine vollständige Prüfliste. Für die übrigen Fachrichtungen gelten die jeweiligen Rahmenpläne." },
      { t: "Welche Unterlagen die Entscheidung tragen", d: 3, text: "Was im Einzelfall einzureichen ist, legt die zuständige Stelle fest. Bewährt hat sich diese Zusammenstellung:\n\n- **Detaillierte Fehlzeitenübersicht** — Anzahl, Zeiträume, betroffene Ausbildungsjahre und Lernorte\n- **Schriftliche betriebliche Stellungnahme** — praktische Fähigkeiten, vermittelte und nachgeholte Inhalte, verbleibende Lücken\n- **Ergebnis der [[zwischenpruefung|Zwischenprüfung]]** — Hinweis auf den damaligen Ausbildungsstand\n- **Aktuelles Berufsschulzeugnis**, bei Bedarf mit Stellungnahme der Schule\n- **[[berichtsheft|Ausbildungsnachweis]]** — Tätigkeiten und zeitlicher Verlauf\n- **Lehrgangsnachweise** — absolvierte, versäumte und noch nachzuholende überbetriebliche Abschnitte\n- **Ausbildungs- und Nachholplan** — wie fehlende Inhalte gezielt vermittelt werden\n\nDie Zwischenprüfung dient der Ermittlung des Ausbildungsstands und ist deshalb aufschlussreich; ein schwaches Ergebnis muss aber zusammen mit der Entwicklung **seit** der Prüfung gelesen werden. Dass sie bei der Zulassung herangezogen wird, bedeutet **keine Anrechnung auf die Abschlussnote**.\n\n**Für die Fehlzeitenübersicht** genügt eine schlichte Tabelle: Zeitraum · Ausbildungsjahr · vorgesehener Lernort · ausgefallene Tage oder Stunden · entschuldigt ja/nein · betroffene Inhalte und Nachholung. Dazu Ausbildungsbeginn, vertragliches Ende, gegebenenfalls Verkürzung oder Teilzeit. **Diagnosen gehören nicht hinein.**" },
      { t: "Wie eine brauchbare Stellungnahme aussieht", d: 3, text: "Eine hilfreiche Stellungnahme enthält **konkrete Beobachtungen**: wer ausgebildet und beurteilt hat, welche Aufgaben die Person selbstständig erledigt, welche Inhalte noch fehlen, was nachgeholt wurde, wo Übungsbedarf bleibt — und eine begründete Einschätzung zur Prüfungsteilnahme.\n\n**Formulierungsbeispiel:** „Die versäumten Arbeiten zur Herstellung von Wegeflächen wurden zwischen Mai und Juli auf zwei Baustellen nachgeholt. Frau X kann inzwischen Höhen übertragen, Bettungsmaterial abziehen und Betonpflaster im vereinbarten Verband verlegen. Bei der Planung von Entwässerungsanschlüssen benötigt sie noch Anleitung; hierfür sind weitere angeleitete Arbeiten vorgesehen.“\n\nAuch eine **kritische** Einschätzung muss konkret sein. „Zu viele Fehltage“ beschreibt keine fehlende Fähigkeit und trägt deshalb keine Entscheidung. Die E-Mail-Vorlage **„Stellungnahme zum Ausbildungsstand anfordern“** fragt genau diese Punkte ab." },
      { t: "Wer entscheidet — Betrieb, Beratung oder Prüfungsausschuss?", d: 2, text: "**Über die Zulassung entscheidet die zuständige Stelle. Hält sie die Voraussetzungen für nicht gegeben, entscheidet der Prüfungsausschuss** (§ 46 Abs. 1 BBiG).\n\nDaraus folgt zweierlei:\n\n- Eine **negative Stellungnahme des Betriebs ist keine Ablehnung** der Zulassung. Sie ist Anlass, die benannten Lücken mit den übrigen Unterlagen abzugleichen.\n- Eine **positive Stellungnahme garantiert keine Zulassung** — die übrigen Voraussetzungen müssen ebenfalls vorliegen.\n\nDie [[ausbildungsberatung|Ausbildungsberatung]] begleitet den Fall fachlich, ist aber nicht der gesetzliche Entscheidungsträger. Für Auszubildende heißt das praktisch: Antrag und Unterlagen **rechtzeitig** einreichen, offene Punkte schriftlich klären lassen und bei einer Ablehnung Begründung und Rechtsbehelfsbelehrung des Bescheids beachten." },
      { t: "Wann eine Verlängerung in Betracht kommt", d: 2, text: "Eine Verlängerung ist sinnvoll, wenn **wesentliche Inhalte fehlen** und bis zum vorgesehenen Abschluss nicht ausreichend nachgeholt werden können. **Aus dem Überschreiten der 10 % allein folgt noch keine Verlängerung.**\n\nRechtsgrundlage ist **§ 8 Abs. 2 BBiG**: In Ausnahmefällen kann die zuständige Stelle die Ausbildungsdauer **auf Antrag der Auszubildenden** verlängern, wenn das zum Erreichen des Ausbildungsziels erforderlich ist. Vor der Entscheidung wird der Betrieb **angehört**.\n\nZwei Klarstellungen, die in der Beratung immer wieder gebraucht werden:\n\n- Die **Anhörung ist kein Zustimmungsvorbehalt** — ob die Voraussetzungen vorliegen, entscheidet die zuständige Stelle.\n- Der **Betrieb kann eine Verlängerung nicht gegen den Willen der auszubildenden Person durchsetzen**: Das Gesetz setzt deren Antrag voraus.\n\nDie BIBB-Empfehlung HA 129 nennt längere unverschuldete Ausfälle — etwa infolge Krankheit — ausdrücklich als Verlängerungsgrund; der Antrag soll **rechtzeitig vor Vertragsende** gestellt werden und die Dauer die Prüfungstermine berücksichtigen. Wer keine Verlängerung möchte, sollte die Möglichkeiten trotzdem früh besprechen: Der Wunsch nach dem ursprünglichen Termin ersetzt keine fehlenden Zulassungsvoraussetzungen." },
      { t: "Nichtzulassung ist nicht dasselbe wie Nichtbestehen", d: 3, text: "Diese Unterscheidung entscheidet, welcher Weg offensteht:\n\n- **Keine Zulassung zum vorgesehenen Termin wegen erheblicher Lücken:** Es liegt **keine nicht bestandene Prüfung** vor. Zu prüfen ist eine Verlängerung nach § 8 Abs. 2 BBiG.\n- **Teilgenommen und [[nichtbestehen|nicht bestanden]]:** Das Ausbildungsverhältnis verlängert sich **auf Verlangen** der auszubildenden Person bis zur nächstmöglichen Wiederholungsprüfung, höchstens um ein Jahr (§ 21 Abs. 3 BBiG).\n- **Vertrag läuft aus, ohne dass eine Verlängerung greift:** Das Ausbildungsverhältnis endet mit Ablauf der Ausbildungsdauer (§ 21 Abs. 1 BBiG). Ein späterer Prüfungstermin setzt den Vertrag **nicht** von selbst fort.\n\nDer besondere Verlängerungsanspruch aus § 21 Abs. 3 BBiG darf also **nicht** auf eine vorherige Nichtzulassung übertragen werden. Deshalb gehören Antrag, Vertragsende und nächster erreichbarer Prüfungstermin früh zusammen auf den Tisch." },
      { t: "Lücken schließen: der Nachholplan", d: 3, text: "Ausbildungsbetriebe müssen planmäßig so ausbilden, dass das Ausbildungsziel **in der vorgesehenen Zeit** erreicht werden kann, und den Ausbildungsnachweis regelmäßig durchsehen (§ 14 Abs. 1 BBiG). Nach längeren Ausfällen heißt das: nachsteuern, nicht abwarten.\n\nEin knapper Nachholplan reicht — je Zeile: **fehlender Inhalt · geplante praktische Aufgabe · Anleitung und Lernort · Zeitraum · Nachweis des Lernfortschritts** (Beobachtung, Fachgespräch, Eintrag im Ausbildungsnachweis).\n\nWeitere Wege: ein noch ausstehender überbetrieblicher Lehrgang, gezielte Unterweisung oder eine abgestimmte Ausbildungsphase in einem geeigneten anderen Betrieb.\n\nZwei Grenzen:\n\n- **Reines Lernen für Prüfungsfragen ersetzt keine praktische Erfahrung.**\n- Nachholen heißt **nicht**, Krankheitstage durch unzulässige [[ueberstunden|Mehrarbeit]] „abzuarbeiten“.\n\nEin [[aufhebung|Betriebswechsel]] kann die Lage verbessern, wenn wichtige Inhalte woanders besser vermittelt werden — er beseitigt aber weder die bereits entstandenen Ausfälle noch die Frage nach den erworbenen Fähigkeiten. Unterlagen aus den bisherigen Abschnitten deshalb aufbewahren." },
      { t: "Nachteilsausgleich und Fehlzeiten auseinanderhalten", d: 3, text: "Ein [[foerderung|Nachteilsausgleich]] nach § 65 BBiG betrifft die **Bedingungen, unter denen geprüft wird** — Zeitzuschläge, zugelassene Hilfsmittel, Hilfeleistungen Dritter. Das ist eine andere Frage als die nach ausgefallener Ausbildung: **Ein Nachteilsausgleich ersetzt keine fehlenden praktischen Inhalte.**\n\nBeide Anliegen können gleichzeitig bestehen und sollten früh und **getrennt** mit der zuständigen Stelle besprochen werden. Welche Nachweise für den Nachteilsausgleich nötig sind, ist gesondert zu klären — sie folgen nicht aus der Fehlzeitenprüfung." },
      { t: "Die sechs Schritte bei längeren Fehlzeiten", d: 2, text: "1. **Früh Kontakt aufnehmen** — die [[ausbildungsberatung|Ausbildungsberatung]] einschalten, sobald längere Ausfälle oder deutliche Lücken absehbar sind. Nicht bis zur Anmeldung warten.\n2. **Ausfälle nachvollziehbar erfassen** — Betrieb, Schule und Lehrgänge abgleichen, Doppelzählungen bereinigen.\n3. **Lernstand gemeinsam betrachten** — Ausbildungsplan, praktische Fähigkeiten, schulische Leistungen.\n4. **Unterlagen zusammenstellen** — Stellungnahme, Zwischenprüfung, Zeugnis, Ausbildungsnachweis, Lehrgangsbescheinigungen.\n5. **Nachholen konkret planen** — Aufgaben, Termine, verantwortliche Personen.\n6. **Zulassung und ggf. Verlängerung rechtzeitig klären** — nicht das Vertragsende abwarten.\n\nFür ein erstes Gespräch müssen noch nicht alle Nachweise vorliegen: Ausbildungsbeginn, vorgesehenes Ende, ungefähre Fehlzeiten und eine erste Beschreibung des Lernstands reichen meist, um die nächsten Schritte zu vereinbaren." }
    ],
    rollen: {
      azubi: "Viele Fehltage heißen nicht automatisch, dass du nicht geprüft wirst — aber warte nicht ab. Melde dich früh bei der Ausbildungsberatung, sammle deine Fehlzeiten selbst (Tage, Lernort, entschuldigt ja/nein) und sprich mit deinem Betrieb darüber, was du nachholen kannst. Wenn Inhalte fehlen: Die Verlängerung nach § 8 Abs. 2 BBiG beantragst **du**, nicht der Betrieb — und sie sichert dir den Abschluss, statt eine Nichtzulassung zu riskieren.",
      betrieb: "Ihre Stellungnahme wiegt fachlich schwer — aber nur, wenn sie konkret ist: Was kann die Person selbstständig, was wurde nachgeholt, wo fehlt Übung? „Zu viele Fehltage“ trägt keine Entscheidung. Rechnen Sie Berufsschul- und Lehrgangstage nicht als Fehlzeit; sie sind Ausbildungszeit. Und steuern Sie nach längeren Ausfällen aktiv nach — § 14 Abs. 1 BBiG verlangt, dass das Ausbildungsziel in der vorgesehenen Zeit erreichbar bleibt.",
      beratung: "Zuerst die Zählweise prüfen — erfahrungsgemäß sind gemeldete Fehlzeiten zu hoch angesetzt: Kalendertage statt Ausbildungstage, Wochenenden mitgezählt, Schultage doppelt. Dann Umfang und Lage der Ausfälle gegen den belegbaren Ausbildungsstand halten. Die 66/75-Tage-Staffel ist örtliche Praxis, keine Norm: § 46 Abs. 1 BBiG kann den Prüfungsausschuss auch darunter erforderlich machen. Elternzeit gesondert ausweisen (§ 46 Abs. 2 BBiG). Diagnosen nicht anfordern."
    },
    faq: [
      { f: "Wie viele Fehltage sind bei der Ausbildung erlaubt?", a: "Das BBiG nennt **keine** Höchstzahl. In der Praxis gelten Fehlzeiten bis etwa **10 % der maßgeblichen Ausbildungszeit** als geringfügig — bei drei Jahren und pauschal 220 Ausbildungstagen im Jahr sind das rund 66 Tage. Darüber wird im Einzelfall geprüft, ob genug Ausbildung stattgefunden hat. Eine feste Ausschlussgrenze ist das nicht." },
      { f: "Ich war lange krank — werde ich trotzdem zur Prüfung zugelassen?", a: "Möglicherweise ja. Entschieden wird nach Umfang und Lage der Ausfälle **zusammen mit** dem erreichten Ausbildungsstand. Hilfreich sind eine saubere Fehlzeitenübersicht, eine konkrete betriebliche Stellungnahme und ein Nachholplan. Wenn wesentliche Inhalte fehlen, ist eine [[teilzeit-verkuerzung|Verlängerung nach § 8 Abs. 2 BBiG]] oft der bessere Weg als eine riskierte Nichtzulassung." },
      { f: "Zählen Berufsschultage und Lehrgänge als Fehlzeit?", a: "Nein. Berufsschulunterricht und vorgeschriebene überbetriebliche Lehrgänge sind nach § 15 BBiG **selbst Ausbildungszeit** — wer dort ist, fehlt nicht. Nur **versäumte** Schul- oder Lehrgangstage zählen, und die werden gesondert dokumentiert." },
      { f: "Zählt Urlaub zu den Fehlzeiten?", a: "Nein. Urlaub ist gewährte Freistellung und gehört nicht in die Fehlzeitenübersicht." },
      { f: "Muss ich meine Diagnose offenlegen?", a: "Für die Einschätzung anhand von Fehlzeiten und Ausbildungsstand in aller Regel nicht. Erkrankungen werden weder angezweifelt noch medizinisch bewertet — es geht darum, welche Inhalte vermittelt wurden. Für andere Anliegen (Nachteilsausgleich, Begründung eines Verlängerungsantrags) können gezielte Nachweise nötig sein; das wird zweckbezogen mit der zuständigen Stelle abgestimmt." },
      { f: "Kann der Betrieb mir die Prüfung verweigern?", a: "Nein. Über die Zulassung entscheidet die **zuständige Stelle**, bei Zweifeln der **Prüfungsausschuss** (§ 46 Abs. 1 BBiG). Der Betrieb gibt eine fachliche Einschätzung ab — eine negative Stellungnahme ist noch keine Ablehnung, eine positive noch keine Zulassung." },
      { f: "Was ist der Unterschied zwischen Nichtzulassung und Nichtbestehen?", a: "Bei einer **Nichtzulassung** hat die Prüfung nicht stattgefunden — es gibt keinen Verlängerungsanspruch aus § 21 Abs. 3 BBiG, sondern nur die Verlängerung auf Antrag nach § 8 Abs. 2 BBiG. Nach einer **[[nichtbestehen|nicht bestandenen Prüfung]]** verlängert sich das Ausbildungsverhältnis dagegen auf Verlangen bis zur nächstmöglichen Wiederholungsprüfung, höchstens um ein Jahr." },
      { f: "Wer beantragt die Verlängerung — Betrieb oder Azubi?", a: "Die **auszubildende Person**. § 8 Abs. 2 BBiG setzt ihren Antrag voraus; der Betrieb wird vor der Entscheidung lediglich **angehört**. Der Betrieb kann eine Verlängerung also nicht gegen ihren Willen durchsetzen — und seine Anhörung ist kein Zustimmungsvorbehalt." },
      { f: "Werden Fehlzeiten aus dem ersten Lehrjahr noch berücksichtigt?", a: "Ja. Der 10-%-Richtwert bezieht sich auf die **gesamte maßgebliche Ausbildungszeit**, nicht nur auf das letzte Jahr. Welcher Zeitraum und welche Berechnung im konkreten Fall gelten — etwa bei Verkürzung, Teilzeit oder angerechneten Zeiten — klärt die zuständige Stelle." }
    ],
    verwandt: ["abschlusspruefung", "krankmeldung", "nichtbestehen"]
  },

  {
    id: "ap-noten",
    thema: "schule-pruefung",
    titel: "Noten & Bestehen: So wird die Abschlussprüfung gewertet",
    kurz: "Die Gärtner-Abschlussprüfung besteht aus fünf praktischen Aufgaben (60 %) und vier Prüfungsfächern (40 %). Bestanden ist, wer in beiden Teilen und im Gesamtergebnis mindestens ausreichend ist — keine Sechs, höchstens eine Fünf.",
    stichworte: ["Noten", "Notenberechnung", "Bestehen", "Bestehensregeln", "Gewichtung", "durchgefallen", "wie viele Fünfen", "mündliche Ergänzungsprüfung", "Nachprüfung", "Schnitt", "Prüfungsergebnis", "Prozent"],
    recht: [
      { n: "§ 9 Abs. 5–7 GärtnAusbV", t: "Ergänzungsprüfung, Gewichtung, Bestehen (je Fachrichtung: §§ 9–15)" },
      { n: "§ 37 BBiG", t: "Abschlussprüfung, Wiederholung" },
      { n: "§ 21 Abs. 2 BBiG", t: "Ende mit Bestehen" }
    ],
    fakten: [
      "**Zwei Blöcke:** die **praktische Prüfung** (fünf komplexe Aufgaben mit Prüfungsgespräch) zählt **60 %**, die **Prüfungsfächer** (ein mündliches, drei schriftliche) zählen **40 %** des Gesamtergebnisses.",
      "**Innerhalb der Blöcke zählt alles gleich:** jede der 5 Aufgaben mit einem Fünftel des Praxisblocks (= je 12 % vom Gesamt), jedes der 4 Fächer mit einem Viertel des Fächerblocks (= je 10 %).",
      "**Bestanden**, wenn Gesamtergebnis, Praxisblock **und** Fächerblock jeweils mindestens **ausreichend** sind (§ 9 Abs. 7 GärtnAusbV).",
      "**Nicht bestanden**, wenn auch nur **ein** Bestandteil (Aufgabe oder Fach) **ungenügend** ist — oder **zwei** Bestandteile **mangelhaft** sind. Kurz: **keine Sechs, höchstens eine Fünf.**",
      "**Mündliche Ergänzungsprüfung** (ca. 15 Minuten): möglich in **einem** schriftlich mit mangelhaft bewerteten Fach, wenn höchstens zwei Fächer mangelhaft sind und sie den Ausschlag für das Bestehen geben kann — das Fach **wählt der Prüfling**; die schriftliche Note zählt dann **doppelt**, die mündliche einfach.",
      "Der **Notenrechner im Schnellnachschlag** rechnet Gewichtung und Bestehensregeln automatisch durch."
    ],
    abschnitte: [
      { t: "Der Rechenweg Schritt für Schritt", d: 2, text: "1. **Praxisblock:** Durchschnitt der fünf Aufgabennoten bilden (alle gleichgewichtet).\n2. **Fächerblock:** Durchschnitt der vier Fachnoten bilden — mündliches Fach (z. B. Kulturführung, im GaLaBau: Landschaftsgärtnerische Arbeiten), Pflanzenkenntnisse, Betriebliche Zusammenhänge, Wirtschafts- und Sozialkunde.\n3. **Gesamtergebnis:** Praxisblock × 0,6 + Fächerblock × 0,4.\n4. **Bestehens-Check:** Gesamt, Praxisblock und Fächerblock mindestens ausreichend? Keine Sechs? Höchstens eine Fünf?\n\n**Beispiel:** Aufgaben 2, 3, 3, 2, 4 → Praxisblock 2,8. Fächer 3, 4, 3, 2 → Fächerblock 3,0. Gesamt: 2,8 × 0,6 + 3,0 × 0,4 = **2,88** — bestanden.\n\nVerbindlich bewertet der **Prüfungsausschuss**; der Rechenweg dient der Orientierung und der Erklärung in den [[abschlusspruefung|Abschlussklassen]]." },
      { t: "Die mündliche Ergänzungsprüfung", d: 2, text: "Sie ist die „letzte Chance“ für **schriftliche** Fächer (§ 9 Abs. 5 GärtnAusbV):\n\n- Voraussetzung: **höchstens zwei** schriftliche Fächer mangelhaft, die übrigen mindestens ausreichend — und die Ergänzung kann für das Bestehen **den Ausschlag geben**.\n- Der Prüfling **beantragt** sie (oder der Ausschuss setzt sie an) und **wählt das Fach** selbst.\n- Dauer etwa **15 Minuten**; die neue Fachnote entsteht aus **schriftlich doppelt, mündlich einfach**.\n\n**Beispiel:** schriftlich 5, mündlich 3 → (5 + 5 + 3) ÷ 3 = **4,33** — aus dem Mangelhaft wird ein Ausreichend, die Fünf ist getilgt.\n\nFür die **praktischen Aufgaben** gibt es keine Ergänzungsprüfung — dort hilft nur die [[nichtbestehen|Wiederholung]]." },
      { t: "Gilt das für alle grünen Berufe?", d: 3, text: "Die Zahlen oben stammen aus der **GärtnAusbV** und gelten für alle sieben Gärtner-Fachrichtungen gleich (§§ 9–15: identische Systematik, nur das mündliche Fach heißt je Fachrichtung anders). Andere grüne Berufe regeln Prüfungsteile, Gewichtung und Bestehen in ihrer **eigenen Ausbildungsordnung** — die Volltexte stehen im Download-Center unter „Ausbildungsordnungen der grünen Berufe“. Für die [[fw-inhalte-pruefung|Fachwerkerprüfung]] gilt die GBFWVO mit eigener, praxisorientierter Gewichtung. Die Grundregeln des BBiG (zweimalige [[nichtbestehen|Wiederholung]], Prüfungszeugnis, gebührenfrei) gelten überall." }
    ],
    rollen: {
      azubi: "Merk dir die Kurzformel: **Praxis 60, Fächer 40, keine Sechs, höchstens eine Fünf.** Steht nach der schriftlichen Prüfung eine Fünf im Raum, frag aktiv nach der mündlichen Ergänzungsprüfung — sie ist dein Recht, wenn sie das Bestehen retten kann, und du wählst das Fach.",
      betrieb: "Nutzen Sie die Gewichtung für die Prüfungsvorbereitung: Die praktischen Aufgaben zählen 60 % — gezieltes Üben der Arbeitsverfahren bringt mehr als reine Theorie-Paukerei. Ein Blick in die Fächer der eigenen Fachrichtung (§§ 9–15 GärtnAusbV) lohnt sich.",
      beratung: "Die Bestehensregeln sind der Kern jedes Abschlussklassen-Besuchs: Rechenweg an der Tafel, Ergänzungsprüfung erklären (Antrag! Fachwahl! 2:1!), Ängste nehmen. Bei knappen Ergebnissen auf das Protokoll und die Ausschlag-Formulierung des § 9 Abs. 5 achten."
    },
    faq: [
      { f: "Wie viele Fünfen darf ich in der Abschlussprüfung haben?", a: "Höchstens eine — sobald zwei Bestandteile (praktische Aufgaben oder Prüfungsfächer zusammengezählt) mangelhaft sind, ist die Prüfung nicht bestanden. Eine einzige ungenügende Leistung führt immer zum Nichtbestehen (§ 9 Abs. 7 GärtnAusbV)." },
      { f: "Wann bekomme ich eine mündliche Ergänzungsprüfung?", a: "Wenn höchstens zwei schriftliche Fächer mangelhaft und die übrigen mindestens ausreichend sind — und die Ergänzung das Bestehen noch retten kann. Du beantragst sie, wählst das Fach selbst und wirst etwa 15 Minuten geprüft; die schriftliche Note zählt doppelt, die mündliche einfach (§ 9 Abs. 5 GärtnAusbV)." },
      { f: "Zählt die Zwischenprüfung in die Abschlussnote?", a: "Nein — die [[zwischenpruefung|Zwischenprüfung]] ist Zulassungsvoraussetzung, ihr Ergebnis fließt aber nicht in die Abschlussnote ein. Auch Berufsschulnoten zählen nicht hinein; sie können aber z. B. für die vorzeitige Zulassung herangezogen werden." },
      { f: "Was passiert, wenn ich einen Teil nicht bestehe?", a: "Die Prüfung ist als Ganzes nicht bestanden — du kannst sie [[nichtbestehen|zweimal wiederholen]], und bereits mindestens ausreichende Prüfungsteile können dir nach der Prüfungsordnung angerechnet werden. Dein Ausbildungsverhältnis verlängert sich auf Verlangen bis zur nächsten Wiederholungsprüfung." }
    ],
    verwandt: ["abschlusspruefung", "nichtbestehen", "zwischenpruefung"]
  },

  {
    id: "nichtbestehen",
    thema: "schule-pruefung",
    titel: "Prüfung nicht bestanden — und jetzt?",
    kurz: "Die Abschlussprüfung kann zweimal wiederholt werden. Auf Verlangen verlängert sich die Ausbildung bis zur nächsten Wiederholungsprüfung — höchstens um ein Jahr, mit Vergütung.",
    stichworte: ["nicht bestanden", "durchgefallen", "Wiederholung", "Wiederholungsprüfung", "verlängern nach Prüfung", "zweiter Versuch"],
    recht: [
      { n: "§ 21 Abs. 3 BBiG", t: "Verlängerung auf Verlangen" },
      { n: "§ 37 Abs. 1 BBiG", t: "Zweimalige Wiederholung" }
    ],
    fakten: [
      "Die Abschlussprüfung kann **zweimal wiederholt** werden (§ 37 Abs. 1 BBiG).",
      "**Auf Verlangen der Azubis** verlängert sich das Ausbildungsverhältnis bis zur **nächstmöglichen Wiederholungsprüfung**, höchstens um **ein Jahr** (§ 21 Abs. 3 BBiG) — der Betrieb kann das nicht ablehnen.",
      "Während der Verlängerung besteht **Vergütungsanspruch** — mindestens in Höhe des letzten Ausbildungsjahres.",
      "Bestandene Prüfungsteile können nach Maßgabe der Prüfungsordnung **angerechnet** werden.",
      "Das Verlangen sollte **umgehend nach Bekanntgabe** des Ergebnisses erklärt werden — schriftlich, mit Kopie an die zuständige Stelle."
    ],
    abschnitte: [
      { t: "Die Weichen richtig stellen", d: 2, text: "1. Ergebnis analysieren: Welche Prüfungsbereiche fehlten? (Mitteilung der zuständigen Stelle)\n2. **Verlängerung erklären** — schriftlich gegenüber dem Betrieb; die zuständige Stelle informieren, damit Verzeichnis und Prüfungsanmeldung stimmen.\n3. **Lernplan** für die Wiederholung aufstellen (Betrieb, Berufsschule, ggf. Vorbereitungskurse und die [[foerderung|Assistierte Ausbildung]]).\n4. Anmeldung zur **Wiederholungsprüfung** über den Betrieb sicherstellen." },
      { t: "Wenn das Verhältnis schon beendet ist", d: 3, text: "Auch ohne bestehendes Ausbildungsverhältnis ist die Wiederholung möglich — die Prüfungszulassung hängt nicht vom fortbestehenden Vertrag ab. Der Weg über die Verlängerung ist aber meist besser: Ausbildungsalltag, Anleitung und Vergütung bleiben erhalten. Verweigert ein Betrieb die Fortsetzung trotz wirksamen Verlangens, sollte die [[ausbildungsberatung|Ausbildungsberatung]] eingeschaltet werden." }
    ],
    rollen: {
      azubi: "Nicht bestanden heißt nicht am Ende: Du hast zwei weitere Versuche und ein **Recht** auf Verlängerung bis zur nächsten Prüfung (max. 1 Jahr) — erkläre das sofort schriftlich deinem Betrieb. Hol dir Unterstützung für die Lücken.",
      betrieb: "Das Verlängerungsverlangen ist bindend — planen Sie den Azubi weiter ein und nutzen Sie die Zeit gezielt für die schwachen Prüfungsbereiche. Eine gelungene Wiederholung ist die günstigste Fachkräftesicherung.",
      beratung: "Nach Nichtbestehen aktiv beraten: Frist- und Formfragen der Verlängerung, Fördermöglichkeiten, realistische Prüfungsvorbereitung. Konfliktfälle (Betrieb will nicht fortsetzen) prioritär behandeln — hier droht sonst der endgültige Abbruch."
    },
    faq: [
      { f: "Wie oft kann ich die Abschlussprüfung wiederholen?", a: "Zweimal (§ 37 Abs. 1 BBiG). Bereits bestandene Prüfungsteile können dir nach der Prüfungsordnung angerechnet werden." },
      { f: "Verlängert sich meine Ausbildung, wenn ich durchfalle?", a: "Auf dein Verlangen ja: bis zur nächstmöglichen Wiederholungsprüfung, höchstens um ein Jahr (§ 21 Abs. 3 BBiG). Der Betrieb muss dem nicht zustimmen — dein Verlangen genügt. Erkläre es schriftlich und informiere die zuständige Stelle." }
    ],
    verwandt: ["abschlusspruefung", "teilzeit-verkuerzung", "foerderung"]
  },

  /* =================== Konflikte, Kündigung & Ende ================== */
  {
    id: "konflikte",
    thema: "konflikt-ende",
    titel: "Konflikte in der Ausbildung lösen",
    kurz: "Die meisten Ausbildungskonflikte lassen sich lösen, bevor gekündigt wird: erst das Gespräch im Betrieb, dann die Ausbildungsberatung, notfalls der Schlichtungsausschuss vor dem Arbeitsgericht.",
    stichworte: ["Konflikt", "Streit", "Probleme im Betrieb", "Mobbing", "Ärger", "Vermittlung", "Schlichtung", "Schlichtungsausschuss", "Hilfe"],
    recht: [
      { n: "§ 76 BBiG", t: "Beratung durch die zuständige Stelle" },
      { n: "§ 111 Abs. 2 ArbGG", t: "Schlichtungsausschuss" }
    ],
    fakten: [
      "**Stufe 1:** direktes Gespräch — Azubi mit Ausbilder/in, ggf. mit Eltern oder Vertrauensperson.",
      "**Stufe 2:** innerbetriebliche Stellen — Jugend- und Auszubildendenvertretung (JAV), Betriebsrat, Ausbildungsleitung.",
      "**Stufe 3:** die [[ausbildungsberatung|Ausbildungsberatung]] der zuständigen Stelle — neutral, kostenlos, für beide Seiten.",
      "**Stufe 4:** Wo ein **Schlichtungsausschuss** besteht, muss er vor einer Klage aus dem Ausbildungsverhältnis angerufen werden (§ 111 Abs. 2 ArbGG).",
      "Konfliktverlauf **dokumentieren** (Daten, Gespräche, Vereinbarungen) — das hilft in jeder Stufe."
    ],
    abschnitte: [
      { t: "Was die Ausbildungsberatung leistet", d: 2, text: "Die Ausbildungsberatung hört beide Seiten an, klärt die Rechtslage, vermittelt Lösungen (Zielvereinbarungen, Ausbildungsplan-Anpassung, Mediation) und begleitet die Umsetzung. Sie kann Betriebe auch aufsuchen. Sie entscheidet keinen Rechtsstreit — aber die meisten Fälle enden hier mit einer tragfähigen Absprache oder einem geordneten Betriebswechsel." },
      { t: "Schlichtung vor Klage", d: 3, text: "Für Streitigkeiten aus einem **bestehenden** Berufsausbildungsverhältnis (z. B. Wirksamkeit einer [[kuendigung|Kündigung]], Vergütungsforderungen) gilt: Ist bei der zuständigen Stelle ein Schlichtungsausschuss eingerichtet, ist seine Anrufung **zwingende Voraussetzung** einer Klage. Der Ausschuss ist paritätisch besetzt (Arbeitgeber-/Arbeitnehmerseite), das Verfahren schnell und kostenfrei; ein angenommener Spruch wirkt wie ein Vergleich. Ob und wo ein Ausschuss besteht, teilt die zuständige Stelle mit — Fristen (insb. bei Kündigung: **3 Wochen**) unbedingt beachten." },
      { t: "Eskalation vermeiden — Warnsignale ernst nehmen", d: 3, text: "Vertragslösungen kündigen sich an: häufige Fehlzeiten, [[berichtsheft|Berichtsheftlücken]], Rückzug im Betrieb, Konflikte über Aufgaben. Wer früh reagiert (Gespräch, Beratung, Förderinstrumente wie die [[foerderung|Assistierte Ausbildung]]), verhindert die meisten Abbrüche. Für Betriebe gilt: Abmahnungen ersetzen keine Ausbildungsgespräche; für Azubis: Nicht einfach wegbleiben — das schafft neue Pflichtverletzungen." }
    ],
    rollen: {
      azubi: "Du musst Konflikte nicht allein austragen: JAV, Eltern, Berufsschule und die Ausbildungsberatung sind deine Anlaufstellen. Schreib dir Vorfälle mit Datum auf. Und: Nicht unentschuldigt fehlen, das schwächt deine Position.",
      betrieb: "Holen Sie die Ausbildungsberatung früh dazu — das ist keine Niederlage, sondern Standardweg. Dokumentierte Gespräche mit klaren Vereinbarungen wirken besser als formale Abmahnungsketten.",
      beratung: "Strukturiert vorgehen: beide Seiten getrennt anhören, Sachverhalt im Vermerk festhalten, Vereinbarung mit Fristen schriftlich fixieren, Wiedervorlage. Bei festgefahrenen Fällen auf den Schlichtungsausschuss und die 3-Wochen-Frist bei Kündigungen hinweisen."
    },
    faq: [
      { f: "An wen kann ich mich bei Problemen in der Ausbildung wenden?", a: "Erst an Ausbilder/in oder Ausbildungsleitung, dann an JAV/Betriebsrat — und jederzeit an die Ausbildungsberatung der zuständigen Stelle (für den Gartenbau in BW beim Regierungspräsidium). Sie berät neutral, kostenlos und auf Wunsch zunächst vertraulich." },
      { f: "Muss ich vor einer Klage zum Schlichtungsausschuss?", a: "Wenn bei der zuständigen Stelle ein Schlichtungsausschuss für Ausbildungsstreitigkeiten besteht: ja — seine Anrufung ist Voraussetzung für die Klage (§ 111 Abs. 2 ArbGG). Bei Kündigungen gilt trotzdem die 3-Wochen-Frist: sofort aktiv werden." }
    ],
    verwandt: ["kuendigung", "ausbildungsberatung", "aktenvermerk"]
  },

  {
    id: "kuendigung",
    thema: "konflikt-ende",
    titel: "Kündigung des Ausbildungsverhältnisses",
    kurz: "Nach der Probezeit ist das Ausbildungsverhältnis stark geschützt: Der Betrieb kann nur aus wichtigem Grund fristlos kündigen; Azubis zusätzlich mit vier Wochen Frist bei Berufsaufgabe oder -wechsel. Immer schriftlich.",
    stichworte: ["Kündigung", "kündigen", "fristlos", "wichtiger Grund", "Kündigungsschutz", "rauswerfen", "Abmahnung", "Kündigungsfrist", "Berufswechsel"],
    recht: [
      { n: "§ 22 BBiG", t: "Kündigung" },
      { n: "§ 102 BetrVG", t: "Anhörung des Betriebsrats" },
      { n: "§ 4 KSchG", t: "3-Wochen-Frist für die Klage" },
      { n: "§ 13 KSchG", t: "Außerordentliche Kündigung" }
    ],
    fakten: [
      "**Nach der Probezeit** kann der Betrieb nur noch **aus wichtigem Grund ohne Frist** kündigen (§ 22 Abs. 2 Nr. 1 BBiG) — eine ordentliche Kündigung durch den Betrieb gibt es nicht.",
      "**Azubis** können außerdem mit **4 Wochen Frist** kündigen, wenn sie die Ausbildung aufgeben oder den Beruf wechseln wollen (§ 22 Abs. 2 Nr. 2 BBiG).",
      "**Schriftform** ist Pflicht; nach der Probezeit müssen die **Kündigungsgründe angegeben** werden — sonst ist die Kündigung unwirksam.",
      "Die fristlose Kündigung ist **unwirksam**, wenn die Gründe dem Kündigenden **länger als zwei Wochen** bekannt sind (§ 22 Abs. 4 BBiG).",
      "Bei **Minderjährigen** läuft die Kündigung über die gesetzlichen Vertreter (Zugang bzw. Zustimmung).",
      "Gegen eine Kündigung: [[konflikte|Schlichtungsausschuss]] (falls vorhanden) und **Klage binnen 3 Wochen**."
    ],
    abschnitte: [
      { t: "Was ist ein „wichtiger Grund“?", d: 2, text: "Ein wichtiger Grund liegt vor, wenn die Fortsetzung bis zum Ausbildungsende unzumutbar ist — nach Abwägung aller Umstände und regelmäßig erst **nach einschlägiger Abmahnung**:\n\n- Beispiele auf Betriebsseite: wiederholtes unentschuldigtes Fehlen trotz Abmahnung, Diebstahl, grobe Beleidigungen, hartnäckige Verweigerung von Berufsschule oder Berichtsheft\n- Beispiele auf Azubi-Seite: ausbleibende Vergütung trotz Mahnung, schwere Verstöße gegen Ausbildungspflichten (keine Anleitung, [[ausbildungspflicht|dauerhaft ausbildungsfremde Arbeit]]), Übergriffe\n\nJe kürzer die Restzeit bis zur Prüfung, desto höher die Hürde. Der bloße Verdacht oder schlechte Leistungen genügen regelmäßig nicht." },
      { t: "Formfehler — die häufigsten Unwirksamkeitsgründe", d: 3, text: "- Kündigung **per WhatsApp/E-Mail** statt unterschriebenem Papier\n- **fehlende Begründung** bei fristloser Kündigung nach der Probezeit\n- **2-Wochen-Frist** ab Kenntnis des Grundes überschritten\n- keine vorherige **Abmahnung** bei verhaltensbedingten Gründen\n- Zugang bei Minderjährigen **nicht an die Eltern**\n- **Betriebsrat/JAV nicht angehört** (§ 102 BetrVG)\n- besonderer Kündigungsschutz missachtet (Schwangerschaft, Schwerbehinderung, JAV-Mitglieder)" },
      { t: "Nach der Kündigung", d: 3, text: "- **Fristen:** Schlichtungsausschuss anrufen (falls eingerichtet), Klage beim Arbeitsgericht **innerhalb von 3 Wochen** — sonst gilt die Kündigung als wirksam.\n- **Schadensersatz** (§ 23 BBiG): Wer den Auflösungsgrund zu vertreten hat, schuldet Ersatz (z. B. Vergütungsausfall bis zum regulären Ende); Anspruch binnen **3 Monaten** geltend machen.\n- **Meldepflicht:** Bei Verlust des Ausbildungsplatzes sofort bei der Agentur für Arbeit ausbildungsuchend melden; die zuständige Stelle unterstützt beim [[aufhebung|Betriebswechsel]].\n- Der Betrieb meldet die vorzeitige Lösung der zuständigen Stelle (Verzeichnis)." }
    ],
    rollen: {
      azubi: "Nach der Probezeit kann dich der Betrieb nicht „einfach so“ loswerden — eine fristlose Kündigung braucht schwere Gründe, Schriftform und Begründung. Reagiere sofort: Beratung anrufen, Fristen (3 Wochen!) sichern, parallel nach einem Anschlussbetrieb suchen.",
      betrieb: "Prüfen Sie vor jeder Kündigung: Abmahnung vorhanden? 2-Wochen-Frist? Schriftform mit Gründen? Eltern? Betriebsrat? Ein Anruf bei der Ausbildungsberatung vor Ausspruch erspart viele unwirksame Kündigungen — oft ist der Aufhebungsvertrag oder die Vermittlung der bessere Weg.",
      beratung: "Kündigungsfälle sind eilig: Fristen klären (2 Wochen Kenntnis, 3 Wochen Klage), Formfehler prüfen, beide Seiten anhören, Schlichtungsweg aufzeigen. Jede Beratung mit Datum und Ergebnis im Vermerk dokumentieren — die Unterlagen werden im Schlichtungs-/Klageverfahren gebraucht."
    },
    faq: [
      { f: "Kann mir nach der Probezeit gekündigt werden?", a: "Nur aus wichtigem Grund und ohne Einhaltung einer Frist (§ 22 Abs. 2 BBiG) — etwa bei schweren, meist abgemahnten Pflichtverstößen. Die Kündigung muss schriftlich erfolgen und die Gründe angeben, sonst ist sie unwirksam. Schlechte Noten oder „passt nicht mehr“ reichen nicht." },
      { f: "Wie kann ich selbst kündigen, wenn ich den Beruf wechseln will?", a: "Mit einer Frist von vier Wochen, schriftlich, wenn du die Berufsausbildung aufgibst oder dich für einen anderen Beruf ausbilden lassen willst (§ 22 Abs. 2 Nr. 2 BBiG). Bist du minderjährig, müssen deine Eltern zustimmen. Sprich vorher mit der Ausbildungsberatung — oft ist ein [[aufhebung|Betriebswechsel im selben Beruf]] die bessere Lösung." },
      { f: "Was kann ich gegen eine Kündigung tun?", a: "Innerhalb von drei Wochen Kündigungsschutzklage erheben — und vorher den Schlichtungsausschuss anrufen, wo einer besteht (§ 111 Abs. 2 ArbGG). Lass die Kündigung sofort von der Ausbildungsberatung oder einer Rechtsberatung prüfen; viele Kündigungen scheitern an Formfehlern." }
    ],
    verwandt: ["probezeit", "konflikte", "aufhebung"]
  },

  {
    id: "aufhebung",
    thema: "konflikt-ende",
    titel: "Aufhebungsvertrag & Betriebswechsel",
    kurz: "Statt Kündigung können beide Seiten das Ausbildungsverhältnis einvernehmlich beenden — sinnvoll vor allem, wenn der Wechsel in einen anderen Betrieb schon steht. Bisherige Ausbildungszeit wird angerechnet.",
    stichworte: ["Aufhebungsvertrag", "Auflösungsvertrag", "einvernehmlich beenden", "Betrieb wechseln", "Wechsel", "neuer Betrieb", "Anrechnung"],
    recht: [
      { n: "§ 22 BBiG", t: "Beendigungsregeln (Rahmen)" },
      { n: "§ 12 BBiG", t: "Grenzen zulässiger Vereinbarungen" }
    ],
    fakten: [
      "Ein **Aufhebungsvertrag** beendet das Verhältnis einvernehmlich — jederzeit, ohne Gründe und Fristen; **Schriftform dringend empfohlen**, bei Minderjährigen mit den gesetzlichen Vertretern.",
      "**Kein Druck:** Ein unter Druck unterschriebener Aufhebungsvertrag kann anfechtbar sein; Bedenkzeit ist legitim.",
      "**Betriebswechsel:** Neuer Vertrag über die **Restzeit** — die bisherige Ausbildungszeit wird angerechnet; Eintragung bei der zuständigen Stelle nicht vergessen.",
      "Beim Wechsel gehen **Urlaubs- und Vergütungsansprüche** gegen den alten Betrieb nicht verloren — offene Punkte im Aufhebungsvertrag regeln (Resturlaub, Zeugnis, Berichtsheft-Herausgabe).",
      "**Sozialrechtlich** kann eine selbst herbeigeführte Beendigung Folgen haben (z. B. Sperrzeit beim Bürgergeld/ALG in Sonderfällen) — vor Unterschrift beraten lassen, wenn kein Anschluss gesichert ist."
    ],
    abschnitte: [
      { t: "Sauberer Wechsel in fünf Schritten", d: 2, text: "1. **Anschluss sichern:** neuen Ausbildungsbetrieb finden ([[ausbildungsberatung|Ausbildungsberatung]] und Agentur für Arbeit vermitteln).\n2. **Aufhebungsvertrag** mit Datum, letztem Tag, [[urlaub|Resturlaub]], [[zeugnis|Zeugnisanspruch]] und Herausgabe der Unterlagen schließen.\n3. **Neuen Vertrag** über die Restzeit schließen und [[eintragung|eintragen]] lassen; Verkürzung/Verlängerung realistisch festlegen.\n4. **Berufsschule** informieren (Klassenwechsel meist unnötig).\n5. [[berichtsheft|Berichtsheft]] nahtlos weiterführen — es dokumentiert beide Stationen.\n\nSo geht keine Zeit verloren und die Zulassung zur Prüfung bleibt gesichert." }
    ],
    rollen: {
      azubi: "Unterschreib einen Aufhebungsvertrag erst, wenn der neue Ausbildungsplatz fest ist — sonst stehst du ohne alles da. Lass dir Resturlaub, Zeugnis und dein Berichtsheft schriftlich zusichern. Die Ausbildungsberatung prüft den Entwurf mit dir.",
      betrieb: "Ein fairer Aufhebungsvertrag ist oft besser als eine angreifbare Kündigung. Regeln Sie die offenen Punkte vollständig und melden Sie die Beendigung der zuständigen Stelle — das schützt beide Seiten.",
      beratung: "Bei Wechselwünschen zügig vermitteln (Betriebsbörse, bekannte Ausbildungsbetriebe) und darauf achten, dass Aufhebung und neuer Vertrag zeitlich nahtlos anschließen. Druckkonstellationen („unterschreib sofort“) aktiv nachfragen und dokumentieren."
    },
    faq: [
      { f: "Kann ich meinen Ausbildungsbetrieb wechseln, ohne von vorn anzufangen?", a: "Ja — beim Wechsel wird die bereits absolvierte Ausbildungszeit angerechnet. Alter Vertrag wird aufgehoben (oder gekündigt), der neue Betrieb schließt einen Vertrag über die Restzeit und lässt ihn eintragen." },
      { f: "Muss ich einen Aufhebungsvertrag sofort unterschreiben?", a: "Nein. Nimm dir Bedenkzeit und lass den Vertrag prüfen (Ausbildungsberatung). Ohne gesicherten Anschluss kann eine sofortige Unterschrift nachteilig sein — auch sozialrechtlich." }
    ],
    verwandt: ["kuendigung", "konflikte", "eintragung"]
  },

  {
    id: "ende-uebernahme",
    thema: "konflikt-ende",
    titel: "Ende der Ausbildung & Übernahme",
    kurz: "Die Ausbildung endet mit Ablauf der Ausbildungszeit — oder früher mit bestandener Prüfung. Wer danach einfach weiterarbeitet, steht automatisch in einem unbefristeten Arbeitsverhältnis.",
    stichworte: ["Ende", "Ausbildungsende", "Übernahme", "weiterarbeiten", "unbefristet", "Anschluss", "Arbeitsvertrag danach", "fertig"],
    recht: [
      { n: "§ 21 BBiG", t: "Beendigung" },
      { n: "§ 24 BBiG", t: "Weiterarbeit" },
      { n: "§ 23 BBiG", t: "Schadensersatz bei vorzeitiger Beendigung" },
      { n: "§ 12 Abs. 1 BBiG", t: "Übernahmevereinbarungen" }
    ],
    fakten: [
      "Ende **mit Ablauf der Vertragszeit**; bei bestandener Abschlussprüfung **vorher**, mit Bekanntgabe des Ergebnisses (§ 21 BBiG).",
      "**Weiterarbeit ohne ausdrückliche Vereinbarung** → es entsteht ein **unbefristetes Arbeitsverhältnis** (§ 24 BBiG) — zu üblichen Bedingungen.",
      "**Übernahmevereinbarungen** dürfen erst in den **letzten 6 Monaten** der Ausbildung getroffen werden (§ 12 Abs. 1 BBiG); vorher sind Bindungsklauseln nichtig.",
      "Eine **Übernahmepflicht** gibt es gesetzlich nicht (tarifliche Regelungen können bestehen; JAV-Mitglieder genießen besonderen Schutz nach § 78a BetrVG).",
      "Zum Ende: [[zeugnis|Zeugnis]], Arbeitspapiere, [[urlaub|Resturlaub]] abwickeln; ohne Anschluss **frühzeitig arbeitsuchend melden** (3 Monate vor Ende)."
    ],
    abschnitte: [
      { t: "Der Klassiker: „Bleib einfach noch die Woche“", d: 2, text: "Wird nach bestandener Prüfung ohne neuen Vertrag weitergearbeitet — und sei es nur tageweise —, entsteht kraft Gesetzes ein unbefristetes Arbeitsverhältnis mit ortsüblicher Vergütung einer Fachkraft. Betriebe sollten deshalb **vor** dem Prüfungstag klären, ob und zu welchen Konditionen übernommen wird; Azubis dürfen auf einem schriftlichen Arbeitsvertrag bestehen." },
      { t: "Checkliste zum Ausbildungsende", d: 3, text: "- **Arbeitsvertrag** (Befristung nur mit sachgemäßer Vereinbarung, sonst unbefristet)\n- **qualifiziertes Ausbildungszeugnis** anfordern\n- **Prüfungszeugnis** der zuständigen Stelle abheften\n- **Resturlaub** nehmen oder abgelten lassen (nur bei Beendigung zulässig)\n- Sozialversicherung: Statuswechsel prüfen (Beiträge, Krankenkasse informieren)\n- ohne Anschluss: **Meldung bei der Agentur für Arbeit** (3 Monate vorher bzw. sofort)\n- Weiterbildung planen: Meister/in, Techniker/in, Fachagrarwirt/in, Studium — Beratung nutzen" }
    ],
    rollen: {
      azubi: "Kläre die Übernahme schriftlich, bevor du nach der Prüfung weiterarbeitest — sonst gilt zwar automatisch ein unbefristetes Arbeitsverhältnis, aber Streit über Lohn und Bedingungen ist programmiert. Denk an Zeugnis und Resturlaub.",
      betrieb: "Entscheiden Sie die Übernahme vor dem Prüfungstermin und legen Sie die Konditionen schriftlich fest. Stillschweigende Weiterbeschäftigung bindet Sie unbefristet (§ 24 BBiG).",
      beratung: "Zum Ausbildungsende häufige Fragen: automatische Weiterbeschäftigung, Befristungen, Zeugnisse. Auf Fortbildungswege im Gartenbau (Meister, Techniker) und Fördermöglichkeiten (Aufstiegs-BAföG) hinweisen."
    },
    faq: [
      { f: "Muss mein Betrieb mich nach der Ausbildung übernehmen?", a: "Eine gesetzliche Übernahmepflicht gibt es nicht — Ausnahmen können sich aus Tarifverträgen ergeben; JAV-Mitglieder sind besonders geschützt. Arbeitest du aber nach dem Ende einfach weiter, entsteht automatisch ein unbefristetes Arbeitsverhältnis (§ 24 BBiG)." },
      { f: "Wann genau endet meine Ausbildung, wenn ich die Prüfung bestehe?", a: "Mit der Bekanntgabe des Ergebnisses durch den Prüfungsausschuss — auch wenn dein Vertrag länger laufen würde (§ 21 Abs. 2 BBiG). Ab dann bist du Fachkraft, mit allen Folgen für Vergütung und Vertrag." },
      { f: "Darf mein Betrieb mich nach der Ausbildung nur befristet einstellen?", a: "Ja — ein befristeter Anschlussvertrag ist zulässig: Die Berufsausbildung gilt nicht als „Vorbeschäftigung“, deshalb ist auch eine sachgrundlose Befristung bis zu zwei Jahren möglich (§ 14 Abs. 2 TzBfG). Wichtig: Die Befristung muss **schriftlich vor Arbeitsbeginn** vereinbart sein — sonst entsteht durch bloßes Weiterarbeiten das unbefristete Verhältnis nach § 24 BBiG." }
    ],
    verwandt: ["abschlusspruefung", "zeugnis", "kuendigung"]
  },

  /* =================== Ausbildungsberatung & Aufsicht =============== */
  {
    id: "zustaendige-stelle",
    thema: "beratung",
    titel: "Die zuständige Stelle für die grünen Berufe",
    kurz: "Für Gartenbau und Landwirtschaft ist in Baden-Württemberg das Regierungspräsidium die zuständige Stelle nach dem BBiG: Es registriert Verträge, überwacht die Ausbildung, berät und organisiert die Prüfungen.",
    stichworte: ["zuständige Stelle", "Regierungspräsidium", "RP Freiburg", "Kammer", "grüne Berufe", "Gartenbau", "Landwirtschaft", "Aufgaben", "Ansprechpartner"],
    recht: [
      { n: "§ 71 Abs. 8 BBiG", t: "Zuständige Stellen in der Land- und Hauswirtschaft" },
      { n: "§ 76 BBiG", t: "Überwachung und Beratung" },
      { n: "§§ 34, 37 ff. BBiG", t: "Verzeichnis, Prüfungswesen" }
    ],
    fakten: [
      "Zuständige Stelle für **Gärtner/in, Werker/Fachpraktiker im Gartenbau** und weitere grüne Berufe ist in BW das **Regierungspräsidium** — nicht IHK oder Handwerkskammer.",
      "Aufgaben: **Verzeichnis** der Ausbildungsverhältnisse, **Eignungsfeststellung** der Betriebe, **Ausbildungsberatung**, **Prüfungswesen**, Anerkennung von Verkürzungen/Teilzeit.",
      "Die **Ausbildungsberaterinnen und -berater** sind gesetzlich vorgesehen (§ 76 BBiG) und für Betriebe **und** Azubis da.",
      "Regionale Zuständigkeit: das Regierungspräsidium des **Regierungsbezirks**, in dem die Ausbildungsstätte liegt."
    ],
    abschnitte: [
      { t: "Wann Sie sich melden sollten", d: 2, text: "- **vor** dem ersten Ausbildungsvertrag ([[ausbilder|Anerkennung als Ausbildungsbetrieb, Ausbildereignung]])\n- bei **Vertragsabschluss und Änderungen** ([[eintragung|Eintragung]], [[teilzeit-verkuerzung|Verkürzung, Teilzeit]], Ausbilderwechsel)\n- bei **Fragen und [[konflikte|Konflikten]]** in laufenden Ausbildungen\n- zur **Prüfungsorganisation** ([[abschlusspruefung|Anmeldung, Termine]], Nachteilsausgleich)\n- bei **vorzeitiger Beendigung** (Meldepflicht, [[aufhebung|Vermittlung]])" }
    ],
    rollen: {
      azubi: "Merke dir: Für deine Gärtner-Ausbildung ist das Regierungspräsidium deine „Kammer“. Prüfungsfragen, Vertragsfragen, Ärger im Betrieb — die Ausbildungsberatung dort ist deine offizielle, kostenlose Anlaufstelle.",
      betrieb: "Halten Sie die Kontaktdaten Ihrer Ausbildungsberatung griffbereit und melden Sie Änderungen proaktiv. Wer früh fragt, spart Verwaltungsschleifen — von der Anerkennung bis zur Prüfungsanmeldung.",
      beratung: "Zuständigkeiten sauber abgrenzen (Regierungsbezirk der Ausbildungsstätte, Berufszugehörigkeit) und bei Fehlzuständigkeit warm an die richtige Stelle übergeben — Bürgerfreundlichkeit vor Formalie."
    },
    faq: [
      { f: "Ist für meine Gärtner-Ausbildung die IHK zuständig?", a: "Nein — für die grünen Berufe (u. a. Gärtner/in) ist in Baden-Württemberg das Regierungspräsidium die zuständige Stelle nach dem BBiG. Es übernimmt die Aufgaben, die in anderen Berufen bei IHK oder Handwerkskammer liegen." },
      { f: "Welches Regierungspräsidium ist für uns zuständig?", a: "Maßgeblich ist der Sitz der **Ausbildungsstätte**: Das Regierungspräsidium des Regierungsbezirks, in dem ausgebildet wird, führt das Verzeichnis und organisiert die Prüfungen. Bei Unsicherheit hilft die [[ausbildungsberatung|Ausbildungsberatung]] weiter und übergibt bei Fehlzuständigkeit direkt an die richtige Stelle." }
    ],
    verwandt: ["ausbildungsberatung", "eintragung", "abschlusspruefung"]
  },

  {
    id: "ausbildungsberatung",
    thema: "beratung",
    titel: "Ausbildungsberatung: Überwachen & Beraten (§ 76 BBiG)",
    kurz: "Die zuständige Stelle überwacht die Durchführung der Berufsausbildung und fördert sie durch Beratung. Bei Mängeln wird beraten, beanstandet, nachgehalten — als letztes Mittel droht die Untersagung des Ausbildens.",
    stichworte: ["Ausbildungsberatung", "Überwachung", "Betriebsbesuch", "Mängel", "Beanstandung", "Untersagung", "Aufsicht", "Kontrolle"],
    recht: [
      { n: "§ 76 BBiG", t: "Überwachung, Beratung" },
      { n: "§ 33 BBiG", t: "Untersagung des Einstellens und Ausbildens" },
      { n: "§ 32 BBiG", t: "Eignungsfeststellung, Mängelbeseitigung" }
    ],
    fakten: [
      "Doppelauftrag: **Überwachen** der Ausbildungsqualität **und** **Beraten** der Beteiligten — beides gehört zusammen.",
      "Instrumente: **Betriebsbesuche**, Auskunftsrechte (§ 76 Abs. 2: Auskünfte und Vorlage von Unterlagen, z. B. Ausbildungsnachweise), **schriftliche Beanstandung** mit Frist.",
      "Werden Mängel **nicht beseitigt**, informiert die zuständige Stelle die **zuständige Behörde**; diese kann das Einstellen und Ausbilden **untersagen** (§ 33 BBiG).",
      "Beratung ist **kostenlos**, auf Wunsch zunächst **vertraulich**, und steht Betrieben, Azubis und Eltern offen."
    ],
    abschnitte: [
      { t: "Der typische Mängel-Workflow", d: 2, text: "1. **Hinweis** (Beschwerde, Schulmeldung, Betriebsbesuch) → Sachverhalt klären, beide Seiten anhören.\n2. **Beratung** mit konkreten Abhilfen ([[ausbildungspflicht|Ausbildungsplan]], [[freistellung|Freistellung]], [[mindestverguetung|Vergütung]] …), Vereinbarung mit **Frist**; [[aktenvermerk|Vermerk]] anlegen.\n3. **Nachkontrolle** zur Frist; bei Erledigung: dokumentiert schließen.\n4. Bei fortbestehenden erheblichen Mängeln: förmliche **Beanstandung**, Einbindung der zuständigen Behörde, ggf. Verfahren nach **§ 33 BBiG** (Untersagung) — mit Blick auf laufende Ausbildungsverhältnisse (Vermittlung der Azubis!)." },
      { t: "Rechte und Grenzen", d: 3, text: "Die zuständige Stelle kann Auskünfte und Unterlagen verlangen und die Ausbildungsstätte besichtigen; sie ist aber **keine Arbeitsschutzbehörde** und **kein Gericht**. Arbeitszeit- und Arbeitsschutzverstöße werden an die Gewerbeaufsicht abgegeben, Vergütungsstreitigkeiten dem [[konflikte|Schlichtungs-/Klageweg]] überlassen. Diese Schnittstellen transparent zu machen, gehört zur guten Beratung." }
    ],
    rollen: {
      azubi: "Deine Beschwerde löst keinen „Ärger-Automatismus“ aus: Die Beratung hört erst zu, sucht Lösungen mit dem Betrieb und schützt deine Interessen. Je konkreter deine Angaben (Daten, Beispiele, Berichtsheft), desto wirksamer die Hilfe.",
      betrieb: "Sehen Sie Betriebsbesuche als Service: Die Beratung kennt Förderwege, Musterunterlagen und Lösungen aus hunderten Betrieben. Auf Beanstandungen fristgerecht reagieren — Schweigen eskaliert das Verfahren unnötig.",
      beratung: "Jede Stufe dokumentieren (Vermerk mit Anlass, Sachverhalt, Absprache, Frist, Wiedervorlage) — das trägt spätere Maßnahmen. Verhältnismäßigkeit wahren: Ziel ist die gelingende Ausbildung, die Untersagung bleibt ultima ratio."
    },
    faq: [
      { f: "Was passiert, wenn ein Betrieb schlecht ausbildet?", a: "Die zuständige Stelle klärt den Sachverhalt, berät und vereinbart konkrete Abhilfen mit Frist. Bleiben erhebliche Mängel bestehen, kann die zuständige Behörde dem Betrieb das Einstellen und Ausbilden untersagen (§ 33 BBiG). Laufende Azubis werden dabei in andere Betriebe vermittelt." },
      { f: "Darf die Ausbildungsberatung einfach in den Betrieb kommen?", a: "Ja — zur Überwachung der Berufsausbildung kann die zuständige Stelle die Ausbildungsstätte besichtigen und Auskünfte sowie Unterlagen (z. B. Ausbildungsnachweise) verlangen (§ 76 BBiG). Termine werden in der Regel angekündigt." }
    ],
    verwandt: ["zustaendige-stelle", "aktenvermerk", "ausbildungspflicht"]
  },

  {
    id: "aktenvermerk",
    thema: "beratung",
    titel: "Der Aktenvermerk in der Ausbildungsberatung",
    kurz: "Der Aktenvermerk macht Verwaltungshandeln nachvollziehbar: Wer hat wann mit wem was besprochen, was wurde festgestellt, vereinbart und veranlasst? Dieses Tool erstellt Vermerke strukturiert per Formular.",
    stichworte: ["Aktenvermerk", "Vermerk", "dokumentieren", "Gesprächsnotiz", "Akte", "Dokumentation", "Verwaltungshandeln", "Nachweis"],
    recht: [
      { n: "LVwVfG BW", t: "Grundsätze ordnungsgemäßer Aktenführung" },
      { n: "DSGVO / LDSG BW", t: "Datenschutz bei personenbezogenen Daten" }
    ],
    fakten: [
      "Ein Vermerk beantwortet: **Anlass — Beteiligte — Sachverhalt — Einordnung — Ergebnis — weiteres Vorgehen.**",
      "**Zeitnah** verfassen (am selben Tag), sachlich formulieren, **Tatsachen von Bewertungen trennen**.",
      "**Datensparsamkeit:** nur erfassen, was für den Vorgang erforderlich ist; sensible Daten besonders schützen.",
      "Vermerke sind **Grundlage für spätere Maßnahmen** (Beanstandung, § 33-Verfahren, Schlichtung) — Lücken schwächen jedes Verfahren.",
      "Der **Vermerk-Generator** dieses Tools liefert die Struktur und passende Rechtsgrundlagen-Bausteine aus der Wissensdatenbank."
    ],
    abschnitte: [
      { t: "Aufbau eines guten Vermerks", d: 2, text: "- **Kopf:** Aktenzeichen, Datum, Verfasser/in, Art (Telefonat, Besuch, Besprechung)\n- **Anlass:** Wie kam der Vorgang zustande? (Anruf des Azubis, Schulmeldung, Routinebesuch)\n- **Beteiligte:** Personen/Funktionen, Betrieb, Azubi (nur erforderliche Daten)\n- **Sachverhalt:** chronologisch, konkret, mit Daten und Zahlen; wörtliche Kernaussagen kenntlich machen\n- **Rechtliche Einordnung:** einschlägige Normen und deren Anwendung auf den Fall\n- **Ergebnis/Vereinbarung:** Was wurde zugesagt, mit welcher Frist?\n- **Weiteres Vorgehen:** Wiedervorlage, Zuständigkeiten, Info an Dritte" },
      { t: "Formulierungsgrundsätze", d: 3, text: "- Aktiv und präzise: „Der Betrieb sagte zu, ab 01.09. …“ statt „Es wurde besprochen …“\n- Bewertungen kennzeichnen: „Aus Sicht der Unterzeichnerin …“\n- Keine Polemik, keine Diagnosen, keine Spekulation\n- Fremdaussagen im Konjunktiv wiedergeben („Der Azubi berichtet, er müsse …“)\n- Anlagen benennen (Berichtsheft-Kopien, Stundenzettel)\n\nSo bleibt der Vermerk auch nach Jahren — und vor Gericht — belastbar." }
    ],
    rollen: {
      azubi: "Auch für dich gilt: Schreib dir wichtige Vorfälle und Gespräche mit Datum auf. Deine Notizen helfen der Beratung, den Fall schnell zu verstehen — und dir, nichts zu vergessen.",
      betrieb: "Dokumentieren Sie Ausbildungsgespräche und Vereinbarungen kurz schriftlich und geben Sie dem Azubi eine Kopie. Das schafft Verbindlichkeit und schützt bei späteren Streitfragen beide Seiten.",
      beratung: "Nutzen Sie den Vermerk-Generator im Export-Bereich: Formular ausfüllen, Themenbausteine mit Rechtsgrundlagen anhängen, als PDF drucken und zur Akte nehmen. Entwürfe bleiben lokal im Browser gespeichert — keine Daten verlassen den Arbeitsplatz."
    },
    faq: [
      { f: "Wann sollte ich in der Beratung einen Aktenvermerk schreiben?", a: "Immer, wenn der Vorgang später nachvollziehbar sein muss: Beschwerden, Betriebsbesuche, Konfliktgespräche, Zusagen mit Frist, Beanstandungen. Faustregel: Was nicht im Vermerk steht, ist nicht geschehen." },
      { f: "Dürfen Betrieb oder Azubi meine Vermerke einsehen?", a: "Betroffene haben nach Art. 15 DSGVO ein Auskunftsrecht über ihre gespeicherten personenbezogenen Daten; im laufenden Verwaltungsverfahren kommt Akteneinsicht nach dem LVwVfG hinzu. Deshalb gilt beim Schreiben: sachlich, belegbar, ohne Polemik — ein guter Vermerk verträgt jede Einsicht. Details zum Verfahren kennt die [[ausbildungsberatung|Ausbildungsberatung]]." }
    ],
    verwandt: ["ausbildungsberatung", "konflikte", "kuendigung"]
  },

  {
    id: "foerderung",
    thema: "beratung",
    titel: "Nachteilsausgleich, Fachpraktiker & Förderwege",
    kurz: "Für Menschen mit Behinderung gibt es Nachteilsausgleich in Prüfungen und eigene Fachpraktiker-Ausbildungen. Bei Lernschwierigkeiten helfen Assistierte Ausbildung und weitere Förderinstrumente.",
    stichworte: ["Nachteilsausgleich", "Behinderung", "Fachpraktiker", "Werker", "Förderung", "AsA", "Assistierte Ausbildung", "Nachhilfe", "Unterstützung", "BAB"],
    recht: [
      { n: "§ 65 BBiG", t: "Nachteilsausgleich" },
      { n: "§ 66 BBiG", t: "Ausbildungsregelungen für Menschen mit Behinderung" },
      { n: "§§ 74 ff. SGB III", t: "Assistierte Ausbildung (AsA flex)" }
    ],
    fakten: [
      "**Nachteilsausgleich (§ 65 BBiG):** z. B. Zeitverlängerung, Hilfsmittel, angepasste Prüfungsformen — **rechtzeitig vor der Prüfung beantragen**, Nachweis erforderlich.",
      "**Fachpraktiker/Werker-Ausbildungen (§ 66 BBiG):** eigene Ausbildungsregelungen, im grünen Bereich z. B. **Fachpraktiker/in Gartenbau** — mit späterer Anschlussoption in die Vollausbildung.",
      "**AsA flex:** kostenlose Unterstützung der Agentur für Arbeit (Stützunterricht, sozialpädagogische Begleitung) — für Azubis **und** entlastend für Betriebe; oft die Rettung vor [[nichtbestehen|Prüfungsmisserfolg]] oder [[kuendigung|Vertragslösung]].",
      "**Finanzielle Hilfen:** Berufsausbildungsbeihilfe (BAB), ggf. Wohn- und Fahrtkostenzuschüsse.",
      "**[[einstiegsqualifizierung|Einstiegsqualifizierung (§ 54a SGB III)]]:** vier bis zwölf Monate im Betrieb vor der Ausbildung — auch in Betrieben, die nicht als Ausbildungsstätte anerkannt sind.",
      "Beratung und Antragswege laufen über **Agentur für Arbeit**, zuständige Stelle und ggf. Integrationsfachdienste."
    ],
    abschnitte: [
      { t: "Nachteilsausgleich konkret", d: 2, text: "Der Nachteilsausgleich verändert **nicht die fachlichen Anforderungen**, sondern die Bedingungen: mehr Zeit, Pausen, größere Schrift, separate Räume, Assistenz oder angepasste Aufgabenformate. Antrag bei der zuständigen Stelle mit aussagekräftigem Nachweis (z. B. ärztliche/psychologische Stellungnahme) — am besten schon bei der Prüfungsanmeldung, nicht erst in der Prüfungswoche." },
      { t: "Vom Fachpraktiker zur Vollausbildung", d: 3, text: "Die Fachpraktiker-Ausbildung (§ 66 BBiG) vermittelt reduzierte Theorie bei voller Praxisnähe. Für den Gartenbau ist sie im eigenen Themenbereich **Fachwerker-Ausbildung Gartenbau** ausführlich beschrieben. Wer sich gut entwickelt, kann anschließend in die reguläre Ausbildung wechseln — mit Anrechnung von Ausbildungszeiten. Umgekehrt kann bei Überforderung in der Vollausbildung der Wechsel in die Fachpraktiker-Ausbildung den Abschluss retten. Beide Wege begleitet die zuständige Stelle; die Entscheidung braucht eine fachliche Feststellung (Reha-Beratung der Agentur für Arbeit)." }
    ],
    rollen: {
      azubi: "Unterstützung zu nutzen ist kein Makel: Stützunterricht (AsA flex) ist kostenlos, der Nachteilsausgleich gleicht nur deine Nachteile aus — deine Leistung zählt. Sprich früh mit der Ausbildungsberatung, nicht erst nach der ersten Fünf.",
      betrieb: "AsA flex entlastet Sie bei Theorie-Lücken Ihrer Azubis — nutzen Sie das, bevor die Zwischenprüfung schiefgeht. Für die Ausbildung von Menschen mit Behinderung gibt es Beratung und Zuschüsse; die zuständige Stelle vermittelt.",
      beratung: "Förderketten aktiv anbieten (AsA flex, BAB, Nachteilsausgleich, § 66-Wege) und Übergänge begleiten. Bei § 66-Feststellungen auf saubere Verfahrenswege (Reha-Team) achten und Betriebe für Inklusion gewinnen."
    },
    faq: [
      { f: "Ich habe eine Lese-Rechtschreib-Schwäche — bekomme ich in der Prüfung mehr Zeit?", a: "Bei nachgewiesener Beeinträchtigung ist ein Nachteilsausgleich möglich, z. B. Zeitzuschlag oder Vorlesen der Aufgaben (§ 65 BBiG). Stelle den Antrag mit Nachweis rechtzeitig bei der zuständigen Stelle — am besten direkt mit der Prüfungsanmeldung." },
      { f: "Was ist ein Fachpraktiker im Gartenbau?", a: "Eine Ausbildung nach § 66 BBiG für Menschen mit Behinderung: praxisorientiert, mit reduzierter Theorie und eigener Prüfung. Sie kann als Sprungbrett in die reguläre Gärtner-Ausbildung dienen — Ausbildungszeiten können angerechnet werden. Ausführlich im Themenbereich [[fw-grundlagen|Fachwerker-Ausbildung]]." }
    ],
    verwandt: ["fw-grundlagen", "zwischenpruefung", "nichtbestehen"]
  },

  /* =================== Fachwerker-Ausbildung Gartenbau ==============
     Quelle: Handreichung „Fachwerkerausbildung im Gartenbau“,
     RP Freiburg, Netzwerkfassung 1.2, Stand 31.07.2026 (ohne den
     personenbezogenen Kontaktteil). ================================= */
  {
    id: "fw-grundlagen",
    thema: "fachwerker",
    titel: "Fachwerker/in im Gartenbau: Grundlagen & Begriffe",
    kurz: "Die Fachwerkerausbildung ist eine dreijährige Berufsausbildung nach § 66 BBiG für Menschen, für die wegen Art und Schwere ihrer Behinderung eine Ausbildung im anerkannten Beruf Gärtner/in nicht in Betracht kommt. Grundlage in Baden-Württemberg ist die Gartenbaufachwerkerverordnung (GBFWVO).",
    quelle: "Handreichung „Fachwerkerausbildung im Gartenbau“, RP Freiburg, Netzwerkfassung 1.2 (Stand 31.07.2026)",
    stichworte: ["Fachwerker", "Gartenbaufachwerker", "Fachpraktiker", "Werker", "§ 66", "GBFWVO", "Behinderung", "Reha", "Förderschule", "SBBZ", "Fachrichtungen"],
    recht: [
      { n: "§ 64 BBiG", t: "Vorrang der anerkannten Ausbildungsberufe" },
      { n: "§ 66 BBiG", t: "Ausbildungsregelungen der zuständigen Stellen" },
      { n: "GBFWVO BW", t: "Gartenbaufachwerkerverordnung (seit 01.02.2022)" },
      { n: "§ 2 SGB IX", t: "Behinderungsbegriff" }
    ],
    fakten: [
      "**Leitprinzip Regelberuf zuerst (§ 64 BBiG):** Menschen mit Behinderungen sollen grundsätzlich im anerkannten Beruf (Gärtner/in) ausgebildet werden — die Fachwerkerausbildung ist die Ausnahme mit besonderer Begründung.",
      "Voraussetzung ist die [[fw-weg|Eignungsfeststellung des zuständigen Rehabilitationsträgers]] (meist Reha-Team der Agentur für Arbeit) — schlechte Noten, fehlender Schulabschluss oder SBBZ-Besuch reichen **nicht**.",
      "**Dauer: 3 Jahre**, Teilzeit möglich; die Ausbildung orientiert sich am Berufsbild Gärtner/in.",
      "**Sieben Fachrichtungen:** Baumschule, Friedhofsgärtnerei, Garten- und Landschaftsbau, Gemüsebau, Obstbau, Staudengärtnerei, Zierpflanzenbau.",
      "Der Abschluss ist ein **vollwertiger Berufsabschluss nach § 66 BBiG** — aber nicht identisch mit dem Abschluss Gärtner/in; ein späterer Aufstieg ist möglich, aber nicht automatisch."
    ],
    abschnitte: [
      { t: "Begriffe richtig verwenden", d: 2, text: "- **Fachwerker/in im Gartenbau:** offizielle Berufsbezeichnung nach der baden-württembergischen GBFWVO — so gehört sie in Verträge, Bescheide und Zeugnisse.\n- **Gartenbaufachwerker/in:** gebräuchliche Kurzform, inhaltlich meist dasselbe.\n- **Fachpraktiker/in:** bundesweiter Oberbegriff für § 66-Ausbildungen (so auch bei BERUFENET); Regelungen können je Bundesland abweichen.\n- **„Reha-Bescheinigung“:** umgangssprachlich für das **schriftliche Ergebnis der Eignungsuntersuchung** des Rehabilitationsträgers nach § 3 GBFWVO.\n- **ReZA:** [[fw-betrieb|rehabilitationspädagogische Zusatzqualifikation]] für Ausbildende (Regelfall mind. 320 Stunden)." },
      { t: "Wer gehört zur Zielgruppe?", d: 2, text: "Erforderlich sind kumulativ:\n\n- eine **Behinderung im Sinne des § 2 SGB IX** bzw. eine entsprechende leistungsrechtliche Einordnung\n- die begründete Feststellung, dass eine Ausbildung im **anerkannten Beruf nicht in Betracht kommt** — wegen Art und Schwere der Behinderung\n- eine **positive Eignung** für die konkrete Fachwerkerausbildung und Fachrichtung\n- eine **konkrete Ausbildungsmöglichkeit** (geeigneter Betrieb/Träger, geklärte Berufsschule, realistische Finanzierung)\n- Motivation, Grundbelastbarkeit und ein tragfähiger **Unterstützungsrahmen**\n\n**Nicht ausreichend** sind allein: Besuch eines SBBZ, fehlender Schulabschluss, einzelne nicht bestandene Prüfungen, Sprachprobleme oder vorübergehende Leistungsschwankungen." },
      { t: "Die sieben Fachrichtungen im Überblick", d: 3, text: "- **Baumschule:** Vermehrung, Kultur, Roden, Sortieren, Lagern und Verkauf von Gehölzen\n- **Friedhofsgärtnerei:** Grabstätten anlegen und pflegen, Trauerbinderei, Verkauf\n- **Garten- und Landschaftsbau:** Baustellen, Erdarbeiten, Be-/Entwässerung, befestigte Flächen, vegetationstechnische Arbeiten\n- **Gemüsebau:** Jungpflanzen, Produktionsverfahren, Ernte, Aufbereitung, Vermarktung\n- **Obstbau:** Obstpflanzungen, Ernte, Lagerung, Vermarktung\n- **Staudengärtnerei:** Vermehrung, Produktion, Aufbereitung, Verkauf\n- **Zierpflanzenbau:** Kulturräume, Vermehrung, Produktion, Verkauf\n\nNicht jeder Betrieb, Träger oder Schulstandort deckt alle Fachrichtungen ab — die Fachrichtung deshalb **vor Vertragsabschluss** verbindlich klären." }
    ],
    rollen: {
      azubi: "Die Fachwerkerausbildung ist ein echter Berufsabschluss mit Praxisschwerpunkt — keine „Ausbildung zweiter Klasse“. Ob sie für dich passt, klärt die Reha-Beratung der Agentur für Arbeit gemeinsam mit dir; die Ausbildungsberatung erklärt dir den Weg.",
      betrieb: "Prüfen Sie nicht selbst, ob jemand „ein Fall für § 66“ ist — das entscheidet der Rehabilitationsträger. Sprechen Sie früh mit der Ausbildungsberatung, ob Ihr Betrieb die Voraussetzungen für die Fachwerkerausbildung erfüllt oder wie eine Kooperation aussehen kann.",
      beratung: "Kernbotschaft in jeder Erstberatung: Regelberuf vor § 66, Eignungsfeststellung vor Modellwahl, keine vorschnelle Festlegung. Die Begriffsklärung (Fachwerker/Fachpraktiker/„Reha-Bescheinigung“) verhindert viele Missverständnisse zwischen den Beteiligten."
    },
    faq: [
      { f: "Muss man ohne Schulabschluss automatisch Fachwerker machen?", a: "Nein. Ein fehlender Schulabschluss ist kein Kriterium — entscheidend ist die behinderungsbedingte Feststellung des Rehabilitationsträgers, dass eine Ausbildung im anerkannten Beruf nicht in Betracht kommt (§ 66 BBiG, § 64 BBiG: Vorrang des Regelberufs)." },
      { f: "Ist Fachwerker dasselbe wie Fachpraktiker?", a: "Im Kern ja: „Fachpraktiker/in“ ist der bundesweite Oberbegriff für § 66-Ausbildungen. In Baden-Württemberg lautet die offizielle Bezeichnung nach der GBFWVO „Fachwerkerin/Fachwerker im Gartenbau“." },
      { f: "Kann man nach der Fachwerkerausbildung noch Gärtner/in werden?", a: "Ja, der Aufstieg ist möglich — aber kein Automatismus. Nötig sind eine aktuelle Eignungsprognose, ein neuer Vertrag im anerkannten Beruf und eine individuelle Entscheidung über die Anrechnung. Pauschale Zusagen wie „nur ein Jahr zusätzlich“ gibt es nicht — die Details stehen im Artikel [[fw-betrieb|Betriebliche Eignung, ReZA & Wechsel]]." }
    ],
    verwandt: ["fw-weg", "fw-modelle", "foerderung"]
  },

  {
    id: "fw-weg",
    thema: "fachwerker",
    titel: "Der Weg in die Fachwerkerausbildung: Verfahren & Zuständigkeiten",
    kurz: "Vom Erstkontakt bis zum Ausbildungsbeginn führt ein klarer Fahrplan: Regelberuf prüfen, Reha-Eignung feststellen lassen, Modell und Lernorte klären, Finanzierung sichern — erst dann Vertrag schließen und eintragen lassen.",
    quelle: "Handreichung „Fachwerkerausbildung im Gartenbau“, RP Freiburg, Netzwerkfassung 1.2 (Stand 31.07.2026)",
    stichworte: ["Verfahren", "Ablauf", "Erstkontakt", "Reha-Beratung", "Eignungsuntersuchung", "Eignungsschreiben", "Stopppunkte", "Zeitplan", "Zuständigkeit Fachwerker"],
    recht: [
      { n: "§ 3 GBFWVO", t: "Eignungsuntersuchung als Eintragungsvoraussetzung" },
      { n: "§§ 112 ff. SGB III", t: "Leistungen zur Teilhabe am Arbeitsleben" },
      { n: "§ 66 BBiG", t: "Ausbildungsregelung" }
    ],
    fakten: [
      "**Vier Stopppunkte** vor dem Start: kein schriftliches Eignungsergebnis · kein gesicherter Ausbildungsplatz · [[fw-betrieb|ReZA/Unterstützung]] ungeklärt · [[fw-geld|Finanzierung]] nur „in Aussicht“ — bei jedem Stopp gilt: erst klären, dann weiter.",
      "**Ohne schriftliches Ergebnis der Eignungsuntersuchung** des Reha-Trägers darf die zuständige Stelle den Vertrag **nicht eintragen** (§ 3 GBFWVO); ein mündliches „müsste Fachwerker sein“ genügt nie.",
      "**Rollenteilung:** Der Reha-Träger entscheidet über Eignung und Förderung; das **Regierungspräsidium** über Anerkennung der Ausbildungsstätte, Eintragung und Prüfungen; die Schule über die Aufnahme — keine Stelle kann allein „Fachwerker machen“.",
      "**Vertrag vor Beginn** schließen und einreichen; kein rückdatierter oder „vorläufiger“ Start.",
      "Empfohlener Vorlauf für einen Start am 1. September: **etwa ein Jahr** (Orientierung im Herbst, Diagnostik im Winter, Unterlagen bis Juli)."
    ],
    abschnitte: [
      { t: "Das Verfahren in zwölf Schritten", d: 2, text: "1. **Anlass klären** — keine vorschnelle Festlegung auf § 66\n2. **Regelberuf prüfen** — geht Gärtner/in mit [[foerderung|Nachteilsausgleich, Teilzeit oder Assistierter Ausbildung]]?\n3. **Reha-Zugang herstellen** — Berufsberatung/Reha-Beratung, Antrag auf Teilhabeleistungen\n4. **Eignung diagnostisch klären** — Unterlagen, Erprobungen, Stellungnahmen\n5. **Schriftliches Ergebnis sichern** — möglichst mit Fachrichtung und Unterstützungsbedarf\n6. [[fw-modelle|Ausbildungsmodell wählen]] — betrieblich, begleitet, kooperativ, integrativ, besondere Einrichtung; Teilzeit als Querschnitt\n7. **Ausbildungsplatz und Schule klären** — Kapazität, Fachrichtung, Fahrt/Internat\n8. [[fw-betrieb|Betriebliche Eignung prüfen]] — Anerkennung, Ausbilderqualifikation, ReZA/Kooperation\n9. [[fw-geld|Finanzierung verbindlich klären]] — Vergütung, Zuschüsse, Ausbildungsgeld, Fahrt, Lernmittel\n10. **Vertrag erstellen** — richtige Berufsbezeichnung, Fachrichtung, ggf. Teilzeit\n11. **Vor Beginn einreichen und [[eintragung|eintragen]] lassen**\n12. **Startkonferenz** — Ansprechpersonen, Förderplan, Krisenwege, Prüfungsvorbereitung" },
      { t: "Was ins Eignungsschreiben gehört", d: 3, text: "Aus dem Schreiben des Rehabilitationsträgers sollte klar hervorgehen:\n\n- zuständiger Träger und **Datum der Feststellung**\n- das **Ergebnis**: Ausbildung nach § 66 BBiG kommt in Betracht, Regelberuf nicht\n- möglichst die **Fachrichtung** bzw. das berufliche Ziel\n- der empfohlene **Ausbildungsrahmen/Unterstützungsbedarf**\n- eine Kontaktstelle für Rückfragen\n\n**Medizinische Diagnosen** müssen der zuständigen Stelle grundsätzlich **nicht** vollständig mitgeteilt werden — Datenminimierung gilt auch hier." },
      { t: "Empfohlener Jahresfahrplan (Start 1. September)", d: 3, text: "- **September–Dezember des Vorjahres:** Berufsorientierung, Praktika, erste Reha-Beratung\n- **Januar–März:** Eignungsdiagnostik, Modellentscheidung, Kapazitäten prüfen\n- **April–Mai:** schriftliches Ergebnis, Ausbildungsplatz, Anerkennung/ReZA, Finanzierung konkretisieren\n- **Juni:** Vertragsentwurf, Ausbildungsplan, Schulaufnahme\n- **spätestens Juli:** vollständige Unterlagen an die zuständige Stelle\n- **August:** Einarbeitungsplan, Arbeitsschutz, Kommunikationswege\n- **September:** Start nach erfolgter Klärung\n\nSpäte Fälle sind möglich, aber fehleranfällig — die Stopppunkte gelten trotzdem." }
    ],
    rollen: {
      azubi: "Dein erster Weg führt zur Berufsberatung/Reha-Beratung der Agentur für Arbeit — sie stößt die Eignungsprüfung an. Praktika helfen doppelt: Sie klären deinen Berufswunsch und liefern der Diagnostik belastbare Eindrücke.",
      betrieb: "Warten Sie mit dem Vertrag, bis Eignungsschreiben, Modell, Schule und Finanzierung stehen — ein zu früher Start lässt sich nicht heilen und gefährdet Förderleistungen. Die Ausbildungsberatung begleitet Sie durch die zwölf Schritte.",
      beratung: "Die vier Stopppunkte konsequent kommunizieren und dokumentieren. Beim Eignungsschreiben auf Vollständigkeit achten (Fachrichtung!), fehlende Angaben früh beim Reha-Träger nachfordern — das erspart Eintragungsschleifen."
    },
    faq: [
      { f: "Wer stellt fest, ob eine Fachwerkerausbildung in Frage kommt?", a: "Der zuständige Rehabilitationsträger — häufig das Reha-Team der Agentur für Arbeit — auf Basis einer Eignungsuntersuchung. Ohne dessen schriftliches Ergebnis darf der Vertrag nicht eingetragen werden (§ 3 GBFWVO)." },
      { f: "Kann der Betrieb einfach schon mal anfangen lassen, bis alles geklärt ist?", a: "Nein. Der Vertrag muss vor Ausbildungsbeginn geschlossen und eingereicht sein; ein „vorläufiger“ oder rückdatierter Start umgeht die Eignungsfeststellung und gefährdet Eintragung und Förderung." }
    ],
    verwandt: ["fw-grundlagen", "fw-modelle", "fw-betrieb"]
  },

  {
    id: "fw-modelle",
    thema: "fachwerker",
    titel: "Ausbildungsmodelle: betrieblich bis Berufsbildungswerk",
    kurz: "Die Fachwerkerausbildung kennt mehrere Modelle: direkt im Betrieb, betrieblich mit Begleitung, kooperativ oder integrativ beim Bildungsträger, in einer besonderen Einrichtung (BBW) — Teilzeit und das Budget für Ausbildung als Querschnittsoptionen.",
    quelle: "Handreichung „Fachwerkerausbildung im Gartenbau“, RP Freiburg, Netzwerkfassung 1.2 (Stand 31.07.2026)",
    stichworte: ["Modelle", "betrieblich", "kooperativ", "integrativ", "außerbetrieblich", "Berufsbildungswerk", "BBW", "Träger", "Budget für Ausbildung", "Teilzeit Fachwerker"],
    recht: [
      { n: "§ 51 SGB IX", t: "Einrichtungen der beruflichen Rehabilitation" },
      { n: "§ 61a SGB IX", t: "Budget für Ausbildung" },
      { n: "§ 7a BBiG", t: "Teilzeitberufsausbildung" }
    ],
    fakten: [
      "**Modell A — betrieblich:** Vertrag und Vergütung beim anerkannten Fachwerker-Ausbildungsbetrieb; Unterstützung über ReZA des Ausbilders oder gesicherte Kooperation.",
      "**Modell B — begleitet betrieblich:** Vertrag beim Betrieb, zusätzlich verbindlich finanzierte Unterstützung durch einen Träger/Fachdienst (Stützunterricht, Sozialpädagogik, Krisenintervention).",
      "**Modell C — kooperativ:** Der Bildungsträger ist Vertragspartner, wesentliche Praxis läuft im Kooperationsbetrieb — mit schriftlichem Kooperationsvertrag.",
      "**Modell D — integrativ:** Ausbildung beim Träger als Hauptlernort; bei außerbetrieblicher Ausbildung sollen **mindestens 18 Wochen** in anerkannten Betrieben stattfinden.",
      "**Modell E — besondere Einrichtung/BBW** (§ 51 SGB IX): wenn Art oder Schwere der Behinderung besondere Hilfen erfordert — Ausbildung, Schule, Wohnen und Fachdienste verzahnt.",
      "[[teilzeit-verkuerzung|Teilzeit]] (§ 7a BBiG) und das **Budget für Ausbildung** (§ 61a SGB IX) lassen sich mit den Modellen kombinieren."
    ],
    abschnitte: [
      { t: "Welches Modell passt? (Entscheidungshilfe)", d: 2, text: "- Hohe betriebliche Selbstständigkeit, tragfähiger Betrieb → **A oder B**\n- Guter Kooperationsbetrieb, aber zusätzlicher Lern-/Sozialbedarf → **C**\n- Bedarf an engmaschiger, multidisziplinärer Förderung → **D**\n- Komplexe Behinderung, Bedarf an Wohnen/Fachdiensten → **E**\n- Familien-/Gesundheitsgründe, reduzierte Belastbarkeit → **Teilzeit** als Kombination\n- Bisher Werkstatt-Kontext (WfbM/anderer Leistungsanbieter) → **Budget für Ausbildung** prüfen\n\nEntscheidend ist nicht der Name des Förderangebots, sondern die **verbindlich finanzierte Leistung**." },
      { t: "Kooperationsmodell: worauf es ankommt", d: 3, text: "Im Modell C ist der Kooperationsbetrieb **keine bloße Praktikumsstelle**: Er vermittelt vereinbarte Ausbildungsinhalte systematisch und arbeitet eng mit dem Träger zusammen; die Gesamtverantwortung des vertraglichen Ausbildenden bleibt bestehen. Der Kooperationsvertrag regelt mindestens: Aufgaben und Lernorte, Anleitung und Besuchsfrequenz, Arbeitsschutz, Berichte, Datenschutz, Finanzierung und was bei Ende der Förderung geschieht." },
      { t: "Budget für Ausbildung (§ 61a SGB IX)", d: 3, text: "Für den gesetzlich bestimmten Personenkreis — insbesondere Menschen mit Anspruch auf Leistungen im Arbeitsbereich einer Werkstatt — kann das Budget für Ausbildung eine **betriebliche** Ausbildung ermöglichen: Es kann die Ausbildungsvergütung einschließlich des Arbeitgeberanteils zur Sozialversicherung sowie erforderliche Anleitung und Begleitung finanzieren. Die Voraussetzungen sind strikt im Einzelfall zu prüfen; zuständig ist der Rehabilitationsträger. Alle Geldflüsse im Überblick: [[fw-geld|Finanzierung & Förderung]]." }
    ],
    rollen: {
      azubi: "Ob Betrieb, Träger oder Berufsbildungswerk: Das Modell wird zu deinem Unterstützungsbedarf passend gewählt — nicht umgekehrt. Sag in der Beratung ehrlich, wobei du Hilfe brauchst; das entscheidet über den richtigen Rahmen.",
      betrieb: "Sie müssen nicht alles allein stemmen: Die Modelle B und C holen professionelle Unterstützung an Bord, ohne Ihnen die Ausbildung aus der Hand zu nehmen. Klären Sie im Kooperationsfall Rollen und Kosten schriftlich — vor dem Start.",
      beratung: "Modellwahl immer vom Unterstützungsbedarf her denken und die Finanzierungslogik je Modell früh transparent machen (wer ist Vertragspartner, wer zahlt was). Die Entscheidungsmatrix der Handreichung ist dafür das Arbeitsraster."
    },
    faq: [
      { f: "Wer schließt beim Träger-Modell den Ausbildungsvertrag?", a: "Im kooperativen und integrativen Modell ist regelmäßig der Bildungsträger Vertragspartner; die Praxis findet ganz oder teilweise in (Kooperations-)Betrieben statt. Beim betrieblichen und begleiteten Modell bleibt der Betrieb Vertragspartner." },
      { f: "Geht die Fachwerkerausbildung auch in Teilzeit?", a: "Ja — die GBFWVO lässt Teilzeit nach § 7a BBiG zu: Kürzung der täglichen oder wöchentlichen Zeit um bis zu 50 %, die Gesamtdauer verlängert sich entsprechend (höchstens auf das Anderthalbfache). Schule, überbetriebliche Ausbildung und Prüfungen laufen dabei nicht automatisch anteilig — vorher gemeinsam planen." }
    ],
    verwandt: ["fw-weg", "fw-betrieb", "fw-geld"]
  }
,

  {
    id: "fw-betrieb",
    thema: "fachwerker",
    titel: "Betriebliche Eignung, ReZA, Vertrag & Wechsel",
    kurz: "Wer Fachwerker/innen ausbilden will, braucht mehr als die Gärtner-Anerkennung: rehabilitationspädagogische Qualität (ReZA oder gesicherte Kooperation), passende Ausbilderqualifikation — und die Eintragung setzt das Eignungsschreiben des Reha-Trägers voraus.",
    quelle: "Handreichung „Fachwerkerausbildung im Gartenbau“, RP Freiburg, Netzwerkfassung 1.2 (Stand 31.07.2026)",
    stichworte: ["ReZA", "rehabilitationspädagogische Zusatzqualifikation", "Eignung Betrieb Fachwerker", "Anerkennung", "Kooperationsvertrag", "Umstellung", "Wechsel Gärtner Fachwerker", "Vertrag Fachwerker", "Eintragung Fachwerker", "acht Auszubildende"],
    recht: [
      { n: "§ 4 GBFWVO", t: "Eignung von Ausbildungsstätte und Ausbildenden" },
      { n: "§ 4 Abs. 7 GBFWVO", t: "Ausnahme vom ReZA-Nachweis" },
      { n: "§§ 27–30 BBiG", t: "Allgemeine Eignungsanforderungen" },
      { n: "§ 7, § 8 BBiG", t: "Anrechnung, Verkürzung, Verlängerung" }
    ],
    fakten: [
      "**Ausbildende brauchen:** persönliche und fachliche Eignung, **AEVO**, bei erstmaliger § 66-Ausbildung **mehrjährige Ausbildungserfahrung** — und grundsätzlich die **ReZA mit mindestens 320 Stunden** (acht Kompetenzfelder).",
      "**Ausnahme vom ReZA-Nachweis** (§ 4 Abs. 7 GBFWVO): nur wenn die Qualität anderweitig verlässlich gesichert ist — Regelfall ist die Unterstützung durch eine Einrichtung nach § 51 SGB IX; gelegentliches Coaching genügt nicht.",
      "Eine hauptberuflich vollbeschäftigte Ausbilderperson darf nach der GBFWVO **höchstens acht Auszubildende** gleichzeitig ausbilden.",
      "**Ein Gärtner-Ausbildungsbetrieb ist nicht automatisch Fachwerker-geeignet** — die zusätzliche Prüfung durch die zuständige Stelle ist Pflicht.",
      "**Kein Umschreiben:** Ein laufender Gärtnervertrag wird nicht durch geänderte Überschrift zum Fachwerkervertrag — nötig sind Eignungsfeststellung, neuer Vertrag und Eintragung.",
      "**Keine automatische Anrechnung** früherer Ausbildungszeit — entschieden wird kompetenzbezogen im Einzelfall."
    ],
    abschnitte: [
      { t: "Unterlagen für die Eintragung", d: 2, text: "- **schriftliches Ergebnis der Eignungsuntersuchung** des Reha-Trägers (zwingend vor Eintragung)\n- vollständiger **Ausbildungsvertrag** (richtige Berufsbezeichnung „Fachwerker/in im Gartenbau“ + Fachrichtung, vor Beginn geschlossen)\n- individueller **betrieblicher Ausbildungsplan**\n- Nachweis der **Anerkennung der Ausbildungsstätte** für die Fachwerkerausbildung\n- **Ausbilder-Nachweise** (Fachlichkeit, AEVO, Erfahrung, ReZA bzw. Kooperationskonzept)\n- ggf. **Kooperations-/Unterstützungsvertrag** (Aufgaben, Umfang, Finanzierung, Laufzeit, Datenschutz)\n- geklärte **Schulzuordnung** und — praktisch zwingend — die **Förderbewilligung**" },
      { t: "Die ReZA: acht Kompetenzfelder", d: 3, text: "1. Reflexion der betrieblichen Ausbildungspraxis\n2. Psychologie (Lern-, Verhaltens-, Entwicklungsbesonderheiten)\n3. Pädagogik und Didaktik (kleinschrittige Lernziele, differenzierte Methoden)\n4. Rehabilitationskunde (Reha-System, Teilhabeplanung)\n5. Interdisziplinäre Projektarbeit (Schule, Fachdienste, RP, Reha-Träger)\n6. Arbeitskunde und Arbeitspädagogik (Aufgaben analysieren und anpassen)\n7. Recht (BBiG, SGB, Arbeitsschutz, Datenschutz)\n8. Medizin (Grundverständnis gesundheitlicher Einschränkungen)\n\nEine **belastbare Kooperation** statt eigener ReZA muss verbindlich, qualifiziert, für die gesamte Dauer finanziert und praktisch erreichbar sein — mit Förderplanung, Fallbesprechungen, Stützangeboten, Krisenintervention und dokumentierter Qualitätssicherung." },
      { t: "Wechsel Gärtner/in → Fachwerker/in (und zurück)", d: 3, text: "**In die Fachwerkerausbildung:**\n\n1. Fallklärung: vorübergehende Überforderung oder echte § 66-Indikation? Erst Hilfen im Regelberuf prüfen ([[foerderung|Nachteilsausgleich]], [[teilzeit-verkuerzung|Teilzeit, Verlängerung]], AsA flex, [[aufhebung|Betriebswechsel]]).\n2. Reha-Beratung einschalten, schriftliche Eignungsfeststellung einholen.\n3. Modell, Betrieb/Träger, Schule, Finanzierung bestimmen.\n4. Gärtnervertrag in Abstimmung mit der zuständigen Stelle beenden — ohne Versicherungslücke.\n5. Neuen Fachwerkervertrag schließen und **vor** Fortsetzung eintragen lassen.\n6. Anrechnung individuell beantragen (kompetenzbezogen, keine Kalenderautomatik).\n\n**Aufstieg Fachwerker/in → Gärtner/in:** neuer Ausbildungsgang mit aktueller Eignungsprognose, gutem Leistungsbild und Erprobung im höheren Anforderungsniveau; Restdauer entscheidet die zuständige Stelle — nicht pauschal „ein Jahr“.\n\n**Wichtig:** Die Fachwerkerprüfung ist **kein Ersatzabschluss** nach [[nichtbestehen|nicht bestandener Gärtnerprüfung]] — auch dafür gelten Eignungsfeststellung, ordnungsgemäßes Ausbildungsverhältnis und reguläre Zulassung." }
    ],
    rollen: {
      azubi: "Wenn deine Gärtnerausbildung zu scheitern droht, heißt der erste Schritt nicht „umschreiben lassen“, sondern Ursachen klären — oft retten Nachteilsausgleich, Verlängerung oder Stützunterricht den Regelabschluss. Die Reha-Beratung entscheidet, ob § 66 wirklich der richtige Weg ist.",
      betrieb: "Planen Sie die ReZA-Frage vor dem ersten Fachwerkervertrag: eigene Zusatzqualifikation oder schriftlich gesicherte Kooperation mit einem Reha-Träger. Und beachten Sie die Obergrenze von acht Auszubildenden je vollbeschäftigter Ausbilderperson.",
      beratung: "Bei Umstellungswünschen aus laufenden Gärtnerverträgen konsequent das 6-Schritte-Verfahren fahren und dokumentieren — rückwirkende Umdeklarationen sind der häufigste und folgenreichste Verfahrensfehler. ReZA-Ausnahmen nur mit belastbarem Konzept nach § 4 Abs. 7 GBFWVO."
    },
    faq: [
      { f: "Darf ein anerkannter Gärtner-Ausbildungsbetrieb automatisch Fachwerker ausbilden?", a: "Nein. Zusätzlich zur allgemeinen Eignung müssen die rehabilitationspädagogischen Anforderungen erfüllt sein — ReZA (mind. 320 Stunden) oder eine verlässlich gesicherte Unterstützung. Die zuständige Stelle prüft das vor der Eintragung." },
      { f: "Kann ein laufender Gärtnervertrag einfach auf Fachwerker umgestellt werden?", a: "Nein — es braucht die Eignungsfeststellung des Reha-Trägers, einen neuen Fachwerkervertrag, die geeignete Ausbildungsstätte und die Eintragung. Bereits absolvierte Zeit wird individuell, kompetenzbezogen angerechnet — nicht automatisch." },
      { f: "Was ist die ReZA?", a: "Die rehabilitationspädagogische Zusatzqualifikation für Ausbildende in § 66-Ausbildungen: im Regelfall mindestens 320 Stunden in acht Kompetenzfeldern (u. a. Psychologie, Didaktik, Rehabilitationskunde, Recht). Alternativ kann die Qualität über eine geeignete Einrichtung nach § 51 SGB IX gesichert werden." }
    ],
    verwandt: ["fw-weg", "fw-modelle", "ausbilder"]
  },

  {
    id: "fw-inhalte-pruefung",
    thema: "fachwerker",
    titel: "Inhalte, Berufsschule & Prüfungen der Fachwerkerausbildung",
    kurz: "Drei Jahre praxisorientierte Ausbildung mit Pflicht-Lehrgang „Maschinen im Gartenbau“, eigener Zwischen- und Abschlussprüfung (70 % Praxis) und klaren Regeln zum Nachteilsausgleich.",
    quelle: "Handreichung „Fachwerkerausbildung im Gartenbau“, RP Freiburg, Netzwerkfassung 1.2 (Stand 31.07.2026)",
    stichworte: ["Prüfung Fachwerker", "Zwischenprüfung Fachwerker", "Abschlussprüfung Fachwerker", "Pflanzenkenntnisse", "15 Pflanzen", "ÜBA", "Maschinenlehrgang", "Rückenschule", "Ausbildungsplan Fachwerker", "Nachteilsausgleich Fachwerker"],
    recht: [
      { n: "GBFWVO BW", t: "Ausbildungsrahmenplan, Prüfungsregelungen" },
      { n: "§ 65 BBiG", t: "Nachteilsausgleich" },
      { n: "VwV Abschlussprüfungen Landwirtschaft", t: "Prüfungsverfahren im Land (seit 2019/2020 an Stelle der VOAPLandw)" }
    ],
    fakten: [
      "**Pflicht-ÜBA:** mindestens **zwei Ausbildungswochen** „Einsatz von Maschinen im Gartenbau“ inklusive Arbeitssicherheit und Rückenschule (teilbar in Abschnitte).",
      "Bei **außerbetrieblicher** Ausbildung sollen mindestens **18 Wochen** betriebliche Phasen in anerkannten Ausbildungsstätten stattfinden.",
      "**Zwischenprüfung** (vor Ende des 2. Jahres): 120 Minuten Praxis mit drei Aufgaben + 30 Minuten Pflanzenkenntnisse (**15 Pflanzen** erkennen und benennen).",
      "**Abschlussprüfung:** Praxis 180 Minuten, vier Aufgaben aus dem 3. Jahr (**70 %**); schriftlich gesamt 150 Minuten (**30 %**: Fachwissen 120 min, Pflanzen 30 min/15 Pflanzen).",
      "**Bestehensregel:** Gesamtergebnis mindestens „ausreichend“; nicht bestanden bei einer „ungenügenden“ oder mehr als einer „mangelhaften“ Prüfungsleistung.",
      "**Nachteilsausgleich:** spätestens mit der Prüfungsanmeldung beantragen, ärztlich nachweisen — Maßnahmen ändern die fachlichen Anforderungen nicht."
    ],
    abschnitte: [
      { t: "Ausbildungsplan & Ausbildungsnachweis", d: 2, text: "Der Ausbildende erstellt einen **individuellen betrieblichen Ausbildungsplan** auf Grundlage des Ausbildungsrahmenplans; Abweichungen sind zulässig, wenn Behinderung oder Betriebspraxis es erfordern — das Ausbildungsziel muss erreichbar bleiben. Die zuständige Stelle **kann** vom Führen des Ausbildungsnachweises entbinden (abhängig von Art und Schwere der Behinderung); davon sollte zurückhaltend Gebrauch gemacht werden, denn der Nachweis ist zugleich Lern- und Kommunikationsinstrument." },
      { t: "Gemeinsame Inhalte aller Fachrichtungen", d: 3, text: "- **Ausbildungsbetrieb:** Vertrag, Organisation, soziale Beziehungen, Arbeits- und Tarifrecht, Arbeitsschutz\n- **Natur und Umwelt:** Umweltschutz, rationelle Energie- und Materialverwendung\n- **Betriebliche Abläufe:** Informationsbeschaffung, Arbeitsplanung, wirtschaftliche Zusammenhänge\n- **Böden, Erden, Substrate:** Eigenschaften, Bearbeitung, Pflege\n- **Pflanzen:** Erkennen, Verwendung, Kultur- und Pflegemaßnahmen\n- **Maschinen und Materialien:** sicherer Einsatz, Wartung, Geräte, Werkstoffe\n\nDazu kommen die fachrichtungsspezifischen Inhalte (Abschnitt III des Rahmenplans) — aus ihnen stammt mindestens die Hälfte der schriftlichen Fachwissen-Aufgaben." },
      { t: "Nachteilsausgleich konkret beantragen", d: 3, text: "Mögliche Maßnahmen: angemessene **Zeitverlängerung**, persönliche/sächliche/kommunikative **Hilfsmittel oder Assistenz**, **Ruhepausen** ohne Anrechnung auf die Prüfungszeit, weitere individuell geeignete Anpassungen. Der Antrag sollte die **funktionale Einschränkung** und die passende Maßnahme beschreiben — nicht nur eine Diagnose nennen. Schule, Träger und Betrieb sollten die konkrete Prüfungsbarriere schon Monate vorher beobachten. Hilfen im Unterricht sind **getrennt** vom Prüfungs-Nachteilsausgleich zu beantragen." }
    ],
    rollen: {
      azubi: "Pflanzenkenntnisse entscheiden mit: In Zwischen- und Abschlussprüfung musst du jeweils 15 Pflanzen erkennen und benennen — übe das von Anfang an im Betriebsalltag. Wenn du Unterstützung in der Prüfung brauchst, beantragt ihr den Nachteilsausgleich mit der Anmeldung.",
      betrieb: "Planen Sie die zwei Pflichtwochen Maschinenlehrgang und ggf. die 18 betrieblichen Wochen früh ins Ausbildungsjahr ein. Der individuelle Ausbildungsplan ist Ihr Steuerungsinstrument — halten Sie ihn aktuell und nutzen Sie die Zwischenprüfung als Standortbestimmung.",
      beratung: "Nachteilsausgleiche früh und funktional vorbereiten (Barriere → Maßnahme), Anträge mit der Anmeldung. Bei Befreiungswünschen vom Ausbildungsnachweis restriktiv beraten — der Nachweis trägt die Ausbildungsdokumentation."
    },
    faq: [
      { f: "Wie läuft die Fachwerker-Abschlussprüfung ab?", a: "Praktisch 180 Minuten mit vier gleich gewichteten Aufgaben aus dem dritten Ausbildungsjahr (70 % des Ergebnisses) plus 150 Minuten schriftlich (30 %): 120 Minuten Fachwissen und 30 Minuten Pflanzenkenntnisse mit 15 Pflanzen. Bestanden ist, wer im Gesamtergebnis mindestens „ausreichend“ erreicht — eine ungenügende oder mehr als eine mangelhafte Leistung bedeutet Nichtbestehen." },
      { f: "Kann man beim Fachwerker vom Berichtsheft befreit werden?", a: "Die zuständige Stelle kann abhängig von Art und Schwere der Behinderung von der Pflicht zum Ausbildungsnachweis entbinden. Empfohlen wird das nur ausnahmsweise — der Nachweis ist ein wichtiges Lern- und Kommunikationsinstrument." }
    ],
    verwandt: ["fw-grundlagen", "abschlusspruefung", "foerderung"]
  },

  {
    id: "fw-geld",
    thema: "fachwerker",
    titel: "Vergütung & Förderung in der Fachwerkerausbildung",
    kurz: "Wer zahlt, hängt vom Modell ab: Beim betrieblichen Vertrag zahlt der Betrieb die Ausbildungsvergütung (Mindestvergütung gilt), beim Träger fließen Ausbildungsgeld oder Übergangsgeld nach Förderbescheid. Betriebe können Zuschüsse bis 60/80 % erhalten.",
    quelle: "Handreichung „Fachwerkerausbildung im Gartenbau“, RP Freiburg, Netzwerkfassung 1.2 (Stand 31.07.2026)",
    stichworte: ["Vergütung Fachwerker", "Ausbildungsgeld", "Übergangsgeld", "Zuschuss Arbeitgeber", "Förderung Fachwerker", "Finanzierung", "BAB Fachwerker", "60 Prozent", "80 Prozent"],
    recht: [
      { n: "§ 17 BBiG", t: "Vergütungsanspruch (betrieblicher Vertrag)" },
      { n: "§ 73 SGB III", t: "Zuschüsse zur Ausbildungsvergütung" },
      { n: "§§ 112 ff. SGB III", t: "Leistungen zur Teilhabe (Ausbildungsgeld u. a.)" },
      { n: "§ 61a SGB IX", t: "Budget für Ausbildung" }
    ],
    fakten: [
      "**Begriffe trennen:** Ausbildungsvergütung = vertragliche Zahlung des Ausbildenden; Ausbildungsgeld, Übergangsgeld, BAB, Fahrt-/Unterkunftskosten = Sozialleistungen mit eigenen Voraussetzungen. „Fachwerker bekommen Betrag X“ ist deshalb regelmäßig falsch.",
      "**Betrieblicher Vertrag:** Mindestausbildungsvergütung gilt (Beginn 2026: **724 €** im 1. Jahr, dann +18 %/+35 %/+40 % — Details im Artikel Mindestvergütung); Tarifbindung und 80-%-Regel beachten.",
      "**Arbeitgeberzuschuss** (§ 73 SGB III): bis **60 %** der Vergütung bei Rehabilitand/innen, bis **80 %** bei schwerbehinderten Menschen — plus pauschalierter SV-Anteil; kein Automatismus, **vor Beginn** klären.",
      "**Trägermodell:** Auszubildende erhalten Leistungen zum Lebensunterhalt nach Förderbescheid (Ausbildungsgeld/Übergangsgeld); Maßnahmekosten trägt der Reha-Träger.",
      "**Budget für Ausbildung:** kann Vergütung inkl. Arbeitgeber-SV-Anteil und die nötige Anleitung/Begleitung finanzieren.",
      "**Teilzeit:** Vergütung darf anteilig angepasst werden — Berechnung vorab mit zuständiger Stelle und Förderträger abstimmen."
    ],
    abschnitte: [
      { t: "Weitere Leistungen im Blick behalten", d: 2, text: "Je nach Einzelfall kommen hinzu:\n\n- **Fahrtkosten**, Familienheimfahrten, notwendige **Unterkunft/Internat** und Verpflegung\n- **Lernmittel, Arbeitskleidung, Hilfsmittel**, technische Arbeitshilfen oder Assistenz (behinderungsbedingt)\n- **Berufsausbildungsbeihilfe (BAB)** in geeigneten betrieblichen Konstellationen\n- **Kinderbetreuungskosten** und ergänzende Leistungen\n\nZuständigkeit und Höhe regeln die jeweiligen Bescheide — vor Ausbildungsbeginn beantragen." },
      { t: "Typische Finanzierungsfehler vermeiden", d: 3, text: "- Betrieb und Träger halten sich **gegenseitig** für den Vergütungszahler → Vertragslogik je Modell vorab festlegen\n- **Zuschuss erst nach Beginn** beantragt → keine oder nur teilweise Bewilligung; Anträge gehören vor den Start\n- **Fahrt/Internat/Blockschule** in der Planung vergessen → Deckungslücken im laufenden Jahr\n- **Modellwechsel** ohne Prüfung der Sozialleistungs- und Versicherungsfolgen\n- **Teilzeit** vereinbart, aber Vergütung, Förderdauer und Schulorganisation ungeklärt\n- Förderzusage ist **trägergebunden**, der Betrieb plant ein anderes Modell" }
    ],
    rollen: {
      azubi: "Wieviel Geld du bekommst, hängt vom Modell ab — lass dir in der Beratung genau aufschlüsseln, was Vergütung, was Sozialleistung ist und was du beantragen musst (BAB, Fahrt, Unterkunft). Anträge immer vor dem Start stellen.",
      betrieb: "Der Zuschuss nach § 73 SGB III macht die Fachwerkerausbildung wirtschaftlich gut tragbar — bis 60/80 % der Vergütung plus SV-Pauschale. Klären Sie Höhe und Laufzeit verbindlich mit dem Arbeitgeber-Service/Reha-Team, bevor der Vertrag unterschrieben wird.",
      beratung: "Bei jeder Modellberatung die Zahlungslogik explizit machen (wer zahlt was, aus welchem Bescheid) und die typischen Finanzierungsfehler als Checkliste durchgehen — Deckungslücken sind ein Hauptgrund für Abbrüche im ersten Jahr."
    },
    faq: [
      { f: "Wie viel verdient man in der Fachwerkerausbildung?", a: "Beim betrieblichen Vertrag zahlt der Betrieb die Ausbildungsvergütung — mindestens die gesetzliche Mindestvergütung (Beginn 2026: 724 € im 1. Jahr, mit den gesetzlichen Aufschlägen), tarifgebunden entsprechend mehr. Bei Träger-Modellen gibt es stattdessen Ausbildungsgeld oder Übergangsgeld nach dem Förderbescheid des Reha-Trägers — eine Pauschalaussage gibt es nicht." },
      { f: "Bekommt der Betrieb einen Zuschuss, wenn er Fachwerker ausbildet?", a: "Möglich ist ein Zuschuss zur Ausbildungsvergütung nach § 73 SGB III: bis zu 60 % bei Rehabilitandinnen und Rehabilitanden, bis zu 80 % bei schwerbehinderten oder gleichgestellten Menschen, zuzüglich eines pauschalierten Arbeitgeberanteils zur Sozialversicherung. Höhe und Bewilligung entscheidet die Agentur für Arbeit im Einzelfall — vor Ausbildungsbeginn klären." }
    ],
    verwandt: ["mindestverguetung", "fw-modelle", "sachbezuege-sozialvers"]
  }


  ]
};
