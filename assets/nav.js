/* =========================================================================
   GRG-WMC — Docs-Panels: Lernplattform-Navigation + In-Page-TOC (#21).
   Übernommen aus GRG-PMM assets/nav.js (#65); Code ab (function () {
   byte-identisch mit der Referenz.

   Zwei klappbare Panels (natives <dialog> + showModal()), Standard zu,
   immer sichtbare Toggles — die Lesson-Spalte bleibt für Unterricht und
   Beamer unangetastet:
     - links: die Lernplattform-Navigation aus dem Lesson-Manifest
       (assets/lessons.js), gruppiert, aktuelle Lesson markiert;
     - rechts: das Inhaltsverzeichnis der aktuellen Lesson (h2/h3), Anker
       zur Laufzeit synthetisiert, Scrollspy markiert die Leseposition.

   Gating (kein Zusatz-Chrome auf fremden Seiten):
     - Root-Landing und alle Seiten unter `unterricht/` bekommen Toggles +
       Navigation; die aktuelle-Lesson-Markierung und das TOC gibt es nur
       bei exaktem Manifest-Treffer (dekodierter Pfadvergleich gegen
       __SITE_ROOT__). Kohorten-, Selbststudium- und Referenzseiten bleiben
       unangetastet. beispiele/<slug>-Seiten (z. B. methodik.html) bekommen
       die Navigation als Rückweg (keine Sackgasse), aber kein TOC.

   Fokus/ARIA: die Panels sind benannte Dialoge im Top-Layer (auch über
   Badge und Sankey-iframes), showModal() macht den Hintergrund inaktiv
   und setzt den Fokus ins Panel; beim Schließen kehrt er zum Toggle
   zurück. Nur ein Panel gleichzeitig offen. Ohne HTMLDialogElement tut
   das Skript bewusst nichts (Altbrowser behalten das bisherige Layout).

   Wird über assets/loader.js NACH assets/lessons.js auf jeder Seite
   geladen (Daten vor Logik).
   ========================================================================= */
(function () {
  "use strict";

  // Feature-Weiche: ohne <dialog> (Altbrowser) kein Panels-Pattern.
  if (typeof HTMLDialogElement === "undefined") { return; }

  var SITE = window.SITE || {};
  var LESSONS = SITE.lessons;
  var GRUPPEN = SITE.lessonGroups;
  var ROOT = window.__SITE_ROOT__ || "";
  if (!LESSONS || !GRUPPEN || !ROOT) { return; }

  // ---------- Aktueller Pfad relativ zum Repo-Root (dekodiert, exakt) ----------
  function relPfad() {
    var href = location.href.split("#")[0].split("?")[0];
    var base = ROOT.split("#")[0].split("?")[0];
    try {
      href = decodeURIComponent(href);
      base = decodeURIComponent(base);
    } catch (e) {
      // Pfade behalten, wie sie sind — Vergleich fällt dann exakt aus
    }
    if (href.indexOf(base) !== 0) { return null; }
    return href.slice(base.length);
  }

  var REL = relPfad();
  if (REL === null) { return; }

  var IST_LANDING = (REL === "" || REL === "index.html");
  var IST_UNTERRICHT = REL.indexOf("unterricht/") === 0;
  if (!IST_LANDING && !IST_UNTERRICHT) { return; }

  var MANIFEST_TREFFER = null;
  for (var m = 0; m < LESSONS.length; m++) {
    if (LESSONS[m] && LESSONS[m].path === REL) { MANIFEST_TREFFER = LESSONS[m]; break; }
  }

  // ---------- Präfix (z. B. „SA-00") aus dem Lesson-Slug ----------
  function praefix(path) {
    var slug = path.split("/")[1] || "";
    var teile = slug.split("-");
    return teile.length >= 2 ? (teile[0] + "-" + teile[1]) : slug;
  }

  // ---------- Navigation aus dem Manifest (Sidebar-Inhalt) ----------
  function navInhalt() {
    var nav = document.createElement("nav");
    nav.className = "site-nav";
    nav.setAttribute("aria-label", "Lernplattform-Navigation");
    for (var g = 0; g < GRUPPEN.length; g++) {
      var gruppe = GRUPPEN[g];
      var eintraege = [];
      for (var l = 0; l < LESSONS.length; l++) {
        if (LESSONS[l] && LESSONS[l].group === gruppe.id) { eintraege.push(LESSONS[l]); }
      }
      if (!eintraege.length) { continue; }
      var abschnitt = document.createElement("div");
      abschnitt.className = "nav-gruppe";
      var kopf = document.createElement("div");
      kopf.className = "baustein";
      kopf.textContent = gruppe.label;
      abschnitt.appendChild(kopf);
      var liste = document.createElement("ul");
      liste.className = "nav-liste";
      for (var e = 0; e < eintraege.length; e++) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = ROOT + eintraege[e].path;
        a.textContent = eintraege[e].title;
        if (MANIFEST_TREFFER && MANIFEST_TREFFER === eintraege[e]) {
          a.setAttribute("aria-current", "page");
        }
        li.appendChild(a);
        liste.appendChild(li);
      }
      abschnitt.appendChild(liste);
      nav.appendChild(abschnitt);
    }
    return nav;
  }

  // ---------- Landing: Liste inline rendern (statt handgepflegtem HTML) ----------
  function landingRendern(mount) {
    for (var g = 0; g < GRUPPEN.length; g++) {
      var gruppe = GRUPPEN[g];
      var abschnitt = document.createElement("section");
      var kopf = document.createElement("div");
      kopf.className = "baustein";
      kopf.textContent = gruppe.label;
      abschnitt.appendChild(kopf);
      var liste = document.createElement("ul");
      for (var l = 0; l < LESSONS.length; l++) {
        var lesson = LESSONS[l];
        if (!lesson || lesson.group !== gruppe.id) { continue; }
        var li = document.createElement("li");
        li.appendChild(document.createTextNode(praefix(lesson.path) + " — "));
        var a = document.createElement("a");
        a.href = ROOT + lesson.path;
        a.textContent = lesson.title;
        li.appendChild(a);
        if (lesson.blurb) {
          li.appendChild(document.createTextNode(" · "));
          var cmt = document.createElement("span");
          cmt.className = "cmt";
          cmt.textContent = "(" + lesson.blurb + ")";
          li.appendChild(cmt);
        }
        liste.appendChild(li);
      }
      abschnitt.appendChild(liste);
      mount.appendChild(abschnitt);
    }
  }

  // ---------- In-Page-TOC (h2/h3) ----------
  function slugify(text) {
    var s = text.toLowerCase()
      .replace(/ä/g, "ae").replace(/ö/g, "oe")
      .replace(/ü/g, "ue").replace(/ß/g, "ss")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    return s || "abschnitt";
  }

  function tocBauen() {
    var alle = document.querySelectorAll("h2, h3");
    var vergeben = {};
    // Vorhandene ids respektieren (z. B. methodik.html) — synthetisierte
    // dürfen nie kollidieren, also auch die bestehenden zählen.
    var mitId = document.querySelectorAll("[id]");
    for (var v = 0; v < mitId.length; v++) { vergeben[mitId[v].id] = true; }

    var kopfzeilen = [];
    for (var i = 0; i < alle.length; i++) {
      var h = alle[i];
      // Quiz-Titel-Badges (injizierte h3.quiz-badge) gehören nicht ins TOC
      if (h.classList.contains("quiz-badge")) { continue; }
      // Eigenes Panel-Markup (Dialoge) ausklammern
      if (h.closest && h.closest("dialog")) { continue; }
      if (!h.id) {
        var basis = slugify(h.textContent);
        var kandidat = basis;
        var n = 2;
        while (vergeben[kandidat]) { kandidat = basis + "-" + n; n++; }
        h.id = kandidat;
      }
      vergeben[h.id] = true;
      kopfzeilen.push(h);
    }
    if (!kopfzeilen.length) { return null; }

    var liste = document.createElement("ul");
    liste.className = "toc-liste";
    var eintraege = [];
    var h2Li = null;
    var unterliste = null;
    for (var j = 0; j < kopfzeilen.length; j++) {
      var head = kopfzeilen[j];
      var a = document.createElement("a");
      a.href = "#" + head.id;
      a.textContent = head.textContent;
      var li = document.createElement("li");
      li.appendChild(a);
      var eintrag = { h: head, a: a, li: li, eltern: null };
      if (head.tagName === "H2" || !h2Li) {
        liste.appendChild(li);
        h2Li = li;
        unterliste = null;
      } else {
        if (!unterliste) {
          unterliste = document.createElement("ul");
          h2Li.appendChild(unterliste);
        }
        unterliste.appendChild(li);
        eintrag.eltern = eintraege.length ? eintraege[eintraege.length - 1] : null;
      }
      eintraege.push(eintrag);
    }
    return { liste: liste, eintraege: eintraege };
  }

  // ---------- Scrollspy: letzte Heading oberhalb der Lesekante ----------
  var SPY_IM_FLUG = false;

  function spyAktualisieren(eintraege) {
    var kante = (window.innerHeight || 800) * 0.3;
    var aktiv = null;
    for (var i = 0; i < eintraege.length; i++) {
      if (eintraege[i].h.getBoundingClientRect().top <= kante) {
        aktiv = eintraege[i];
      } else {
        break;
      }
    }
    var elternAktiv = aktiv ? aktiv.eltern : null;
    for (var j = 0; j < eintraege.length; j++) {
      var e = eintraege[j];
      if (e === aktiv) { e.a.setAttribute("aria-current", "location"); }
      else { e.a.removeAttribute("aria-current"); }
      e.li.classList.toggle("eltern-aktiv", e === elternAktiv);
    }
  }

  function spyStarten(eintraege) {
    function durchlauf() {
      if (SPY_IM_FLUG) { return; }
      SPY_IM_FLUG = true;
      window.requestAnimationFrame(function () {
        SPY_IM_FLUG = false;
        spyAktualisieren(eintraege);
      });
    }
    window.addEventListener("scroll", durchlauf, { passive: true });
    window.addEventListener("resize", durchlauf);
    spyAktualisieren(eintraege);
  }

  // ---------- Panels, Toggles, Scroll-Lock ----------
  function schliessKnopf(dialog) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "panel-schliessen";
    b.textContent = "✕";
    b.setAttribute("aria-label", "Panel schließen");
    b.addEventListener("click", function () { dialog.close(); });
    return b;
  }

  function toggleBauen(dialog, label, zeichen) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "panel-toggle";
    b.id = dialog.id + "-toggle";
    b.textContent = zeichen;
    b.setAttribute("aria-label", label);
    b.setAttribute("aria-expanded", "false");
    b.setAttribute("aria-controls", dialog.id);
    return b;
  }

  function panelVerdrahten(dialog, toggle, anderes) {
    var html = document.documentElement;

    function lockPruefen() {
      // Erst aufräumen, wenn KEIN Panel mehr offen ist — close-Events
      // kommen asynchron und dürfen den Lock des Nachfolge-Panels nicht
      // entfernen.
      var offen = (dialog.open) || (anderes && anderes.dialog && anderes.dialog.open);
      if (!offen) {
        html.classList.remove("site-locked");
        toggle.focus();
      }
    }

    toggle.addEventListener("click", function () {
      if (dialog.open) { dialog.close(); return; }
      if (anderes && anderes.dialog && anderes.dialog.open) { anderes.dialog.close(); }
      html.classList.add("site-locked");
      dialog.showModal(); // Fokus wandert von selbst ins Panel
      toggle.setAttribute("aria-expanded", "true");
    });

    dialog.addEventListener("close", function () {
      toggle.setAttribute("aria-expanded", "false");
      lockPruefen();
    });

    // Klick auf den ::backdrop: das click-Event trägt das <dialog> als
    // Ziel und liegt außerhalb seiner Box — dann schließen.
    dialog.addEventListener("click", function (e) {
      if (e.target !== dialog) { return; }
      var r = dialog.getBoundingClientRect();
      var drin = e.clientX >= r.left && e.clientX <= r.right &&
                 e.clientY >= r.top && e.clientY <= r.bottom;
      if (!drin) { dialog.close(); }
    });
  }

  function start() {
    var html = document.documentElement;

    // Chrome: beide Toggles, am Beginn von body (Tastatur erreicht sie zuerst)
    var chrome = document.createElement("div");
    chrome.className = "site-chrome";

    var navDialog = document.createElement("dialog");
    navDialog.id = "site-nav";
    navDialog.className = "site-panel site-nav-panel";
    navDialog.setAttribute("aria-label", "Lernplattform-Navigation");
    navDialog.appendChild(schliessKnopf(navDialog));
    navDialog.appendChild(navInhalt());

    var navToggle = toggleBauen(navDialog, "Lernplattform-Navigation", "☰");
    chrome.appendChild(navToggle);

    var tocDialog = null;
    var tocToggle = null;

    // TOC nur bei exaktem Manifest-Treffer (echte Lessons)
    if (IST_UNTERRICHT && MANIFEST_TREFFER) {
      var toc = tocBauen();
      if (toc) {
        tocDialog = document.createElement("dialog");
        tocDialog.id = "page-toc";
        tocDialog.className = "site-panel site-toc-panel";
        tocDialog.setAttribute("aria-label", "Inhalt dieser Seite");
        tocDialog.appendChild(schliessKnopf(tocDialog));
        var kopf = document.createElement("div");
        kopf.className = "baustein";
        kopf.textContent = "Auf dieser Seite";
        tocDialog.appendChild(kopf);
        tocDialog.appendChild(toc.liste);
        tocToggle = toggleBauen(tocDialog, "Inhalt dieser Seite", "≡");
        chrome.appendChild(tocToggle);
        document.body.appendChild(tocDialog);
        panelVerdrahten(tocDialog, tocToggle, { dialog: navDialog });
        // TOC-Link: schließt das Panel, der Ankersprung läuft normal weiter
        toc.liste.addEventListener("click", function (e) {
          if (e.target.closest && e.target.closest("a")) { tocDialog.close(); }
        });
        spyStarten(toc.eintraege);
      }
    }
    // Ohne TOC (Landing, beispiele/<slug>) entfällt der rechte Toggle —
    // die Chrome-Leiste zeigt dann nur das ☰.

    panelVerdrahten(navDialog, navToggle, { dialog: tocDialog });
    document.body.insertBefore(chrome, document.body.firstChild);
    document.body.appendChild(navDialog);

    if (IST_LANDING) {
      var mount = document.getElementById("lesson-index");
      if (mount) {
        mount.textContent = ""; // statischen No-JS-Hinweis ersetzen
        landingRendern(mount);
      }
    }
  }

  // Über assets/loader.js injiziert — readyState-Guard ist Pflicht
  // (siehe PITFALLS zu loader.js; quiz.js läuft vor nav.js, die
  // quiz-badge-h3s sind beim TOC-Bau schon im DOM).
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
