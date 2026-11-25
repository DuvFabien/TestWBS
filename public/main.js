(function () {
  "use strict";
  var CFG = window.WBS_CONFIG || {};
  var mqDesktop = window.matchMedia("(min-width: 1001px)");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // ------------------------------------------------------------ Navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("nav-open", open);
    });
  }
  var subBtns = document.querySelectorAll(".nav__btn");
  function closeAll(except) {
    subBtns.forEach(function (b) { if (b !== except) b.setAttribute("aria-expanded", "false"); });
  }
  subBtns.forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = b.getAttribute("aria-expanded") === "true";
      closeAll(b);
      b.setAttribute("aria-expanded", open ? "false" : "true");
    });
  });
  document.addEventListener("click", function (e) {
    if (mqDesktop.matches && !e.target.closest(".has-sub")) closeAll();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAll();
  });

  // Lien courant dans les sous-menus
  var here = location.pathname;
  document.querySelectorAll(".sub a").forEach(function (a) {
    if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page");
  });

  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // ------------------------------------------------------------ HelloAsso
  document.querySelectorAll("[data-helloasso]").forEach(function (a) {
    var url = a.getAttribute("data-helloasso") === "don" ? CFG.helloassoDon : CFG.helloassoAdhesion;
    var soon = document.querySelector("[data-helloasso-soon]");
    if (url) {
      a.href = url; a.target = "_blank"; a.rel = "noopener";
      if (soon) soon.hidden = true;
    } else {
      a.classList.add("is-disabled");
      a.setAttribute("aria-disabled", "true");
      a.addEventListener("click", function (e) { e.preventDefault(); });
    }
  });

  // ------------------------------------------------------------ Agenda
  var TYPES = {
    sortie: "Sortie", stage: "Stage", conference: "Conférence & talk",
    projection: "Projection-débat", intervention: "Intervention", journee: "Journée engagée",
  };
  var STATUTS = { confirme: "Confirmé", complet: "Complet", annule: "Annulé", report: "Reporté" };
  var MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  var JOURS = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];

  var today = new Date(); today.setHours(0, 0, 0, 0);
  var all = (window.WBS_AGENDA || []).map(function (e) {
    var d = new Date(e.date + "T00:00:00");
    var f = e.fin ? new Date(e.fin + "T00:00:00") : d;
    return Object.assign({}, e, { _d: d, _f: f });
  }).filter(function (e) { return !isNaN(e._d); })
    .sort(function (a, b) { return a._d - b._d; });
  var upcoming = all.filter(function (e) { return e._f >= today; });
  var past = all.filter(function (e) { return e._f < today && e.compteRendu; }).reverse();

  function card(e) {
    var multi = e.fin && e.fin !== e.date;
    var stats = [];
    if (e.distance != null) stats.push("<div><strong>" + esc(e.distance) + " km</strong><span>distance</span></div>");
    if (e.dplus != null) stats.push("<div><strong>" + esc(e.dplus) + " m</strong><span>D+</span></div>");
    if (e.niveau) stats.push("<div><strong>" + esc(e.niveau) + "</strong><span>niveau</span></div>");
    if (!stats.length && e.tarif) stats.push("<div><strong>" + esc(e.tarif) + "</strong><span>tarif</span></div>");

    var meta = [];
    if (e.horaires) meta.push(esc(e.horaires));
    if (e.lieu) meta.push(esc(e.lieu));
    var details = [];
    if (e.public) details.push("<li><b>Public</b> " + esc(e.public) + "</li>");
    if (e.intervenantes) details.push("<li><b>Avec</b> " + esc(e.intervenantes) + "</li>");
    if (e.tarif && stats.length && stats[0].indexOf("tarif") === -1) details.push("<li><b>Tarif</b> " + esc(e.tarif) + "</li>");

    var statut = STATUTS[e.statut] || "";
    var isPast = e._f < today;
    var action;
    if (isPast && e.compteRendu) action = '<a class="poster__go" href="' + esc(e.compteRendu) + '">Lire le compte rendu →</a>';
    else if (e.prive) action = '<span class="poster__go poster__go--muted">Réservé · sans inscription publique</span>';
    else if (e.statut === "complet") action = '<span class="poster__go poster__go--muted">Complet · <a href="/contact/?sujet=activite">être prévenue</a></span>';
    else if (e.statut === "annule") action = '<span class="poster__go poster__go--muted">Annulé</span>';
    else if (e.inscription) action = '<a class="poster__go" href="' + esc(e.inscription) + '" target="_blank" rel="noopener">Je m’inscris →</a>';
    else action = '<a class="poster__go" href="/contact/?sujet=activite">Me renseigner →</a>';

    var places = (e.places != null && e.statut !== "complet" && !isPast) ? '<span class="poster__places">' + esc(e.places) + " place" + (e.places > 1 ? "s" : "") + " restante" + (e.places > 1 ? "s" : "") + "</span>" : "";

    return '<article class="poster poster--' + esc(e.type) + (e.statut === "annule" ? " is-cancelled" : "") + '">' +
      '<div class="poster__top"><span class="poster__type">' + esc(TYPES[e.type] || e.type) + "</span>" +
        (statut ? '<span class="poster__statut poster__statut--' + esc(e.statut) + '">' + statut + "</span>" : "") + "</div>" +
      '<div class="poster__date"><span class="poster__day">' + e._d.getDate() + (multi ? "–" + e._f.getDate() : "") + "</span>" +
        '<span class="poster__month">' + (multi && e._f.getMonth() !== e._d.getMonth() ? MOIS[e._d.getMonth()] + " → " + MOIS[e._f.getMonth()] : (multi ? "" : JOURS[e._d.getDay()] + " ") + MOIS[e._d.getMonth()]) + " " + e._d.getFullYear() + "</span></div>" +
      '<h3 class="poster__title">' + esc(e.titre) + "</h3>" +
      (meta.length ? '<p class="poster__meta">' + meta.join(" · ") + "</p>" : "") +
      (details.length ? '<ul class="poster__details">' + details.join("") + "</ul>" : "") +
      (stats.length ? '<div class="poster__stats">' + stats.join("") + "</div>" : "") +
      '<div class="poster__foot">' + places + action + "</div>" +
      "</article>";
  }

  function emptyBox(msg) {
    return '<div class="empty"><svg aria-hidden="true"><use href="#edelweiss"/></svg>' +
      "<h3>Les prochaines dates arrivent bientôt</h3><p>" + esc(msg) + "</p>" +
      '<p class="empty__links"><a href="https://www.instagram.com/womenbeyondsummits/" target="_blank" rel="noopener">Suivre @womenbeyondsummits</a> · <a href="/contact/?sujet=activite">Nous écrire</a></p></div>';
  }

  document.querySelectorAll("[data-agenda]").forEach(function (box) {
    var types = box.getAttribute("data-types");
    types = types ? types.split(",") : null;
    var limit = parseInt(box.getAttribute("data-limit"), 10) || 0;
    var withFilters = box.hasAttribute("data-filters");
    var list = upcoming.filter(function (e) { return !types || types.indexOf(e.type) !== -1; });
    if (limit) list = list.slice(0, limit);
    var empty = box.getAttribute("data-empty");

    if (!list.length) { box.innerHTML = emptyBox(empty); return; }

    var html = "";
    var state = { type: "", niveau: "" };
    // Filtres seulement quand le nombre d'événements le justifie
    if (withFilters && list.length > 6) {
      var usedTypes = list.map(function (e) { return e.type; }).filter(function (t, i, a) { return a.indexOf(t) === i; });
      var niveaux = list.map(function (e) { return e.niveau; }).filter(function (n, i, a) { return n && a.indexOf(n) === i; });
      html += '<div class="filters" role="group" aria-label="Filtrer les rendez-vous">' +
        '<button class="chip is-on" data-f-type="">Tout</button>' +
        usedTypes.map(function (t) { return '<button class="chip" data-f-type="' + esc(t) + '">' + esc(TYPES[t] || t) + "</button>"; }).join("") +
        (niveaux.length > 1 ? '<label class="filters__sel"><span class="sr-only">Niveau</span><select data-f-niveau><option value="">Tous niveaux</option>' +
          niveaux.map(function (n) { return '<option value="' + esc(n) + '">' + esc(n) + "</option>"; }).join("") + "</select></label>" : "") +
        "</div>";
    }
    html += '<div class="posters"></div>';
    if (withFilters && past.length) {
      html += '<h3 class="past-title">Ils ont eu lieu</h3><div class="posters posters--past">' + past.slice(0, 6).map(card).join("") + "</div>";
    }
    box.innerHTML = html;
    var grid = box.querySelector(".posters");

    function render() {
      var l = list.filter(function (e) {
        return (!state.type || e.type === state.type) && (!state.niveau || e.niveau === state.niveau);
      });
      grid.innerHTML = l.length ? l.map(card).join("") : '<p class="empty empty--small">Aucun rendez-vous ne correspond à ces filtres.</p>';
    }
    box.querySelectorAll("[data-f-type]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.type = b.getAttribute("data-f-type");
        box.querySelectorAll("[data-f-type]").forEach(function (x) { x.classList.toggle("is-on", x === b); });
        render();
      });
    });
    var sel = box.querySelector("[data-f-niveau]");
    if (sel) sel.addEventListener("change", function () { state.niveau = sel.value; render(); });
    render();
  });

  // ------------------------------------------------------------ Contact
  var form = document.getElementById("contact-form");
  if (form) {
    var params = new URLSearchParams(location.search);
    var sujet = params.get("sujet");
    var select = form.elements.sujet;
    if (sujet && select.querySelector('option[value="' + sujet + '"]')) select.value = sujet;
    var hint = form.querySelector("[data-hint]");
    function updHint() { hint.hidden = hint.getAttribute("data-hint").split(" ").indexOf(select.value) === -1; }
    select.addEventListener("change", updHint); updHint();

    var status = form.querySelector(".form__status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (form.elements.botcheck.value) return;
      var data = {
        nom: form.elements.nom.value.trim(),
        email: form.elements.email.value.trim(),
        sujet: select.options[select.selectedIndex].text,
        message: form.elements.message.value.trim(),
        newsletter: form.elements.newsletter.checked ? "oui" : "non",
      };

      if (CFG.formEndpoint) {
        var payload = Object.assign({ subject: "[Site WBS] " + data.sujet, from_name: data.nom }, data);
        if (CFG.formAccessKey) payload.access_key = CFG.formAccessKey;
        status.textContent = "Envoi en cours…";
        fetch(CFG.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        }).then(function (r) {
          if (!r.ok) throw new Error(r.status);
          form.reset(); updHint();
          status.textContent = "Merci ! Ton message est bien parti, nous te répondons vite.";
          status.className = "form__status is-ok";
        }).catch(function () {
          status.textContent = "L’envoi n’a pas fonctionné. Réessaie ou écris-nous sur Instagram.";
          status.className = "form__status is-err";
        });
        return;
      }
      if (CFG.contactEmail) {
        var body = data.message + "\n\n—\n" + data.nom + " · " + data.email + "\nActualités : " + data.newsletter;
        location.href = "mailto:" + CFG.contactEmail + "?subject=" + encodeURIComponent("[Site WBS] " + data.sujet) + "&body=" + encodeURIComponent(body);
        return;
      }
      status.innerHTML = 'Le formulaire sera actif très bientôt. En attendant, écris-nous sur <a href="https://www.instagram.com/womenbeyondsummits/" target="_blank" rel="noopener">Instagram</a>.';
      status.className = "form__status is-err";
    });
  }
})();
