/**
 * Tests zur TDD-Übung "Arrays mit Deno".
 *
 * Diese Datei NIEMALS ändern (außer bei Aufgabe 11 — dort steht, wie).
 * Ziel: Der Test ist die Wahrheit. Ihre Implementierung in `arrays.ts`
 * macht ihn grün.
 *
 * Starten:   deno task test
 * Mit Watch: deno task watch
 */

import {
  assertEquals,
  assertThrows,
} from "@std/assert";
import {
  average,
  chunk,
  countWords,
  evens,
  flatten,
  longestWord,
  sortProductsByPrice,
  sum,
  toUpperAll,
  unique,
  type Product,
} from "./arrays.ts";

// ---------------------------------------------------------------- Aufgabe 1

Deno.test("sum addiert alle Zahlen", () => {
  assertEquals(sum([1, 2, 3, 4]), 10);
});

Deno.test("sum mit negativen und Dezimalzahlen", () => {
  assertEquals(sum([-5, 5, 2.5]), 2.5);
});

Deno.test("sum von leerem Array ist 0", () => {
  assertEquals(sum([]), 0);
});

// ---------------------------------------------------------------- Aufgabe 2

Deno.test("evens filtert die geraden Zahlen heraus", () => {
  assertEquals(evens([1, 2, 3, 4, 5, 6]), [2, 4, 6]);
});

Deno.test("evens ohne gerade Zahlen liefert leeres Array", () => {
  assertEquals(evens([7, 3, 1]), []);
});

Deno.test("evens von leerem Array liefert leeres Array", () => {
  assertEquals(evens([]), []);
});

// ---------------------------------------------------------------- Aufgabe 3

Deno.test("toUpperAll macht aus allen Wörtern Großbuchstaben", () => {
  assertEquals(toUpperAll(["deno", "test", "tdd"]), ["DENO", "TEST", "TDD"]);
});

Deno.test("toUpperAll von leerem Array liefert leeres Array", () => {
  assertEquals(toUpperAll([]), []);
});

// ---------------------------------------------------------------- Aufgabe 4

Deno.test("longestWord findet das längste Wort", () => {
  assertEquals(longestWord(["Katze", "Elefant", "Ei"]), "Elefant");
});

Deno.test("longestWord bei Gleichstand gewinnt das erste", () => {
  assertEquals(longestWord(["ab", "cd", "ef"]), "ab");
});

Deno.test("longestWord von leerem Array ist leerer String", () => {
  assertEquals(longestWord([]), "");
});

// ---------------------------------------------------------------- Aufgabe 5

Deno.test("average bildet den Durchschnitt", () => {
  assertEquals(average([2, 4, 6]), 4);
  assertEquals(average([1, 2]), 1.5);
});

Deno.test("average von leerem Array ist 0", () => {
  assertEquals(average([]), 0);
});

// ---------------------------------------------------------------- Aufgabe 6

Deno.test("unique entfernt Duplikate, erstes Vorkommen gewinnt", () => {
  assertEquals(unique(["a", "b", "a", "c", "b"]), ["a", "b", "c"]);
});

Deno.test("unique ohne Duplikate lässt alles unverändert", () => {
  assertEquals(unique(["deno", "tdd"]), ["deno", "tdd"]);
});

// ---------------------------------------------------------------- Aufgabe 7

Deno.test("countWords zählt die Häufigkeit als Objekt", () => {
  assertEquals(countWords(["apfel", "birne", "apfel"]), {
    apfel: 2,
    birne: 1,
  });
});

Deno.test("countWords von leerem Array ist leeres Objekt", () => {
  assertEquals(countWords([]), {});
});

// ---------------------------------------------------------------- Aufgabe 8

const warenhaus: Product[] = [
  { name: "Tastatur", price: 49.9 },
  { name: "Maus", price: 19.9 },
  { name: "Monitor", price: 129.0 },
];

Deno.test("sortProductsByPrice sortiert aufsteigend", () => {
  const result = sortProductsByPrice(warenhaus, "asc");
  assertEquals(
    result.map((p) => p.name),
    ["Maus", "Tastatur", "Monitor"],
  );
});

Deno.test("sortProductsByPrice sortiert absteigend", () => {
  const result = sortProductsByPrice(warenhaus, "desc");
  assertEquals(
    result.map((p) => p.name),
    ["Monitor", "Tastatur", "Maus"],
  );
});

Deno.test("sortProductsByPrice ändert das Original-Array nicht", () => {
  assertEquals(warenhaus[0].name, "Tastatur");
});

// ---------------------------------------------------------------- Aufgabe 9

Deno.test("flatten macht aus verschachtelten Arrays eine Ebene", () => {
  assertEquals(flatten([[1, 2], [3], [4, 5]]), [1, 2, 3, 4, 5]);
});

Deno.test("flatten von leerem Array liefert leeres Array", () => {
  assertEquals(flatten([]), []);
});

// ---------------------------------------------------------------- Aufgabe 10

Deno.test("chunk teilt in Blöcke der Größe size", () => {
  assertEquals(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
});

Deno.test("chunk mit größerer size liefert einen Block", () => {
  assertEquals(chunk([1, 2, 3], 10), [[1, 2, 3]]);
});

Deno.test("chunk mit size < 1 wirft einen Fehler", () => {
  assertThrows(() => chunk([1, 2, 3], 0), Error);
});

// ---------------------------------------------------------------- Aufgabe 11
// TDD-Aufgabe: Hier steht Ihr eigener Test — aber erst schreiben,
// dann `reverseWords` implementieren! Die Anleitung steht in Aufgabe.md.
//
// Schritt 1: Diese Zeile oben zu den Imports hinzufügen:
//   import { reverseWords } from "./arrays.ts";
// Schritt 2: Diesen Test entkommentieren (und um einen weiteren
//            Randfall ergänzen — z. B. den leeren String):
// Deno.test("reverseWords dreht die Wortreihenfolge um", () => {
//   assertEquals(reverseWords("Rot grün blau"), "blau grün Rot");
// });
// Schritt 3: Test laufen lassen → er muss ROT sein.
// Schritt 4: Erst jetzt `reverseWords` in arrays.ts implementieren.
