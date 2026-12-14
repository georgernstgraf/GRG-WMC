# Knowledge Check – 3aaif

**Datum:** 01.12.2026
**Themen:** CSS Position (static, relative, absolute, fixed, sticky, z-index, Stacking-Context) · CSS Flexbox (Flex-Container, Ausrichtung, Flex-Kinder, flex-Kurzform)

**Gesamtpunkte:** 125

**Name:** _________________________________

---

## Multiple-Choice Fragen (20 × 4 Punkte = 80 Punkte)

Jede Frage hat 4 Aussagen. Kreuze alle zutreffenden Aussagen an. Du erhältst 1 Punkt für jede Aussage, die du richtig behandelst — auch eine korrekt leer gelassene Aussage bringt dir den Punkt.

- Bei jeder Aussage steht eine leere Klammer `[ ]`. Ersetze sie durch `[x]`,
  wenn die Aussage zutrifft. Lass sie leer, wenn sie nicht zutrifft.
- Hältst du eine Aussage für mehrdeutig, schreibe `[-]` und begründe das in
  einem Satz unter der Frage.
- Pro Frage können mehrere Aussagen zutreffen. Falsch angekreuzte Aussagen
  kosten Punkte, korrekt leer gelassene bringen Punkte. Raten zahlt sich also
  nicht aus.
- Erlaubte Hilfsmittel: keine.

---

### Frage 1: `position: static`

Welche Aussagen zu `position: static` sind richtig?

[ ] `position: static` ist der Standardwert — jedes Element ist ohne Angabe static.
[ ] Ein static-Element liegt im „normalen Fluss“ der Seite.
[ ] Ein static-Element kann mit `z-index` über andere Elemente gehoben werden.
[ ] Ein Grund, `position: static` zu setzen, ist, eine auf dem Element liegende Positionierung gewaltsam zu entfernen.

---

### Frage 2: `position: relative`

Welche Aussagen zu `position: relative` sind richtig?

[ ] Ein relative positioniertes Element bleibt im normalen Fluss und wird relativ zu sich selbst verschoben.
[ ] Der Platz, der durch das Verschieben frei wird, können andere Elemente einnehmen.
[ ] Ein relative positioniertes Element erscheint über jedem static-Element.
[ ] Absolute positionierte Kind-Elemente richten sich bei einem relative positionierten Parent nicht nach ihm aus.

---

### Frage 3: `position: absolute`

Welche Aussagen zu `position: absolute` sind richtig?

[ ] Ein absolute positioniertes Element bleibt im normalen Fluss stehen.
[ ] Andere Elemente tun so, als wäre das absolute Element nicht vorhanden.
[ ] Ein absolute positioniertes Element erscheint über jedem static-Element.
[ ] Ein absolutes Element braucht content oder width/height, um eine Größe zu haben.

---

### Frage 4: `position: fixed`

Welche Aussagen zu `position: fixed` sind richtig?

[ ] Ein fixed-Element scrollt beim Scrollen mit dem Inhalt davon.
[ ] Ein fixed-Element wird relativ zum Viewport (0/0) positioniert.
[ ] Ein fixed-Element erscheint unter jedem static-Element.
[ ] Ein fixed-Element braucht content oder width/height, um eine Größe zu haben.

---

### Frage 5: `position: sticky`

Welche Aussagen zu `position: sticky` sind richtig?

[ ] Ein sticky-Element klebt von Anfang an fest und wird nie gescrollt.
[ ] sticky nimmt das Element aus dem normalen Fluss.
[ ] Ein sticky-Element klebt fest, sobald es beim Scrollen die top-Position erreicht hat.
[ ] sticky funktioniert auch ohne jede top-Angabe genauso.

---

### Frage 6: Der z-index

Welche Aussagen zum z-index sind richtig?

[ ] Der z-index wirkt nur bei positionierten Elementen — bei `position: static` hat er keinen Effekt.
[ ] Der z-index funktioniert nur mit negativen Zahlen.
[ ] Der z-index sortiert die static-Elemente einer Seite untereinander.
[ ] Der z-index legt die z-Reihenfolge des positionierten Elements und seiner Kind-Elemente fest.

---

### Frage 7: Der Stacking-Context

Welche Aussagen zum Stacking-Context sind richtig?

[ ] Setzt man einem Element einen z-index, entsteht ein neuer Stacking-Context für dieses Element und seine Kind-Elemente.
[ ] Kind-Elemente bleiben innerhalb des Stacking-Contexts ihres Parent-Elements.
[ ] Ein Kind kann mit hohem eigenen z-index ein Element außerhalb seines Parent-Stacking-Contexts überlagern, das höher liegt.
[ ] Nur der html-Root darf überhaupt ein Stacking-Context sein.

---

### Frage 8: Der Positionierungsbezug von absolute

Welche Aussagen dazu, woran sich ein absolutes Element ausrichtet, sind richtig?

[ ] Ein absolute positioniertes Element wird am nächsten relative positionierten Parent-Element ausgerichtet.
[ ] Fehlt ein relative positionierter Parent, funktioniert `position: absolute` gar nicht.
[ ] Fehlt ein relative positionierter Parent, richtet sich das absolute Element am Viewport (0/0) aus.
[ ] Ein Element braucht `position: relative`, wenn es als Bezugspunkt für absolute Kind-Elemente dienen soll.

---

### Frage 9: top und left

Welche Aussagen zu `top` und `left` sind richtig?

[ ] `top` und `left` verschieben auch ein static-Element.
[ ] `top` und `left` haben nur bei positionierten Elementen (z. B. relative, absolute, fixed) einen Effekt.
[ ] `top: 50px` verschiebt ein relative positioniertes Element um 50 px nach oben.
[ ] `top: 50px; left: 50px` verschiebt ein relative positioniertes Element 50 px nach unten und 50 px nach rechts.

---

### Frage 10: Case — Hintergrundbild

Welche Aussagen zum Case „Hintergrundbild mit Scrollen darüber“ sind richtig?

[ ] Für ein Hintergrundbild, das beim Scrollen an seiner Stelle bleibt, eignet sich `position: fixed`.
[ ] Damit der Inhalt über dem fixed-Bild gescrollt werden kann, muss das Inhaltselement `position: static` haben.
[ ] Ein static-Element würde unter dem fixed-Bild „durchscrollen“.
[ ] Ein fixed-Element braucht zwingend einen relative positionierten Parent.

---

### Frage 11: `display: flex`

Welche Aussagen zu `display: flex` sind richtig?

[ ] `display: flex` macht jedes Element der Seite zu einem Flex-Container.
[ ] `display: flex` definiert einen Flex-Container und aktiviert einen Flex-Kontext für alle seine direkten Kinder.
[ ] `display: flex` wirkt automatisch auf alle Kindeskinder mit.
[ ] Der Flex-Container kann Block oder inline sein — `display: flex` oder `display: inline-flex`.

---

### Frage 12: `flex-direction`

Welche Aussagen zu `flex-direction` sind richtig?

[ ] `flex-direction: row` ist der Default und ordnet von links nach rechts.
[ ] `flex-direction: column` ordnet von links nach rechts.
[ ] `flex-direction` hat keinen Einfluss auf die Hauptachse (MAIN-AXIS).
[ ] `flex-direction: column-reverse` ordnet von unten nach oben.

---

### Frage 13: `flex-wrap`

Welche Aussagen zu `flex-wrap` sind richtig?

[ ] `flex-wrap: nowrap` (Default) bricht die Flex-Kinder auf mehrere Zeilen um.
[ ] Bei `flex-wrap: nowrap` können die Flex-Kinder aus dem Container herauslaufen (Overflow).
[ ] `flex-wrap: wrap` bricht die Flex-Kinder auf mehrere Zeilen um, von oben nach unten.
[ ] `flex-wrap: wrap-reverse` umbricht in mehreren Zeilen von oben nach unten.

---

### Frage 14: justify-content und align-items

Welche Aussagen zu `justify-content` und `align-items` sind richtig?

[ ] `justify-content` richtet die Flex-Kinder auf der Hauptachse (MAIN-AXIS) aus.
[ ] `justify-content` richtet die Flex-Kinder auf der Querachse (CROSS-AXIS) aus.
[ ] `align-items` richtet die Flex-Kinder auf der Querachse (CROSS-AXIS) aus.
[ ] Bei `flex-direction: row` richtet `align-items` die Kinder horizontal aus.

---

### Frage 15: `align-content`

Welche Aussagen zu `align-content` sind richtig?

[ ] `align-content` wirkt auch bei `flex-wrap: nowrap`.
[ ] `align-content` richtet die Flex-Kinder auf der Hauptachse aus.
[ ] `align-content` richtet die Flex-Kinder in Multi-Line-Flex-Containern aus.
[ ] Der Default von `align-items` ist `flex-start`.

---

### Frage 16: `gap`

Welche Aussagen zu `gap` sind richtig?

[ ] `gap: 10px` steuert den Abstand zwischen den Flex-Kindern.
[ ] Der gap-Abstand wird auch an den Außenkanten des Containers angewendet.
[ ] `row-gap: 10px` setzt nur den Abstand zwischen den Zeilen.
[ ] `gap` wirkt nur in Flex-Containern mit `flex-wrap: wrap`.

---

### Frage 17: `order`

Welche Aussagen zu `order` sind richtig?

[ ] `order` ändert die Reihenfolge der Elemente im HTML-Quelltext.
[ ] Ohne `order` werden die Flex-Kinder in der Reihenfolge angeordnet, in der sie im DOM-Tree stehen.
[ ] `order` funktioniert nur bei `flex-direction: column`.
[ ] `order` sortiert die Flex-Kinder nach der Größe ihres Inhalts.

---

### Frage 18: `flex-grow`

Welche Aussagen zu `flex-grow` sind richtig?

[ ] Der Default von `flex-grow` ist 0.
[ ] Stehen alle Flex-Kinder auf `flex-grow: 1`, wird der verbleibende Platz gleichmäßig auf alle verteilt.
[ ] Ein Kind mit `flex-grow: 2` nimmt doppelt so viel Platz in Anspruch wie ein Kind mit `flex-grow: 1`.
[ ] `flex-grow: 1` verkleinert die Kinder, wenn der Platz im Container nicht reicht.

---

### Frage 19: `flex-shrink` und `flex-basis`

Welche Aussagen zu `flex-shrink` und `flex-basis` sind richtig?

[ ] Der Default von `flex-shrink` ist 0.
[ ] `flex-shrink` definiert die Fähigkeit eines Flex-Kindes, bei Bedarf zu schrumpfen.
[ ] `flex-basis: auto` heißt: „Ich möchte 0 px groß sein.“
[ ] `flex-basis` legt die Wunsch-Größe eines Elements fest, bevor der verbleibende Platz verteilt wird.

---

### Frage 20: Die flex-Kurzform

Welche Aussagen zur flex-Kurzform sind richtig?

[ ] `flex: 1` ist die Kurzform für `flex: 1 0 0`.
[ ] Der Default der flex-Kurzform ist `flex: 1 1 auto`.
[ ] `flex: 0 0 100%` sorgt dafür, dass das Element mitwächst, wenn Platz übrig ist.
[ ] Die flex-Kurzform fasst `flex-grow`, `flex-shrink` und `flex-basis` zusammen.

---

## Freitext-Fragen (3 × 15 Punkte = 45 Punkte)

### Frage 21: Die Kontaktleiste (15 Punkte)

Du baust eine Kontaktleiste mit drei Aktions-Kacheln. **Gewünscht:** Die drei
Kacheln stehen **waagrecht in einer Reihe**, sind mit **gleichmäßigem Abstand
zwischen ihnen** über die Leiste verteilt und sitzen in der Leiste **vertikal
mittig**. Ein Kollege hat folgenden Code geschrieben — das Ergebnis passt
aber nicht:

```html
<div class="leiste">
    <div class="aktion">Anrufen</div>
    <div class="aktion">E-Mail</div>
    <div class="aktion">Karte</div>
</div>
```

```css
.leiste {
    height: 120px;
    flex-direction: row;
    justify-content: flex-start;
    align-items: flex-start;
}

.aktion {
    width: 140px;
    padding: 10px;
    border: 2px solid #6d28d9;
}
```

1. Die drei Kacheln stehen aktuell untereinander statt in einer Reihe. Erkläre,
   warum die Flex-Angaben in `.leiste` gar nicht greifen, und nenne die fehlende Zeile. (4 P)
2. Erkläre, warum `justify-content: flex-start` die Kacheln nicht mit
   gleichmäßigem Abstand verteilt, und warum `align-items: flex-start` sie
   nicht vertikal mittig setzt. Gib für beide Eigenschaften den passenden
   Wert für den Wunsch-Layout an. (7 P)
3. Schreibe das korrigierte CSS für `.leiste` komplett auf. (4 P)

**Antwort:**

```
// 1) Erklärung + fehlende Zeile:


// 2) Erklärungen + passende Werte:


// 3) Korrigiertes CSS für .leiste:

```

---

### Frage 22: Das Badge auf der Bild-Karte (15 Punkte)

Du baust eine Karten-Komponente: ein Foto mit einem Badge „-30 %“, das
**oben rechts am Bild** kleben soll (10 px Abstand von der oberen und der
rechten Kante des Bildes). Dein Code:

```html
<div class="karte">
    <img src="schuh.jpg" alt="Turnschuh">
    <span class="badge">-30 %</span>
</div>
```

```css
.karte {
    width: 300px;
}

.badge {
    position: absolute;
    top: 10px;
    right: 10px;
}
```

1. Das Badge klebt nicht oben rechts am Bild, sondern ganz woanders auf der
   Seite. Erkläre, warum sich `.badge` nicht am Bild ausrichtet, und nenne,
   woran es sich stattdessen ausrichtet. (5 P)
2. Korrigiere den Fehler: Schreibe die fehlende Zeile für `.karte` auf. (3 P)
3. Unter der Karte steht ein Hinweistext, den du so formatiert hast:

```css
.hinweis {
    position: static;
    top: 20px;
    left: 20px;
    z-index: 2;
}
```

   Erkläre, warum `top`, `left` und `z-index` bei `.hinweis` keine Wirkung
   haben. (4 P)
4. Der Hinweistext soll aber positioniert werden können: Welchen
   `position`-Wert braucht `.hinweis` dafür mindestens? (3 P)

**Antwort:**

```
// 1) Erklärung:


// 2) Korrektur für .karte:


// 3) Erklärung:


// 4) position-Wert für .hinweis:

```

---

### Frage 23: Das vollflächige Hintergrundbild (15 Punkte)

Du gestaltest eine Seite mit einem **vollflächigen Hintergrundbild**, das beim
Scrollen **an seiner Stelle stehen bleibt**, während der Inhalt darüber
wegscrollt. Dein Code:

```html
<div class="hintergrund">
    <img src="berg.jpg" alt="Berglandschaft">
</div>
<div class="inhalt">
    <h1>Alpen-Touren</h1>
    <p>…langer Text…</p>
</div>
```

```css
.hintergrund {
    position: absolute;
    top: 0;
    right: 0;
    width: 100%;
    height: 100%;
}

.inhalt {
    width: 60%;
}
```

1. Beim Scrollen läuft das Hintergrundbild mit nach oben. Erkläre, warum
   `position: absolute` hier das falsche Mittel ist, und nenne den
   position-Wert, der das Bild stehen lässt. (5 P)
2. Korrigiere `.hintergrund`: Schreibe die Zeile auf, die du änderst. (2 P)
3. Das Bild liegt über dem Inhalt — `.inhalt` ist ein static-Element. Erkläre,
   was laut unserer Vorlage mit einem static-Element unter einem fixed-Bild
   passiert, und welche Änderung am `.inhalt` nötig ist, damit der Inhalt
   über dem Bild erscheint und darüber wegscrollt. (5 P)
4. Erkläre in einem Satz, warum das fixed-Bild keinen Platz im normalen Fluss
   beansprucht. (3 P)

**Antwort:**

```
// 1) Erklärung + position-Wert:


// 2) Korrigierte Zeile für .hintergrund:


// 3) Erklärung + Änderung am .inhalt:


// 4) Ein-Satz-Erklärung:

```

---

**Gesamtpunkte: 125**

---

*Gutes Gelingen! Vergiss nicht, oben deinen Namen einzutragen.*
