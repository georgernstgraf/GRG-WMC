# Klassenauswertung – Wissensüberprüfung 3CAIF vom 01.12.2026

**Themen:** CSS-Selektoren (Grundformen, Kombinatoren, Struktur- und Zustands-Pseudoklassen, Logik-Pseudoklassen, Attributselektoren, Pseudoelemente, Spezifität & Kaskade) und Flexbox (Container & Flex-Kinder)
**Gesamtpunkte:** 125 (80 MC + 45 Freitext)
**Abgaben:** 19

*Diese Auswertung ist anonymisiert und für das öffentliche Repository gedacht – sie enthält bewusst keine Namen.*

---

## Ergebnisbild

| Kennzahl | Wert |
|---|---|
| Durchschnitt gesamt | 104,7 / 125 |
| Median | 107 / 125 |
| Durchschnitt Multiple Choice | 72,8 / 80 |
| Durchschnitt Freitext | 31,9 / 45 |
| Höchstwert / Tiefstwert | 125 / 59 |

Verteilung: 1 Abgabe zwischen 50 und 74 Punkten, 6 zwischen 75 und 99, 9 zwischen 100 und 124, 3 mit voller Punktzahl.

Der Multiple-Choice-Teil liegt im Schnitt bei 91 von 100 möglichen Punkten, der Freitext bei 71 von 100. Die Schere ist damit deutlich kleiner als im Lauf vom 20.10., wo der Freitext bei 40 von 100 lag — die Fehlerjagd-Aufgaben dieses Formats werden inzwischen also besser bearbeitet. Auffällig ist dennoch, dass sich der Freitext-Verlust fast nie auf fehlendes Wissen, sondern auf **unvollständige Antworten** zurückführen lässt: fehlende Erklärungen, fehlende Korrekturzeilen, leere Blöcke.

---

## Häufigste Fehler

### 1. Frage 13 und 17: Rangordnung mit Notationsposition verwechselt (MC)

Mit 11 bzw. 10 von 19 Abgaben sind das die beiden schwersten MC-Fragen des Laufs, alle anderen liegen bei höchstens 3.

- **Frage 13:** Die Aussage „Blau gewinnt, weil die Klassenregel im Stylesheet tiefer notiert ist" wurde durchgehend angekreuzt. Richtig ist: Bei **ungleichem** Gewicht entscheidet die Rangordnung, nicht die Position; die Reihenfolge wirkt nur bei exakt gleichem Gewicht.
- **Frage 17:** `justify-content` wurde zusätzlich als Eigenschaft der **Querachse** angekreuzt. Es wirkt auf der Hauptachse; die Querachse gehört `align-items`.

**Empfehlung:** Die Merkregel „ID vor Klasse vor Element, und erst bei Gleichstand entscheidet die Zeile" einmal an drei konkreten Regeln durchrechnen. Für die Achsen hilft das Bild der Hauptachse als Laufrichtung von `flex-direction`: Was in dieser Richtung liegt, verteilt `justify-content`.

### 2. Fehlende Erklärung in der Fehlerjagd (der größte Freitext-Posten)

Bei Frage 21 und 22 sind Fehlerbenennung, Erklärung und Korrektur je 2+2+1 Punkte. In vielen Abgaben stimmen zwei der drei Teile, der dritte fehlt — am häufigsten die **Erklärung**. Typisch: „flex-grow steht beim falschen Element" (2 P) und `.karte { flex-grow: 1; }` (1 P), aber kein Satz dazu, warum die Eigenschaft am Container wirkungslos ist (2 P fehlen).

**Empfehlung:** Die drei Zeilen der Antwortblöcke als festes Schema behandeln: *Was ist falsch? Was passiert stattdessen? Wie lautet die Korrektur?* Diese Reihenfolge deckt die Punkteverteilung exakt ab.

### 3. Frage 22, Fehler 3: `flex-wrap: wrap` fehlt oder wird verwechselt

Der häufigste inhaltliche Fehler der Freitext-Aufgaben. Typische Varianten:

- Korrektur wiederholt `flex-basis: 100%`, statt `flex-wrap: wrap` zu setzen,
- `flex-direction: column` als Lösung (dreht die Achse, bricht aber nicht um),
- Erklärung nennt nicht den Standardwert `nowrap`.

**Empfehlung:** `flex-basis` (Wunschbreite eines Kindes) und `flex-wrap` (Umbrech-Modus des Containers) getrennt üben, mit einem Beispiel, in dem drei Karten mit `flex-basis: 100%` erst durch `wrap` untereinander landen.

### 4. Spezifitätskorrekturen, die das Ziel nicht erreichen

Mehrfach wurde die graue ID-Regel „abgesenkt", aber auf ein Gewicht, das mit der roten Regel gleichzieht — und dann gewinnt die graue als später notierte Regel. Ebenso wurde `.karte p` als Korrektur genannt, das gegen `#karte p` weiterhin verliert.

**Empfehlung:** Korrekturen immer am gegebenen HTML prüfen („trifft es jetzt genau das Ziel?") und Gewichte als Zahlen vergleichen: `#karte p` = 1-0-1, `.karte p` = 0-1-1, `#karte .hinweis` = 1-1-0.

### 5. Korrekturzeilen ohne Selektor

Mehrfach stand nur die Deklaration (`color: red; }`, `justify-content: center;`) ohne Regelkopf. Wo der Fehler die **Ebene** betrifft — etwa `flex-grow` am Container statt am Kind —, ist der Selektor Teil der Korrektur.

### 6. Leere Freitext-Blöcke (Bearbeitungs-, nicht Wissensproblem)

Bei 3 von 19 Abgaben ist mindestens eine Freitext-Frage vollständig leer. Der Extremfall erreicht 76/80 im MC-Teil und 10/45 im Freitext — bei vollständigen MC-Antworten zu Attributselektoren, Pseudoelementen und Zustands-Pseudoklassen. Das ist dasselbe Muster wie im Lauf vom 20.10.: Die leeren Stellen liegen überwiegend bei Frage 23, die als letzte Aufgabe am Seitenende steht.

**Empfehlung:** Frage 23 beim nächsten Mal nach vorn ziehen oder im Template einen sichtbaren Platzhalter direkt im Codeblock setzen. Zusätzlich den Ablauf „bis zur letzten Zeile scrollen und jeden Block befüllen" einmal gemeinsam durchspielen.

### 7. Syntaxdetails in Frage 23

Gehäuft und je ein bis zwei Punkte wert:

- Leerzeichen im Attributwert: `a[href$=" .pdf"]` bzw. `a[href$ ="pdf"]`,
- `::hover` statt `:hover` (Pseudoklasse mit einem Doppelpunkt),
- `preis::before` ohne Punkt vor der Klasse,
- `content."€"` statt `content: "€"`.

**Empfehlung:** Eine kurze Checkliste „Punkt vor Klasse, Doppelpunkt in der Deklaration, ein Doppelpunkt für Pseudoklassen, zwei für Pseudoelemente" beim nächsten Test bereitstellen.

### 8. `gap` (Frage 18)

Drei Abgaben verloren hier alle vier Punkte. Häufigste Fehlvorstellung: `gap` wirke auch an den Außenkanten oder brauche ein `margin` der Kinder. Tatsächlich gilt es nur zwischen den Elementen und kennt zwei Werte (Zeile, Spalte).

---

## Auffälligkeiten bei der Abgabe

- **Zehn Abgaben tragen eine `DROPOUTS`-Kennung im Dateinamen**, obwohl die Personen alle noch im WebUntis-Roster stehen. Alle wurden vollständig und ohne Abzug bewertet; die Kennzeichnung ist vor einem Versand filterbar.
- **Eine Abgabe enthält `[3]` statt einer gültigen Markierung** (Frage 14, Aussage 1). Sie zählt 0 Punkte; das Staging-Gate meldet denselben Befund.
- **Sieben Abgaben haben das Namensfeld nicht ausgefüllt**; die Zuordnung war über die Upload-Daten eindeutig.
- **Drei Abgaben weichen im Dateinamen vom Muster ab.**
- **Eine Abgabe enthält Escaping-Artefakte** (`\&`, `\~`, `\---`), inhaltlich durchgehend lesbar.
- **Fünf Abgaben liegen in mehreren Fassungen vor**, vier davon byte-identisch; bei einer unterscheiden sich die Fassungen inhaltlich (Freitext 22/23 leer in v1). Gewertet wurde jeweils die höchste Fassung.

### Prompt Injection Attempts

**0.** Keine der 24 eingelangten Dateien enthielt den Versuch, die Bewertung durch Anweisungen an ein Sprachmodell zu beeinflussen.

---

## Empfehlungen für die nächste Einheit

1. **Spezifität als Zahlenvergleich ritualisieren:** Drei Zahlen von links nach rechts, erst bei Gleichstand entscheidet die Position im Stylesheet. Das adressiert Frage 13 direkt.
2. **Haupt- und Querachse an einem Beispiel drehen:** dieselbe Kartenreihe einmal mit `row` und einmal mit `column`, jeweils mit `justify-content` und `align-items` beschriftet. Das adressiert Frage 17.
3. **Fehlerjagd-Schema einüben:** *falsch? → was passiert stattdessen? → Korrektur*. Ein Drittel der Freitext-Verluste liegt allein in der fehlenden Erklärung.
4. **`flex-wrap` gegen `flex-basis` und `flex-direction` abgrenzen:** drei Karten, `flex-basis: 100%`, einmal mit und einmal ohne `wrap`, einmal mit `column`.
5. **Syntax-Checkliste für Selektoren** austeilen: Punkt vor Klasse, kein Leerzeichen im Attributwert, `:` für Pseudoklassen, `::` für Pseudoelemente, `content` nur mit Doppelpunkt.
6. **Frage 23 nach vorn ziehen** oder im Template vorbelegen, damit die letzte Aufgabe nicht leer bleibt.
