/**
 * TDD-Übung: Klasseliste/Noten mit Deno
 * =====================================
 *
 * Gleiche 7 Inhalte wie das Dezember-Kolloquium (map, filter, reduce,
 * sort, find auf einer Klasseliste) — aber jede Aufgabe hat einen
 * kleinen Extraschritt. Das ist bewusst so: Die Übung ist immer ein
 * Stück anspruchsvoller als die Prüfung, die sie vorbereitet.
 *
 * Alle Funktionen hier sind Stubs, die einen Fehler werfen. Ihre Tests
 * in `arrays_test.js` sind bereits geschrieben — und alle rot.
 *
 * Vorstufe: `Übungen/tdd_arrays_deno/` (allgemeine Arrays-Übung).
 *
 * TDD-Zyklus:  1. ROT — Test lesen  2. GRÜN — minimal implementieren
 *              3. REFAKTORIEREN — aufräumen, Tests bleiben grün
 */

/** 1. Alle Namen OHNE Duplikate, Reihenfolge des ersten Vorkommens. */
export function alleNamen(schueler) {
  throw new Error("Noch nicht implementiert.");
}

/** 2. Nur die Schüler:innen der Klasse — Groß-/Kleinschreibung egal. */
export function nachKlasse(schueler, klasse) {
  throw new Error("Noch nicht implementiert.");
}

/**
 * 3. Summe über ALLE Notenlisten aller Schüler:innen hinweg
 *    (erst eine Ebene abflachen, dann addieren). Leeres Array → 0.
 */
export function sumNoten(schueler) {
  throw new Error("Noch nicht implementiert.");
}

/**
 * 4. Durchschnitt einer Notenliste, gerundet auf 1 Nachkommastelle
 *    (Tipp: Math.round(x * 10) / 10). Leeres Array → 0.
 */
export function durchschnitt(noten) {
  throw new Error("Noch nicht implementiert.");
}

/** 5. Der längste Name. Bei Gleichstand gewinnt der zuerst gefundene. */
export function laengsterName(schueler) {
  throw new Error("Noch nicht implementiert.");
}

/**
 * 6. NEUES Array, nach Name sortiert: reihenfolge "asc" oder "desc".
 *    Das Original-Array darf NICHT verändert werden!
 */
export function sortiereNachName(schueler, reihenfolge) {
  throw new Error("Noch nicht implementiert.");
}

/**
 * 7. Die Notenliste zum Namen. Unbekannter Name → [].
 *    Bei gleichnamigen Einträgen zählt der erste.
 */
export function notenVon(schueler, name) {
  throw new Error("Noch nicht implementiert.");
}
