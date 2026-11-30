// Générateur du site WBS — aucune dépendance.
// Usage : node site/build.mjs   → écrit les pages HTML dans public/
import { mkdirSync, writeFileSync, readdirSync, statSync, rmSync, readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { NAV, FOOTER_LINKS, PAGES, PARTNERS, INSTAGRAM, CONTACT_EMAIL, PRESS } from "./content.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PHOTOS = existsSync(join(ROOT, "site", "photos.json")) ? JSON.parse(readFileSync(join(ROOT, "site", "photos.json"), "utf8")) : {};

// <picture> responsive (WebP + JPEG), crédit en surimpression
function picture(slug, { sizes = "100vw", eager = false, cls = "", caption = "" } = {}) {
  const ph = PHOTOS[slug];
  if (!ph) throw new Error(`Photo inconnue : ${slug} (lancer python3 site/photos.py)`);
  const set = (ext) => ph.widths.map((w) => `/img/photos/${slug}-${w}.${ext} ${w}w`).join(", ");
  const mid = ph.widths.find((w) => w >= 1280) || ph.widths[ph.widths.length - 1];
  const h = Math.round((ph.h * mid) / ph.w);
  return `<figure class="photo ${cls}">
    <picture>
      <source type="image/webp" srcset="${set("webp")}" sizes="${sizes}">
      <img src="/img/photos/${slug}-${mid}.jpg" srcset="${set("jpg")}" sizes="${sizes}" width="${mid}" height="${h}" alt="${esc(ph.alt)}"${eager ? ` fetchpriority="high"` : ` loading="lazy"`} decoding="async">
    </picture>
    <small class="photo__credit">© ${esc(ph.credit)}</small>
    ${caption ? `<figcaption>${esc(caption)}</figcaption>` : ""}
  </figure>`;
}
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
      return wrap(`<div class="stats">${s.items.map((it) => `<div><strong>${esc(it.v)}</strong><span>${esc(it.l)}</span></div>`).join("")}</div>` + buttons(s.buttons, "actions--center"));

    case "names":
      return wrap(head(s, dark) + `<div class="names">${s.groups.map((g) => `
        <div class="names__group"><h3>${esc(g.h)}</h3><ul>${g.items.map((n) => `<li>${esc(n)}</li>`).join("")}</ul></div>`).join("")}</div>`);

    case "video": {
      const frame = `<div class="video__frame"><iframe src="https://player.vimeo.com/video/${esc(s.vimeo)}?dnt=1&amp;title=0&amp;byline=0&amp;portrait=0" title="${esc(s.videoTitle)}" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen></iframe></div>`;
      if (!s.p) return wrap(head(s, dark) + `<div class="video video--solo">${frame}</div>` + buttons(s.buttons));
      return wrap(`<div class="video"><div class="video__text">${head(s, dark)}<p>${esc(s.p)}</p>${buttons(s.buttons)}</div>${frame}</div>`);
    }

    case "award":
      return `<section class="section section--award"><div class="wrap"><div class="award">
        <div class="award__text">${head(s, true)}${s.p.map((t) => `<p>${esc(t)}</p>`).join("")}${buttons(s.buttons)}</div>
        <div class="award__media">${picture(s.image, { sizes: "(max-width: 860px) 100vw, 520px", cls: "award__photo", caption: s.caption })}<span class="award__badge" aria-hidden="true">Candidate<br><b>TRA 2026</b></span></div>
      </div></div></section>`;

    case "press":
      return wrap(head(s, dark) + `<div class="press">${PRESS.map((a) => `
        <a class="press__item" href="${esc(a.href)}" target="_blank" rel="noopener">
          <span class="press__type">${esc(a.type)}</span>
          <span class="press__media">${esc(a.media)}</span>
          <span class="press__title">${esc(a.titre)}</span>
          <span class="press__go" aria-hidden="true">↗</span>
        </a>`).join("")}</div>`);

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
      return wrap(head(s, dark) + `<div class="agenda" data-agenda${s.types ? ` data-types="${s.types.join(",")}"` : ""}${s.limit ? ` data-limit="${s.limit}"` : ""}${s.filters ? " data-filters" : ""}${s.view ? ` data-view="${s.view}"` : ""} data-empty="${esc(s.empty)}">
        <noscript><p class="empty">${esc(s.empty)}</p></noscript></div>` + buttons(s.buttons));

    case "partners": {
      const list = PARTNERS.filter((p) => p.group === s.group);
      const body = list.length
        ? `<div class="partners">${list.map((p) => {
            const tag = p.url ? "a" : "div";
            const attrs = p.url ? ` href="${esc(p.url)}" target="_blank" rel="noopener"` : "";
            return `<${tag} class="partner"${attrs}>${p.logo ? `<img src="${esc(p.logo)}" alt="${esc(p.nom)}">` : `<strong class="partner__name">${esc(p.nom)}</strong>`}${p.contribution ? `<span>${esc(p.contribution)}</span>` : ""}</${tag}>`;
          }).join("")}</div>`
        : `<p class="empty empty--small">Les premiers partenaires seront présentés ici.</p>`;
      return wrap(head(s, dark) + body);
    }

    case "contact":
      return wrap(JOINDRE);

    case "photo":
      return `<section class="section section--photo${s.dark ? " section--dark" : ""}"><div class="wrap">${picture(s.src, { sizes: "(max-width: 1192px) 100vw, 1160px", caption: s.caption, cls: "photo--wide" })}</div></section>`;

    case "gallery":
      return wrap(head(s, dark) + `<div class="gallery">${s.items.map((it) => {
        const ph = PHOTOS[it.src];
        const tall = ph && ph.h > ph.w;
        return picture(it.src, { sizes: "(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 390px", caption: it.caption, cls: tall ? "photo--tall" : "" });
      }).join("")}</div>`);

    case "raw":
      return `<section class="section section--raw">${s.html}</section>`;

    default:
      throw new Error(`Section inconnue : ${s.kind} (${page.path})`);
  }
}

const JOINDRE = `
<div class="joindre">
  ${CONTACT_EMAIL
    ? `<a class="joindre__card" href="mailto:${esc(CONTACT_EMAIL)}"><span class="joindre__k">Par e-mail</span><strong>${esc(CONTACT_EMAIL)}</strong><span class="joindre__go">Écrire à WBS →</span></a>`
    : `<div class="joindre__card"><span class="joindre__k">Par e-mail</span><strong>Adresse bientôt disponible</strong><span class="joindre__go">En attendant, écris-nous sur Instagram.</span></div>`}
  <a class="joindre__card joindre__card--ig" href="${INSTAGRAM}" target="_blank" rel="noopener"><span class="joindre__k"><svg class="ico" aria-hidden="true"><use href="#ig"/></svg>Sur Instagram</span><strong>@womenbeyondsummits</strong><span class="joindre__go">Suivre et écrire en message privé →</span></a>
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
    <a class="btn btn--cta nav__cta${active === "contact" ? " is-active" : ""}" href="/contact/">Joindre WBS</a></nav>`;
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
      <div class="actions actions--center">${btn({ label: "Découvrir les rendez-vous", href: "/agenda/" })}${btn({ label: "Joindre WBS", href: "/contact/", ghost: true })}</div>
    </div>${WAVES()}
  </section>`;
  const crumbs = p.crumb ? `<nav class="crumbs" aria-label="Fil d’Ariane"><a href="/">Accueil</a>${p.crumb.map((c, i) => i === p.crumb.length - 1 ? `<span aria-current="page">${esc(c)}</span>` : `<span>${esc(c)}</span>`).join("")}</nav>` : "";
  return `
  <section class="phero${p.legal ? " phero--small" : ""}${p.image ? " phero--image" : ""}">
    <div class="wrap${p.image ? " phero__grid" : ""}">
      <div class="phero__text">
      ${crumbs}
      <h1 class="phero__title">${esc(p.title)}</h1>
      ${p.lead ? `<p class="phero__lead">${esc(p.lead)}</p>` : ""}
      ${p.status ? `<p class="phero__status">Statut ${statusPill(p.status)}</p>` : ""}
      </div>
      ${p.image ? picture(p.image, { sizes: "(max-width: 860px) 100vw, 560px", eager: true, cls: "phero__photo" }) : ""}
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
<script src="/agenda.js?v=${ASSET_V}"></script>
<script src="/main.js?v=${ASSET_V}"></script>
</body>
</html>
`;
}

// ---------------------------------------------------------------- Écriture
// Nettoie les anciennes pages générées (dossiers contenant un index.html), garde les assets.
const KEEP = new Set(["styles.css", "main.js", "agenda.js", "favicon.svg", "img", "_redirects"]);
for (const name of readdirSync(OUT)) {
  if (KEEP.has(name)) continue;
  const full = join(OUT, name);
  if (statSync(full).isDirectory() || name.endsWith(".html")) rmSync(full, { recursive: true, force: true });
  else if (["sorties.js", "config.js"].includes(name)) rmSync(full);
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
