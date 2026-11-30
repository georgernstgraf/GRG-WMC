/**
 * Tests zur TDD-Übung "Klasseliste/Noten mit Deno".
 *
 * Diese Datei NIEMALS ändern. Ziel: Der Test ist die Wahrheit. Ihre
 * Implementierung in `arrays.js` macht ihn grün.
 *
 * Starten:   deno task test
 * Mit Watch: deno task watch
 */

import { assertEquals } from "@std/assert";
import {
  alleNamen,
  durchschnitt,
  laengsterName,
  nachKlasse,
  notenVon,
  sortiereNachName,
  sumNoten,
} from "./arrays.js";
import { schueler } from "./data.js";

// Hilfsfunktion: reduziert ein Schüler:innen-Array auf die Namen
const namen = (arr) => arr.map((s) => s.name);

// ---------------------------------------------------------------- Aufgabe 1

Deno.test("alleNamen: Duplikate raus, erstes Vorkommen gewinnt", () => {
  assertEquals(alleNamen(schueler), [
    "Lena Lang",
    "Max Maier",
    "Nina Nowak",
    "Otto Orthofer",
    "Pia Pichler",
    "Quentin Qual",
    "Rita Reiter",
    "Sam Steiner",
    "Tina Tanzer",
    "Mia Mayer",
  ]);
});

Deno.test("alleNamen: leeres Array liefert leeres Array", () => {
  assertEquals(alleNamen([]), []);
});

// ---------------------------------------------------------------- Aufgabe 2

Deno.test("nachKlasse: Groß-/Kleinschreibung ist egal", () => {
  assertEquals(namen(nachKlasse(schueler, "4bkif")), [
    "Lena Lang",
    "Nina Nowak",
    "Otto Orthofer",
    "Quentin Qual",
    "Sam Steiner",
    "Mia Mayer",
  ]);
});

Deno.test("nachKlasse: unbekannte Klasse liefert leeres Array", () => {
  assertEquals(nachKlasse(schueler, "9XYZ"), []);
});

// ---------------------------------------------------------------- Aufgabe 3

Deno.test("sumNoten: Summe über alle Notenlisten hinweg", () => {
  assertEquals(sumNoten(schueler), 90);
});

Deno.test("sumNoten: leeres Array ergibt 0", () => {
  assertEquals(sumNoten([]), 0);
});

// ---------------------------------------------------------------- Aufgabe 4

Deno.test("durchschnitt: gerundet auf 1 Nachkommastelle", () => {
  assertEquals(durchschnitt([2, 1, 2, 3]), 2);
  assertEquals(durchschnitt([3, 3, 2]), 2.7);
  assertEquals(durchschnitt([1, 2]), 1.5);
});

Deno.test("durchschnitt: leeres Array ergibt 0", () => {
  assertEquals(durchschnitt([]), 0);
});

// ---------------------------------------------------------------- Aufgabe 5

Deno.test("laengsterName: längster Name gefunden", () => {
  assertEquals(laengsterName(schueler), "Otto Orthofer");
});

Deno.test("laengsterName: bei Gleichstand gewinnt der erste", () => {
  assertEquals(laengsterName([{ name: "ab" }, { name: "cd" }]), "ab");
});

Deno.test("laengsterName: leeres Array ergibt leeren String", () => {
  assertEquals(laengsterName([]), "");
});

// ---------------------------------------------------------------- Aufgabe 6

Deno.test("sortiereNachName: aufsteigend (asc)", () => {
  assertEquals(namen(sortiereNachName(schueler, "asc")), [
    "Lena Lang",
    "Max Maier",
    "Mia Mayer",
    "Mia Mayer",
    "Nina Nowak",
    "Otto Orthofer",
    "Pia Pichler",
    "Quentin Qual",
    "Rita Reiter",
    "Sam Steiner",
    "Tina Tanzer",
  ]);
});

Deno.test("sortiereNachName: absteigend (desc)", () => {
  assertEquals(namen(sortiereNachName(schueler, "desc")), [
    "Tina Tanzer",
    "Sam Steiner",
    "Rita Reiter",
    "Quentin Qual",
    "Pia Pichler",
    "Otto Orthofer",
    "Nina Nowak",
    "Mia Mayer",
    "Mia Mayer",
    "Max Maier",
    "Lena Lang",
  ]);
});

Deno.test("sortiereNachName: Original-Array unverändert", () => {
  sortiereNachName(schueler, "asc");
  assertEquals(namen(schueler), [
    "Lena Lang",
    "Max Maier",
    "Nina Nowak",
    "Otto Orthofer",
    "Pia Pichler",
    "Quentin Qual",
    "Rita Reiter",
    "Sam Steiner",
    "Tina Tanzer",
    "Mia Mayer",
    "Mia Mayer",
  ]);
});

// ---------------------------------------------------------------- Aufgabe 7

Deno.test("notenVon: Notenliste per Name gefunden", () => {
  assertEquals(notenVon(schueler, "Otto Orthofer"), [2, 2, 2, 2]);
});

Deno.test("notenVon: bei gleichnamigen Einträgen zählt der erste", () => {
  assertEquals(notenVon(schueler, "Mia Mayer"), [4, 4, 3]);
});

Deno.test("notenVon: unbekannter Name liefert leeres Array", () => {
  assertEquals(notenVon(schueler, "Xavier Xanter"), []);
});
