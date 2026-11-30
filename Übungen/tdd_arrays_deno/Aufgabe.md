# TDD-Übung: Arrays mit Deno

Übung zur Vorbereitung auf das WMC-Kolloquium (Kolleg). Ziel ist nicht
fertiger Code, sondern der **TDD-Zyklus**: Test lesen → minimal
implementieren → grün sehen → weiter zur nächsten Aufgabe.

## Vorbereitung

1. Deno installieren (falls nicht vorhanden): <https://docs.deno.com/runtime/getting_started/installation/>
2. In diesen Ordner wechseln: `cd Übungen/tdd_arrays_deno`
3. Tests starten:

```bash
deno task test      # einmal laufen lassen
deno task watch     # dauerhaft — läuft bei jeder Änderung neu
```

Beim ersten Start lädt Deno `@std/assert` von jsr.dev (kurz warten).
Erwartung: **fast alle Tests rot** — genau das ist der Ausgangspunkt.
Zwei Tests sind von Anfang an grün: Sie prüfen Nebenbedingungen
(„das Original-Array darf nicht verändert werden", „`size < 1` muss
einen Fehler werfen") und bleiben auch später so grün wie jetzt.

## Der TDD-Zyklus

```
   ┌─────────┐      ┌─────────┐      ┌──────────────┐
   │   ROT   │ ───▶ │  GRÜN   │ ───▶ │ REFAKTORIEREN│ ──┐
   └─────────┘      └─────────┘      └──────────────┘   │
        ▲                                              │
        └──────────────────────────────────────────────┘
```

1. **ROT** — Lies den nächsten Test in `arrays_test.ts` ganz genau:
   Welche Beispiele prüft er? Welchen Sonderfall?
2. **GRÜN** — Implementiere in `arrays.ts` das Minimum, damit der Test
   läuft. Nicht mehr.
3. **REFAKTORIEREN** — Ist der Test grün, verbessere die Lesbarkeit
   (Variablennamen, kleinere Schritte). Die Tests bleiben grün.

Regeln:

- Die Testdatei `arrays_test.ts` **nicht** ändern (Ausnahme: Aufgabe 11).
- Immer nur **eine** Aufgabe auf einmal — nie mehrere Funktionen parallel.
- Ein grüner Test bleibt grün: keine früheren Aufgaben kaputt optimieren.
- Sobald alle Aufgaben gelöst sind, sollte auch `deno task lint` sauber
  durchlaufen (die leeren Stubs in `arrays.ts` sind davon ausgenommen,
  weil sie ihre Parameter absichtlich noch nicht benutzen).

## Die Aufgaben

| #  | Funktion             | Array-Thema                          | Tipp                        | ★   |
|----|----------------------|--------------------------------------|-----------------------------|-----|
| 1  | `sum`                | Aggregieren                          | `reduce`                    | ★   |
| 2  | `evens`              | Filtern                              | `filter`, `%`               | ★   |
| 3  | `toUpperAll`         | Transformieren                       | `map`, `toUpperCase`        | ★   |
| 4  | `longestWord`        | Suchen                               | `reduce` mit Akkumulator    | ★★  |
| 5  | `average`            | Kombinieren (sum + length)           | `sum` wiederverwenden       | ★★  |
| 6  | `unique`             | Deduplizieren                        | `new Set(...)` oder `filter`+`indexOf` | ★★ |
| 7  | `countWords`         | Zählen → Objekt aufbauen             | `reduce` mit Objekt `{}`    | ★★  |
| 8  | `sortProductsByPrice`| Objekte in Arrays sortieren          | `[...arr].sort((a, b) => …)`| ★★★ |
| 9  | `flatten`            | Verschachtelung eine Ebene aufheben  | `flat()` oder `reduce`+`concat` | ★★ |
| 10 | `chunk`              | Zerlegen in Blöcke                   | `slice` in einer Schleife   | ★★★ |
| 11 | `reverseWords`       | **Test zuerst schreiben!**           | siehe unten                 | ★★★ |

## Aufgabe 11 — echter TDD: der Test kommt zuerst

Bei Aufgabe 11 gibt es **keinen fertigen Test**. Ihr schreibt ihn selbst,
*bevor* ihr die Funktion implementiert:

1. `reverseWords` laut Aufgabenstellung: Dreht die Wortreihenfolge
   eines Satzes um. Beispiel: `"Rot grün blau"` → `"blau grün Rot"`.
2. Schreibt in `arrays_test.ts` am Ende einen `Deno.test("…", …)`-Block,
   der mindestens **zwei** Fälle prüft (normale Satz + leeren String).
   Die Vorlage steht als Kommentar ganz unten in der Testdatei.
3. Erst wenn der Test geschrieben ist und **rot** schlägt: Funktion
   implementieren, bis er grün ist.

Das ist der Kern von TDD: der Test definiert das Verhalten, der Code
folgt erst danach.

## Bonus (freiwillig)

- `mostFrequent(words: string[])` — das häufigste Wort (aus Aufgabe 7 ableitbar).
- Eure eigenen Tests für eine Bonusfunktion schreiben, wieder Test zuerst.

## Abgabe / Kontrolle

Die Übung ist zum Üben — es gibt nichts abzugeben. Zur Kontrolle: alle
Tests grün ist das Ziel. Zeig den Stand beim Kolloquiums-Termin vor.
