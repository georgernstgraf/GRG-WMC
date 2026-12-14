# Solutions – Knowledge Check 3caif (01.12.2026)

Lehrerversion. Zu `knowledge_3caif_2026-12-01.md`.
Wertung je MC-Frage: 4 Aussagen × je 1 P (richtig behandelt = angekreuzt bei wahr, leer bei falsch). Falsch angekreuzt kostet den Punkt der Aussage.

---

## Multiple-Choice — Lösungen

### Frage 1: Grundformen von Selektoren

Richtig: ☑ ☐ ☐ ☑

1. ☑ – Klassen-Selektor: trifft jedes Element mit class="hinweis", Klasse mehrfach erlaubt — auch ein `<div>`.
2. ☐ – `#intro` ist der ID-Selektor; er trifft das Element mit id="intro", nicht Klassen.
3. ☐ – Der Element-Selektor `p` trifft alle Absätze der Seite, nicht nur den ersten.
4. ☑ – Der Universal-Selektor `*` trifft jedes Element.

### Frage 2: Das Komma in der Gruppe

Richtig: ☐ ☑ ☐ ☐

1. ☐ – Das Komma ist ein ODER, kein UND; beide Elemente müssen nicht zusammen vorkommen.
2. ☑ – Die Gruppe gilt für jedes `h2` und jeden `p` — jedes Element, das einen der Einträge erfüllt.
3. ☐ – Ein `p` innerhalb der `h2` wäre `h2 p` (Nachfahre), nicht `h2, p`.
4. ☐ – Die Gruppe hat keine eigene Summen-Spezifität; jeder Eintrag zählt für sich, Reihenfolge egal.

### Frage 3: Nachfahre oder Kind

Richtig: ☐ ☑ ☑ ☐

1. ☐ – `>` verlangt direkte Kindschaft; hier liegt das `div` dazwischen, der Absatz ist kein direktes Kind des `article`.
2. ☑ – Das Leerzeichen (Nachfahre) akzeptiert jede Tiefe.
3. ☑ – Der Absatz liegt irgendwo im `div` — Nachfahre reicht.
4. ☐ – `~` nimmt nur nachfolgende Geschwister derselben Ebene, keine Nachfahren.

### Frage 4: Nachbar oder Geschwister

Richtig: ☑ ☐ ☐ ☐

1. ☑ – `+` nimmt genau den einen direkten Nachbarn: das `li` „Salat".
2. ☐ – Alle nachfolgenden Geschwister trifft `li.chef ~ li`, nicht `+`.
3. ☐ – Umgekehrt: `~` trifft alle folgenden Geschwister (Salat, Suppe, Dessert).
4. ☐ – Der chef-Eintrag selbst ist nicht Geschwister von sich selbst.

### Frage 5: Punkt oder Leerzeichen

Richtig: ☑ ☐ ☑ ☐

1. ☑ – Leerzeichen = Nachfahre: `.marke` irgendwo in `.karte`.
2. ☐ – Mit Leerzeichen sucht man ein Element IN einem anderen; ohne Leerzeichen verlangt man beide Klassen am selben Element.
3. ☑ – `.karte.marke` = ein Element, das beide Klassen gleichzeitig trägt.
4. ☐ – Mit oder ohne Leerzeichen um `>` bleibt der Kombinator derselbe.

### Frage 6: Mit nth-child zählen

Richtig: ☐ ☐ ☐ ☑

1. ☐ – Das wäre `2n+1` (ungerade Positionen).
2. ☐ – `-n+3` träfe 1–3; `2n` nicht.
3. ☐ – Die Zählung beginnt bei 1, eine Position 0 gibt es nicht.
4. ☑ – `2n` ergibt 2, 4, 6 … also die geraden Positionen.

### Frage 7: Kinder zählen

Richtig: ☐ ☑ ☐ ☑

1. ☐ – `p:first-child` prüft die Position unter ALLEN Kindern; das erste Kind ist die `h3`, also trifft der Selektor nichts.
2. ☑ – `of-type` zählt nur unter Geschwistern desselben Tags; die `h3` stört nicht.
3. ☐ – `:nth-child` zählt alle Kinder, nicht nur die des eigenen Tags.
4. ☑ – Der erste `p` ist das zweite Kind des `div` (nach der `h3`).

### Frage 8: Struktur-Pseudoklassen

Richtig: ☑ ☑ ☐ ☑

1. ☑ – `:last-child` meint das letzte Kind seines Elternelements.
2. ☑ – `:nth-last-child(n)` zählt die Position von hinten.
3. ☐ – Umgekehrt: `:only-child` verlangt, dass es KEINE Geschwister gibt.
4. ☑ – `:empty` trifft ein Element ohne jeden Inhalt.

### Frage 9: Zustand mit :checked

Richtig: ☐ ☐ ☑ ☐

1. ☐ – Den Zustand hat das `input`, nicht das `label`; das Label wird nicht „angehakt".
2. ☐ – Das `label` liegt nicht im `input`; das Leerzeichen verlangt einen Nachfahren im input — das gibt es nicht.
3. ☑ – Der Klassiker: `input:checked + label` — Zustand am Input, direkter Nachbar label.
4. ☐ – `:hover` reagiert auf den Mauszeiger, nicht auf den Haken-Zustand.

### Frage 10: Logik-Pseudoklassen

Richtig: ☐ ☐ ☑ ☑

1. ☐ – `:not(.aktiv)` SCHLIESST die Elemente mit dieser Klasse aus.
2. ☐ – Das ist `:where()`; `:is()` zählt mit dem Gewicht des schwersten Teils.
3. ☑ – `:where()` trifft h2 oder h3 und trägt Spezifität 0 bei — leicht überschreibbar.
4. ☑ – `:has(img)` prüft die Kinder und formatiert das Elternelement.

### Frage 11: Attributselektoren

Richtig: ☑ ☑ ☐ ☐

1. ☑ – `$=` prüft das Ende des Attributwerts.
2. ☑ – `~=` verlangt `karte` als ganzes Wort in der (Leerzeichen-getrennten) Klassenliste.
3. ☐ – `*=` begnügt sich mit einem Teilstück — `karte-gross` enthält `karte`, wird also getroffen.
4. ☐ – `^=` prüft den ANFANG des Werts, nicht das Ende.

### Frage 12: Pseudoelemente

Richtig: ☐ ☑ ☑ ☑

1. ☐ – Ohne `content` existiert das Pseudoelement nicht — es erscheint nichts, egal welche Farbe gesetzt ist.
2. ☑ – Zwei Doppelpunkte = Pseudoelement, einer = Pseudoklasse.
3. ☑ – `::first-letter` adressiert den ersten Buchstaben.
4. ☑ – Der erzeugte Text steht nur in der Darstellung, nicht im HTML-Quelltext.

### Frage 13: Wer gewinnt? Spezifität

Richtig: ☑ ☑ ☐ ☐

1. ☑ – ID 1-0-0 schlägt Klasse 0-1-0; die drei Zahlen werden von links nach rechts verglichen.
2. ☑ – Bei exakt gleichem Gewicht gewinnt die später notierte Regel.
3. ☐ – Bei ungleichem Gewicht zählt die Rangordnung, nicht die Position im Stylesheet.
4. ☐ – `!important` hebelt die Rangordnung aus, ohne das Gewicht zu ändern; danach hilft nur noch mehr `!important` — im Kurs: erst gar nicht anfangen.

### Frage 14: Der Flex-Container

Richtig: ☐ ☐ ☑ ☑

1. ☐ – `display: flex` setzt man auf den CONTAINER, nicht auf die Kinder.
2. ☐ – Der Flex-Kontext gilt für die direkten Kinder des Containers, nicht für die ganze Seite.
3. ☑ – Genau so: Container aktiviert Flex-Kontext für alle direkten Kinder.
4. ☑ – `flex` = Block-Container, `inline-flex` = Inline-Container.

### Frage 15: flex-direction

Richtig: ☐ ☑ ☐ ☐

1. ☐ – `column` ordnet von oben nach unten (vertikal); nebeneinander wäre `row`.
2. ☑ – Die MAIN-AXIS hängt an `flex-direction`, nicht an der Bildschirmbreite.
3. ☐ – `row-reverse` ordnet von rechts nach links; oben nach unten wäre `column`.
4. ☐ – `row` ist der Standardwert.

### Frage 16: flex-wrap

Richtig: ☑ ☐ ☑ ☐

1. ☑ – `nowrap` (Standard): alle Kinder in einer Zeile, möglicher overflow.
2. ☐ – `wrap-reverse` bricht von UNTEN nach OBEN um; von oben nach unten wäre `wrap`.
3. ☑ – `align-content` richtet Zeilen in Multi-Line-Containern aus — nur bei `wrap`/`wrap-reverse`, nicht bei `nowrap`.
4. ☐ – `flex-wrap` gehört auf den Container.

### Frage 17: Hauptachse und Querachse

Richtig: ☐ ☑ ☐ ☑

1. ☐ – `justify-content` wirkt auf der MAIN-AXIS.
2. ☑ – `justify-content` = Ausrichtung auf der Hauptachse.
3. ☐ – Standard von `align-items` ist `stretch`.
4. ☑ – Bei `row` ist die Querachse vertikal (`align-items`) und die Hauptachse horizontal (`justify-content`).

### Frage 18: Abstand mit gap

Richtig: ☐ ☐ ☐ ☑

1. ☐ – `gap` gilt nur ZWISCHEN den Elementen, nicht an den Außenkanten.
2. ☐ – `gap` braucht kein `margin` der Kinder.
3. ☐ – Zwei Werte sind gültig: Zeilenabstand Spaltenabstand.
4. ☑ – `gap: 10px 20px` = row-gap 10px, column-gap 20px.

### Frage 19: Wachsen und schrumpfen

Richtig: ☑ ☑ ☑ ☐

1. ☑ – `flex-grow` default 0: wächst nur auf Anweisung.
2. ☑ – Alle Kinder auf `flex-grow: 1` → verbleibender Platz gleichmäßig verteilt; Wert 2 = doppelt so viel.
3. ☑ – Drei-Wert-Kurzform: grow 0 (nicht wachsen), shrink 0 (nicht schrumpfen), basis 100 % (Wunsch-Größe).
4. ☐ – `flex-shrink` regelt das SCHRUMPFEN bei Platzmangel (default 1), nicht das Wachsen.

### Frage 20: Reihenfolge mit order

Richtig: ☑ ☐ ☐ ☑

1. ☑ – Ohne `order` gilt die DOM-Reihenfolge (Reihenfolge im HTML).
2. ☐ – `order` ändert nur die Darstellung im Flex-Container, nicht den Quelltext.
3. ☐ – `order` ist eine Kinder-Eigenschaft, nicht für den Container.
4. ☑ – Kleinerer `order`-Wert = früher im Flex-Container.

---

## Freitext — Musterlösungen

**Bewertungsmaßstab (wie in der Angabe):** Ein Selektor zählt als richtig, wenn er im gegebenen HTML **genau die beschriebene Zielmenge trifft — nicht mehr, nicht weniger**. Ausführlichere Schreibweisen (Container davor, Element- statt Klassen-Teil) sind gleichwertig vollwertig. Bei Korrekturzeilen muss der **gemeinte Mechanismus** repariert werden; ein alternativer Weg mit zufällig gleichem Aussehen zählt nicht als Korrektur. Enthält die Teilaufgabe einen Punkt für einen bestimmten Bestandteil, geht dessen Fehlen nur bei diesem Punkt ab.

### Frage 21: Selektoren-Fehlerjagd (15 Punkte)

**Fehler 1 (5 P) — Ziel 1: der hinweis-Absatz soll rot werden.**

- Gefunden/benannt (2 P): `section.hinweis` — der PUNKT verbindet ohne Leerzeichen. So verlangt der Selektor EIN Element, das gleichzeitig `<section>` ist und die Klasse `hinweis` trägt.
- Erklärt (2 P): Der Selektor trifft nichts: die `<section>` hat nur die id `karte`, den Absätzen fehlt die Klasse. Der hinweis-Absatz bekommt kein Rot. Gewollt war ein Nachfahre: die Klasse `hinweis` irgendwo IN der section.
- Korrigiert (1 P):

```css
section .hinweis {
    color: red;
}
```

(auch richtig: `.hinweis` allein)

**Fehler 2 (5 P) — Ziel 2: nur der erste Absatz nach der Überschrift soll fett werden.**

- Gefunden/benannt (2 P): `h2.titel ~ p` — die TILDE `~` statt `+`.
- Erklärt (2 P): `~` nimmt alle nachfolgenden Geschwister — hier **alle drei** Absätze: „Tagesmenü!", „Suppe des Tages." und „Dessert des Tages." (auch der hinweis-Absatz ist ein `p`-Geschwister). Nur den einen direkten Nachbarn nimmt `+` — das ist genau der Hinweis-Absatz „Tagesmenü!".
- Korrigiert (1 P):

```css
h2.titel + p {
    font-weight: bold;
}
```

(auch richtig: `h2 + p` oder — stabiler gegen spätere Umstellung — `p:first-of-type`)

**Fehler 3 (5 P) — Ziel 3: der hinweis-Absatz erscheint trotzdem grau.**

- Gefunden/benannt (2 P): Die graue Regel `#karte p` enthält eine ID — ID-Regeln schlagen Klassen-Regeln.
- Erklärt (2 P): `#karte p` hat eine ID im Selektor (Gewicht 1-0-0 in der ersten Stelle); eine ID schlägt beliebig viele Klassen. Die (korrigierte) rote Regel `section .hinweis` wiegt nur 0-1-1 — von links nach rechts verglichen verliert sie. Die Reihenfolge im Stylesheet hilft nicht, weil die Gewichte ungleich sind.
- Korrigiert (1 P): der roten Regel ebenfalls eine ID geben, damit sie mithält — die Klasse entscheidet dann die zweite Stelle:

```css
#karte .hinweis {
    color: red;
}
```

(auch richtig: die graue ID-Regel streichen bzw. durch eine Klassenregel ersetzen, die die rote nicht verdrängt — `!important` ist ausdrücklich NICHT nötig)

**Wertungs-Skizze:** 3 Fehler × (2 P finden + 2 P erklären + 1 P korrigieren) = **15 P**.

**Zulässige Varianten (Korrekturzeilen, 1 P je Fehler):**

- **Fehler 1** — treffer-genau, weil nur der hinweis-Absatz rot wird: `section .hinweis`, `.hinweis`, `p.hinweis`, `section p.hinweis`, `#karte .hinweis`, `section#karte .hinweis`. Nicht zählt z. B. `section.hinweis` (trifft nichts) oder `p` (trifft alle drei Absätze).
- **Fehler 2** — treffer-genau, weil nur „Tagesmenü!" fett wird: `h2.titel + p`, `h2 + p`, `h2.titel + p.hinweis`, `p:first-of-type`, `p:nth-of-type(1)`, `p:nth-child(2)` (hier gleichwertig, da die `h2` das erste Kind ist). Nicht zählt z. B. `h2.titel ~ p` (alle drei) oder `p` (alle drei).
- **Fehler 3** — die Korrektur muss zur Fehler-1-Antwort passen und die graue Regel schlagen:
  - Rote Regel mit ID ausstatten: `#karte .hinweis`, `#karte p.hinweis`, `section#karte .hinweis` — Gewicht 1-1-x schlägt `#karte p` (1-0-1) in der Klassen-Stelle.
  - Hat die Fehler-1-Korrektur bereits eine ID (`#karte .hinweis` etc.), gewinnt sie schon — dann zählt die Fehler-3-Erklärung, wenn das Gewichtsverhältnis korrekt dargelegt ist.
  - Auch richtig: die graue ID-Regel streichen oder auf ein geringeres Gewicht absenken (z. B. `section p`, 0-0-2, verliert gegen die rote Klassenregel).
  - Nicht zählt: `!important` (ausdrücklich ausgeschlossen) oder eine Begründung „später notiert gewinnt" ohne Gewichtsvergleich.

---

### Frage 22: Flexbox-Fehlerjagd (15 Punkte)

**Fehler 1 (5 P) — Ziel 1: Karten sollen sich den Platz teilen.**

- Gefunden/benannt (2 P): `flex-grow: 1` steht im CONTAINER (`.karten`) statt an den Kindern (`.karte`).
- Erklärt (2 P): `flex-grow` ist eine Eigenschaft der Flex-KINDER; auf dem Container wirkt sie nicht, es wächst nichts. Nur `display: flex` macht `.karten` zum Flex-Container — die Verteilung selbst bestimmen die Kinder.
- Korrigiert (1 P):

```css
.karte {
    flex-grow: 1;
}
```

**Fehler 2 (5 P) — Ziel 2: Kartenreihe horizontal zentriert.**

- Gefunden/benannt (2 P): `align-items` ist die falsche Eigenschaft für die Horizontale — es müsste `justify-content` sein.
- Erklärt (2 P): Bei `flex-direction: row` ist die Hauptachse horizontal und die Querachse vertikal. `justify-content` richtet auf der Hauptachse (horizontal) aus, `align-items` auf der Querachse (vertikal) — der Code zentriert also in der Höhe, nicht in der Breite.
- Korrigiert (1 P):

```css
.karten {
    justify-content: center;
}
```

**Fehler 3 (5 P) — Ziel 3: auf schmalen Bildschirmen umbrechen, jede Karte volle Breite.**

- Gefunden/benannt (2 P): `flex-basis: 100%` fehlt der Umbrech-Modus — es fehlt `flex-wrap: wrap`.
- Erklärt (2 P): Der Standard ist `flex-wrap: nowrap`: ALLE Kinder bleiben in einer Zeile, auch wenn der Platz nicht reicht (möglicher overflow). Die Kinder mit `flex-basis: 100%` werden in der einen Zeile zusammengedrückt, statt auf mehrere Zeilen zu umbrechen.
- Korrigiert (1 P):

```css
.karten {
    flex-wrap: wrap;
}
```

**Wertungs-Skizze:** 3 Fehler × (2 P finden + 2 P erklären + 1 P korrigieren) = **15 P**.

**Zulässige Varianten (Korrekturzeilen, 1 P je Fehler):**

- **Fehler 1** — derselbe Mechanismus (Wachsen der Kinder): `.karte { flex-grow: 1; }`, `.karte { flex: 1; }`, `.karte { flex: 1 1 0; }` sind gleichwertig. Nicht zählt: `flex-grow` erneut auf `.karten` oder eine Breiten-Lösung wie `width: 33%` (anderer Mechanismus).
- **Fehler 2** — Ausrichtung auf der Hauptachse: `.karten { justify-content: center; }`. Nicht zählt: `margin: auto` an den Kindern (anderer Mechanismus).
- **Fehler 3** — Umbrech-Modus: `.karten { flex-wrap: wrap; }`. **Nicht zählt: `flex-direction: column`** — es bricht nicht um, sondern dreht die Hauptachse; das Ziel „umbrechen" ist darüber nicht erreicht. Ebenso nicht zählt: `flex-basis` erneut setzen (bestand schon).

---

### Frage 23: Adressen für die Speisekarte schreiben (15 Punkte)

**Teilaufgabe 1 (4 P):**

```css
a[href$=".pdf"] {
    color: blue;
}
```

- 2 P: Attributselektor mit `$=` — `$` prüft das ENDE des Werts, `^=` wäre der Anfang, `*=` „irgendwo", `~=` das ganze Wort.
- 1 P: `a` als Elementteil — der Selektor trifft Links, nicht Dateien.
- 1 P: Begründung: `$=".pdf"` verlangt, dass der href-Wert auf `.pdf` endet; `index.html` erfüllt das nicht.

**Teilaufgabe 2 (4 P):**

```css
h2, p {
    color: navy;
}
```

- 2 P: Komma-Gruppe (ein Selektor, eine Regel).
- 1 P: erfasst alle `h2` und alle `p` des Dokuments.
- 1 P: Begründung: das Komma ist ein ODER — jedes Element, das einen der beiden Einträge erfüllt, wird getroffen; die Reihenfolge im Komma ist egal.

**Teilaufgabe 3 (4 P):**

```css
h2.name:hover {
    color: orange;
}
```

(auch richtig: `.name:hover`)

- 1 P: `:hover` ist die Pseudoklasse für den Mauszeiger-Zustand.
- 2 P: korrekt kombiniert mit dem Gerichtsnamen (`h2.name` bzw. `.name`).
- 1 P: Begründung: gilt nur, solange der Zeiger darüber steht — und reagiert nur mit Maus, nicht mit Tastatur.

**Teilaufgabe 4 (3 P):**

```css
p.preis::before {
    content: "€ ";
}
```

- 1 P: `::before` (Pseudoelement, zwei Doppelpunkte) erzeugt Inhalt VOR dem Elementinhalt.
- 1 P: ohne die Eigenschaft `content` existiert das Pseudoelement nicht — es erscheint nichts.
- 1 P: Begründung: der erzeugte Text steht nicht im HTML-Quelltext, nur in der Darstellung.

**Zulässige Varianten (Selektoren):**

- **TA 1:** `a[href$=".pdf"]` voll (4 P). `nav a[href$=".pdf"]` ebenfalls voll (treffer-genau, nur dieser Link endet auf `.pdf`). `[href$=".pdf"]` ohne Elementteil: treffer-genau, aber der „`a` als Elementteil"-Punkt entfällt → 3 P. Nicht zählt: `*=` oder `^=` — die Aufgabe verlangt ausdrücklich ein Zeichen, das das ENDE prüft.
- **TA 2:** `h2, p` voll. Auch `main h2, main p` oder jede andere Komma-Gruppe, die in EINER Regel genau alle `h2` und alle `p` erfasst. Nicht zählt: zwei getrennte Regeln, oder ein Einzelselektor wie `*` (träfe zu viel).
- **TA 3:** `h2.name:hover` und `.name:hover` voll. Auch `h2:hover` — im gegebenen HTML sind die einzigen `h2` die Gerichtsnamen, also treffer-genau. Nicht zählt: `.name` oder `h2` ohne `:hover` (Zustand fehlt), `:hover` ohne Element/Klasse (träfe jedes gehoverte Element), `p.preis:hover` (falsches Element).
- **TA 4:** `p.preis::before`, `.preis::before`, `section .preis::before` — alle treffer-genau, voll. Nicht zählt: `p::before` (träfe auch die Beschreibungs-Absätze), `::after` (das `€` stünde dahinter), `.preis::first-letter` (adressiert den ersten Buchstaben, erzeugt kein neues Element).

**Wertungs-Skizze:** 4 + 4 + 4 + 3 = **15 P**.

---

**Gesamtpunkte: 125** (20 MC × 4 P = 80 P, 3 Freitext × 15 P = 45 P)
