# Glossar — Abkürzungen & Fachbegriffe

Zentrales Nachschlagewerk für alle Abkürzungen und Fachbegriffe, die in
diesem Repository verwendet werden. Gruppiert nach Domäne, innerhalb der
Tabellen alphabetisch.

**Konventionen:** Deutsche Erklärung, englischer Original-Begriff in
Klammern wo relevant. Spalte 3 gibt Kontext: wo der Begriff im Repo bzw.
Unterricht vorkommt. **UE-Verweise immer vollqualifiziert** als
`UE n (KMx, Block WS/SS)` — UE-Nummern sind nur innerhalb eines
Block-Einheitenplans eindeutig (UE 5 in Jahr 1 ≠ UE 5 in Jahr 2).
Block-Pläne: `lehrplan/jg1-einheiten.md`, `lehrplan/jg2-einheiten.md`.

---

## ⚠ Kollisionen & Mehrdeutigkeiten

Diese Begriffe haben **zwei Bedeutungen** — Kontext entscheidet:

| Begriff | Bedeutung 1 | Bedeutung 2 | Auflösung |
|---|---|---|---|
| **KM** | Kompetenzmodul (Lehrplan-Einheit) | Knowledge Check (Mini-Test, s. `archiv/2025-26-4aaif/2026-03-04_knowledge`) | Knowledge-Checks immer als Wort; „KM" sonst immer Kompetenzmodul |
| **POS** | Programmieren und Software Engineering (Fach, Kolleg:innen) | point of sale | Nur das Fach; Kontrast zu WMC |
| **PLF** | Praktische Leistungsfeststellung | — | Gegenteil von schriftlichem Test (MC) |
| **PSE** | Programmieren und Software Engineering (Fachname lt. Anlage) | — | = POS, unterschiedlicher Schul- vs. Lehrplan-Kürzel |
| **WS** | Wintersemester | Web-Stack-Kontext (WebSockets) | Semester-Bedeutung nur in Klassen-/UE-Kontext |

---

## 1. Schule & Klassen (Kürzel-Decoder)

| Begriff | Bedeutung | Kurzerklärung & Kontext |
|---|---|---|
| `<Semester><Form>IF` | Klassen-Code | Ziffer = Semester (ungerade = WS, gerade = SS); danach Form-Serie + „IF" (Informatik). Details: `lehrplan/METADATA.md` |
| **AIF** | Aufbaulehrgang Informatik Form | 7 Semester; Einstieg ohne Reifeprüfung (Vorbereitungslehrgang, Fachschule, facheinschlägiger Lehrabschluss); Abschluss **Reife- und Diplomprüfung** |
| **KIF** | Kolleg Informatik Form | 6 Semester; Einstieg erst mit Reife-/Berufsreife-/Studienberechtigungsprüfung; Abschluss **Diplomprüfung** (Matura bereits vorhanden) |
| **CIF** | zweite Kolleg-Variante | Matura bereits vorhanden → nur Diplomprüfung; **C = Zweig mit Unterrichtsbeginn erst ab 17:10** (Angabe Georg 2026-09-06) |
| **AAIF / CAIF** | AIF-Zug A / Zug C | Zug-Präfix auf dem Form-Code (Praxiscodes der Kohorten) |
| **AKIF / BKIF** | KIF-Zug A / Zug B | analog; Spengergasse-Züge A/B/C |
| **Block** | Georgs Unterrichtsblöcke | Jahr 1 = Sem 3+4 (2 h/W), Jahr 2 = Sem 5+6 (3 h/W); Inhalt für AL und Kolleg identisch |
| AL | Aufbaulehrgang | Abkürzung in METADATA/Plänen |
| BGBl. | Bundesgesetzblatt | Verlautbarungsorgan; Lehrplan = BGBl. II Nr. 368/2022 (Sonderformen-VO), Anlagen 1 + 1.9 |
| Diplomarbeit | Diplomarbeitsprojekt | letzte beiden Semester (AL/Kolleg); Vorbereitung im Jahr-2-Abschlussprojekt |
| PLF | Praktische Leistungsfeststellung | 2 pro Semester (R1/R2), Teil der 1/3-Beurteilung |
| POS | Programmieren und Software Engineering | Nachbarfach bei Kolleg:innen (C#/.NET); Server-Umsetzung = POS |
| WMC | Webprogrammierung und Mobile Computing | schulautonomes Fach der Spengergasse (Abendform); kein eigenes Fach in Anlage 1.9 |

---

## 2. Recht & Lehrplan

| Begriff | Bedeutung | Kurzerklärung & Kontext |
|---|---|---|
| Anlage 1.9 | (Lehrplan) | Informatik-Sonderformen der Berufstätigen-VO 368/2022; Varianten I.1–I.4 (Spengergasse: I.3 7-sem AL, I.4 6-sem Kolleg) |
| Anlage 1.10 | (Referenz) | Tagesschule HL Informatik (262/2015 idF 383/2021); WMC-Fach mit KM3–KM10 — dient als **Referenz-Raster** |
| BLA | Bildungs- und Lehraufgabe | Kompetenz-Teil eines Gegenstands/KM; WMC-Blas zitiert in `lehrplan/kompetenzmodule/` |
| KM | Kompetenzmodul | Semesterbezogene Lehrplan-Einheit; hier Referenz-Raster Anl. 1.10 (KM3–KM10) |
| KM-Bezug | Abdeckungsverweis | Spalte in UE-Tabellen: `KMx` (Anl. 1.10-Referenz) + Anl.-1.9-Haken |
| NvS | Netzwerke und verteilte Systeme | Anl.-1.9-Gegenstand, 1. Semester; Haken „Basis-Webtechniken" |
| NvSdS | Netzwerksysteme und verteilte Systeme | Anl.-1.9-Gegenstand; KM3/KM4 (Architektur verteilte Systeme, SOA/Middleware) |
| Schulautonom | schulautonome Lehrplanbestimmungen | Rechtsfigur, die WMC als eigenes Fach + Stundenverschiebungen trägt (Fußnote 1 + § 3 VO) |
| Sonderformen-VO | BGBl. II Nr. 368/2022 | Lehrpläne der Berufstätigen-Formen der HTL (inkl. Vorbereitungslehrgang); konsolidierte Fassung: Gesetzesnummer 20012030 |
| Vorbereitungslehrgang | VL | 1 Semester, Einstieg nach Pflichtschule; kein WMC-Stoff (Deutsch/Englisch/Mathematik + Grundlagen) |

---

## 3. Unterrichts- & Prüfungspraxis

| Begriff | Kurzerklärung & Kontext |
|---|---|
| Abgabevideo | SS-Projekt-Jahr 1: OBS-Demo (5–7 min) mit Code-Besprechung |
| Aufgabe | Mitarbeit-Aufgabe am Lesson-Ende (studentischer Begriff, nie „Hausübung"); Abgabe per Commit im Schüler-Repo. „HÜ"/„Hausübung" nur umgangssprachlich bzw. als On-Disk-Dateiname |
| Cutoff | Nachreich-Frist für HÜ: eine Woche vor Notenschluss |
| Nachreichung | 75-%-Regel für HÜ-Nachschieben (Root-README) |
| Peer-Review | Gegenseitige Review-Runde beim WS-Jahr-1-Projekt (`PEER_REVIEW.md`) |
| PLF R1/R2 | Reservierte Slots: PLF 1 (nach UE 7), PLF 2 (Semesterende) |
| Prepared Lesson | Undatierte, vorbereitete Lektion als Master in `unterricht/<PREFIX>-<NN>-<slug>/lesson.html` (+ Tages-README-Vorlage `<PREFIX>-<NN>-<slug>.md`); Übernahme in den Kohortenordner per Hand |
| UE | Unterrichtseinheit; Konvention: `UE \| Thema \| KM-Bezug \| Inhalt/HÜ` |
| WS-/SS-Projekt | Blockübergreifendes Projekt (Website bzw. Webapp); Angaben: `PROJEKT.md`, `docs/wmc_ss_projekt_webapp.md` |
| 7-Punkte-Struktur | App-Grundgerüst: State → DOM-Refs → Node-Erzeugung → Render → Events → Bindings → Initial Render |

---

## 4. Web-Technik (Unterrichtsstoff)

| Begriff | Kurzerklärung & Kontext |
|---|---|
| Animation | `@keyframes` + `animation`: Ablauf aus mehreren Zuständen, startet von selbst und kann endlos oder alternierend (`alternate`) laufen; Gegenstück zur Transition — CSS-Animationen (SA-01) |
| `application/x-www-form-urlencoded` | Standard-`enctype` eines Formulars: Body als `schlüssel=wert`-Paare, mit `&` verbunden (Leerzeichen → `+`) — HTML-Formulare & HTTP-POST (KM8-01) |
| Attribut-Selektor | `[attr]`, `[attr="…"]` und die Operatoren `^=`, `$=`, `*=`, `~=`, `\|=`: prüft Attribute statt Klassen; `~=` verlangt ein ganzes Wort, `*=` einen Teilstring — CSS-Selektoren (KM3-04) |
| async function | Funktion, die implizit ein `Promise` zurückgibt; `await` nur darin (bzw. auf Modulebene) erlaubt — Diagnostik-Rep UE 1 (KM3/KM7, Block WS) |
| await | Operator: entpackt Fulfillment-Wert eines `Promise`s; bei Rejection wird die Exception geworfen (→ try/catch) — Diagnostik-Rep UE 1 (KM3/KM7, Block WS) |
| `auto-fit` / `auto-fill` | Werte für `repeat()` in `grid-template-columns`: `auto-fit` streicht leere Spuren (die Karten teilen sich den Platz), `auto-fill` behält sie (die Karten bleiben schmal) — CSS Grid (KM3-06) |
| Compositing-Schicht | Eigene GPU-Ebene, die ein Element beim Animieren von `transform`/`opacity` bekommt: einmal in eine Textur gerastert, kostet GPU-Speicher — CSS-Animationen (SA-01) |
| Compositor-Thread | Browser-Thread, der fertige Schichten unabhängig vom Haupt-Thread stapelt; Compositor-Eigenschaften (`transform`, `opacity`) laufen hier — CSS-Animationen (SA-01) |
| CORS | Cross-Origin Resource Sharing — Grund, warum Backend `/static` + `/api` unter einem Origin liefert (Jahr 2 WS UE 11) |
| CSP | Content Security Policy — Client-Security (Jahr 2 SS UE 8) |
| Deno | Runtime für WMC-Demos/Lektionen: führt TypeScript direkt aus (`deno run`), Typ-Prüfung via `deno check` — bewusst **nicht Node** (Node-LTS nur Jahr-2-Vite-Tooling) |
| enctype | Formular-Attribut: Kodierung des Request-Bodys; `multipart/form-data` für Datei-Uploads — HTML-Formulare & HTTP-POST (KM8-01) |
| `flex` | Kurzform für `flex-grow`/`flex-shrink`/`flex-basis`: `flex: 1` = `1 1 0%`, `flex: auto` = `1 1 auto`, `flex: none` = `0 0 auto` — Flexbox (KM3-05) |
| Flexbox | Layout-Modell für **eine** Richtung: Container mit `display: flex` legt Haupt-/Querachse fest, direkte Kinder werden Items. `justify-content` = Hauptachse, `align-items` = Querachse (Standard `stretch`), `gap` = Abstand nur zwischen Items — Flexbox (KM3-05) |
| Formular-Action | `action`/`method` am `<form>`: wohin (URL) und wie (GET in die URL / POST in den Body) gesendet wird; `name` ist der Schlüssel des Werts — HTML-Formulare & HTTP-POST (KM8-01) |
| `fr` | Bruchteil-Einheit für Grid-Spalten/-Zeilen: verteilt den Platz, der nach `gap` und festen Spalten übrig bleibt; `2fr` bekommt den doppelten Anteil von `1fr` — CSS Grid (KM3-06) |
| Grid | Layout-Modell für **zwei** Richtungen: `display: grid` am Container, `grid-template-columns`/`-rows` legen Spalten und Zeilen fest; direkte Kinder werden Items und fließen automatisch in die nächsten Zellen — CSS Grid (KM3-06) |
| Grid-Bereich | `grid-template-areas` zeichnet das Layout mit Namen (jede Zeile gleich viele Namen, jeder Bereich ein Rechteck, `.` = leere Zelle); `grid-area` ordnet ein Kind einem Bereich zu — CSS Grid (KM3-06) |
| Grid-Linie | Trennlinien des Rasters, ab 1 gezählt (n Spalten = n+1 Linien); `grid-column: 2 / 4` heißt Linie 2 bis 4, also zwei Zellen; `-1` ist die letzte Linie — CSS Grid (KM3-06) |
| Hauptachse | Achse entlang `flex-direction`: bei `row` waagrecht, bei `column` senkrecht. `flex-basis` und `justify-content` wirken auf ihr; die Querachse dreht mit (dort wirken `align-items`/`align-self`) — Flexbox (KM3-05) |
| implizite Zeile | Automatisch angelegte Rasterzeile für Kinder ohne Zeilenangabe; Höhe über `grid-auto-rows` (z. B. `minmax(8rem, auto)`) — CSS Grid (KM3-06) |
| JWT | JSON Web Token — Auth-Client-Flow (WS UE 10): Token-Ablage, 401-Handling |
| Keyframes | `@keyframes name { 0% { … } 100% { … } }`: Schlüsselbilder eines Animationsablaufs, zwischen denen der Browser interpoliert — CSS-Animationen (SA-01) |
| Kombinator | Verbindung zweier Selektoren: Leerzeichen (Nachfahre), `>` (Kind), `+` (direkter Nachbar), `~` (alle folgenden Geschwister) — CSS-Selektoren (KM3-04) |
| Live Server | VS-Code-Extension für statisches Dev-Hosting (Jahr 1); Lessons laufen lokal auch im **VS-Code-Browser** (Simple Browser/Live Preview) — immer per Server-URL, nie `file://` |
| Manifest | Web App Manifest — PWA-Kern (SS UE 2): name, icons, `display`, `theme_color` |
| Mini-Hono-Referenz | Übungs-API (Deno/Hono) in `Beispielprojekte/hono_on_deno/` — Konsum-Ziel, kein Stoff |
| `minmax()` | Unter- und Obergrenze für eine Spalte/Zeile: `minmax(180px, 1fr)` = mindestens 180 px, wächst mit dem freien Platz; Grundlage von `repeat(auto-fit, minmax(…))` — CSS Grid (KM3-06) |
| Offline-Fallback | SW-Strategie (cache-first/network-first, App-Shell, Fallback-Seite) (SS UE 3) |
| PWA | Progressive Web App — Manifest + Service Worker + HTTPS (SS UE 1–4) |
| Promise-Kette | Aufeinanderfolgende `.then()`-Aufrufe; jeder `.then()` gibt ein neues `Promise` zurück (Recap 18.9.2026, `5akif/2026-09-18__promise/`) |
| Pseudoelement | Teil, den es im HTML nicht gibt: `::before`/`::after` (brauchen `content`), `::first-letter`, `::first-line`, `::marker`, `::selection`, `::placeholder` — CSS-Selektoren (KM3-04) |
| Pseudoklasse | Zustands- oder Strukturangabe: `:hover`, `:checked`, `:nth-child(An+B)`, `:not()`, `:is()`, `:where()`, `:has()` — CSS-Selektoren (KM3-04) |
| Redirect-after-POST (303) | Antwort `303 See Other` + `Location`: nach einem POST lädt der Browser das Ziel per GET — ein Reload sendet das Formular nicht erneut — HTML-Formulare & HTTP-POST (KM8-01) |
| REST | Representational State Transfer — CRUD-Konsum (WS UE 6), RFC-7807-Fehler (SS UE 5) |
| REST Client (`*.http`) | VS-Code-Extension: sendet HTTP-Anfragen aus einer `.http`-Datei (`###`-getrennt) und zeigt Status/Header/Body — Endpunkt-Check (KM8-01) |
| RTL | React Testing Library — strukturiertes Testen nach Rollen/Queries (WS UE 12) |
| Selektor | Adresse auf ein Element (Element, Klasse, ID, `*`, Gruppe mit Komma = ODER); trifft 0 bis n Elemente — CSS-Selektoren (KM3-04) |
| Service Worker | Browser-Proxy-Script: Cache, Offline, Background-Sync, Update-Flow (SS UE 3–4) |
| SPA/MPA | Single/Multi-Page-Application — Router-Reload-Frage → SPA-Fallback (WS UE 8/11) |
| Spezifität | Rangordnung 0-0-1 (Element) < 0-1-0 (Klasse/Attribut/Pseudoklasse) < 1-0-0 (ID) < `style`-Attribut; bei Gleichstand gewinnt die spätere Regel, `!important` schlägt alles — CSS-Selektoren (KM3-04) |
| Transition | Sanfter Übergang einer Eigenschaft zwischen zwei Zuständen, ausgelöst durch Zustandswechsel (`:hover`, `:focus-visible`, `:checked`): `transition: transform .2s ease` — CSS-Animationen (SA-01) |
| TS | TypeScript — Jahr 2 durchgehend (Jahr 1 nur Intro mit Deno-Transpilation) |
| Vite | Build-Tool/Dev-Server (Node/npm) — Scaffold, Build, `import.meta.env` (WS UE 2) |
| Vitest | Test-Runner im Vite-Ökosystem (WS UE 12) |
| WebSockets | Zustands-erhaltende Echtzeitverbindung; `WebSocket`-API, Reconnect (SS UE 6) |
| `will-change` | Hinweis an den Browser, frühzeitig eine Compositing-Schicht anzulegen; sparsam einsetzen, jede Schicht kostet Speicher und Akku — CSS-Animationen (SA-01) |
