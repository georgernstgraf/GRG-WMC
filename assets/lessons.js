/* =========================================================================
   GRG-WMC — Lesson-Manifest (Single Source of Truth für die Navigation, #21).

   Enthält alle Lessons der Lernplattform, gruppiert wie die Landing Page.
   Felder je Lesson:
     path  — Pfad unterhalb des Repo-Roots. Bewusst **genau ein Pfad pro
             Zeile** in doppelten Anführungszeichen: die Manifest-Probe
             extrahiert die Pfade per grep und prüft Existenz + Gegenprobe
             (jede Lesson im Manifest, jeder Manifest-Pfad existiert).
     title — Titel der Lesson (so wie im bisherigen Navigator).
     blurb — Ein-Zeiler „Worum geht's“ (leer, wenn die Lesson keinen hat).
     group — Kennung aus window.SITE.lessonGroups (Reihenfolge dort = Anzeige).

   Wird von assets/loader.js VOR assets/nav.js geladen (Daten vor Logik).
   Die Root-index.html rendert ihre Liste aus diesem Manifest; die Sidebar
   in assets/nav.js markiert die aktuelle Lesson per exaktem Pfadvergleich.
   Kohortenkopien unter <klasse>/YYYY-MM-DD__thema/ stehen bewusst nicht
   im Manifest — sie sind Kopien, keine eigenen Lessons und bleiben ohne
   Leisten.
   ========================================================================= */
window.SITE = window.SITE || {};

window.SITE.lessonGroups = [
  { id: "km3", label: "KM3 — Webseiten: Auszeichnung, Formatierung, Skript-Einstieg (Jahr 1)" },
  { id: "sa", label: "SA — Schulautonome Themen (Jahr 1)" },
  { id: "km8", label: "KM8 — Webservices, Formulare & REST (Jahr 2)" }
];

window.SITE.lessons = [
  { path: "unterricht/KM3-01-tooling-git/lesson.html", title: "Werkzeuge & Git", blurb: "Vom leeren Ordner ins Repository: Tooling, Terminal, Git-Workflow", group: "km3" },
  { path: "unterricht/KM3-02-html-basics/lesson.html", title: "HTML-Grundlagen", blurb: "Struktur statt Deko: die „Über mich“-Seite", group: "km3" },
  { path: "unterricht/KM3-03-css-basics/lesson.html", title: "CSS-Grundlagen", blurb: "Drei Wege zur Formatierung — und das Box-Model", group: "km3" },
  { path: "unterricht/KM3-04-css-selektoren/lesson.html", title: "CSS-Selektoren", blurb: "Der Selektor als Adresse: Kombinatoren, Struktur, Zustand, Attribute, Spezifität — mit Selektoren-Labor", group: "km3" },
  { path: "unterricht/KM3-05-flexbox/lesson.html", title: "Flexbox", blurb: "Haupt- und Querachse, Verteilen, Ausrichten, Wachsen — der Merch-Stand als Übung", group: "km3" },
  { path: "unterricht/KM3-06-css-grid/lesson.html", title: "CSS Grid", blurb: "Zeilen und Spalten auf einmal: fr, Linien, Template-Areas, auto-fit — die Termine-Seite", group: "km3" },
  { path: "unterricht/SA-01-css-animationen/lesson.html", title: "CSS-Animationen", blurb: "Lichter, Kugeln, Konfetti: @keyframes, transition und wie der Browser Animationen an die GPU abgibt — mit Weihnachtsbaum-Demo", group: "sa" },
  { path: "unterricht/KM8-01-html-formulare/lesson.html", title: "HTML-Formulare & HTTP-POST", blurb: "Vom Formular zum Server: action, method, GET vs. POST und der Request dahinter", group: "km8" }
];
