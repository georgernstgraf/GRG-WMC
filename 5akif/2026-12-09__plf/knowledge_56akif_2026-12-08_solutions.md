# Lösungen – Wissensüberprüfung React (Lektionen 1.1–2.1) – 56AKIF – 2026-12-08

<sub>Version 2</sub>

Wertung je Aussage: +1 Punkt, wenn sie richtig behandelt ist (korrekt
angekreuzt oder korrekt leer gelassen), −1 Punkt, wenn sie falsch behandelt
ist (fälschlich angekreuzt oder fälschlich leer gelassen). Pro Frage
höchstens 4 und mindestens 0 Punkte – eine Frage kann nicht negativ ausgehen.
Eine mit `[-]` markierte Aussage zählt 0 Punkte (weder +1 noch −1); die
Begründung wird gelesen, ändert an der Wertung aber nichts.
Gesamt: 52 Punkte.

## Teil A – Theorie zu React

### 1. Bedingtes Rendern: Was erscheint im DOM?

Richtig: ☑ ☑ ☐ ☐

1. ☑ – `flights.length` ist `0`; `0 && …` liefert `0`, und React rendert Zahlen – also „0“.
2. ☑ – `gate` ist `undefined` (falsy), der Ternary liefert den Else-Zweig.
3. ☐ – `0 > 0` ist `false`; `false` rendert React nicht.
4. ☐ – Der Leerstring ist ebenfalls falsy, es erscheint weiterhin „Kein Gate“.

### 2. JSX-Regeln

Richtig: ☑ ☐ ☑ ☐

1. ☑ – `class` ist in JavaScript für Klassen reserviert, daher `className`.
2. ☐ – Inline-Styles werden in JSX als Objekt übergeben, nicht als String; Eigenschaften in camelCase.
3. ☑ – Äußere `{}` = JSX-Ausdruck, innere `{}` = Objekt-Literal.
4. ☐ – In JSX müssen Elemente ohne Inhalt selbstschließend mit `/>` geschrieben werden.

### 3. State verändern

Richtig: ☑ ☐ ☑ ☑

1. ☑ – Direkte Mutation + gleiche Referenz → React bemerkt die Änderung nicht.
2. ☐ – Der Setter-Aufruf allein genügt nicht, die Referenz muss sich ändern.
3. ☑ – `map` + Spread erzeugt neues Array und neues Objekt.
4. ☑ – Callback-Form garantiert den aktuellsten Vorwert.

### 4. Props, Datenfluss und Hooks

Richtig: ☐ ☐ ☑ ☐

1. ☐ – Props sind in der Kindkomponente unveränderlich; Rückmeldung nur über Callbacks.
2. ☐ – Rules of Hooks: keine Hooks in Bedingungen oder Schleifen.
3. ☑ – Unidirektionaler Datenfluss: Props nach unten, Event-Handler nach oben.
4. ☐ – Vite sammelt alle CSS-Dateien in einem Stylesheet; Regeln gelten für die ganze Seite (erst CSS Modules kapseln).

### 5. Listen rendern

Richtig: ☑ ☑ ☐ ☐

1. ☑ – Listen-Elemente brauchen ein eindeutiges `key`, sonst warnt React.
2. ☑ – `<FlightCard key={flight.id} … />` in `FlightBoard`: stabile ID aus den Daten.
3. ☐ – `key` ist kein normales Prop und in der Komponente nicht zugänglich.
4. ☐ – `.sort()` mutiert das Original, deshalb vorher mit `[...flights]` kopieren.

## Teil B – Die Beispielprojekte (FlugBoard)

### 6. FlugBoard 2.1: Komponenten im Screenshot erkennen

Richtig: ☐ ☑ ☑ ☐

1. ☐ – `SearchBar` enthält nur das Texteingabefeld links; die Auswahlfelder gehören zu `FilterBar`.
2. ☑ – Die farbige „Status-Pill“ rendert `FlightStatusBadge` (innerhalb jeder `FlightCard`).
3. ☑ – Das Select „Alle Typen“ ist das erste Auswahlfeld in `FilterBar`.
4. ☐ – `FlightDetail` ist das Detail-Panel nach Klick auf eine Zeile, nicht die Tabelle.

### 7. FlugBoard 1.5: Einen Flug auswählen

Richtig: ☐ ☑ ☑ ☐

1. ☐ – `selectedFlight` ist State in `App`, eine gemeinsame Auswahl für beide Tafeln (Lifting State Up).
2. ☑ – `onFlightSelect={setSelectedFlight}` in `App`.
3. ☑ – `onSelect={onFlightSelect}` in `FlightBoard`.
4. ☐ – Aufruf ist `onSelect(flight)`, also das ganze Flight-Objekt.

### 8. FlugBoard 1.5: Die Filter-Buttons „Alle / Abflüge / Ankünfte“

Richtig: ☑ ☐ ☐ ☑

1. ☑ – `useState<ViewFilter>('all')` mit `'all' | 'departure' | 'arrival'`.
2. ☐ – `showDepartures` ist dann `false`, die Abflugtafel wird gar nicht gerendert.
3. ☐ – `departures`/`arrivals` werden bei jedem Rendern abgeleitet (filter + sortByTime), kein State.
4. ☑ – Arrow Function verhindert den sofortigen Aufruf beim Rendern.

### 9. FlugBoard 2.1: Die Suche

Richtig: ☑ ☑ ☐ ☑

1. ☑ – `searchQuery` in `App`; `SearchBar` ist eine Controlled Component ohne eigenen State.
2. ☑ – `onChange={setSearchQuery}` in `App`, `onChange(e.target.value)` im Input.
3. ☐ – `SearchBar` meldet nur den Text (`onChange(e.target.value)`); gefiltert wird in `App` (`filtered` aus `flights` und `searchQuery`).
4. ☑ – `toLowerCase()` auf Query und auf `flightNumber`, `airline`, `airport`.

### 10. FlugBoard 2.1: FilterBar und Zurücksetzen

Richtig: ☑ ☐ ☐ ☑

1. ☑ – `handleReset` in `App` setzt alle drei States zurück.
2. ☐ – `FilterBar` hat keinen eigenen State; Werte kommen als Props `typeFilter`/`statusFilter`.
3. ☐ – `hasActiveFilters` wird bei jedem Rendern aus den drei States abgeleitet.
4. ☑ – `{hasActiveFilters && <button …>Zurücksetzen</button>}`.

### 11. FlugBoard 2.1: Leere Tafel nach dem Filtern

Richtig: ☐ ☑ ☑ ☑

1. ☐ – Der Button wird nur mit `onReset && …` gerendert; ohne aktive Filter ist `onReset` `undefined`.
2. ☑ – Bedingte Übergabe von `handleReset` bzw. `undefined` in `App`.
3. ☑ – `<EmptyState onReset={onResetFilters} />` in `FlightBoard`.
4. ☑ – Beide Wege enden in `handleReset` (über `onReset` von `FilterBar` bzw. `onResetFilters` → `onReset`).

### 12. FlugBoard 2.1: Formular anzeigen und Flug hinzufügen

Richtig: ☐ ☑ ☐ ☑

1. ☐ – `AddFlightForm` ruft nur `onAdd(newFlight)` auf; `setFlights` steckt in `handleAddFlight` in `App`.
2. ☑ – Alle Formularfelder sind lokaler State (Controlled Inputs) in `AddFlightForm`.
3. ☐ – `handleAddFlight` in `App` setzt `showAddForm` auf `false`; `onCancel` wird nur vom Abbrechen-Button aufgerufen.
4. ☑ – Der Toggle-Button steht als `children` im `AirportHeader` und ruft `setShowAddForm((v) => !v)` auf.

### 13. FlugBoard 2.1: Absenden und Validierung

Richtig: ☐ ☐ ☐ ☑

1. ☐ – Die Eingabe wird vor dem Test mit `trim().toUpperCase()` normalisiert, „os123“ wird also zu „OS123“ und ist gültig.
2. ☐ – Gate ist optional und wird nicht validiert (leer → `undefined`).
3. ☐ – Die `id` erzeugt `AddFlightForm` mit `Date.now()`.
4. ☑ – `setErrors(errs)` und `return` vor `onAdd`.
