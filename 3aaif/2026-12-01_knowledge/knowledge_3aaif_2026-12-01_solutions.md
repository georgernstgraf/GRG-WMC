# Lösungen – Knowledge Check 3aaif (01.12.2026)

**Themen:** CSS Position (static, relative, absolute, fixed, sticky, z-index, Stacking-Context) · CSS Flexbox (Flex-Container, Ausrichtung, Flex-Kinder, flex-Kurzform)

**Gesamtpunkte:** 125

---

## Multiple-Choice Fragen (20 × 4 Punkte = 80 Punkte)

Je Frage 1 Punkt pro richtig behandelter Aussage (angekreuzt wenn wahr, leer gelassen wenn falsch). Maximum je Frage: 4 P.

---

### Frage 1: `position: static`

Richtig: ☑ ☑ ☐ ☑

1. ☑ – `static` ist der Default; ohne position-Angabe ist jedes Element static.
2. ☑ – static-Elemente stehen im normalen Fluss der Seite.
3. ☐ – z-index wirkt bei static nicht (siehe Vorlage: „DOES NOT WORK“).
4. ☑ – laut Vorlage ist der einzige Grund für static, eine liegende Positionierung „gewaltsam zu entfernen“.

---

### Frage 2: `position: relative`

Richtig: ☑ ☐ ☑ ☐

1. ☑ – relative bleibt im normalen Fluss und verschiebt relativ zu sich selbst.
2. ☐ – der freigewordene Platz bleibt reserviert; kein anderes Element kann ihn einnehmen.
3. ☑ – relative positionierte Elemente erscheinen über jedem static-Element.
4. ☐ – umgekehrt: absolute Kinder beziehen sich auf den relative positionierten Parent (Punkt 4 der Vorlage).

---

### Frage 3: `position: absolute`

Richtig: ☐ ☑ ☑ ☑

1. ☐ – absolute nimmt das Element aus dem normalen Fluss.
2. ☑ – Punkt 1 der Vorlage: andere Elemente tun so, als wäre es nicht vorhanden.
3. ☑ – absolute erscheint über jedem static-Element.
4. ☑ – Punkt 4 der Vorlage: braucht content oder width/height für eine Größe.

---

### Frage 4: `position: fixed`

Richtig: ☐ ☑ ☐ ☑

1. ☐ – fixed bleibt beim Scrollen an seiner fest definierten Position, es scrollt nicht mit.
2. ☑ – fixed wird relativ zum Viewport (0/0) verschoben.
3. ☐ – fixed erscheint über jedem static-Element, nicht darunter.
4. ☑ – Punkt 4 der Vorlage: braucht content oder width/height für eine Größe.

---

### Frage 5: `position: sticky`

Richtig: ☐ ☐ ☑ ☐

1. ☐ – sticky startet im normalen Fluss und wird normal gescrollt; erst bei Erreichen der top-Position klebt es.
2. ☐ – sticky bleibt bis zum Kleben im normalen Fluss.
3. ☑ – Punkt 1 der Vorlage: klebt fest bei Erreichen der top-Position.
4. ☐ – ohne top-Angabe gibt es keine Klebe-Position (Vorlage: top: number).

---

### Frage 6: Der z-index

Richtig: ☑ ☐ ☐ ☑

1. ☑ – z-index gilt für positionierte Elemente (nicht static), siehe erste Vorlagen-Folie.
2. ☐ – z-index ist eine Zahl, positive Werte sind der Normalfall; nichts in der Vorlage beschränkt ihn auf negative.
3. ☐ – static-Elemente werden vom z-index nicht erfasst.
4. ☑ – Vorlage: der z-index legt die z-Reihenfolge des positionierten Elements und seiner Kinder fest.

---

### Frage 7: Der Stacking-Context

Richtig: ☑ ☑ ☐ ☐

1. ☑ – Vorlage: z-index auf ein beliebiges ganzzahliges Element setzen erzeugt für es und seine Kinder einen neuen Stacking-Context.
2. ☑ – Vorlage: Kind-Elemente bleiben innerhalb des Stacking-Contexts vom Parent.
3. ☐ – das blaue Beispiel der Vorlage: das Kind liegt trotz eigenem z-index nicht über dem höher liegenden Element außerhalb.
4. ☐ – der html-Root ist der Default-Stacking-Context, aber jedes Element mit z-index kann einen erzeugen.

---

### Frage 8: Der Positionierungsbezug von absolute

Richtig: ☑ ☐ ☑ ☑

1. ☑ – Punkt 5 der Vorlage: Positionierung am nächsten relative positionierten Parent-Element.
2. ☐ – absolute funktioniert weiterhin, es weicht nur den Bezug aus (Aussage 3).
3. ☑ – falls kein solcher Parent gefunden wird, bezieht sich absolute auf den Viewport (0/0).
4. ☑ – laut Vorlagen-Beispiel bekommt `.relative` `position: relative`, damit `.absolute` sich danach ausrichtet.

---

### Frage 9: top und left

Richtig: ☐ ☑ ☐ ☑

1. ☐ – top/left zeigen nur bei positionierten Elementen Wirkung; static bleibt im Fluss.
2. ☑ – Effekt nur bei relative, absolute, fixed, sticky.
3. ☐ – positive top-Werte verschieben nach unten, nicht nach oben.
4. ☑ – top verschiebt nach unten, left nach rechts (je 50 px bei diesem Beispiel).

---

### Frage 10: Case — Hintergrundbild

Richtig: ☑ ☐ ☑ ☐

1. ☑ – Vorlagen-Case: fixed-element with full background image.
2. ☐ – genau umgekehrt: ein static-Element würde „darunter scrollen“; zum Darüberscrollen braucht der Inhalt relative.
3. ☑ – Vorlage, Achtung-Hinweis: static-element würde darunter scrollen.
4. ☐ – fixed richtet sich am Viewport aus; ein relative Parent ist nur für absolute nötig.

---

### Frage 11: `display: flex`

Richtig: ☐ ☑ ☐ ☑

1. ☐ – display: flex wirkt auf das damit ausgezeichnete Element, nicht auf die ganze Seite.
2. ☑ – Vorlage: definiert einen Flex-Container und aktiviert einen Flex-Kontext für alle direkten Kinder.
3. ☐ – nur direkte Kinder, keine Kindeskinder.
4. ☑ – Vorlage: `display: flex | inline-flex;` — Block oder inline.

---

### Frage 12: `flex-direction`

Richtig: ☑ ☐ ☐ ☑

1. ☑ – row ist Default und ordnet von links nach rechts.
2. ☐ – column ordnet von oben nach unten.
3. ☐ – flex-direction legt die Main-Axis fest.
4. ☑ – column-reverse ordnet von unten nach oben.

---

### Frage 13: `flex-wrap`

Richtig: ☐ ☑ ☑ ☐

1. ☐ – nowrap (Default) hält alle Kinder in einer Zeile.
2. ☑ – in einer Zeile möglich Overflow.
3. ☑ – wrap umbricht auf mehrere Zeilen, von oben nach unten.
4. ☐ – wrap-reverse umbricht von unten nach oben.

---

### Frage 14: justify-content und align-items

Richtig: ☑ ☐ ☑ ☐

1. ☑ – justify-content richtet auf der Main-Axis aus.
2. ☐ – für die Cross-Axis ist align-items zuständig.
3. ☑ – align-items richtet auf der Cross-Axis aus.
4. ☐ – bei row verläuft die Cross-Axis vertikal; align-items richtet dann vertikal aus.

---

### Frage 15: `align-content`

Richtig: ☐ ☐ ☑ ☐

1. ☐ – Vorlage: nur bei `flex-wrap: wrap | wrap-reverse`, nicht bei nowrap.
2. ☐ – align-content richtet in Multi-Line-Containern (quer zur Zeilenrichtung) aus, nicht auf der Main-Axis.
3. ☑ – Vorlage: richtet die Flex-Kinder in MULTI-LINE-Flex-Containern aus.
4. ☐ – der Default von align-items ist stretch.

---

### Frage 16: `gap`

Richtig: ☑ ☐ ☑ ☐

1. ☑ – gap steuert den Abstand zwischen den Flex-Kindern.
2. ☐ – Vorlage: nur zwischen den Elementen, nicht an den Außenkanten.
3. ☑ – row-gap setzt nur den Zeilenabstand (analog column-gap für Spalten).
4. ☐ – gap wirkt auch in einzeiligen Containern; die Vorlage nennt keine wrap-Bedingung.

---

### Frage 17: `order`

Richtig: ☐ ☑ ☐ ☐

1. ☐ – order ändert nur die Anzeige-Reihenfolge im Flex-Container, nicht den DOM-Tree.
2. ☑ – Vorlage: ohne order gilt die Reihenfolge im DOM-Tree.
3. ☐ – order arbeitet in jedem Flex-Container, unabhängig von flex-direction.
4. ☐ – order sortiert nach Zahl, nicht nach Inhalt.

---

### Frage 18: `flex-grow`

Richtig: ☑ ☑ ☑ ☐

1. ☑ – flex-grow default 0.
2. ☑ – Vorlage: alle auf 1 → verbleibender Platz gleichmäßig verteilt.
3. ☑ – Vorlage: 2 gegenüber 1 → doppelt so viel Platz.
4. ☐ – Verkleinern ist die Aufgabe von flex-shrink.

---

### Frage 19: `flex-shrink` und `flex-basis`

Richtig: ☐ ☑ ☐ ☑

1. ☐ – flex-shrink default 1.
2. ☑ – Wortlaut der Vorlage.
3. ☐ – auto heißt „so groß wie mein Inhalt“; 0px heißt „Ich möchte 0px groß sein“.
4. ☑ – Wunsch-Größe, bevor der verbleibende Platz verteilt wird.

---

### Frage 20: Die flex-Kurzform

Richtig: ☑ ☐ ☐ ☑

1. ☑ – Vorlage: `flex: 1; -> flex: 1 0 0;`
2. ☐ – Default der Kurzform ist `flex: 0 1 auto`.
3. ☐ – 0 0 100% heißt: nimmt die ganze Flex-Line, wächst nicht mit; sinnvoll mit `flex-wrap: wrap`.
4. ☑ – drei Werte: flex-grow, flex-shrink, flex-basis.

---

## Freitext-Fragen (3 × 15 Punkte = 45 Punkte)

### Frage 21: Die Kontaktleiste (15 Punkte)

**Musterlösung:**

1. (4 P) In `.leiste` fehlt `display: flex;`. Ohne Flex-Container gibt es keinen
   Flex-Kontext für die direkten Kinder — `flex-direction`, `justify-content` und
   `align-items` wirken gar nicht. Die drei `.aktion`-Kacheln sind Block-Elemente
   und stehen daher untereinander. Fehlende Zeile: `display: flex;`

2. (7 P) `justify-content` richtet auf der **Main-Axis** aus (bei
   `flex-direction: row` also horizontal). `flex-start` drückt alle Kacheln an
   den linken Rand, ohne sie zu verteilen (3 P). `align-items` richtet auf der
   **Cross-Axis** aus (bei row also vertikal); `flex-start` setzt die Kacheln an
   den oberen Rand der 120 px hohen Leiste, statt sie zu zentrieren (2 P).
   Passende Werte: `justify-content: space-between` für gleichmäßigen Abstand
   zwischen den Kacheln (1 P) und `align-items: center` fürs vertikale Mittigen (1 P).

3. (4 P) Korrigiertes CSS:

```css
.leiste {
    display: flex;
    height: 120px;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
}
```

**Wertungs-Skizze:** Teil 1 = 4 P (Wirkungslosigkeit erklärt 3 P, fehlende Zeile 1 P) · Teil 2 = 7 P (Main-Axis-Erklärung 3 P, Cross-Axis-Erklärung 2 P, space-between 1 P, center 1 P) · Teil 3 = 4 P (display: flex 2 P, space-between 1 P, center 1 P). **Summe: 15 P.**

Teil 3: `height` kann entfallen oder bleiben — nicht punkterelevant; `flex-direction: row` ist Default und darf fehlen.

---

### Frage 22: Das Badge auf der Bild-Karte (15 Punkte)

**Musterlösung:**

1. (5 P) `.badge` ist `position: absolute` und sucht den nächsten **relative
   positionierten Parent**. Weder `.karte` noch ein anderes Elternelement ist
   positioniert, also richtet sich das Badge am **Viewport (0/0)** aus —
   deshalb klebt es „ganz woanders“ auf der Seite, nicht am Bild.

2. (3 P) Ergänzung für `.karte`:

```css
.karte {
    position: relative;
}
```

3. (4 P) `.hinweis` ist `position: static`. `top` und `left` zeigen nur bei
   positionierten Elementen Wirkung, und der z-index wirkt ebenfalls nur bei
   positionierten Elementen (nicht static). Alle drei Angaben sind dadurch
   wirkungslos.

4. (3 P) `.hinweis` braucht mindestens `position: relative;` — es bleibt im
   normalen Fluss, kann aber verschoben werden und akzeptiert top/left/z-index.
   (Auch absolute/fixed/sticky würden top/left/z-index wirksam machen; relativ
   ist hier die passende Minimal-Antwort.)

**Wertungs-Skizze:** Teil 1 = 5 P („nächster relative Parent“ 2 P, „Viewport 0/0“ 2 P, Folgewirkung formuliert 1 P) · Teil 2 = 3 P (`position: relative` auf `.karte`) · Teil 3 = 4 P (top/left wirkungslos bei static 2 P, z-index wirkungslos bei static 2 P) · Teil 4 = 3 P (`position: relative` bzw. äquivalente positionierte Angabe). **Summe: 15 P.**

---

### Frage 23: Das vollflächige Hintergrundbild (15 Punkte)

**Musterlösung:**

1. (5 P) `position: absolute` nimmt das Bild zwar aus dem Fluss, es gehört
   aber weiterhin zur Seite und scrollt mit dem Inhalt mit. Damit das Bild beim
   Scrollen an seiner Stelle stehen bleibt, braucht es `position: fixed`
   (relativ zum Viewport, bleibt beim Scrollen stehen).

2. (2 P) Geänderte Zeile: `position: fixed;` (statt `position: absolute;`).

3. (5 P) Laut Vorlage scrollt ein **static-Element unter dem fixed-Bild durch**
   („Achtung: static-element würde darunter scrollen“) — der Inhalt wäre also
   hinter dem Bild bzw. ließe sich nicht darüber lesen. Nötig ist, `.inhalt`
   `position: relative;` zu geben: Ein relative-Element erscheint über dem
   fixed-Bild, und der Inhalt kann darüber wegscrollen. (z-index ist optional
   möglich, für das Darüberscrollen genügt relative laut Vorlage.)

4. (3 P) fixed nimmt das Element aus dem normalen Fluss — für die anderen
   Elemente tut es so, als wäre es nicht vorhanden, daher beansprucht es
   keinen Platz.

**Wertungs-Skizze:** Teil 1 = 5 P („absolute scrollt mit“ 2 P, „fixed“ genannt 2 P, Begründung Viewport/Stehenbleiben 1 P) · Teil 2 = 2 P (`position: fixed;`) · Teil 3 = 5 P (static scrollt darunter durch 2 P, `position: relative` am `.inhalt` 2 P, über dem Bild wegscrollen erklärt 1 P) · Teil 4 = 3 P (aus dem normalen Fluss genommen / andere tun so, als wäre es nicht vorhanden). **Summe: 15 P.**
