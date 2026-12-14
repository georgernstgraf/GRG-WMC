# Klassenauswertung – Wissensüberprüfung 3AAIF vom 01.12.2026

**Themen:** CSS-Selektoren (Grundformen, Kombinatoren, Struktur- und Zustands-Pseudoklassen, Logik-Pseudoklassen, Attributselektoren, Pseudoelemente, Spezifität & Kaskade) und Flexbox (Container & Flex-Kinder)
**Gesamtpunkte:** 125 (80 MC + 45 Freitext)
**Abgaben:** 15

*Diese Auswertung ist anonymisiert und für das öffentliche Repository gedacht – sie enthält bewusst keine Namen.*

---

## Ergebnisbild

| Kennzahl | Wert |
|---|---|
| Durchschnitt gesamt | 107,7 / 125 |
| Median | 111 / 125 |
| Durchschnitt Multiple Choice | 74,7 / 80 |
| Durchschnitt Freitext | 33,0 / 45 |
| Höchstwert / Tiefstwert | 123 / 88 |

Verteilung: keine Abgabe unter 75 Punkten, 5 zwischen 75 und 99, 10 zwischen 100 und 123, keine mit voller Punktzahl.

Der Multiple-Choice-Teil liegt im Schnitt bei 93 von 100 möglichen Punkten, der Freitext bei 73 von 100. Damit ist das Bild deutlich ausgeglichener als im Parallel-Lauf der 3CAIF, wo der Freitext bei 71 von 100 lag und einzelne Abgaben fast vollständig leere Blöcke hatten. Auffällig ist in dieser Klasse ein anderes Muster: **Vier Abgaben mit 70 bis 80 MC-Punkten haben ganze Freitext-Blöcke unbearbeitet gelassen.** Der Verlust ist dort nicht fachlich, sondern zeitlich bzw. durch die Bearbeitungsreihenfolge bedingt.

---

## Häufigste Fehler

### 1. Unbearbeitete Freitext-Blöcke bei starken MC-Ergebnissen

Bei 4 von 15 Abgaben ist mindestens eine Freitext-Frage vollständig leer, bei drei davon sogar zwei (Frage 22 und 23). Alle vier erreichen im MC-Teil 70 bis 80 von 80 Punkten. Die leeren Stellen liegen überwiegend bei Frage 22 und 23, also am Seitenende.

**Empfehlung:** Die Freitext-Aufgaben vor die MC-Fragen ziehen oder einen sichtbaren Platzhalter direkt im Codeblock setzen. Zusätzlich im Unterricht einmal durchspielen: „bis zur letzten Zeile scrollen und jeden Block befüllen". Der Effekt ist erheblich — 30 Punkte pro betroffener Abgabe.

### 2. Fehlende Erklärung in der Fehlerjagd

Bei Frage 21 und 22 sind Fehlerbenennung, Erklärung und Korrektur je 2+2+1 Punkte. Mehrere Abgaben benennen alle Fehler richtig und liefern auch tragfähige Korrekturen, lassen aber den Block „erklärt" leer. Damit fehlen pro Fehler zwei Punkte, obwohl die Aufgabe inhaltlich verstanden ist.

**Empfehlung:** Das Drei-Zeilen-Schema *falsch? → was passiert stattdessen? → Korrektur* als feste Schreibroutine einüben. Es deckt die Punkteverteilung exakt ab.

### 3. Korrekturzeilen, die das Ziel nicht erreichen

Der zweithäufigste Freitext-Verlust. Typische Varianten in dieser Klasse:

- **Falscher Klassenname:** `h2.title` statt `h2.titel` — der Selektor trifft dann nichts.
- **Fehlendes Zeichen:** `karte p.hinweis` ohne Raute, `karte { … }` ohne Punkt.
- **Falsches Element:** `justify-content` auf `.karte` statt auf den Container `.karten`.
- **Kombinator nicht ersetzt:** Die Korrektur verwendet weiterhin `~` statt `+`.
- **`*` als Kombinator:** `h2.titel * p` — das Sternchen ist der Universal-Selektor, kein Kombinator.

**Empfehlung:** Korrekturen am gegebenen HTML gegenprüfen („trifft es jetzt genau das Ziel?") und Selektoren immer mit Punkt bzw. Raute schreiben.

### 4. `flex-wrap` auf der falschen Ebene

Mehrfach wurde `flex-wrap: wrap` auf das Kind `.karte` statt auf den Container `.karten` gesetzt. Das Umbrechen ist aber eine Container-Eigenschaft.

**Empfehlung:** Eine Tabelle anlegen, die die Flexbox-Eigenschaften nach Ebene trennt — Container: `display`, `flex-direction`, `flex-wrap`, `justify-content`, `align-items`, `gap`; Kinder: `flex-grow`, `flex-shrink`, `flex-basis`, `order`, `align-self`.

### 5. Frage 7 und 20: Struktur-Pseudoklassen und `order` (MC)

- **Frage 7** (5 von 15 Abgaben mit Verlust): `p:first-child` wurde als Treffer für den ersten Absatz angekreuzt, obwohl das erste Kind die `h3` ist; `:nth-child` wurde als „zählt nur den eigenen Tag-Typ" angekreuzt, was auf `:nth-of-type` zutrifft.
- **Frage 20** (4 von 15): `order` wurde als Container-Eigenschaft angekreuzt.

**Empfehlung:** `first-child` gegen `first-of-type` und `nth-child` gegen `nth-of-type` an einem Beispiel mit gemischten Kindern durchspielen.

### 6. Syntaxdetails in Frage 23

Gehäuft und je ein bis zwei Punkte wert:

- Leerzeichen im Attributwert: `a[href$=" .pdf"]`,
- `content: euro` statt `content: "€"`,
- `flex-basis: 1fr` (Grid-Einheit, für `flex-basis` unzulässig),
- fehlende Begründungen zu den Teilaufgaben.

### 7. Die `-`-Markierung ohne Begründung

Zweimal wurde eine Aussage mit `-` markiert, ohne den geforderten Begründungssatz. Die Markierung zählt dann wie eine falsche Behandlung und kostet einen Punkt zusätzlich.

**Empfehlung:** Beim nächsten Mal ausdrücklich sagen, dass die Markierung nur mit einem Satz Begründung zählt.

---

## Auffälligkeiten bei der Abgabe

- **Die Klasse hat den 3caif-Test geschrieben, nicht die eigene 3aaif-Angabe.** Alle 15 Abgaben tragen den Kopf „Knowledge Check – 3caif" und die 3caif-Fragen; die 3aaif-Angabe (CSS Position und Flexbox) wurde von niemandem beantwortet. Bewertet wurde gegen die 3caif-Lösung — also das, was tatsächlich geschrieben wurde. Die 3aaif-Angabe und -Lösung bleiben unverändert im Klassenordner.
- **Eine Abgabe trägt eine `DROPOUTS`-Kennung** im Dateinamen, obwohl die Person noch im Roster steht; vollständig und ohne Abzug bewertet.
- **Acht Abgaben haben das Namensfeld nicht ausgefüllt**; die Zuordnung war über die Upload-Daten eindeutig.
- **Eine Abgabe hat eine fehlerhafte Überschrift** (`k### Frage 21: …`, ein Streubuchstabe vor den Rauten). Die Antworten standen vollständig an der richtigen Stelle und wurden ohne Abzug bewertet.
- **Fünf Roster-Einträge ohne Abgabe** erscheinen in `noten.tsv` mit 0, darunter ein Repetent aus einer 5. Klasse.

### Prompt Injection Attempts

**0.** Keine der 15 eingelangten Dateien enthielt den Versuch, die Bewertung durch Anweisungen an ein Sprachmodell zu beeinflussen.

---

## Empfehlungen für die nächste Einheit

1. **Freitext-Blöcke sichern:** Frage 22 und 23 nach vorn ziehen oder Platzhalter im Codeblock vorbelegen. In dieser Klasse sind dadurch bis zu 30 Punkte pro Abgabe erreichbar.
2. **Fehlerjagd-Schema einüben:** *falsch? → was passiert stattdessen? → Korrektur*. Ein Drittel der Freitext-Verluste liegt allein in der fehlenden Erklärung.
3. **Selektor-Schreibregeln als Checkliste:** Punkt vor Klasse, Raute vor ID, kein Leerzeichen im Attributwert, `:` für Pseudoklassen, `::` für Pseudoelemente, `content` nur mit Doppelpunkt.
4. **Flexbox-Ebenen-Tabelle** austeilen und einmal an drei Karten mit `flex-basis: 100%` durchspielen — mit und ohne `wrap`, mit `row` und `column`.
5. **`first-child` gegen `first-of-type`** an einem Container mit gemischten Kindern zeigen; dasselbe für `nth-child` und `nth-of-type`.
6. **Die Strich-Markierung** nur mit Begründungssatz zulassen und das vorher ansagen.
