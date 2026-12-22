# WS-Projekt: Persönliche Website

**Für:** 3aaif und 3caif  
**Abgabe:** **2027-01-23 00:00** (Freitag Nacht)  
**Abgabeform:** Link zum Repository per Mail an <grafg@spengergasse.at>  
**Peer-Review:** mit [`PEER_REVIEW.md`](./PEER_REVIEW.md) in der folgenden Unterrichtsstunde

---

## Worum geht es?

Du baust eine **persönliche Website** – zum Beispiel „Über mich“, einen
Lebenslauf/CV oder ein Portfolio mit deinen Interessen und Projekten. Die Website
ist deine Visitenkarte: Sie erzählt etwas über dich und zeigt gleichzeitig, dass
du HTML und CSS aus dem WS-Unterricht sicher einsetzen kannst.

Die Seite ist **keine neue Aufgabe neben dem Unterricht**, sondern die
Zusammenführung von allem, was wir im WS gemacht haben: semantisches HTML,
Box-Model, Selektoren, Flexbox, Grid, Positionierung, Formulare (3caif) und
CSS-Animationen.

**Technische Vorgaben:**

- nur **HTML und CSS** – **kein JavaScript**
- **kein Framework und kein CDN** (kein Bootstrap, Tailwind, Pico, Google Fonts …)
- ein externes Stylesheet `style.css`, eingebunden per `<link>`
- die Website läuft über den **Live Server** (nicht per Doppelklick auf `file://`)
- **2 bis 5 Seiten** (mindestens `index.html` plus eine Unterseite), gegenseitig
  über die Navigation verlinkt

---

## Pflichtinhalte

### 1. Git & Projektorganisation

- eigenes Repository (bzw. ein eigener Projektordner im bestehenden `WMC`-Repo)
- **mindestens 8 aussagekräftige Commits** über mehrere Tage verteilt – keine
  „big bang“-Abgabe am letzten Tag
- kurze `README.md` im Projektordner: Thema der Website, Aufbau der Seiten, Link
  zur Live-Version (falls veröffentlicht)
- Dateinamen klein und sprechend (`index.html`, `lebenslauf.html`, `style.css`,
  `bilder/profil.jpg`)

### 2. HTML-Grundlagen

- vollständiges Grundgerüst: `<!DOCTYPE html>`, `lang="de"`, `charset`, `viewport`,
  sinnvoller `<title>`
- semantische Struktur: `header`, `nav`, `main`, `article`, `aside`, `section`,
  `footer`
- Überschriftenhierarchie ohne Sprünge (`h1` → `h2` → `h3`)
- mindestens eine Liste (`ul`/`ol`), mehrere Links, ein Bild mit **aussagekräftigem
  `alt`-Text**
- mindestens ein Sonderzeichen als Entity (z. B. `&copy;`, `&amp;`, `&nbsp;`)
- keine Layout-Tabellen, keine veralteten Tags (`<font>`, `<center>` …)

### 3. CSS-Basics & Box-Model

- externes Stylesheet `style.css`
- `box-sizing: border-box` für alle Elemente (`* { box-sizing: border-box; }`)
- Farben mit HEX **und** `rgb()`/`rgba()` (z. B. halbtransparenter Hintergrund)
- Einheiten sinnvoll einsetzen: `rem` für Schrift/Abstände, `%` für Breiten,
  `vh`/`vw` wo es passt – keine unnötigen Pixel-Festlegungen
- mindestens eine CSS Custom Property (`--farbe: …;`) für eine wiederkehrende Farbe
- sichtbares Box-Model: `padding`, `margin`, `border`, `border-radius`
- **keine Inline-Styles** (`style="…"`) im HTML

### 4. Selektoren, Spezifität & Kaskade

Setze mindestens **je eines** dieser Selektoren-Mittel bewusst ein:

- Klassen- und Typselektoren
- mindestens zwei Kombinatoren (z. B. Nachfahren `nav a`, Kind `ul > li`, Nachbar
  `h2 + p`)
- mindestens eine Struktur-Pseudoklasse (z. B. `:first-child`, `:nth-child()`)
- mindestens eine Zustands-Pseudoklasse (`:hover`, `:focus`, `:focus-visible`)
- mindestens einen Attributselektor (z. B. `a[href^="https"]`)
- mindestens ein Pseudoelement (`::before` oder `::after`)
- mindestens eine Regel, bei der du **Spezifität/Kaskade** absichtlich nutzt –
  kommentiere im CSS kurz, warum welche Regel gewinnt
- **kein `!important`** (außer mit Kommentar begründet)

### 5. Flexbox

- die **Navigation** als Flex-Leiste (z. B. `display: flex`, `gap`,
  `justify-content`, `align-items`)
- eine **Karten- oder Teaser-Leiste** mit mindestens drei Elementen, die umbrechen
  kann (`flex-wrap: wrap` oder `flex: 1 1 …`)
- sichtbarer Einsatz von `flex-grow`/`flex-shrink`/`flex-basis` (oder der
  `flex`-Kurzform)

### 6. CSS Grid

- das **Seitenlayout** mit `display: grid` aufbauen – mindestens:
  - ein Raster mit zwei Spalten bzw. `grid-template-areas` für Kopf, Inhalt,
    Sidebar und Fuß
  - ein Bereich mit `repeat(auto-fit, minmax(…))` **oder** einer Media Query, die
    das Raster auf schmalen Bildschirmen einspaltig macht
- `gap` für Abstände zwischen Rasterzellen nutzen

### 7. Responsive Design

- **mobile-first**: das Basis-CSS funktioniert auf schmalen Bildschirmen; breitere
  Layouts kommen über `@media (min-width: …)`
- getestet bei ca. **375 px** (Handy), **768 px** (Tablet) und **1100 px**
  (Desktop) – kein horizontales Scrollen
- Bilder passen sich an (`max-width: 100%`, `height: auto`)

### 8. CSS-Animationen (aus der Weihnachtsstunde)

- mindestens **eine `@keyframes`-Animation** mit `animation` (z. B. ein sanft
  schwebendes Element, ein pulsierender Punkt oder ein Lade-Stern)
- mindestens **eine `transition`** auf einer Hover-/Focus-Änderung (z. B. Button
  oder Link, der sich leicht vergrößert oder die Farbe wechselt)
- animiere nur **`transform` und `opacity`** – keine `width`, `height`, `top` oder
  `left`
- **Barrierefreiheit:** mit
  `@media (prefers-reduced-motion: reduce) { … }` werden die Animationen
  abgeschaltet bzw. auf ein Minimum reduziert

### 9. Klassenspezifische Pflicht

**3caif: HTML-Formular**

- ein funktionierendes Kontaktformular auf einer eigenen oder integrierten Seite
- `action="mailto:…"`, `method="post"`, `enctype="text/plain"`, Betreff im
  `mailto`-Link
- korrekt verknüpfte `<label for="…">`-Felder, sinnvolle `type`-Werte
  (`text`, `email`, `tel`, …)
- mindestens ein Pflichtfeld (`required`) oder Muster (`pattern`) als Bonus

**3aaif: CSS Position**

- mindestens ein `position: sticky`-Element (z. B. Kopfleiste oder
  Seiten-Navigation)
- mindestens ein `position: absolute`-Element in einem `position: relative`-
  Container (z. B. ein Badge auf einem Bild)
- `z-index` nur dort einsetzen, wo es für das Übereinanderlegen nötig ist –
  mit kurzem Kommentar

### 10. Qualität & Validierung

- **W3C HTML-Validator:** 0 Errors auf jeder Seite
- **W3C CSS-Validator:** 0 Errors
- CSS sinnvoll gegliedert: Variablen oben, dann Layout, Komponenten, Zustände,
  Animationen, Media Queries – mit knappen Kommentaren
- keine kaputten Links oder Bilder
- HTML mit 4 Leerzeichen eingerückt, CSS mit sprechenden Klassennamen
  (`karte`, `nav-leiste`, `profil-bild`)

---

## Bewertungsraster (100 Punkte)

| Bereich | Punkte | Was zählt |
|---|---:|---|
| Inhalt & Struktur | 20 | Thema erkennbar, 2–5 Seiten, semantisches HTML, Navigation, Bild mit `alt`, Entity |
| CSS-Basics & Box-Model | 15 | externes Stylesheet, `box-sizing`, Einheiten, Farben/`rgba()`, Custom Property, keine Inline-Styles |
| Selektoren & Kaskade | 10 | Kombinatoren, Pseudo-Klassen/-Elemente, Attributselektor, bewusste Spezifität |
| Flexbox & Grid | 20 | Navigation als Flex-Leiste, Karten-Leiste, Grid-Layout, `gap`, `auto-fit`/Media Query |
| Klassenspezifische Pflicht | 10 | Formular (3caif) bzw. Positionierung (3aaif) |
| Responsive & Animationen | 15 | mobile-first, 3 Breiten getestet, `@keyframes`, `transition`, nur `transform`/`opacity`, `prefers-reduced-motion` |
| Validierung & Code-Qualität | 5 | W3C 0 Errors, saubere Gliederung, sprechende Namen, keine toten Regeln |
| Git & README | 5 | ≥ 8 sinnvolle Commits über mehrere Tage, aussagekräftige Nachrichten, README |

**Abzüge:** fehlende Pflichtinhalte kosten die Punkte des jeweiligen Bereichs;
JavaScript, Framework/CDN oder Inline-Styles führen dazu, dass der betroffene
Bereich nicht gewertet wird.

---

## Ablauf & Termine

1. **Bis 2026-12-22:** Thema und Seitenplan grob skizzieren (3–4 Stichpunkte
   reichen) – noch keine Abgabe nötig.
2. **Ab Weihnachten bis 2027-01-22:** regelmäßig bauen und committen. Jede
   Woche mindestens ein sinnvoller Commit.
3. **2027-01-23 00:00:** Abgabe – Repository-Link per Mail an
   <grafg@spengergasse.at> mit Betreff `WS-Projekt <Klasse> <Name>`.
4. **Folgende Unterrichtsstunde:** **Peer-Review** mit
   [`PEER_REVIEW.md`](./PEER_REVIEW.md) – du gibst deine Website einem anderen
   Team zum Testen und bekommst Feedback.

**Nachreichung:** bis zu einer Woche nach der Deadline möglich, zählt 75 %.
Danach nur mehr nach Absprache.

---

## Checkliste vor der Abgabe

- [ ] 2–5 Seiten, alle über die Navigation erreichbar
- [ ] externes `style.css`, kein Inline-Style, kein JavaScript, kein Framework/CDN
- [ ] `box-sizing: border-box`, `rem`/`%`/`vh` eingesetzt, `rgba()` verwendet
- [ ] mindestens je ein Kombinator, Pseudo-Klasse, Pseudo-Element, Attributselektor
- [ ] Navigation mit Flexbox, Karten-Leiste mit Flexbox, Seitenlayout mit Grid
- [ ] mindestens eine `@keyframes`-Animation, eine `transition`,
      `transform`/`opacity`, `prefers-reduced-motion`
- [ ] 3caif: Formular mit Labels, `mailto`, Betreff · 3aaif: `sticky` + `absolute`
- [ ] responsive bei 375 px / 768 px / 1100 px ohne horizontales Scrollen
- [ ] W3C HTML- und CSS-Validator: 0 Errors
- [ ] mindestens 8 Commits über mehrere Tage, README vorhanden
- [ ] Repository-Link fristgerecht gemailt

---

## Tipps & typische Fehler

- **Nicht alles auf einmal:** Baue erst das HTML-Gerüst, dann das Grid-Layout,
  dann die Komponenten, dann Farbschema und Typografie, erst zum Schluss
  Animationen.
- **`overflow`-Falle:** Ein `100vw`-Element in einem Grid kann horizontales
  Scrollen erzeugen – prüfe bei 375 px mit den DevTools.
- **Animation sparsam:** Lieber zwei gut platzierte Animationen als ein
  flackerndes Fest. `animation: … infinite` nur für dezente Bewegungen.
- **`prefers-reduced-motion` nicht vergessen:** Wer im Betriebssystem
  „Bewegung reduzieren“ eingestellt hat, soll keine Animationen sehen.
- **Validator:** Prüfe HTML und CSS erst am Schluss, aber **vor** der Abgabe –
  ein einzelnes fehlendes `</div>` kann das ganze Layout zerschießen.
- **Kein Kopieren aus dem Internet ohne Verständnis:** Übernimm nur Code, den
  du erklären kannst – im Peer-Review und in der nächsten Stunde fragt dein
  Gegenüber nach.
