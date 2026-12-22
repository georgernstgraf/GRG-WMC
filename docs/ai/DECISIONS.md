---
type: Decisions
title: DECISIONS — GRG-WMC
description: Aktive Entscheidungen — Architektur, Lernplattform, Toolchain
tags: [wmc, decisions]
generated: { by: opencode/knowledge-persistence, at: 2026-12-22T14:51:03Z}
verified: { by: opencode/knowledge-persistence, at: 2026-12-22T14:51:03Z }
status: stable
sources:
  - id: issue-21
    resource: https://github.com/georgernstgraf/GRG-WMC/issues/21
    title: Lernplattform: Docs-Seitenleisten aus Lesson-Manifest (Navigation links, Inhaltsverzeichnis rechts) + Landing Page
---
# Decisions

Active architectural and technical decisions still in force.
Superseded decisions are relocated to HISTORY.md.

## 2026-12-22: Docs-Seitenleisten aus Lesson-Manifest; Landing Page (#21)

- **Choice:** Die Lernplattform bekommt das Docs-Sidebar-Muster aus GRG-PMM (#65): links die globale Lesson-Navigation, rechts das In-Page-TOC (h2+h3) als zwei **klappbare Overlay-Panels** (natives `<dialog>` + `showModal()`, Standard zu, immer sichtbare Toggles in `.site-chrome`). Datenquelle für Landing-Liste, Navigation und Aktuell-Markierung ist das neue Lesson-Manifest `assets/lessons.js` (3 Gruppen, 8 Lessons; je Lesson `path`/`title`/`blurb`/`group`, ein Pfad pro Zeile); die Root-`index.html` wird zur **Landing Page**, deren Liste `assets/nav.js` aus dem Manifest rendert. `assets/nav.js` ist ab `(function () {` byte-identisch mit GRG-PMM (Herkunft im Kopfkommentar); `assets/loader.js` lädt `lessons.js` vor `nav.js`. Neue Lessons werden im selben Commit im Manifest eingetragen statt im Navigator-HTML.
- **Reason:** (1) Eine Quelle für Landing, Sidebar und Scrollspy-Markierung; das Gating über dekodierten Pfadvergleich gegen `__SITE_ROOT__` lässt nur Landing und `unterricht/`-Seiten Panels bekommen — Kohortenkopien und Standalone-Demos bleiben unangetastet. (2) Beamer-Nutzung: zugeklappte Panels halten die 56rem-Lesespalte frei; Overlay statt Push vermeidet die tables.js-Neumessung (misst nur bei resize/fonts.ready). (3) Repo-Anpassungen: Body-Padding `2rem` (Negative-Margin `.site-chrome` `-2rem`), Dialog in Body-Schrift, Mono-Stack des Repos, `.panel-toggle` `2.75rem` (44-px-Regel der AGENTS.md).
- **Considered:** Handgepflegte Lesson-Tabelle im `index.html` behalten (verworfen — drei Pflegestellen, Drift); Push-Sidebars (verworfen — verschieben die Lesespalte, tables.js misst nicht neu); `nav.js` je Repo anpassen (verworfen — Herkunftsregel: Änderungen zuerst in GRG-PMM, Code byte-identisch).
- **Tradeoff:** Die Landing-Liste braucht JavaScript (No-JS bekommt einen Hinweis); natives `<dialog>` setzt HTMLDialogElement voraus (Altbrowser behalten das alte Layout); Kohortenkopien unter `<klasse>/…` haben bewusst keine Panels.
- **Issue:** #21

## 2026-10-05: Layout-Retrofit auf create-lesson v2 + lehrplan v2 (Ordner-/Dateinamen)
- **Choice**: (1) Prepared Lessons liegen **flach** unter `unterricht/<PREFIX>-<NN>-<slug>/` (`KM<#>`/`SA`) mit `lesson.html` + Tages-README-Vorlage `.md` (vorher `unterricht/prepared-lessons/NN-slug.html`). (2) Die Planungsdateien `jg1-/jg2-einheiten.md` liegen im **`lehrplan/`-Root** (vorher `unterricht/WMC/`). (3) Root-`index.html` ist der **Navigator** der Lernplattform (vorher README-Renderer via CDN); der neue Workflow `.github/workflows/pages.yml` deployt nur `index.html` + `assets/` + `unterricht/`. (4) Lesson-Header sind kohortenagnostisch (`Lektion KM3-01 · Thema`; keine Klasse/Semester/UE).
- **Reason**: Skill-Konformität — der lehrplan-Skill wertet Planung unter `unterricht/` als Migrationsbefund; der create-lesson-Skill verlangt flache `<PREFIX>-<NN>-<slug>/`-Ordner, einen Navigator statt des README-Renderers und ein `__`-Datumsmuster. Die vormalige Ausnahme (2) aus 2026-09-10 fußte auf einem älteren Skill-Wortlaut.
- **Considered**: Beibehaltung von `unterricht/prepared-lessons/` + README-Renderer (verworfen — widerspricht beiden Skills); per-Form-Planungsdateien (verworfen — drift-gefährdete Duplikate).
- **Tradeoff**: Kohortenordner (`3aaif/`, `3caif/`, `5akif/`) wurden bewusst **nicht** migriert (Lehrperson-Handarbeit); ihre READMEs zeigen noch auf `unterricht/WMC/…` und die Tagesordner nutzen teils `_`/`index.html` — als offene Aufgabe in HANDOFF vermerkt.
- **Issue**: —

## 2026-09-10: lehrplan-Retrofit — WMC-Layout-Ausnahmen (Skill v2)
- **Choice**: Beim Retrofit auf das lehrplan-Skill-v2-Layout gilt für GRG-WMC zwei dokumentierte Ausnahmen: (1) `LEHRPLAN.md`, `RIS.md` und `kompetenzmodule/` bleiben **form-übergreifend im `lehrplan/`-Root** statt pro `wmc-<form>`-Ordner; (2) die Semesterpläne bleiben **form-übergreifend an EINEM Ort** statt pro Form — Ablageort **`lehrplan/`-Root**, korrigiert am 2026-10-05 (s. dort; frühere Fassung `unterricht/WMC/` ist superseded).
- **Reason**: WMC unterrichtet AIF/KIF/CIF **gemeinsam** (dieselbe Anlage 1.9, dieselben KM, gemischte Kohorten `3AAIF/3AKIF/3BKIF/3CAIF` bzw. `5AKIF`). Pro-Form-Duplikate würden drift-gefährdete Kopien erzeugen; die Einheiten-Dateien (`jg1`/`jg2`) decken bewusst alle Formen eines Jahrgangs ab.
- **Considered**: Form-Ordner `wmc-aif/kif/cif` mit je eigener LEHRPLAN.md/RIS.md/Kompetenzmodulkopie — rejected (Duplizierung, Sync-Aufwand ohne inhaltlichen Mehrwert, da ①/②/③ identisch sind).
- **Tradeoff**: Der generische Konformitäts-Check des Skills meldet die Root-Lage dieser drei Dateien als Befund; die Ausnahme ist hiermit explizit dokumentiert und gilt als gerechtfertigt.

## 2026-07-26: Repo scope = Erwachsenenbildung (Abendform) only
- **Choice**: GRG-WMC documents WMC exclusively for Aufbaulehrgang + Kolleg (Abendform). Tagesschule web content is out of scope (covered by colleagues in the POS subject).
- **Reason**: User clarification — "WMC gibt es nicht in der Tagesschule, dort ist das Material in 'SWP' gemacht."
- **Considered**: Treating repo as dual-scope (Tagesschule Anlage 1.10 + EB) — rejected, corrected README/AGENTS which previously (wrongly) claimed "4. Klassen, Abteilung Informatik".
- **Tradeoff**: Tagesschule Anlage 1.10 kept only as inhaltliche Referenz (KM3–KM10 raster) in lehrplan/LEHRPLAN.md.

## 2026-07-26: Legal basis = Sonderformen-VO 368/2022 (Anlagen 1+1.9), parent ref Anlage 1.10
- **Choice**: Primary curriculum source for lehrplan is BGBl. II Nr. 368/2022 (Sonderformen, Informatik = Anlage 1.9, variants I.3 7-sem Aufbaulehrgang + I.4 6-sem Kolleg).
- **Reason**: That is the binding curriculum for the evening forms; Spengergasse runs variants I.3+I.4.
- **Considered**: Using Tagesschule Anlage 1.10 idF 383/2021 as primary — rejected (wrong school form).
- **Tradeoff**: Anlage 1.9 has NO standalone WMC subject (web content spread across NvS/NvSdS/PSE), so the school's schulautonomes Fach WMC must be documented in layer ② with §3/Fußnote-1 legitimation.

## 2026-07-26: Jahr-2 stack = TypeScript + React + Vite (Node/npm), no backend subject
- **Choice**: Jahr 2 (Sem 5+6, from SJ 2026/27) teaches React+TS via Vite/Node; server-side is NOT WMC subject matter (POS, C#, colleagues); Mini-Hono reference (Deno) only as consumption API; mobile = PWA; testing = Vitest + React Testing Library.
- **Reason**: User's tech inclination (TS+React); covers curriculum hooks (Anl. 1.9 NvSdS KM3/4; parent KM7–KM10) from the consumer perspective.
- **Considered**: Express/Fastify+Node backend in WMC — rejected (POS territory); Deno+Vite for frontend tooling — rejected in favor of npm-native mainstream; React Native/Expo — rejected for PWA.
- **Tradeoff**: Students see no full-stack implementation in WMC; mitigated via Hono reference + POS coordination.

## 2026-07-26: Deployment principle "backend serves frontend" (no split-brain)
- **Choice**: Production target: `vite build` static assets served by the backend (`/static` + `/api`, one origin); demonstrated with Hono reference; same pattern applies to POS C# (ASP.NET static files).
- **Reason**: User's stated direction — split-brain (C# API + Vite server) is not production-ready; operational best practice.
- **Considered**: Keeping dev-server proxy model only — rejected as the stated end goal.
- **Tradeoff**: One extra concept (SPA fallback, env config) to teach in WS UE 11.

## 2026-07-26: Curriculum docs 3-layer + jahrN-einheiten (mirroring GRG-SWP/GRG-INFI)
- **Choice**: lehrplan/{LEHRPLAN (3-layer), METADATA, RIS, jahr1-einheiten (retrospective), jahr2-einheiten (plan)}.md; UE tables `UE | Thema | KM-Bezug | Inhalt/HÜ`; ~13 UE + 2 PLF per semester.
- **Reason**: User asked for structure analogous to the other two repos.
- **Considered**: KM-Steckbriefe folder like GRG-SWP kompetenzmodule/ — deferred (not requested; single-teacher subject).
- **Tradeoff**: Naming uses "jahr1/jahr2" (EB blocks) instead of SWP's "jgN" (Jahrgang) because EB classes are semester-numbered.

## 2026-07-26: Archive scheme archiv/YYYY-YY-<klasse>/ (lowercase)
- **Choice**: Past classes archived as `archiv/2025-26-4aaif/` etc. (git mv, 4 folders SJ 2025/26).
- **Reason**: Formalizes previous ad-hoc renaming (3xx→4xx at semester break, commit "neues semester"); mirrors GRG-SWP `ARCHIV/2025-26-2ahwii` pattern but keeps this repo's existing lowercase `archiv/`.
- **Considered**: `archiv/2025-26/4aaif/` (year subfolder) — rejected per user choice.
- **Tradeoff**: Class folder name = SS designation (semester-renaming practice retained).

## 2026-09-23: 5akif-Lessons — Runtime Deno, Shared-Theme, Aufgabe-Framing, Housekeeping
- **Choice**: (1) WMC-Demos/Lektionen laufen mit **Deno** (`deno run`, `deno check`), nicht Node. (2) Gemeinsames Theme-Asset `<klasse>/assets/` (Hell/Dunkel-Toggle, `prefers-color-scheme` + `localStorage`, Print hell, kein CDN) statt Inline-Style pro Lesson. (3) Studentischer Begriff **Aufgabe** (= Mitarbeit), nie „Hausübung". (4) Tages-README: Inhalt oben, `## Housekeeping` (Lehrplan · KM-Bezug · Runtime) unten. (5) Quiz 3–5 Fragen mit rotierenden Richtige-Positionen.
- **Reason**: Deno ist die festgelegte Unterrichts-Runtime (TS direkt, kein Transpile); die async/await-Lesson war dark-only mit Housekeeping im Kopf — Treiber für die helpers-Skill-Änderung #77; „Aufgabe = Mitarbeit" rahmt die Hausaufgabe als bewertete Mitarbeit.
- **Considered**: Node als Demo-Runtime (verworfen — widerspricht Deno-Vorgabe); Inline-Toggle pro Lesson (verworfen — Duplikat); „Hausübung" mit „Aufgabe"-Glossar (verworfen — ein Begriff).
- **Tradeoff**: On-Disk-Dateinamen/Plan-Tabellen dürfen weiter „HÜ" tragen; der Skill `create-lesson` ist die Quelle der Regel (helpers #76/#77/#78).
- **Issue**: #4

## 2026-09-25: Mini-Hono-Referenz-Rumpf — in-place, in-memory, @deno/emit, ohne Auth
- **Choice**: `Beispielprojekte/hono_on_deno/` wird in-place zum Referenzrumpf ausgebaut: (1) **in-memory** Store statt DB; (2) Client-TS on demand via **`@deno/emit` in-process** (nicht `deno bundle`-CLI); (3) Auslieferung `/api` + `/static` + SPA-Fallback unter einem Origin; (4) Musikgeschäft-Domäne (Produkte/Bestellungen/10 %-Rabatt ab 3 Artikeln/Storno) als Beispielressource; (5) Umfang in diesem Wurf **ohne** JWT/Rollen, RFC-7807 und WebSocket.
- **Reason**: Issue #3 will einen Konsum- und Deployment-Rumpf für die React-UEs; die bestehenden Einzelteile (`deno_transpile`, `hono-prisma-htmx`, Archiv-Musikgeschäft) lagen fertig vor und sollten nur zusammengeführt werden. In-Memory + kein Auth hält den Rumpf maximal lesbar; die weggelassenen Teile sind additiv nachrüstbar.
- **Considered**: Neuer Ordner `hono_referenz/` (verworfen — Issue #3 nennt `hono_on_deno/` als Startpunkt, User-Entscheid in-place); SQLite/`@db/sqlite` bzw. Deno KV (verworfen — Setup/FFI ohne didaktischen Mehrwert für den Rumpf); `deno bundle`-Subprozess (verworfen — `@deno/emit` ist in-process und bereits implementiert).
- **Tradeoff**: Issue #3 bleibt **teilweise offen** (JWT, RFC-7807, WS) und ist in HANDOFF/STATE als Rest vermerkt. `@deno/emit` ist offiziell, aber seit 2 Jahren (0.46.0) unverändert; der Transpile-Endpoint hat einen Path-Traversal-Guard, der im Ursprungsbeispiel fehlte.
- **Issue**: #3

## 2026-11-06: React-Referenz-App `react_deno_hono` — Deno-Toolchain, Referenz only
- **Choice**: `Beispielprojekte/react_deno_hono/` ist ein leaner React-19-Referenzshop (Pico CSS, Katalog + Warenkorb-Drawer + Checkout) gegen die bestehende Hono-API. Die Toolchain läuft vollständig unter **Deno**: `deno run -A npm:vite` für Dev/Build, `deno test` + React Testing Library + happy-dom, `deno check/lint/fmt`, `deno install` mit `nodeModulesDir: "auto"`. Kein `package.json`, kein Node, kein Vitest in diesem Projekt.
- **Reason**: Der User will die React-Referenz mit der im Repo etablierten Deno-Runtime (DECISIONS 2026-09-23) statt mit Node/npm; `deno test`/`deno lint` liefern die Sicherungen ohne zusätzliche Toolchain. Pico CSS ist als schlankes Framework bereits Jahr-1-Thema.
- **Considered**: `@deno/vite-plugin` (verworfen — Peer-Dependency nur Vite 5–7, Build bricht mit Vite 8); Tailwind (verworfen — Pico ist klassenlos und näher am bestehenden CSS-Unterricht); Vitest (verworfen — der User will `deno test`); Mock-API (verworfen — die Hono-Referenz ist das eine Backend für alle).
- **Tradeoff**: Es existieren zwei dokumentierte Toolchains: unterrichtlicher Jahr-2-Pfad bleibt **Node/npm + Vite + Vitest**, die Referenz-App zeigt die **Deno-Variante**. `deno.lock` wird für dieses Projekt versioniert (Ausnahme in der Root-`.gitignore`).
- **Issue**: —


