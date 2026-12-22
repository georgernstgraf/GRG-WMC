---
type: Pitfalls
title: PITFALLS — GRG-WMC
description: Fallstricke und nicht offensichtliche Zwänge
tags: [wmc, pitfalls]
generated: { by: opencode/knowledge-persistence, at: 2026-12-22T14:58:26Z}
verified: { by: opencode/knowledge-persistence, at: 2026-12-22T14:58:26Z }
status: stable
sources:
  - id: issue-21
    resource: https://github.com/georgernstgraf/GRG-WMC/issues/21
    title: Lernplattform: Docs-Seitenleisten aus Lesson-Manifest (Navigation links, Inhaltsverzeichnis rechts) + Landing Page
  - id: issue-22
    resource: https://github.com/georgernstgraf/GRG-WMC/issues/22
    title: Lernplattform: ☰ auf der Landing Page öffnet das Menü nicht (fehlender Null-Schutz in assets/nav.js)
---
# Pitfalls

Things that do not work, subtle bugs, and non-obvious constraints.
Read this file carefully before making changes in affected areas.

- Anlage 1.9 (Sonderformen-VO) has NO standalone "Webprogrammierung und Mobile Computing" subject — searching the consolidated text for "Webprogrammierung"/"Mobile Computing" yields ~0 hits in the Informatik part. Web content lives in: "Netzwerke und verteilte Systeme" (Bereich Basis-Webtechniken), "Netzwerksysteme und verteilte Systeme" KM3/KM4 (verteilte Systeme, SOA, Web-Services, Multi-Tier), and PSE (Userinterfaces, Design Patterns für verteilte Anwendungen).
- RIS PDF links (.pdfsig / COO...pdf) do NOT convert via webfetch (raw binary dump). Use BgblAuth HTML variants where they exist (e.g. `.../BGBLA_2021_II_383/COO_2026_100_2_1890844.html`) or the consolidated `GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=<nr>` with curl → local grep/sed.
- RIS consolidated whole-law pages exceed the webfetch 5MB limit (Sonderformen-VO ≈ 11 MB). Download with curl (UA header) to /tmp and grep locally; Anlage boundaries are single huge HTML lines — grep -n for "Anlage 1.9"/"Anlage 2" to find ranges, then strip tags with python3.
- SearXNG queries with many quoted terms degrade to junk (bing). The braveapi engine surfaces RIS/spengergasse.at pages well; keep queries short and German.
- spengergasse.at PDF "LP_ab17_Informatik.pdf" (uploaded 2020-04) predates BGBl. II Nr. 368/2022 — likely outdated; the website Stundentafeln (page_id=2584) are newer and authoritative-ish for layer ②.
- GitHub Pages Deploy: `deploy-pages` sieht das eben hochgeladene Artifact manchmal nicht („Found 0 artifact(s)“, Eventual Consistency). Einen gescheiterten Lauf deshalb **nicht** per `gh run rerun --failed` wiederholen — der Upload-Schritt erzeugt ein zweites Artifact gleichen Namens, danach scheitert der Deploy an „Multiple artifacts“. Stattdessen einen frischen Lauf per `gh workflow run pages.yml --ref main` starten (2026-12-22, #19).
- GitHub Pages is the learning platform and serves only `index.html`, `assets/` and `unterricht/` — class folders, `archiv/`, `lehrplan/` and `Unterlagen/` are **not** deployed (they 404 on the site). The old Markdown-SPA viewer was replaced by a static navigator; README links are no longer routed through Pages.
- AGENTS.md/README.md previously claimed day-school "3./4. Klassen" — wrong since repo is EB-only; class folders are semester-numbered EB classes. Keep docs aligned when classes advance (rename at semester break).
- `deno check` (strict) bricht bei Lesson-Demos schnell: Funktionsparameter ohne Typ sind `noImplicitAny`-Fehler, und Catch-Variablen sind `unknown` (Zugriff auf `.message` nur nach `instanceof Error` oder über einen Helper wie `fehlerText(err)`). Demos laufen mit `deno run` auch untypisiert, der Check ist der strenge Pfad.
- Print-Theme: dunkle CSS-Variablen via `@media (prefers-color-scheme: dark)` gewinnen in einer `@media print`-Regel nur, wenn dort derselbe `:root:not([data-theme="light"])`-Selektor (oder höhere Spezifität) überschrieben wird — ein bloßes `:root` reicht nicht.
- `deno fmt` formatiert auch HTML/SVG und rückt `<head>`/`<body>` ein — das widerspricht der Repo-HTML-Konvention (head/body auf Spalte 0). In Deno-Projekten daher `fmt.exclude` für `static/**/*.html` und `static/**/*.svg` setzen (siehe `Beispielprojekte/hono_on_deno/deno.json`); CSS/TS weiter formatieren lassen.
- Vite 8 + `@deno/vite-plugin` (1.0.x): Das Plugin erlaubt per Peer-Dependency nur Vite 5–7; der Build bricht mit `Could not find package 'esbuild'`. Für eine reine npm-Frontend-App **ohne** JSR-Importe im Browser-Code ist das Plugin nicht nötig — `deno run -A npm:vite` mit `"nodeModulesDir": "auto"` und `@vitejs/plugin-react` funktioniert (verifiziert mit Vite 8.3.6/React 19.3).
- `deno test` + React Testing Library braucht ein DOM: `@happy-dom/global-registrator` per `--preload` registrieren (`GlobalRegistrator.register()`), danach `IS_REACT_ACT_ENVIRONMENT = true` setzen und mit `--allow-env --allow-read` laufen lassen (siehe `Beispielprojekte/react_deno_hono/src/test/setup.ts`).
- `deno lint`/`deno fmt` finden in einem **Nicht-Git-Verzeichnis** keine Zieldateien (`No target files found`); explizite Pfade oder ein Git-Checkout nötig. Betrifft Wegwerf-Demos unter `/tmp`, nicht das Repo.
- **Drucken mit offenem Panel schneidet nach Seite 1 ab (2026-12-22, #21).** Der Scroll-Lock der Docs-Panels setzt `overflow: hidden` am `<html>` — beim Drucken bricht das Paging nach der ersten Seite ab. `lesson.css` setzt im `@media print` den Lock zurück (`html.site-locked { overflow: visible !important; scrollbar-gutter: auto }`) und versteckt Panels/Toggles. Zweitfall: Lock **ohne** `scrollbar-gutter: stable` lässt die Spalte um die Scrollbreite springen und `tables.js` misst nicht neu (es horcht nur auf `resize`/`fonts.ready`).
- **Headless-Chrome-Screenshot malt fixe Elemente über den Modal-Top-Layer (2026-12-22, #21).** In `--headless=new --screenshot`-Captures standen die `.site-chrome`-Toggles und der Badge scheinbar **über** dem offenen `<dialog>` (inkl. Backdrop). Das ist ein Capture-Artefakt: `dialog.matches(":modal")` war `true`, der Fokus saß im Panel (`document.activeElement`). Top-Layer-Aussagen per `:modal`/DOM-Check mit `--virtual-time-budget` verifizieren, nicht per Screenshot.
- **`scrollWidth === innerWidth` täuscht bei klassischen Scrollbars und offenem Panel (2026-12-22, #21).** Headless-Chrome unter Linux reserviert standardmäßig 15 px Scrollbar (`documentElement.clientWidth = innerWidth - 15`); mit `--hide-scrollbars` ist `innerWidth = clientWidth`, aber während `html.site-locked` reserviert `scrollbar-gutter: stable` weiter 15 px Gutter — `documentElement.scrollWidth` misst dann 1425 statt `innerWidth` 1440 (geschlossen 1440 = 1440). Kein Horizontal-Überlauf ist `scrollWidth <= innerWidth` bzw. geschlossen `scrollWidth === clientWidth`; Gleichheit mit `innerWidth` nicht bei offenem Panel verlangen.
- **Bootstrap-Ahnenproben 404en erwartbar (2026-12-22, #21).** Jede verschachtelte `unterricht/.../lesson.html` erzeugt auf dem Weg zu `assets/loader.js` zwei 404/`net::ERR_ABORTED`-Proben (`/unterricht/<lesson>/assets/loader.js`, `/unterricht/assets/loader.js`); Headless-Chrome fragt zusätzlich `/favicon.ico` (404, das Repo hat keins). Bei der Konsole-/Request-Prüfung diese erwartbaren Treffer herausfiltern — alles andere muss leer sein.
- **Landing-☰ braucht den Null-Schutz auf das zweite Panel (2026-12-22, #22).** Auf der Landing Page gibt es kein TOC-Panel (`tocDialog = null`), `panelVerdrahten` bekommt `{ dialog: null }`; ohne `anderes.dialog`-Prüfung wirft `anderes.dialog.open` beim Klick auf ☰ einen `TypeError` vor `showModal()` (Symptom: `#site-nav.open` bleibt `false`, Menü öffnet nie; betrifft alle `IST_LANDING`-Seiten). Beide Stellen in `panelVerdrahten` gegen `null` absichern: `anderes && anderes.dialog && anderes.dialog.open`. Der Code ab `(function () {` ist in GRG-PMM/GRG-SWP/GRG-INFI/GRG-WMC byte-identisch — Prüfbefehl: `diff <(sed -n '/^(function () {/,$p' assets/nav.js) <(sed -n '/^(function () {/,$p' ../GRG-SWP/assets/nav.js)` (leer erwartet), dazu Klick auf `#site-nav-toggle` mit `#site-nav.open === true` und `document.getElementById('site-nav').matches(':modal')`.
