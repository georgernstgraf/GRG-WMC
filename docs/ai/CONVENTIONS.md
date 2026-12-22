---
type: Conventions
title: CONVENTIONS — GRG-WMC
description: Laufende Regeln — Namensgebung, Layout, Assets, Unterrichtsmaterial, Tests
tags: [wmc, conventions]
generated: { by: opencode/knowledge-persistence, at: 2026-12-22T14:51:03Z}
verified: { by: opencode/knowledge-persistence, at: 2026-12-22T14:51:03Z }
status: stable
sources:
  - id: issue-21
    resource: https://github.com/georgernstgraf/GRG-WMC/issues/21
    title: Lernplattform: Docs-Seitenleisten aus Lesson-Manifest (Navigation links, Inhaltsverzeichnis rechts) + Landing Page
---
# Conventions

Coding patterns, naming rules, and style agreements for this project.
Follow these without question. Do not deviate unless explicitly told.

## Naming
- Class folders: semester-numbered `<N><zug>` lowercase, e.g. `3aaif` (WS) → renamed `4aaif` (SS); `5akif` (WS) → `6akif` (SS). One folder per class per school year.
- Class codes: AAIF = Aufbaulehrgang, AKIF = Kolleg, BKIF/CAIF = parallel sections (see docs/ai/DOMAIN.md for verification status).
- Archive: `archiv/YYYY-YY-<klasse>/` (e.g. `archiv/2025-26-4aaif/`), moved with `git mv`.
- Dated lesson folders inside class folders: `YYYY-MM-DD__thema`.
- Curriculum planning files use the `jg<N>` scheme (`lehrplan/jg<N>-einheiten.md`), not `jahr<N>`.

## File Layout
- Curriculum: `lehrplan/LEHRPLAN.md` (3-layer single source: ① official ② school-adaption ③ didactics/stack), `lehrplan/RIS.md` + `lehrplan/RIS/` (PDFs), block folders `lehrplan/wmc-aif/` / `wmc-kif/` / `wmc-cif/`, shared `kompetenzmodule/` — LEHRPLAN/RIS/kompetenzmodule stay in the lehrplan root as documented exception (DECISIONS 2026-09-10). Semester plans live in the lehrplan root: `lehrplan/jg<N>-einheiten.md` (form-übergreifend, same exception).
- Knowledge files: `docs/ai/` (this directory) — read HANDOFF.md first.
- Teaching materials by topic: `Unterlagen/`; demos: `Beispielprojekte/`; assignments: `Übungen/`.
- **GitHub Pages = Lernplattform:** publishes only `index.html`, `assets/` and `unterricht/` (`.github/workflows/pages.yml`, rsync). Class folders, `archiv/`, `lehrplan/`, `Unterlagen/` are **not** deployed. Root `README.md` is the repo entry on GitHub; the root `index.html` is the landing page whose lesson list and docs panels (left navigation, right in-page TOC) `assets/nav.js` renders from the lesson manifest `assets/lessons.js` (single source of truth, #21) — new lessons are added in the manifest in the same commit, not in `index.html`. Keep both link sets valid.

## Planning
- UE tables: `UE | Thema | KM-Bezug | Inhalt/HÜ`; ~13 echte UE + 2 PLF per semester; Bonus-UE + reservierte Slots listed separately.
- Zeitmodell: Jahr 1 = 2 h/W (faktisch, schulautonom; official 1 h), Jahr 2 = 3 h block/W.
- KM-Bezug = parent raster Anlage 1.10 (KM3–KM10) + Anl.-1.9 hooks (Basis-Webtechniken, NvSdS KM3/4).

## Stack
- Jahr 1: vanilla HTML/CSS/JS, 7-Punkte-Struktur, TS-Intro via Deno transpilation, Live Server, W3C Validator.
- Unterrichts-Runtime: WMC-Demos/Lektionen laufen mit **Deno** (`deno run`, TS direkt ausführbar), nicht Node; Node-LTS betrifft nur das Jahr-2-Vite-Tooling.
- Jahr 2: TypeScript + React + Vite (Node/npm); Mini-Hono reference (Deno) is a consumption target only — never backend subject matter (POS territory, C# colleagues).
- Deployment demos: `vite build` → backend serves `/static` + `/api` one origin (no split-brain).
- Code style per root AGENTS.md (4-space HTML, CSS nesting, ES6+, `===`, camelCase/PascalCase, German comments where established).

## Übungs- vs. Prüfungsmaterial (GILT IMMER)
- **Übungsmaterial ist immer anspruchsvoller als der Test/die Prüfung, die es
  vorbereitet — mit GLEICHEM Themenset, je Aufgabe einem kleinen Extraschritt,
  nie anderen Inhalten.** (Konvention 2026-11-30, Georg; Kanonisch gepflegt in
  `GRG-WMC-T/docs/ai/CONVENTIONS.md`.)
- **Kein TypeScript** in Übungs-/Kolloquiums-Material dieser Art — plain
  JavaScript, Runtime Deno (`deno task test`, `@std/assert`, `deno.lock` committed).
- Übungs-Muster `Übungen/tdd_<topic>_deno/`: Stub-File (`arrays.js`, vom Lint
  ausgenommen), gesperrte Tests, fixe Daten, `Aufgabe.md`, `musterloesung/`.
  Staffel 4BKIF-Kolloquium Dezember 2026: `tdd_arrays_deno` (allgemein, schwer)
  → `tdd_klasseliste_deno` (gleiche 7 Inhalte + Extraschritt) → Kolloquium
  `GRG-WMC-T/Kolloquium/2026-12_4bkif_deno_arrays/` (leicht).

## Testing
- Jahr 2: Vitest + React Testing Library; test role/query not implementation; API mocks via MSW or fetch stub.
- Referenz-App `react_deno_hono`: Deno-Toolchain (`deno test` + RTL + happy-dom, `deno check/lint/fmt`, Vite via `deno run`); der unterrichtliche Jahr-2-Pfad bleibt Node/npm + Vitest.
- Repo itself: no build/test system (static educational content); validate HTML via W3C Validator.

## Classroom Material (create-lesson)
- Anforderung ist das **KM/die Ziel-UE**; `Unterlagen/` und Alt-Lektionen sind gelebte Praxis: kritisch auf Abdeckung prüfen, borgen/kopieren erlaubt, aber **keine Obergrenze**.
- **Prepared Lessons** liegen **flach** unter `unterricht/<PREFIX>-<NN>-<slug>/` (`KM<#>`/`SA`) mit `lesson.html` + `aufgabe.md` (Beispiel 1–3); die Übernahme in `<klasse>/YYYY-MM-DD__thema/` (`lesson.html` + `README.md`) erfolgt per Hand. Der Skill schreibt nie direkt in Klassenordner. Der Root-`index.html` ist die Landing Page der Lernplattform (Lesson-Liste aus dem Manifest `assets/lessons.js`, gerendert von `assets/nav.js`); `.github/workflows/pages.yml` deployt nur `index.html` + `assets/` + `unterricht/`.
- Zentrale, repo-weite **`assets/`**: `loader.js` (generischer Inline-Bootstrap + Ahnen-Suche), `site.js`, `github-pages-link.js` (Badge), `theme.js` (Hell/Dunkel, `localStorage`, Print hell), `quiz.js`, `tables.js` (Tabellen-Querscroll), `lesson.css` (inkl. Docs-Panels-Block), `lessons.js` (Lesson-Manifest — einzige Quelle für Landing-Liste und Navigation, #21), `nav.js` (Docs-Seitenleisten: ☰ Navigation links, ≡ In-Page-TOC rechts, #21). Kein CDN; Nutzung über den Live-Server (`serve.sh`), den **VS-Code-Browser** (Simple Browser/Live Preview) oder GitHub Pages, nie `file://`.
- **Code-Boxen sind hell und beamer-tauglich** (heller Grund, dunkle Schrift, ausreichend groß); zentrale Assets werden an zentraler Stelle korrigiert, nicht pro Lesson überschrieben.
- Studentischer Begriff ist immer **Aufgabe** (= Mitarbeit), nie „Hausübung"; „HÜ" nur umgangssprachlich bzw. als On-Disk-Dateiname. Tages-README führt Inhalt oben, dann als ersten eigenen H2-Abschnitt `## Aufgabe`, und schließt mit `## Housekeeping` (Lehrplan · KM-Bezug · Runtime).
- Quiz-Markup ist Format 2.1 (zentrales `assets/quiz.js`): `<div class="quiz" data-titel="Quiz: <thema>">`, je Frage `<fieldset class="frage">` + `<legend class="frage-text">`, vier Checkbox-Optionen mit lesson-präfixiertem `name` und eigenem `data-grund`, `data-richtig` an jeder richtigen Option (0–4, Attribut vorhanden = richtig; kein `data-loesung`); so viele Fragen wie der Stoff braucht, jede Frage durch den Lesson-Text gedeckt. Lessons-Tabelle im Klassen-README mit Quiz-Richtige als Sequenz.

