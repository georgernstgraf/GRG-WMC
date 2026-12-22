---
type: Handoff
title: HANDOFF — GRG-WMC
description: Offene Aufgaben und Kontext für die nächste Sitzung
tags: [wmc, handoff]
generated: { by: opencode/knowledge-persistence, at: 2026-12-22T14:51:03Z}
status: stable
sources:
  - id: issue-21
    resource: https://github.com/georgernstgraf/GRG-WMC/issues/21
    title: Lernplattform: Docs-Seitenleisten aus Lesson-Manifest (Navigation links, Inhaltsverzeichnis rechts) + Landing Page
---
# Handoff

Branch: main

## Offene Aufgaben (klein, < 30 min)
1. [x] Klassenkürzel verifiziert 2026-09-06 (Georg + Schul-Seite): Form-Serien AIF/KIF/CIF, ungerade=WS/gerade=SS, Zug-Präfixe A/B/C, **C = 17:10-Zweig** → Decoder in `lehrplan/METADATA.md` + `docs/ai/DOMAIN.md` gepflegt. **Rest:** Besetzung Nicht-Georg-WMC-Semester (Kolleg Sem 1–4, AL Sem 2/5/7).
2. [ ] Node-LTS-Verfügbarkeit auf den Abendform-Rechnern prüfen (Jahr-2-Voraussetzung fürs Vite-Tooling; WMC-Demos selbst laufen mit Deno).
3. [x] Klassenordner `3aaif/` + `5akif/` angelegt (2026-09) — datierte Unterordner `YYYY-MM-DD_topic` (5akif nutzt `YYYY-MM-DD__thema`).
4. [x] Alt-Quizzes auf Format 2.1 umstellen (#11, 2026-11-10): 22 Radio-Fragen
   in KM3-01..03 und KM8-01 auf Checkboxen mit `data-richtig`, je Frage eine
   begründete vierte Option; Fragen je Thema zu einem Quiz zusammengefasst.
5. [ ] Kohorten-READMEs zeigen noch auf `unterricht/WMC/…` (bewusst nicht migriert, Scope-Entscheid): bei nächster Gelegenheit auf `lehrplan/jgN-einheiten.md` umstellen; Tagesordnernamen `YYYY-MM-DD__thema` + `lesson.html` angleichen (Altbestand nutzt `_`/`index.html`).

## Größere Vorhaben (→ GitHub Issues)
- [~] #3 Mini-Hono-Referenz-API (`Beispielprojekte/hono_on_deno/`, ausgebaut 2026-09-25): **fertig** sind REST-CRUD Musikgeschäft (in-memory), `/static` + Bilder, SPA-Fallback, Echtzeit-TS-Transpilation (`@deno/emit`), TS-Client-Demo, Logger + 9 Deno-Tests. **Offen:** JWT-Login/Rollen, RFC-7807-Fehler, optionaler WebSocket (bewusst ausgeklammert, Issue bleibt deshalb offen).
- [ ] POS-Abstimmung (Auth/REST-Design, produktive Projekt-API) mit Kolleg:innen — orga-seitig, Ergebnis in `lehrplan/jg2-einheiten.md` → Offene Punkte eintragen.

## Kontext für die nächste Session
- **Docs-Seitenleisten + Landing Page (2026-12-22, #21):** Die Lernplattform
  nutzt das Docs-Sidebar-Muster aus GRG-PMM (#65). Lesson-Manifest
  `assets/lessons.js` (3 Gruppen, 8 Lessons) ist die einzige Quelle; `assets/nav.js`
  (Code ab `(function () {` byte-identisch mit GRG-PMM) rendert die Landing-Liste
  auf Root-`index.html` sowie die Klappenpanels (☰ Navigation links, ≡ In-Page-TOC
  rechts) auf Landing und `unterricht/`-Seiten; `assets/loader.js` lädt `lessons.js`
  vor `nav.js`. Neue Lessons im selben Commit im Manifest eintragen (nicht mehr im
  `index.html`); Kohortenkopien und Standalone-Demos ohne Loader bleiben ohne Panels.
  Verifiziert: Manifest-Probe, `nav.js`-Diff leer, Headless-Chrome 1–11 lokal `/`
  und unter simulierter Pages-Basis `/GRG-WMC/` (375/1440 px, hell/dunkel inkl.
  System-Dunkelmodus + Toggle), Live-URL nach Pages-Deploy HTTP 200.
- **SA-01 CSS-Animationen (2026-12-22, #19):** kleine schulautonome
  Weihnachtsstunde, bewusst ohne 90-Minuten-Vorgabe und ohne `aufgabe.md`
  (Abweichung vom create-lesson-Skill, mit Georg abgesprochen).
  `unterricht/SA-01-css-animationen/` enthält `baum.html` + `baum.css`
  (reine CSS-Szene: Lichter, Kugeln, Konfetti, Stern; nur
  `transform`/`opacity`, Hover-Transitions, `prefers-reduced-motion`) und
  `lesson.html` (Keyframes/`animation`, `transition` vs. `animation`,
  GPU/Rendering-Pipeline; 3 Mini-Quizzes mit 9 Fragen). Gelistet im
  Navigator unter „SA — Schulautonome Themen“, Begriffe im `GLOSSAR.md`.
- **KM3-06 CSS Grid (2026-11-24, #14):** Prepared Lesson
  `unterricht/KM3-06-css-grid/` (`lesson.html` + `aufgabe.md`). Inhalt:
  `display: grid` (zwei Richtungen, Auto-Placement, leere Zellen bleiben),
  `grid-template-columns`/`-rows` mit `fr`/`repeat()`/`minmax()`, implizite
  Zeilen + `grid-auto-rows`, Platzieren über Linien (`1 / 3`, Endlinie
  exklusiv, `span`, `-1`), `grid-template-areas`/`grid-area` (Rechteck-Regel,
  Media-Query-Umbau), `repeat(auto-fit, minmax(…))` (auto-fit vs auto-fill),
  `justify/align-items`/`-self`/`-content` + Grid-vs-Flexbox-Entscheidung;
  6 Lernquizzes (24 Fragen, Lösungsmengen 0–4) und die Termine-Seite als
  Beispiel 1. Alle genannten Pixelmaße (fr-Verteilung, gap, auto-fit,
  auto-fill, feste Spuren + `justify-content`) per Chromium-Headless
  (`getBoundingClientRect`) reproduziert; Quiz/Theme/Badge lokal und unter
  simulierter Pages-Basis (`/GRG-WMC/`) über CDP geprüft; Kurzlösung bei
  1100/760/400 px gerendert. Nebenbefund behoben: `docs/ai/CONVENTIONS.md`
  und `ARCHITECTURE.md` sprachen noch von „Tages-README-Vorlage“ und dem
  alten Quiz-Markup (`data-loesung`) — auf `aufgabe.md` + Quiz 2.1 gezogen.
  Merkregel für `grid-template-areas`: ungleich lange Zeilen machen die
  Angabe ungültig, weniger Namen als `grid-template-columns` nicht (die
  übrigen Spalten bleiben dann ohne Namen).
- **KM3-05 Flexbox (2026-11-24, #13):** Prepared Lesson
  `unterricht/KM3-05-flexbox/` (`lesson.html` + `aufgabe.md`, kein
  Demo-Ordner). Inhalt: Haupt-/Querachse, Richtung+Wrap, justify-content/gap,
  align-items/align-self/align-content, `flex`-Kurzform inkl. `flex-basis`
  auf der Hauptachse, `order` und `margin:auto`; 6 Lernquizzes (24 Fragen,
  Lösungsmengen 0/1/2/3) und das Übungsartefakt „Merch-Stand“ (Kopfleiste,
  Hero, Produktstreifen) als Beispiel 1. Beim Bau geprüft: gerendert bei
  1100/760/420 px, Kurzlösung aus `aufgabe.md` reproduziert das Layout.
  Nebenbefund behoben: `assets/lesson.css` setzt jetzt `color-scheme` am
  `data-theme` — vorher waren native Quiz-Checkboxen im Dunkelmodus
  unsichtbar (betraf alle Lessons).
- **KM3-04 CSS-Selektoren (2026-11-10, #10):** erste Lesson nach dem neuen
  Lesson-Format (Quiz 2.1, `aufgabe.md` mit Beispiel 1–3, `<details>`-Lehrplan
  statt Tages-README-Vorlage). Dazu das **Selektoren-Labor**
  (`unterricht/KM3-04-css-selektoren/demo.html` + `demo.css`): eigenständige,
  asset-freie Seite als Übungsobjekt. Zentrales `assets/` wurde aus GRG-PMM
  nachgezogen (quiz.js 2.1, tables.js, lesson.css, theme.js); Alt-Lessons sind
  markup-migriert. Alle fünf Lessons laufen jetzt durchgehend auf Quiz 2.1
  (kein `data-loesung` mehr im Bestand).
- **Layout-Retrofit 2026-10-05 (create-lesson v2 + lehrplan v2):** Prepared Lessons liegen **flach** unter `unterricht/KM3-<NN>-<slug>/` (`lesson.html` + Tages-README-Vorlage); Root-`index.html` ist der **Navigator** (kein README-Renderer mehr), Deployment über `.github/workflows/pages.yml`. Planung `jg1-/jg2-einheiten.md` liegt im **`lehrplan/`-Root** (nicht mehr `unterricht/WMC/`).
- 5akif-Jahr-2-Unterricht läuft: Lessons 01 (Lambdas, 11.9.), 02 (Promises, 18.9.), 03 (async/await, 23.9., Issue #4). Ab Lesson 03: gemeinsames Theme-Asset `5akif/assets/` (Hell/Dunkel-Toggle) — neue Lessons binden es ein statt eigenem Inline-Style. **Hinweis:** 5akif-Kohortenordner wurden beim Retrofit bewusst nicht angefasst.
- Lehrplan-Grundlage liegt fertig in `lehrplan/` (Root, Skill-Konvention: LEHRPLAN/METADATA/RIS + Block-Ordner wmc-aif/wmc-kif/wmc-cif + kompetenzmodule/km3–km10 + RIS/-PDFs); Semesterpläne im `lehrplan/`-Root (`jg1-einheiten.md`, `jg2-einheiten.md`). Jahr-2-Plan hat 3 offene Punkte (s. Dateiende `lehrplan/jg2-einheiten.md`).
- Archivierung SJ 2025/26 ist committed-fertig vorbereitet (git mv, 162 Renames).
- RIS-Recherche-Stand: 2026-07-26; nächster Check Sommer 2027.
- **React-Referenzshop 2026-11-06:** `Beispielprojekte/react_deno_hono/` (lean: Katalog + Warenkorb + Checkout) läuft mit Deno statt Node; `deno task api` startet die Hono-Referenz, `deno task dev` den Vite-Server mit HMR, `deno task verify` ist der lokale Gate. Nächste Ausbaustufen (Router/Produktdetail, Bestellungen/Stats, JWT, Hono-Static-Deployment) stehen in der Projekt-README.
