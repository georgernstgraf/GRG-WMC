# Knowledge Check – 3caif

**Datum:** 01.12.2026
**Themen:** CSS-Selektoren (Grundformen, Kombinatoren, Struktur- und Zustands-Pseudoklassen, Logik-Pseudoklassen, Attributselektoren, Pseudoelemente, Spezifität & Kaskade) und Flexbox (Container & Flex-Kinder)
**Gesamtpunkte:** 125
**Name:** _________________________________

---

## Multiple-Choice Fragen (20 × 4 Punkte = 80 Punkte)

Jede Frage hat genau 4 Aussagen. Prüfe jede Aussage einzeln: Pro Frage können mehrere Aussagen zutreffen — oder auch nur eine. Du erhältst 1 Punkt für jede Aussage, die du richtig behandelst (angekreuzt wenn zutreffend, leer gelassen wenn nicht zutreffend).

- Bei jeder Aussage steht eine leere Klammer `[ ]`. Ersetze sie durch `[x]`,
  wenn die Aussage zutrifft. Lass sie leer, wenn sie nicht zutrifft.
- Hältst du eine Aussage für mehrdeutig, schreibe `[-]` und begründe das in
  einem Satz unter der Frage.
- Pro Frage können mehrere Aussagen zutreffen. Falsch angekreuzte Aussagen
  kosten Punkte, korrekt leer gelassene bringen Punkte. Raten zahlt sich also
  nicht aus.
- Erlaubte Hilfsmittel: keine.

---

### Frage 1: Grundformen von Selektoren

Welche Aussagen zu den Grundformen von Selektoren sind richtig?

[ ] `.hinweis` trifft jedes Element, das `class="hinweis"` trägt — auch ein `<div>` — und die Klasse darf mehrfach in der Seite vergeben werden.
[ ] `#intro` trifft jedes Element, das die Klasse `intro` in seiner Klassenliste trägt.
[ ] `p` trifft nur den ersten Absatz der Seite.
[ ] `*` trifft jedes Element der Seite, unabhängig vom Tag.

---

### Frage 2: Das Komma in der Gruppe

Gegeben ist `h2, p { color: navy; }`. Welche Aussagen zur Wirkung sind richtig?

[ ] Das Komma verlangt, dass ein `h2` und ein `p` zusammen vorkommen (UND).
[ ] Das Komma heißt ODER: Die Regel gilt für jedes `h2` und für jeden `p`.
[ ] Die Regel gilt nur für ein `p`, das innerhalb einer `h2` liegt.
[ ] Der erste Eintrag vor dem Komma bestimmt, wie stark die ganze Gruppe wiegt.

---

### Frage 3: Nachfahre oder Kind

Gegeben ist:

```html
<article>
    <div>
        <p>Der gesuchte Absatz.</p>
    </div>
</article>
```

Der Absatz steckt also zwei Ebenen tief im `article`. Welche Aussagen sind richtig?

[ ] `article > p` trifft den Absatz, egal wie tief er in dem `article` steckt.
[ ] `article p` trifft den Absatz, weil der Nachfahre-Kombinator jede Tiefe akzeptiert.
[ ] `div p` trifft den Absatz, weil er irgendwo im `div` liegt.
[ ] `article ~ p` trifft den Absatz, weil der Tilden-Kombinator auch Nachfahren einschließt.

---

### Frage 4: Nachbar oder Geschwister

Gegeben ist:

```html
<ul>
    <li class="chef">Tagesgericht</li>
    <li>Salat</li>
    <li>Suppe</li>
    <li>Dessert</li>
</ul>
```

Welche Aussagen sind richtig?

[ ] `li.chef + li` trifft genau das `li` direkt nach dem Tagesgericht.
[ ] `li.chef + li` trifft alle `li`-Elemente, die nach dem Tagesgericht folgen.
[ ] `li.chef ~ li` trifft nur das `li` direkt nach dem Tagesgericht.
[ ] `li.chef + li` trifft auch den Eintrag Tagesgericht selbst.

---

### Frage 5: Punkt oder Leerzeichen

Welche Aussagen zu `.karte .marke` und `.karte.marke` sind richtig?

[ ] `.karte .marke` sucht ein Element mit der Klasse `marke`, das irgendwo IN einem Element mit der Klasse `karte` liegt.
[ ] `.karte .marke` und `.karte.marke` meinen dasselbe Element.
[ ] `.karte.marke` trifft ein einzelnes Element, das beide Klassen gleichzeitig trägt.
[ ] `.karte>.marke` ist ein anderer Selektor als `.karte > .marke`, weil die Leerzeichen fehlen.

---

### Frage 6: Mit nth-child zählen

Eine Liste hat sechs `<li>`-Einträge. Welche Einträge trifft `li:nth-child(2n)`?

[ ] Den ersten, den dritten und den fünften Eintrag.
[ ] Den ersten, den zweiten und den dritten Eintrag.
[ ] Keinen Eintrag, weil die Zählung bei 0 beginnt.
[ ] Den zweiten, den vierten und den sechsten Eintrag.

---

### Frage 7: Kinder zählen

Gegeben ist:

```html
<div>
    <h3>Angebot</h3>
    <p>Erster Absatz.</p>
    <p>Zweiter Absatz.</p>
</div>
```

Welche Aussagen sind richtig?

[ ] `p:first-child` trifft den ersten Absatz.
[ ] `p:first-of-type` trifft den ersten Absatz, weil die `h3` kein `p` ist.
[ ] `:nth-child` zählt nur die Kinder desselben Tag-Typs.
[ ] `p:nth-child(2)` trifft den ersten Absatz.

---

### Frage 8: Struktur-Pseudoklassen

Welche Aussagen zu den Struktur-Pseudoklassen sind richtig?

[ ] `:last-child` trifft das letzte Kind seines Elternelements.
[ ] `:nth-last-child(1)` zählt die Position von hinten.
[ ] `:only-child` trifft Elemente, die viele Geschwister haben.
[ ] `:empty` trifft ein Element ohne jeden Inhalt.

---

### Frage 9: Zustand mit :checked

Gegeben ist:

```html
<input type="checkbox" id="agb">
<label for="agb">AGB gelesen</label>
```

Welche Aussagen sind richtig?

[ ] `label:checked` hebt das Label hervor, sobald man auf das Label klickt.
[ ] `input:checked label` hebt das Label hervor, weil das `label` im `input` liegt.
[ ] `input:checked + label` hebt das Label direkt daneben hervor, sobald das Häkchen gesetzt ist.
[ ] `input:hover + label` hebt das Label hervor, sobald das Häkchen gesetzt ist.

---

### Frage 10: Logik-Pseudoklassen

Welche Aussagen zu `:not`, `:is`, `:where` und `:has` sind richtig?

[ ] `:not(.aktiv)` trifft genau die Elemente mit der Klasse `aktiv`.
[ ] `:is(h2, h3)` wiegt nichts und lässt sich deshalb besonders leicht überschreiben.
[ ] `:where(h2, h3)` trifft `h2` oder `h3` und trägt nichts zur Spezifität bei.
[ ] `.kasten:has(img)` trifft jeden Kasten, der ein Bild enthält.

---

### Frage 11: Attributselektoren

Welche Aussagen zu Attributselektoren sind richtig?

[ ] `a[href$=".pdf"]` trifft Links, deren Ziel auf `.pdf` endet.
[ ] `[class~="karte"]` verlangt `karte` als ganzes Wort in der Klassenliste.
[ ] `[class*="karte"]` trifft NICHT das Element `<p class="karte-gross">`.
[ ] `[href^="https"]` prüft, ob der Attributwert mit `https` endet.

---

### Frage 12: Pseudoelemente

Welche Aussagen zu Pseudoelementen sind richtig?

[ ] `.karte::before { color: red; }` erzeugt sichtbaren Inhalt vor der Karte, weil `color` gesetzt ist.
[ ] Pseudoelemente schreibt man mit zwei Doppelpunkten, Pseudoklassen mit einem.
[ ] `::first-letter` adressiert den ersten Buchstaben eines Elements.
[ ] Der erzeugte Text aus `content` steht nicht im HTML-Quelltext.

---

### Frage 13: Wer gewinnt? Spezifität

Zwei Regeln treffen denselben Absatz: `#tacho { color: orange; }` und `.tacho { color: blue; }`. Welche Aussagen sind richtig?

[ ] Orange gewinnt, weil eine ID das Gewicht 1-0-0 hat und beliebig viele Klassen schlägt.
[ ] Haben zwei Regeln exakt dasselbe Gewicht, gewinnt die später notierte Regel.
[ ] Blau gewinnt, weil die Klassenregel im Stylesheet tiefer notiert ist.
[ ] `!important` erhöht das Gewicht des Selektors und ist darum der normale Weg, Konflikte zu lösen.

---

### Frage 14: Der Flex-Container

Welche Aussagen zum Flex-Container sind richtig?

[ ] `display: flex` setzt man auf jedes Flex-Kind einzeln.
[ ] `display: flex` aktiviert einen Flex-Kontext für alle Elemente der ganzen Seite.
[ ] Der Flex-Container aktiviert einen Flex-Kontext für alle seine direkten Kinder.
[ ] Mit `display: flex` verhält sich der Container wie ein Block, mit `display: inline-flex` wie ein Inline-Element.

---

### Frage 15: flex-direction

Welche Aussagen zu `flex-direction` sind richtig?

[ ] `flex-direction: column` ordnet die Kinder nebeneinander von links nach rechts.
[ ] Welche Richtung die Hauptachse hat, entscheidet `flex-direction`.
[ ] `row-reverse` ordnet die Kinder von oben nach unten.
[ ] `row` ist nicht der Standardwert von `flex-direction`.

---

### Frage 16: flex-wrap

Welche Aussagen zu `flex-wrap` sind richtig?

[ ] Mit dem Standardwert `nowrap` bleiben alle Flex-Kinder in einer Zeile, auch wenn der Platz nicht reicht.
[ ] `flex-wrap: wrap-reverse` bricht in mehreren Zeilen von oben nach unten um.
[ ] `align-content` wirkt nur in Multi-Line-Containern, also bei `wrap` oder `wrap-reverse`.
[ ] `flex-wrap` ist eine Eigenschaft der Flex-Kinder.

---

### Frage 17: Hauptachse und Querachse

Welche Aussagen zur Ausrichtung sind richtig?

[ ] `justify-content` richtet die Flex-Kinder auf der Querachse aus.
[ ] `justify-content` richtet die Flex-Kinder auf der Hauptachse aus.
[ ] Der Standardwert von `align-items` ist `flex-start`.
[ ] Bei `flex-direction: row` richtet `align-items` vertikal aus und `justify-content` horizontal.

---

### Frage 18: Abstand mit gap

Welche Aussagen zu `gap` sind richtig?

[ ] `gap` fügt auch an den Außenkanten des Containers Abstand hinzu.
[ ] `gap` wirkt nur, wenn die Kinder zusätzlich ein `margin` haben.
[ ] `gap: 10px 20px` ist ungültig, weil `gap` nur einen Wert kennt.
[ ] `gap: 10px 20px` setzt den Zeilenabstand auf 10px und den Spaltenabstand auf 20px.

---

### Frage 19: Wachsen und schrumpfen

Welche Aussagen zu `flex-grow`, `flex-shrink` und `flex` sind richtig?

[ ] Der Standardwert von `flex-grow` ist 0 — Kinder wachsen nur, wenn man es erlaubt.
[ ] Stehen alle Kinder auf `flex-grow: 1`, wird der verbleibende Platz gleichmäßig verteilt.
[ ] `flex: 0 0 100%` bedeutet: nicht wachsen, nicht schrumpfen, Wunsch-Größe 100 %.
[ ] `flex-shrink` bestimmt, wie stark ein Kind bei Platzmangel wächst.

---

### Frage 20: Reihenfolge mit order

Welche Aussagen zu `order` sind richtig?

[ ] Ohne `order` erscheinen die Flex-Kinder in der Reihenfolge, in der sie im HTML stehen.
[ ] `order` ändert auch die Reihenfolge im HTML-Quelltext.
[ ] `order` setzt man auf den Flex-Container.
[ ] Kinder mit kleinerem `order`-Wert erscheinen früher im Flex-Container.

---

## Freitext-Fragen (3 × 15 Punkte = 45 Punkte)

Bei jeder Freitextfrage steht die Punkteverteilung dabei. Schreibe deine Antworten in die vorgesehenen Codeblöcke — Korrekturen von Code immer als korrigierte Zeile notieren.

**Was als richtig gilt:**

- Dein Selektor zählt als richtig, wenn er im oben gegebenen HTML **genau die beschriebenen Elemente trifft — nicht mehr und nicht weniger**. Eine ausführlichere Schreibweise (z. B. mit Container davor) ist nicht falsch; die kürzeste Form wird nicht verlangt.
- Bei Fehlerjagd-Fragen muss die Korrektur den **gemeinten Mechanismus reparieren** — das fehlende oder falsch platzierte Stück. Ein alternativer Weg, der nur zufällig gleich aussieht, zählt nicht als Korrektur.
- Enthält eine Teilaufgabe einen Punkt für einen bestimmten Bestandteil (z. B. „`a` als Elementteil"), ist das eine bewusste Erwartung und geht in die Punkte ein.

---

### Frage 21: Selektoren-Fehlerjagd (15 Punkte)

Eine Speisekarten-Sektion soll formatiert werden. So sieht das HTML aus:

```html
<section id="karte">
    <h2 class="titel">Speisekarte</h2>
    <p class="hinweis">Tagesmenü!</p>
    <p>Suppe des Tages.</p>
    <p>Dessert des Tages.</p>
</section>
```

Ein Schüler hat drei Regeln notiert — jede mit ihrem Ziel als Kommentar. Keine der drei Regeln erreicht ihr Ziel. Finde für jeden Fehler:

- **2 Punkte:** den Fehler gefunden und benannt (welcher Teil des Selektors ist falsch),
- **2 Punkte:** erklärt, was der Selektor stattdessen trifft bzw. warum die andere Regel gewinnt,
- **1 Punkt:** den korrigierten Selektor notiert.

```css
/* Ziel 1: Der Absatz mit der Klasse hinweis soll ROT werden. (5 P) */
section.hinweis {
    color: red;
}

/* Ziel 2: Nur der Hinweis-Absatz „Tagesmenü!" — der ERSTE Absatz direkt
   nach der Überschrift — soll fett werden. Die beiden anderen Absätze
   nicht. (5 P) */
h2.titel ~ p {
    font-weight: bold;
}

/* Ziel 3: Selbst wenn Ziel 1 korrekt gelöst wäre, erschiene der
   hinweis-Absatz GRAU statt rot. Erkläre, welche Regel gewinnt und
   warum, und schreibe deine korrigierte Regel aus Ziel 1 so um, dass
   sie trotzdem gewinnt — ohne !important. Deine Korrektur muss zu
   deiner Fehler-1-Antwort passen. (5 P) */
#karte p {
    color: gray;
}
```

**Antwort — Fehler 1:**

```
// gefunden & benannt:


// erklärt:


// korrigiert:

```

**Antwort — Fehler 2:**

```
// gefunden & benannt:


// erklärt:


// korrigiert:

```

**Antwort — Fehler 3:**

```
// gefunden & benannt:


// erklärt:


// korrigiert:

```

---

### Frage 22: Flexbox-Fehlerjagd (15 Punkte)

Drei Kurskarten sollen nebeneinander stehen. So sieht das HTML aus:

```html
<div class="karten">
    <article class="karte">Montag</article>
    <article class="karte">Mittwoch</article>
    <article class="karte">Freitag</article>
</div>
```

Ein Schüler hat dieses Stylesheet notiert — wieder steht das Ziel als Kommentar über dem Code. Es treten drei Fehler auf, jeder in einem der drei Ziele. Finde für jeden Fehler:

- **2 Punkte:** den Fehler gefunden und benannt,
- **2 Punkte:** erklärt, warum der Code das Ziel nicht erreicht (Achse, Standardwert oder Ebene nennen),
- **1 Punkt:** die korrigierte Zeile notiert.

```css
/* Ziel 1: Die drei Karten sollen sich den Platz im Container teilen. (5 P) */
.karten {
    display: flex;
    flex-grow: 1;
}

/* Ziel 2: Die Kartenreihe soll horizontal zentriert sein. (5 P) */
.karten {
    align-items: center;
}

/* Ziel 3: Auf schmalen Bildschirmen soll jede Karte auf eine eigene
   Zeile umbrechen — jede Karte volle Breite. (5 P) */
.karte {
    flex-basis: 100%;
}
```

**Antwort — Fehler 1:**

```
// gefunden & benannt:


// erklärt:


// korrigiert:

```

**Antwort — Fehler 2:**

```
// gefunden & benannt:


// erklärt:


// korrigiert:

```

**Antwort — Fehler 3:**

```
// gefunden & benannt:


// erklärt:


// korrigiert:

```

---

### Frage 23: Adressen für die Speisekarte schreiben (15 Punkte)

Auf der Seite einer Speisekarte sollen vier Stile ergänzt werden. Gegeben ist dieses HTML:

```html
<nav class="menu">
    <a href="index.html">Start</a>
    <a href="karte.pdf">Karte als PDF</a>
</nav>
<main>
    <section class="gericht">
        <h2 class="name">Gulasch</h2>
        <p>Zartes Rindsgulasch mit Knödel.</p>
        <p class="preis">12,50</p>
    </section>
    <section class="gericht">
        <h2 class="name">Salat</h2>
        <p>Gemischter Salat mit Kürbiskernöl.</p>
        <p class="preis">7,90</p>
    </section>
</main>
```

Schreibe zu jeder Teilaufgabe den passenden Selektor (mit Regelkopf) und eine einzeilige Begründung.

1. **(4 Punkte)** Alle Links, deren Ziel auf `.pdf` endet, sollen blau werden — alle anderen Links nicht. Nutze einen Attributselektor (2 P Selektor vollständig, 1 P `a` als Elementteil, 1 P Begründung, warum dein Zeichen das Ende prüft).
2. **(4 Punkte)** Alle `h2`-Überschriften und alle Absätze sollen dieselbe Schriftfarbe bekommen — in nur EINER Regel mit EINEM Selektor (2 P ein gültiger Gruppenselektor, 1 P alle `h2` und alle `p` erfasst, 1 P Begründung).
3. **(4 Punkte)** Sobald der Mauszeiger über einem Gerichtsnamen (`h2` mit Klasse `name`) steht, soll er orange werden (1 P die richtige Pseudoklasse, 2 P korrekt mit dem Element kombiniert, 1 P Begründung, wann der Zustand gilt).
4. **(3 Punkte)** Vor jedem Preis-Absatz soll das Zeichen `€` erscheinen — ohne dass du es ins HTML schreibst (1 P das richtige Pseudoelement, 1 P die nötige Eigenschaft dafür, 1 P Begründung, wo der erzeugte Text steht).

**Antwort — Teilaufgabe 1:**

```css
// Selektor und Begründung:

```

**Antwort — Teilaufgabe 2:**

```css
// Selektor und Begründung:

```

**Antwort — Teilaufgabe 3:**

```css
// Selektor und Begründung:

```

**Antwort — Teilaufgabe 4:**

```css
// Selektor und Begründung:

```

---

**Gesamtpunkte: 125**

---

*Gutes Gelingen!*
