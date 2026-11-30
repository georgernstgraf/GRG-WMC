# TDD-Übung: Klasseliste/Noten mit Deno

Übung zur Vorbereitung auf das WMC-Kolloquium im Dezember (4BKIF, Kolleg).
**Gleiche 7 Inhalte wie das Kolloquium** (map, filter, reduce, sort, find
auf einer Klasseliste) — aber jede Aufgabe hat einen kleinen Extraschritt.
So ist es bewusst: Die Übung ist immer ein Stück anspruchsvoller als die
Prüfung, die sie vorbereitet — nie andere Inhalte, nur tiefer.

**Vorstufe:** `Übungen/tdd_arrays_deno/` (allgemeine Arrays-Übung, etwas
schwerer, andere Beispiele). Wer dort war, ist hier richtig.

## Vorbereitung

1. Deno installieren (falls nicht vorhanden): <https://docs.deno.com/runtime/getting_started/installation/>
2. In diesen Ordner wechseln: `cd Übungen/tdd_klasseliste_deno`
3. Tests starten:

```bash
deno task test      # einmal laufen lassen
deno task watch     # dauerhaft — läuft bei jeder Änderung neu
```

Beim ersten Start lädt Deno `@std/assert` von jsr.dev (kurz warten).
Erwartung: **alle Tests rot**. Genau das ist der Ausgangspunkt.

## Der TDD-Zyklus

```
   ┌─────────┐      ┌─────────┐      ┌──────────────┐
   │   ROT   │ ───▶ │  GRÜN   │ ───▶ │ REFAKTORIEREN│ ──┐
   └─────────┘      └─────────┘      └──────────────┘   │
        ▲                                              │
        └──────────────────────────────────────────────┘
```

1. **ROT** — Lies den nächsten Test in `arrays_test.js` ganz genau:
   Welche Beispiele prüft er? Welchen Sonderfall?
2. **GRÜN** — Implementiere in `arrays.js` das Minimum, damit der Test
   läuft. Nicht mehr.
3. **REFAKTORIEREN** — Ist der Test grün, verbessere die Lesbarkeit
   (Variablennamen, kleinere Schritte). Die Tests bleiben grün.

Regeln:

- Die Dateien `arrays_test.js` und `data.js` **nicht** ändern.
- Immer nur **eine** Aufgabe auf einmal — nie mehrere parallel.
- Ein grüner Test bleibt grün: keine früheren Aufgaben kaputt optimieren.
- Sobald alle Aufgaben gelöst sind, sollte `deno task lint` sauber
  durchlaufen (die Stubs in `arrays.js` sind vom Lint ausgenommen,
  weil sie ihre Parameter absichtlich noch nicht benutzen).

## Die Daten

`data.js` exportiert `schueler` — 11 Einträge der Form:

```js
{ name: "Lena Lang", klasse: "4BKIF", noten: [2, 1, 2, 3] }
```

Noten sind Zahlen von 1 (sehr gut) bis 5 (nicht genügend). Achtung:
„Mia Mayer" kommt **zweimal** vor — das gehört so, für Aufgabe 1 und 7.

## Die Aufgaben

| #  | Funktion             | Wie im Kolloquium        | Extraschritt der Übung                     | ★   |
|----|----------------------|--------------------------|--------------------------------------------|-----|
| 1  | `alleNamen`          | Namen extrahieren (map)  | **ohne Duplikate**, Reihenfolge bleibt     | ★   |
| 2  | `nachKlasse`         | filtern                  | Groß-/Kleinschreibung **egal**             | ★   |
| 3  | `sumNoten`           | Summe (reduce)           | über **alle** Notenlisten hinweg (flatten) | ★★  |
| 4  | `durchschnitt`       | Mittelwert, leer → 0     | gerundet auf **1 Nachkommastelle**         | ★★  |
| 5  | `laengsterName`      | längster Eintrag         | **Gleichstand** → erster gewinnt           | ★★  |
| 6  | `sortiereNachName`   | nur aufsteigend          | **asc + desc**, Original unverändert       | ★★★ |
| 7  | `notenVon`           | suchen                   | unbekannter Name → `[]`, gleichnamige → erster | ★★ |

## Abgabe / Kontrolle

Die Übung ist zum Üben — es gibt nichts abzugeben. Zur Kontrolle: alle
Tests grün ist das Ziel. Zeig den Stand beim Kolloquiums-Termin vor.
