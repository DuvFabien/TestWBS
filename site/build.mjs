// Générateur du site WBS — aucune dépendance.
// Usage : node site/build.mjs   → écrit les pages HTML dans public/
import { mkdirSync, writeFileSync, readdirSync, statSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { NAV, FOOTER_LINKS, PAGES, PARTNERS, INSTAGRAM } from "./content.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "public");
const ASSET_V = Date.now().toString(36);

const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const slug = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// ---------------------------------------------------------------- SVG communs
const SYMBOLS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="edelweiss" viewBox="-50 -50 100 100"><g fill="var(--flower-bg, #F6F1E8)" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path id="petal" d="M0 -8 C 9 -18, 7 -34, 0 -46 C -7 -34, -9 -18, 0 -8 Z"/><use href="#petal" transform="rotate(45)"/><use href="#petal" transform="rotate(90)"/><use href="#petal" transform="rotate(135)"/><use href="#petal" transform="rotate(180)"/><use href="#petal" transform="rotate(225)"/><use href="#petal" transform="rotate(270)"/><use href="#petal" transform="rotate(315)"/></g><circle r="11" fill="#D29B2A" stroke="currentColor" stroke-width="2.4"/><g fill="currentColor"><circle cx="0" cy="-5" r="1.8"/><circle cx="4.8" cy="-1.5" r="1.8"/><circle cx="3" cy="4" r="1.8"/><circle cx="-3" cy="4" r="1.8"/><circle cx="-4.8" cy="-1.5" r="1.8"/></g></symbol>
<symbol id="ridge" viewBox="0 0 640 110"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M4 104 L60 86 L92 92 L128 62 L150 70 L178 34 L206 60 L232 52 L262 80"/><path d="M378 80 L410 50 L432 60 L462 26 L492 62 L520 56 L556 84 L590 88 L636 104"/></g><use href="#edelweiss" x="270" y="5" width="100" height="100"/></symbol>
<symbol id="chev" viewBox="0 0 12 8"><path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ig" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></symbol>
</defs></svg>`;

const WAVES = (cls = "") => `<div class="waves ${cls}" aria-hidden="true"><svg viewBox="0 0 1440 160" preserveAspectRatio="none"><path class="w-terra" d="M0 40 C 260 10, 480 60, 760 110 C 980 150, 1200 150, 1440 140 L1440 160 L0 160 Z"/><path class="w-olive" d="M0 160 L0 150 C 400 150, 700 110, 1000 80 C 1200 60, 1340 50, 1440 46 L1440 160 Z"/><path class="w-green" d="M0 110 C 300 130, 600 150, 900 140 C 1150 132, 1320 110, 1440 100 L1440 160 L0 160 Z"/></svg></div>`;

// ---------------------------------------------------------------- Briques
const btn = (b) => {
  const cls = b.light ? "btn--light" : b.ghost ? "btn--ghost" : "btn--primary";
  const ext = b.ext ? ` target="_blank" rel="noopener"` : "";
  const ig = b.href === INSTAGRAM ? `<svg class="ico" aria-hidden="true"><use href="#ig"/></svg>` : "";
  return `<a class="btn ${cls}" href="${esc(b.href)}"${ext}>${ig}${esc(b.label)}</a>`;
};
const buttons = (list, extra = "") => list && list.length ? `<div class="actions ${extra}">${list.map(btn).join("")}</div>` : "";
const statusPill = (s) => s ? `<span class="pill pill--${slug(s.split("·")[0])}">${esc(s)}</span>` : "";
const head = (s, light) => [
  s.kicker ? `<p class="kicker${light ? " kicker--light" : ""}">${esc(s.kicker)}</p>` : "",
  s.title ? `<h2 class="title">${esc(s.title)}</h2>` : "",
  s.lead ? `<p class="section-lead">${esc(s.lead)}</p>` : "",
].join("");

function section(s, page) {
  const dark = !!s.dark;
  const cls = `section${dark ? " section--dark" : ""}${s.sand && !dark ? " section--sand" : ""} section--${s.kind}`;
  const id = s.id ? ` id="${s.id}"` : "";
  const wrap = (inner) => `<section class="${cls}"${id}><div class="wrap">${inner}</div></section>`;

  switch (s.kind) {
    case "rows":
      return wrap(head(s, dark) + `<div class="rows">${s.items.map((it) => `
        <article class="row"${it.id ? ` id="${it.id}"` : ""}>
          <h3 class="row__h">${esc(it.h)}${it.status ? ` ${statusPill(it.status)}` : ""}</h3>
          <p class="row__p">${esc(it.p)}</p>
        </article>`).join("")}</div>` + buttons(s.buttons));

    case "cards": {
      const linked = s.items.some((i) => i.href);
      return wrap(head(s, dark) + `<div class="bibs${linked ? " bibs--links" : ""}${s.items.length === 2 ? " bibs--2" : ""}">${s.items.map((it, i) => {
        const tag = it.href ? "a" : "article";
        const href = it.href ? ` href="${esc(it.href)}"` : "";
        return `<${tag} class="bib"${href}>
          ${linked ? "" : `<span class="bib__num">${String(i + 1).padStart(2, "0")}</span>`}
          <h3>${esc(it.h)}</h3>
          ${it.tags ? `<p class="tags">${it.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</p>` : ""}
          <p>${esc(it.p)}</p>
          ${it.href ? `<span class="bib__go" aria-hidden="true">→</span>` : ""}
        </${tag}>`;
      }).join("")}</div>` + buttons(s.buttons));
    }

    case "steps":
      return wrap(head(s, dark) + `<ol class="steps">${s.items.map((it, i) => `
        <li><span class="steps__n">${i + 1}</span><div><h3>${esc(it.h)}</h3><p>${esc(it.p)}</p>
        ${it.link ? `<a class="steps__link" href="${esc(it.link.href)}"${it.link.ext ? ` target="_blank" rel="noopener"` : ""}>${esc(it.link.label)} →</a>` : ""}</div></li>`).join("")}</ol>`);

    case "prose":
      return wrap(head(s, dark) + `<div class="prose">${s.paras.map((p) => `<p>${esc(p)}</p>`).join("")}</div>` + buttons(s.buttons));

    case "list":
      return wrap(head(s, dark) + `<ul class="ticks ticks--big">${s.items.map((it) => `<li><strong>${esc(it.h)}</strong>, ${esc(it.p)}</li>`).join("")}</ul>` +
        (s.outro ? `<p class="hand outro">${esc(s.outro)}</p>` : ""));

    case "timeline":
      return wrap(`<ol class="timeline">${s.items.map((it) => `
        <li class="timeline__item">
          <span class="timeline__year">${esc(it.year)}</span>
          <div class="timeline__body"><h3>${esc(it.h)} ${statusPill(it.status)}</h3><p>${esc(it.p)}</p></div>
        </li>`).join("")}</ol><p class="legend">Chaque projet à venir porte un statut : <span class="pill pill--envisage">Envisagé</span> <span class="pill pill--en-preparation">En préparation</span> <span class="pill pill--confirme">Confirmé</span></p>`);

    case "team":
      return wrap(`<div class="team">${s.items.map((m) => `
        <article class="member"><div class="member__avatar" aria-hidden="true">${esc(m.name.split(" ").map((w) => w[0]).join("").slice(0, 2))}</div>
        <h3>${esc(m.name)}</h3><p>${esc(m.role)}</p></article>`).join("")}</div>`);

    case "stats":
      return wrap(`<div class="stats">${s.items.map((it) => `<div><strong>${esc(it.v)}</strong><span>${esc(it.l)}</span></div>`).join("")}</div>`);

    case "feature":
      return wrap(`<div class="feature">
        <div class="feature__text">${head(s)}<p>${esc(s.p)}</p>${buttons(s.buttons)}</div>
        <div class="feature__bib" aria-hidden="true">
          <svg class="feature__ridge"><use href="#ridge"/></svg>
          <p class="feature__name">Mercantour</p>
          <p class="feature__num">2026</p>
          <div class="stats stats--bib">${s.stats.map((it) => `<div><strong>${esc(it.v)}</strong><span>${esc(it.l)}</span></div>`).join("")}</div>
          <p class="feature__hand">Oser. Se dépasser. Transmettre.</p>
        </div></div>`);

    case "agenda":
      return wrap(head(s, dark) + `<div class="agenda" data-agenda${s.types ? ` data-types="${s.types.join(",")}"` : ""}${s.limit ? ` data-limit="${s.limit}"` : ""}${s.filters ? " data-filters" : ""} data-empty="${esc(s.empty)}">
        <noscript><p class="empty">${esc(s.empty)}</p></noscript></div>` + buttons(s.buttons));

    case "partners": {
      const list = PARTNERS.filter((p) => p.group === s.group);
      const body = list.length
        ? `<div class="partners">${list.map((p) => `<a class="partner" href="${esc(p.url || "#")}" target="_blank" rel="noopener">${p.logo ? `<img src="${esc(p.logo)}" alt="${esc(p.nom)}">` : `<strong>${esc(p.nom)}</strong>`}${p.contribution ? `<span>${esc(p.contribution)}</span>` : ""}</a>`).join("")}</div>`
        : `<p class="empty empty--small">Les premiers partenaires seront présentés ici.</p>`;
      return wrap(head(s, dark) + body);
    }

    case "contact":
      return wrap(CONTACT_FORM);

    case "raw":
      return `<section class="section section--raw">${s.html}</section>`;

    default:
      throw new Error(`Section inconnue : ${s.kind} (${page.path})`);
  }
}

const CONTACT_FORM = `
<div class="contact">
  <form class="form" id="contact-form" novalidate>
    <div class="form__grid">
      <label class="field"><span>Prénom et nom</span><input name="nom" autocomplete="name" required></label>
      <label class="field"><span>Adresse e-mail</span><input name="email" type="email" autocomplete="email" required></label>
    </div>
    <label class="field"><span>Sujet de ta demande</span>
      <select name="sujet" required>
        <option value="activite">Participer à une activité</option>
        <option value="benevole">Devenir bénévole</option>
        <option value="intervention">Organiser une intervention</option>
        <option value="projection">Proposer une projection</option>
        <option value="partenariat">Partenariat</option>
        <option value="presse">Presse</option>
        <option value="autre">Autre demande</option>
      </select>
    </label>
    <label class="field"><span>Ton message</span>
      <textarea name="message" rows="7" required></textarea>
      <small class="field__hint" data-hint="intervention projection">Pour une intervention, indique le public, le lieu et la période souhaitée.</small>
    </label>
    <label class="check"><input type="checkbox" name="newsletter" value="oui"><span>Je souhaite recevoir les actualités de Women Beyond Summits.</span></label>
    <input type="text" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
    <div class="form__foot">
      <button class="btn btn--primary" type="submit">Envoyer mon message</button>
      <p class="form__status" role="status" aria-live="polite"></p>
    </div>
    <p class="form__legal">Tes données servent uniquement à te répondre. <a href="/confidentialite/">Confidentialité</a></p>
  </form>
  <aside class="contact__aside">
    <h2>Garder le lien</h2>
    <p>Retrouve également le collectif sur Instagram.</p>
    ${btn({ label: "@womenbeyondsummits", href: INSTAGRAM, ext: true, light: true })}
    <svg class="contact__ridge" aria-hidden="true"><use href="#ridge"/></svg>
  </aside>
</div>`;

// ---------------------------------------------------------------- Gabarit
function navHTML(active) {
  const items = NAV.map((n) => {
    const on = n.key === active ? " is-active" : "";
    if (!n.children) return `<li class="nav__item${on}"><a class="nav__link" href="${n.href}"${on ? ` aria-current="page"` : ""}>${esc(n.label)}</a></li>`;
    const id = `sub-${n.key}`;
    return `<li class="nav__item has-sub${on}">
      <button class="nav__link nav__btn" aria-expanded="false" aria-controls="${id}">${esc(n.label)}<svg class="chev" aria-hidden="true"><use href="#chev"/></svg></button>
      <ul class="sub" id="${id}">${n.children.map((ch) => `<li><a href="${ch.href}"${ch.sub ? ` class="sub__indent"` : ""}>${esc(ch.label)}</a></li>`).join("")}</ul>
    </li>`;
  }).join("");
  return `<nav id="nav" class="nav" aria-label="Navigation principale"><ul class="nav__list">${items}</ul>
    <a class="btn btn--cta nav__cta${active === "rejoindre" ? " is-active" : ""}" href="/rejoindre/">Rejoindre WBS</a></nav>`;
}

function pageHero(p) {
  if (p.home) return `
  <section class="hero">
    <div class="wrap hero__inner">
      <p class="kicker">Montagne, endurance et aventure au féminin</p>
      <h1 class="wordmark"><span>Women</span><span class="wordmark__accent">Beyond</span><span>Summits</span></h1>
      <svg class="hero__ridge" aria-hidden="true"><use href="#ridge"/></svg>
      <p class="hero__lead">Zéro pression,<br>mais on vise les sommets.</p>
      <p class="hand">Ta prochaine aventure commence peut-être ici.</p>
      <div class="actions actions--center">${btn({ label: "Découvrir les rendez-vous", href: "/agenda/" })}${btn({ label: "Rejoindre WBS", href: "/rejoindre/", ghost: true })}</div>
    </div>${WAVES()}
  </section>`;
  const crumbs = p.crumb ? `<nav class="crumbs" aria-label="Fil d’Ariane"><a href="/">Accueil</a>${p.crumb.map((c, i) => i === p.crumb.length - 1 ? `<span aria-current="page">${esc(c)}</span>` : `<span>${esc(c)}</span>`).join("")}</nav>` : "";
  return `
  <section class="phero${p.legal ? " phero--small" : ""}">
    <div class="wrap">
      ${crumbs}
      <h1 class="phero__title">${esc(p.title)}</h1>
      ${p.lead ? `<p class="phero__lead">${esc(p.lead)}</p>` : ""}
      ${p.status ? `<p class="phero__status">Statut ${statusPill(p.status)}</p>` : ""}
    </div>
    ${p.legal ? "" : WAVES("waves--small")}
  </section>`;
}

const lastDark = (p) => { const n = p.sections.length; if (!n) return false; const s = p.sections[n - 1]; return !!s.dark || (n === 1 && !p.legal); };
function ctaBand(cta, light) {
  if (!cta) return "";
  return `<section class="cta-band${light ? " cta-band--light" : ""}"><div class="wrap">
    <svg class="cta-band__ridge" aria-hidden="true"><use href="#ridge"/></svg>
    ${cta.title ? `<h2 class="title">${esc(cta.title)}</h2>` : ""}
    ${cta.text ? `<p class="section-lead">${esc(cta.text)}</p>` : ""}
    ${buttons(light ? cta.buttons : cta.buttons.map((b) => ({ ...b, light: !b.ghost })), light ? "actions--center" : "actions--center actions--on-dark")}
    ${cta.note ? `<p class="cta-band__note">${esc(cta.note.text)} <a href="${esc(cta.note.href)}">${esc(cta.note.label)}</a></p>` : ""}
  </div></section>`;
}

function layout(p) {
  const title = p.metaTitle || `${p.crumb ? p.crumb[p.crumb.length - 1] : p.title} — Women Beyond Summits`;
  const desc = p.description || p.lead || p.title;
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#17291B">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;700;800&family=Caveat:wght@600&family=Fraunces:opsz,wght@9..144,600;9..144,800;9..144,900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css?v=${ASSET_V}">
</head>
<body>
${SYMBOLS}
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="topbar">
  <div class="wrap topbar__inner">
    <a class="brand" href="/" aria-label="Women Beyond Summits — accueil">
      <svg class="brand__mark" aria-hidden="true"><use href="#edelweiss"/></svg>
      <span class="brand__name">Women <em>Beyond</em> Summits</span>
    </a>
    <button class="nav-toggle" aria-expanded="false" aria-controls="nav"><span class="sr-only">Menu</span><span class="nav-toggle__bar"></span></button>
    ${navHTML(p.nav)}
  </div>
</header>
<main id="contenu">
${pageHero(p)}
${p.sections.map((s, i) => section(i === 0 && !p.legal ? { ...s, dark: true } : s, p)).join("\n")}
${ctaBand(p.cta, lastDark(p))}
</main>
<footer class="footer">
  <div class="wrap footer__inner">
    <div class="footer__brand">
      <svg class="footer__ridge" aria-hidden="true"><use href="#ridge"/></svg>
      <p class="footer__name">Women <em>Beyond</em> Summits</p>
      <p class="footer__sign">Zéro pression, mais on vise les sommets.</p>
    </div>
    <nav class="footer__cols" aria-label="Plan du site">
      ${NAV.map((n) => `<div><p class="footer__h"><a href="${n.href}">${esc(n.label)}</a></p>${n.children ? `<ul>${n.children.filter((c) => !c.sub).map((c) => `<li><a href="${c.href}">${esc(c.label)}</a></li>`).join("")}</ul>` : ""}</div>`).join("")}
    </nav>
    <div class="footer__bottom">
      <ul class="footer__links">${FOOTER_LINKS.map((l) => `<li><a href="${l.href}">${esc(l.label)}</a></li>`).join("")}
        <li><a href="${INSTAGRAM}" target="_blank" rel="noopener"><svg class="ico" aria-hidden="true"><use href="#ig"/></svg>Instagram</a></li></ul>
      <p class="footer__small">© <span data-year>2026</span> Women Beyond Summits · association loi 1901</p>
    </div>
  </div>
</footer>
<script src="/config.js?v=${ASSET_V}"></script>
<script src="/agenda.js?v=${ASSET_V}"></script>
<script src="/main.js?v=${ASSET_V}"></script>
</body>
</html>
`;
}

// ---------------------------------------------------------------- Écriture
// Nettoie les anciennes pages générées (dossiers contenant un index.html), garde les assets.
const KEEP = new Set(["styles.css", "main.js", "agenda.js", "config.js", "favicon.svg", "img"]);
for (const name of readdirSync(OUT)) {
  if (KEEP.has(name)) continue;
  const full = join(OUT, name);
  if (statSync(full).isDirectory() || name.endsWith(".html")) rmSync(full, { recursive: true, force: true });
  else if (["sorties.js"].includes(name)) rmSync(full);
}

for (const p of PAGES) {
  const file = join(OUT, p.path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, layout(p));
}

writeFileSync(join(OUT, "404.html"), layout({
  path: "/404", nav: null, crumb: ["Page introuvable"],
  title: "Ce sentier ne mène nulle part",
  lead: "La page que tu cherches n’existe pas ou a changé d’adresse.",
  sections: [],
  cta: { buttons: [{ label: "Retour à l’accueil", href: "/" }, { label: "Voir l’Agenda", href: "/agenda/", ghost: true }] },
}));

console.log(`${PAGES.length} pages + 404 générées dans public/`);
