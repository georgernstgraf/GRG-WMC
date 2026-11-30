// MUSTERLÖSUNG — nur für den Trainer, nicht für die Schülerin freigeben,
// solange sie übt. Macht alle Tests in `arrays_test.js` grün.

export function alleNamen(schueler) {
  return [...new Set(schueler.map((s) => s.name))];
}

export function nachKlasse(schueler, klasse) {
  return schueler.filter((s) => s.klasse.toLowerCase() === klasse.toLowerCase());
}

export function sumNoten(schueler) {
  return schueler
    .map((s) => s.noten)
    .flat()
    .reduce((summe, note) => summe + note, 0);
}

export function durchschnitt(noten) {
  if (noten.length === 0) return 0;
  const summe = noten.reduce((acc, note) => acc + note, 0);
  return Math.round((summe / noten.length) * 10) / 10;
}

export function laengsterName(schueler) {
  return schueler.reduce(
    (laengster, s) => (s.name.length > laengster.length ? s.name : laengster),
    "",
  );
}

export function sortiereNachName(schueler, reihenfolge) {
  const kopie = [...schueler].sort((a, b) => a.name.localeCompare(b.name));
  return reihenfolge === "desc" ? kopie.reverse() : kopie;
}

export function notenVon(schueler, name) {
  const gefunden = schueler.find((s) => s.name === name);
  return gefunden ? gefunden.noten : [];
}
