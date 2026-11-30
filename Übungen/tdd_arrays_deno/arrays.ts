/**
 * TDD-Übung: Arrays mit Deno
 * ==========================
 *
 * Alle Funktionen hier sind Stubs (leere Gerüste), die einen Fehler
 * werfen. Ihre Tests in `arrays_test.ts` sind bereits geschrieben —
 * und alle rot. Das ist der bewusste Ausgangspunkt von TDD.
 *
 * Ihr Job: Funktion für Funktion implementieren, bis der jeweilige
 * Test grün ist. Immer im TDD-Zyklus arbeiten:
 *
 *   1. ROT    — Test lesen: Was genau wird erwartet?
 *   2. GRÜN   — Minimal implementieren, bis der Test läuft.
 *   3. REFAKTORIEREN — Aufräumen, wenn es grün ist.
 *
 * Reihenfolge der Aufgaben siehe `Aufgabe.md`.
 */

/** Ein Produkt für die Aufgaben mit Objekten in Arrays. */
export interface Product {
  name: string;
  price: number;
}

/** 1. Liefert die Summe aller Zahlen im Array. Leeres Array → 0. */
export function sum(numbers: number[]): number {
  throw new Error("Noch nicht implementiert.");
}

/** 2. Liefert nur die geraden Zahlen (Reihenfolge beibehalten). */
export function evens(numbers: number[]): number[] {
  throw new Error("Noch nicht implementiert.");
}

/** 3. Wandelt alle Wörter in Großbuchstaben um (map). */
export function toUpperAll(words: string[]): string[] {
  throw new Error("Noch nicht implementiert.");
}

/** 4. Liefert das längste Wort. Bei Gleichstand das zuerst gefundene. */
export function longestWord(words: string[]): string {
  throw new Error("Noch nicht implementiert.");
}

/** 5. Liefert den Durchschnitt. Leeres Array → 0. */
export function average(numbers: number[]): number {
  throw new Error("Noch nicht implementiert.");
}

/**
 * 6. Entfernt Duplikate — die Reihenfolge des ersten Vorkommens bleibt.
 *    ["a", "b", "a"] → ["a", "b"]
 */
export function unique(words: string[]): string[] {
  throw new Error("Noch nicht implementiert.");
}

/** 7. Zählt, wie oft jedes Wort vorkommt. Ergebnis: ein Objekt. */
export function countWords(words: string[]): Record<string, number> {
  throw new Error("Noch nicht implementiert.");
}

/** 8. Sortiert Produkte aufsteigend ("asc") oder absteigend ("desc") nach Preis. */
export function sortProductsByPrice(
  products: Product[],
  order: "asc" | "desc",
): Product[] {
  throw new Error("Noch nicht implementiert.");
}

/** 9. Flacht ein verschachteltes Zahlen-Array eine Ebene ab. */
export function flatten(nested: number[][]): number[] {
  throw new Error("Noch nicht implementiert.");
}

/** 10. Teilt ein Array in Blöcke der Größe `size`. size < 1 → Fehler. */
export function chunk(numbers: number[], size: number): number[][] {
  throw new Error("Noch nicht implementiert.");
}

/**
 * 11. TDD-Aufgabe: Dreht die Wortreihenfolge eines Satzes um.
 *     "Rot grün blau" → "blau grün Rot"
 *     Erst den Test schreiben (siehe Aufgabe.md), dann implementieren!
 */
export function reverseWords(sentence: string): string {
  throw new Error("Noch nicht implementiert — schreiben Sie zuerst den Test!");
}
