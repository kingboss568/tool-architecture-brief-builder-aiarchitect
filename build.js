#!/usr/bin/env node
/* ============================================================
   Architecture Brief Builder — static site generator
   Generates ~50 pages: app shell, working calculators/tools,
   in-depth guides, and info pages. Run:  node build.js
   ============================================================ */
"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const DOMAIN = "https://brief.ai-architect.com";
const BRAND = "Architecture Brief Builder";
const ORG = "ai-architect.com";
const ADSENSE = "ca-pub-0268893833921284";
// Placeholder ad slots — replace with real unit IDs from your AdSense dashboard.
const AD_SLOTS = ["1111111111", "2222222222", "3333333333", "4444444444"];

/* ---------- tiny helpers ---------- */
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[c]));
let pages = []; // {path, priority}
function emit(routePath, html, priority = 0.7) {
  const dir = routePath === "/" ? ROOT : path.join(ROOT, routePath);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html.trim() + "\n");
  pages.push({ path: routePath, priority });
}

/* ============================================================
   Iconography (inline, stroke-based)
   ============================================================ */
const I = {
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
  file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6',
  folder: 'M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z',
  layers: 'M12 2 2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20V2H6.5A2.5 2.5 0 0 0 4 4.5z',
  check: 'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11',
  plug: 'M12 22v-5M9 8V2M15 8V2M18 8H6v4a6 6 0 0 0 12 0z',
  settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-2.82 1.17V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 8 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 8.4a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9z',
  calc: 'M9 7h6M9 11h.01M13 11h.01M9 15h.01M13 15h.01M5 3h14a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z',
  ruler: 'M3 8 8 3l13 13-5 5zM8.5 8.5l2 2M11.5 5.5l2 2M5.5 11.5l2 2',
  sun: 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4',
  leaf: 'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10zM2 21c0-3 1.85-5.36 5.08-6',
  dollar: 'M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  palette: 'M12 22a10 10 0 1 1 0-20 10 8 0 0 1 0 16h-2.5a2.5 2.5 0 0 0 0 5zM7.5 12a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM12 8a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM16.5 12a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  spark: 'M12 3l1.9 5.8L19.7 10l-5.8 1.9L12 17.7l-1.9-5.8L4.3 10l5.8-1.9z',
  stairs: 'M3 20h4v-4h4v-4h4V8h4V4',
  car: 'M5 17H3v-5l2-5h14l2 5v5h-2M5 17a2 2 0 1 0 4 0M15 17a2 2 0 1 0 4 0M5 17h10',
  users: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  droplet: 'M12 2.7s6 5.5 6 10.3a6 6 0 0 1-12 0c0-4.8 6-10.3 6-10.3z',
  thermo: 'M14 14.76V5a2 2 0 1 0-4 0v9.76a4 4 0 1 0 4 0z',
  ramp: 'M3 20h18L3 8z',
  swap: 'M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3',
  columns: 'M12 3v18M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  arrow: 'M5 12h14M12 5l7 7-7 7',
  compass: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM16.2 7.8l-2.9 6.4-6.4 2.9 2.9-6.4z',
  menu: 'M3 12h18M3 6h18M3 18h18',
  doc: 'M9 13h6M9 17h6M9 9h1M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z',
  mail: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6',
  info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-4M12 8h.01',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2',
  link: 'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.5-1.5'
};
const icon = (name, cls = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"${cls ? ` class="${cls}"` : ""} aria-hidden="true"><path d="${I[name] || I.grid}"/></svg>`;

/* ============================================================
   Illustrations (decorative SVG)
   ============================================================ */
const heroArt = `
<svg viewBox="0 0 480 380" role="img" aria-label="Isometric architecture blueprint illustration">
  <defs>
    <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14a0a3"/><stop offset="1" stop-color="#0a5b66"/></linearGradient>
    <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8a24e"/><stop offset="1" stop-color="#d9812f"/></linearGradient>
    <linearGradient id="g3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".22"/><stop offset="1" stop-color="#ffffff" stop-opacity=".04"/></linearGradient>
  </defs>
  <g opacity=".5" stroke="#7fd0d4" stroke-width="1">
    <path d="M40 300 L240 184 M120 346 L320 230 M240 372 L440 256"/>
    <path d="M40 300 L240 412 M160 254 L360 366 M280 208 L440 286" opacity=".4"/>
  </g>
  <g transform="translate(150 70)">
    <path d="M0 90 L90 38 L180 90 L90 142 Z" fill="url(#g1)" opacity=".9"/>
    <path d="M0 90 L0 200 L90 252 L90 142 Z" fill="#0c2a31"/>
    <path d="M90 142 L90 252 L180 200 L180 90 Z" fill="#103e47"/>
    <g fill="url(#g3)"><rect x="14" y="118" width="22" height="26"/><rect x="46" y="136" width="22" height="26"/><rect x="112" y="120" width="22" height="26"/><rect x="144" y="102" width="22" height="26"/></g>
  </g>
  <g transform="translate(70 150)">
    <path d="M0 60 L60 26 L120 60 L60 94 Z" fill="url(#g2)"/>
    <path d="M0 60 L0 130 L60 164 L60 94 Z" fill="#b5631a"/>
    <path d="M60 94 L60 164 L120 130 L120 60 Z" fill="#c8712a"/>
  </g>
  <g stroke="#bfe6e9" stroke-width="1.4" fill="none" opacity=".9">
    <circle cx="372" cy="96" r="30"/><path d="M372 66 v60 M342 96 h60"/>
  </g>
  <g stroke="#e8a24e" stroke-width="2" fill="none"><path d="M330 300 h90 M330 300 l8 -6 M330 300 l8 6 M420 300 l-8 -6 M420 300 l-8 6"/></g>
</svg>`;

const titleArt = `
<svg viewBox="0 0 220 160" aria-hidden="true">
  <defs><linearGradient id="tg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f7d8c" stop-opacity=".18"/><stop offset="1" stop-color="#0f7d8c" stop-opacity="0"/></linearGradient></defs>
  <g stroke="#0f7d8c" stroke-width="1.4" fill="none" opacity=".5">
    <path d="M20 120 L80 84 L140 120 L80 156 Z"/><path d="M20 120 V70 L80 34 L140 70 V120"/><path d="M80 34 V84 M20 70 L80 84 L140 70"/>
  </g>
  <circle cx="170" cy="56" r="26" fill="url(#tg)"/>
  <g stroke="#d9812f" stroke-width="1.4" fill="none" opacity=".7"><circle cx="170" cy="56" r="18"/><path d="M170 38v36M152 56h36"/></g>
</svg>`;

const figureBlueprint = `
<svg viewBox="0 0 640 300" role="img" aria-label="Floor plan zoning diagram">
  <rect x="0" y="0" width="640" height="300" fill="#f4f8f9"/>
  <g stroke="#cfe3e5" stroke-width="1">${Array.from({ length: 16 }, (_, i) => `<line x1="${i * 40}" y1="0" x2="${i * 40}" y2="300"/>`).join("")}${Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="${i * 40}" x2="640" y2="${i * 40}"/>`).join("")}</g>
  <g stroke="#0a5b66" stroke-width="3" fill="none"><rect x="60" y="50" width="520" height="200"/></g>
  <g stroke="#0f7d8c" stroke-width="2" fill="none"><line x1="300" y1="50" x2="300" y2="250"/><line x1="60" y1="150" x2="300" y2="150"/><line x1="300" y1="120" x2="580" y2="120"/></g>
  <g fill="#0a5b66" font-family="Inter,sans-serif" font-size="14" font-weight="600">
    <text x="150" y="105">Living</text><text x="150" y="205">Service</text><text x="400" y="95">Sleeping</text><text x="400" y="195">Circulation</text>
  </g>
  <g fill="#d9812f"><rect x="298" y="185" width="4" height="30"/><rect x="178" y="148" width="30" height="4"/></g>
  <g stroke="#d9812f" stroke-width="1.4"><path d="M60 270 h520 M60 266 v8 M580 266 v8"/></g>
  <text x="320" y="288" fill="#5d6b78" font-family="Inter,sans-serif" font-size="12" text-anchor="middle">Building width — adjust zones to brief priorities</text>
</svg>`;

const figureProcess = `
<svg viewBox="0 0 640 220" role="img" aria-label="Five-step briefing process diagram">
  <defs><linearGradient id="pg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0f7d8c"/><stop offset="1" stop-color="#14a0a3"/></linearGradient></defs>
  ${["Discover", "Define", "Draft", "Review", "Issue"].map((t, i) => {
    const x = 30 + i * 122;
    return `<g transform="translate(${x} 70)"><rect width="104" height="80" rx="14" fill="${i === 4 ? 'url(#pg)' : '#ffffff'}" stroke="#0f7d8c" stroke-width="1.6"/><circle cx="52" cy="30" r="15" fill="${i === 4 ? '#ffffff' : '#e3f1f2'}"/><text x="52" y="35" text-anchor="middle" fill="#0a5b66" font-family="Inter" font-weight="800" font-size="14">${i + 1}</text><text x="52" y="62" text-anchor="middle" fill="${i === 4 ? '#ffffff' : '#14202b'}" font-family="Inter" font-weight="600" font-size="13">${t}</text></g>${i < 4 ? `<path d="M${x + 104} 110 h18" stroke="#d9812f" stroke-width="2" marker-end="url(#ah)"/>` : ''}`;
  }).join("")}
  <defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#d9812f"/></marker></defs>
</svg>`;

const figureScale = `
<svg viewBox="0 0 640 240" role="img" aria-label="Daylight and section diagram">
  <rect width="640" height="240" fill="#f4f8f9"/>
  <g stroke="#0a5b66" stroke-width="3" fill="none"><path d="M80 200 H560 M80 200 V90 H560 V200"/></g>
  <line x1="80" y1="90" x2="320" y2="40" stroke="#0a5b66" stroke-width="3"/><line x1="560" y1="90" x2="320" y2="40" stroke="#0a5b66" stroke-width="3"/>
  <rect x="120" y="120" width="50" height="80" fill="none" stroke="#0f7d8c" stroke-width="2"/>
  <g stroke="#e8a24e" stroke-width="2"><path d="M120 60 L180 130 M160 55 L220 130 M200 50 L260 135"/></g>
  <circle cx="120" cy="50" r="20" fill="#e8a24e" opacity=".85"/>
  <g fill="#5d6b78" font-family="Inter" font-size="12"><text x="300" y="175">Daylight penetration ≈ 2.5× window head height</text></g>
</svg>`;

const figureMap = {
  blueprint: figureBlueprint, process: figureProcess, scale: figureScale, section: figureScale
};

/* ============================================================
   Shared chrome
   ============================================================ */
const FAVICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%230f7d8c'/%3E%3Cpath d='M8 22 L16 8 L24 22 Z' fill='none' stroke='white' stroke-width='2.4' stroke-linejoin='round'/%3E%3Cline x1='12' y1='22' x2='20' y2='22' stroke='white' stroke-width='2.4'/%3E%3C/svg%3E";

function pageHead(p, extraLd) {
  const ld = extraLd || { "@context": "https://schema.org", "@type": "WebPage", name: p.title, url: DOMAIN + p.path, isPartOf: { "@type": "WebSite", name: BRAND, url: DOMAIN } };
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)} | ${BRAND}</title>
<meta name="description" content="${esc(p.desc)}">
<link rel="canonical" href="${DOMAIN}${p.path}">
<meta name="theme-color" content="#0c2a31">
<meta name="author" content="${ORG}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${BRAND}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${DOMAIN}${p.path}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${FAVICON}">
<meta name="google-adsense-account" content="${ADSENSE}">
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE}" crossorigin="anonymous"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="/styles.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>`;
}

function header() {
  return `<header class="topbar">
  <a class="brand" href="/"><span class="brand-mark">AB</span><span>${BRAND}<small>by ${ORG}</small></span></a>
  <button class="nav-toggle" data-nav-toggle aria-label="Toggle menu" aria-expanded="false">${icon("menu")}</button>
  <nav class="nav" id="primaryNav" aria-label="Primary">
    <a href="/tool/">Brief builder</a>
    <a href="/tools/">Tools</a>
    <a href="/guides/">Guides</a>
    <a href="/library/">Library</a>
    <a href="/plans/">Plans</a>
    <a class="cta" href="/tool/">Open builder</a>
  </nav>
</header>`;
}

let adSeq = 0;
function adUnit() {
  const slot = AD_SLOTS[adSeq++ % AD_SLOTS.length];
  return `<div class="ad-unit" aria-label="Advertisement">
  <span class="ad-label">Advertisement</span>
  <ins class="adsbygoogle" style="display:block" data-ad-client="${ADSENSE}" data-ad-slot="${slot}" data-ad-format="auto" data-full-width-responsive="true"></ins>
  <script>(adsbygoogle=window.adsbygoogle||[]).push({});</script>
</div>`;
}

function footer() {
  const col = (h, links) => `<div><h4>${h}</h4>${links.map(([t, u]) => `<a href="${u}">${t}</a>`).join("")}</div>`;
  return `<footer class="footer">
  <div class="footer-inner">
    <div class="footer-brand">
      <a class="brand" href="/"><span class="brand-mark">AB</span><span>${BRAND}<small>by ${ORG}</small></span></a>
      <p>Free, browser-based planning tools for architects, designers, and clients. Build a brief, run the numbers, and keep every project local to your device.</p>
    </div>
    ${col("Product", [["Brief builder", "/tool/"], ["All tools", "/tools/"], ["Templates", "/templates/"], ["Workspace", "/workspace/"], ["Plans", "/plans/"]])}
    ${col("Learn", [["Guides", "/guides/"], ["Library", "/library/"], ["Glossary", "/glossary/"], ["Examples", "/examples/"], ["Resources", "/resources/"]])}
    ${col("Company", [["About", "/about/"], ["Contact", "/contact/"], ["Changelog", "/changelog/"], ["Privacy", "/privacy/"], ["Terms", "/terms/"]])}
  </div>
  <div class="footer-bottom">
    <span>© ${new Date().getFullYear()} ${ORG} · ${BRAND}. Estimates are for planning only — confirm with a qualified professional.</span>
    <span><a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a></span>
  </div>
</footer>`;
}

function scripts(withApp, config) {
  let out = "";
  if (config) out += `\n<script>window.SITE_CONFIG = ${JSON.stringify(config)};</script>`;
  if (withApp) out += `\n<script src="/app.js"></script>`;
  out += `\n<script src="/saas.js"></script>\n</body>\n</html>`;
  return out;
}

/* side navigation for the app shell */
const SIDE_LINKS = [
  ["Workspace", [
    ["Dashboard", "/", "grid"],
    ["Brief builder", "/tool/", "file"],
    ["Saved projects", "/workspace/", "folder"],
    ["Templates", "/templates/", "layers"],
    ["Reports", "/reports/", "doc"]
  ]],
  ["Toolkit", [
    ["All calculators", "/tools/", "calc"],
    ["Reference library", "/library/", "book"],
    ["Checklists", "/checklists/", "check"],
    ["Integrations", "/integrations/", "plug"],
    ["Settings", "/settings/", "settings"]
  ]]
];
function sideNav(current) {
  const groups = SIDE_LINKS.map(([label, items]) => `<span class="group-label">${label}</span>` + items.map(([t, u, ic]) =>
    `<a href="${u}"${u === current ? ' aria-current="page"' : ""}>${icon(ic)}<span>${t}</span></a>`).join("")).join("");
  return `<nav class="side-nav" aria-label="App sections">${groups}</nav>`;
}

function appShell(current, p, inner) {
  return pageHead(p) + header() +
    `<main id="main"><section class="app-grid">${sideNav(current)}<div class="workspace-main">${inner}</div></section></main>` +
    footer();
}

function titlePanel(p, eyebrow = "AI Architecture") {
  return `<div class="page-title-panel"><p class="eyebrow">${eyebrow}</p><h1>${esc(p.h1 || p.title)}</h1><p class="lede">${esc(p.lede || p.desc)}</p><div class="title-art">${titleArt}</div></div>`;
}

/* ============================================================
   Tool/content config blocks
   ============================================================ */
const DEFAULT_LIMITS = [
  "Outputs are planning estimates — never a substitute for stamped engineering, code review, or a builder's quote.",
  "Confirm every figure against current local regulations, standards, and supplier pricing before you rely on it.",
  "All data stays in your browser; nothing is uploaded. Clearing site data removes saved projects."
];
function toolContent(t) {
  const examples = t.examples || [
    { title: "Fast first pass", body: `${t.title} turns rough inputs into a structured, copy-ready result in seconds — ideal for early feasibility.` },
    { title: "Repeatable workflow", body: "Save the run to your local workspace and reopen it on your next visit; no account or login needed." },
    { title: "Hand-off ready", body: "Copy or export the output into your brief, report, or spreadsheet, then verify against project standards." }
  ];
  const faq = t.faq || [
    { q: `Is ${t.title} free?`, a: "Yes. Every tool here runs entirely in your browser at no cost, with copy, save, and export actions." },
    { q: "How accurate are the results?", a: "They use transparent, industry-standard formulas for early planning. Always confirm with a qualified professional before construction." },
    { q: "Where is my data stored?", a: "Locally, in your browser's storage. We never send your inputs to a server." }
  ];
  return { examples, faq, limits: t.limits || DEFAULT_LIMITS };
}

/* ============================================================
   Renderers
   ============================================================ */
function renderToolPage(t) {
  const c = toolContent(t);
  const config = {
    title: t.title, kind: t.kind, fields: t.fields, data: t.data || {}, engine: t.engine || {},
    examples: c.examples, faq: c.faq, limits: c.limits
  };
  const p = { path: t.path, title: t.title, desc: t.desc, h1: t.title, lede: t.lede || t.desc };
  const breadcrumb = `<div class="breadcrumbs"><a href="/">Home</a><span>/</span><a href="/tools/">Tools</a><span>/</span>${esc(t.title)}</div>`;
  const inner = `${breadcrumb}${titlePanel(p, t.group || "Calculator")}
${adUnit()}
<section class="hero-tool" id="tool">
  <div class="tool-panel">
    <div class="panel-heading"><h2>Inputs</h2><span class="pill">${icon("calc")} Live result</span></div>
    <div class="fields-grid" id="toolFields"></div>
  </div>
  <div class="result-panel">
    <div class="result-toolbar"><h2>Result</h2><div class="toolbar-row">
      <button class="button secondary sm" id="copyExport" type="button">Copy</button>
      <button class="button secondary sm" type="button" data-save-current>Save</button>
      <button class="button sm" type="button" data-download-current>Download JSON</button>
    </div></div>
    <div id="toolResult"></div>
  </div>
</section>
<section class="content-band illus-feature">
  <div><h2>${esc(t.aboutTitle || "How this tool helps")}</h2><p>${esc(t.about || `${t.title} gives you a transparent, editable calculation you can trust for early decisions. Adjust any input and the result updates instantly — then save or export it into your wider project brief.`)}</p>
  <div class="action-row"><a class="button secondary sm" href="/tools/">Back to all tools</a><a class="button sm" href="/tool/">Open brief builder ${icon("arrow")}</a></div></div>
  <figure>${figureMap[t.figure || "blueprint"]}</figure>
</section>
<section class="content-band"><div class="section-heading"><h2>Use cases</h2><p>Designed for repeat professional workflows — not thin, throwaway content.</p></div><div class="example-grid" id="examples"></div></section>
${adUnit()}
<section class="content-band"><div class="section-heading"><h2>Good to know</h2><p>Every result needs professional review before it informs a real project.</p></div><ul class="checklist" id="limits"></ul></section>
<section class="content-band"><div class="section-heading"><h2>FAQ</h2><p>Quick answers about ${esc(t.title)}.</p></div><div id="faq"></div></section>`;
  const ld = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))
  };
  const html = pageHead(p, ld) + header() +
    `<main id="main"><section class="app-grid">${sideNav("/tools/")}<div class="workspace-main">${inner}</div></section></main>` +
    footer() + scripts(true, config);
  emit(t.path, html, 0.7);
}

/* ============================================================
   PAGE DATA: Calculators & functional tools
   ============================================================ */
const num = (id, label, def, opts = {}) => ({ id, label, type: "number", default: def, hint: opts.hint || "", step: opts.step, min: opts.min, max: opts.max });
const rng = (id, label, def, min, max, hint) => ({ id, label, type: "range", default: def, min, max, step: 1, hint });
const sel = (id, label, options, def, hint) => ({ id, label, type: "select", options, default: def, hint });
const txt = (id, label, def, hint) => ({ id, label, type: "text", default: def, hint });
const area = (id, label, def, rows = 5, hint) => ({ id, label, type: "textarea", default: def, rows, hint });

const TOOLS = [
  {
    path: "/tools/project-cost-estimator/", title: "Project Cost Estimator", group: "Cost & quantities", figure: "blueprint",
    desc: "Estimate a construction budget from floor area, build rate, contingency, and professional fees.",
    kind: "calculator",
    fields: [num("area", "Gross floor area (m²)", 220, { min: 1 }), num("rate", "Build rate ($/m²)", 1850, { min: 1 }), rng("contingency", "Contingency (%)", 10, 0, 30), rng("fees", "Professional fees (%)", 12, 0, 25), sel("region", "Project context", ["Urban", "Suburban", "Rural"], "Urban")],
    engine: {
      outputs: [
        { label: "Construction base", expr: "area*rate", format: "money" },
        { label: "Contingency", expr: "area*rate*contingency/100", format: "money" },
        { label: "Professional fees", expr: "area*rate*fees/100", format: "money" },
        { label: "Total budget", expr: "area*rate*(1+contingency/100+fees/100)", format: "money" },
        { label: "All-in cost per m²", expr: "rate*(1+contingency/100+fees/100)", format: "money" }
      ],
      rules: [
        { if: "contingency<7", text: "Contingency under 7% is tight for {{region}} work — early briefs usually carry 10–15% until the design is fixed." },
        { if: "rate<1200", text: "A ${{rate}}/m² build rate is low for most markets; verify it against recent local tenders." },
        { text: "Use this as an order-of-magnitude budget. Commission a quantity surveyor or builder estimate before committing funds." }
      ]
    }
  },
  {
    path: "/tools/floor-area-calculator/", title: "Floor Area Calculator", group: "Building geometry", figure: "blueprint",
    desc: "Work out gross, net, and circulation area from building dimensions and an efficiency target.",
    kind: "calculator",
    fields: [num("length", "Length (m)", 14, { step: 0.1 }), num("width", "Width (m)", 9, { step: 0.1 }), num("levels", "Number of levels", 2, { min: 1 }), rng("efficiency", "Net-to-gross efficiency (%)", 80, 50, 95)],
    engine: {
      outputs: [
        { label: "Gross area / level", expr: "length*width", format: "number", unit: "m²" },
        { label: "Total gross area", expr: "length*width*levels", format: "number", unit: "m²" },
        { label: "Net usable area", expr: "length*width*levels*efficiency/100", format: "number", unit: "m²" },
        { label: "Circulation & structure", expr: "length*width*levels*(1-efficiency/100)", format: "number", unit: "m²" }
      ],
      rules: [
        { if: "efficiency>88", text: "Above ~88% net-to-gross is hard to achieve once cores, walls, and circulation are real — sanity-check the layout." },
        { if: "efficiency<65", text: "Below 65% efficiency suggests heavy circulation or structure; there may be room to tighten the plan." },
        { text: "Net-to-gross varies by building type: apartments ~80–85%, offices ~80%, hospitals can drop below 60%." }
      ]
    }
  },
  {
    path: "/tools/concrete-volume-calculator/", title: "Concrete Volume Calculator", group: "Cost & quantities", figure: "section",
    desc: "Calculate slab or footing concrete volume, ready-mix loads, and bag counts with a waste allowance.",
    kind: "calculator",
    fields: [num("length", "Length (m)", 6, { step: 0.1 }), num("width", "Width (m)", 4, { step: 0.1 }), num("thickness", "Thickness (m)", 0.15, { step: 0.01 }), rng("waste", "Waste allowance (%)", 5, 0, 15)],
    engine: {
      outputs: [
        { label: "Net volume", expr: "length*width*thickness", format: "number", digits: 2, unit: "m³" },
        { label: "Volume incl. waste", expr: "length*width*thickness*(1+waste/100)", format: "number", digits: 2, unit: "m³" },
        { label: "Ready-mix loads (6 m³)", expr: "Math.ceil(length*width*thickness*(1+waste/100)/6)", format: "integer" },
        { label: "25 kg bags (DIY mix)", expr: "Math.ceil(length*width*thickness*(1+waste/100)/0.0106)", format: "integer" }
      ],
      rules: [
        { if: "length*width*thickness>3", text: "Pours over ~3 m³ are usually cheaper and more consistent with ready-mix than bagged concrete." },
        { text: "Add extra for uneven sub-grade, formwork spillage, and pump priming. Order in full loads where possible." }
      ]
    }
  },
  {
    path: "/tools/paint-coverage-calculator/", title: "Paint Coverage Calculator", group: "Cost & quantities", figure: "blueprint",
    desc: "Estimate how many litres and tins of paint a job needs, with deductions and coats.",
    kind: "calculator",
    fields: [num("wallArea", "Wall area (m²)", 60, { step: 0.5 }), num("deductions", "Doors/windows to deduct (m²)", 6, { step: 0.5 }), num("coats", "Number of coats", 2, { min: 1 }), num("coverage", "Coverage per coat (m²/L)", 11, { step: 0.5 })],
    engine: {
      outputs: [
        { label: "Net paintable area", expr: "Math.max(0, wallArea-deductions)", format: "number", unit: "m²" },
        { label: "Paint required", expr: "Math.max(0, wallArea-deductions)*coats/coverage", format: "number", digits: 1, unit: "L" },
        { label: "5 L tins to buy", expr: "Math.ceil(Math.max(0, wallArea-deductions)*coats/coverage/5)", format: "integer" }
      ],
      rules: [
        { if: "coats<2", text: "A single coat rarely covers evenly over fresh plaster or colour changes — budget for two." },
        { text: "Porous, dark, or new surfaces use more paint than the label suggests. Keep a tin for touch-ups." }
      ]
    }
  },
  {
    path: "/tools/staircase-calculator/", title: "Staircase Calculator", group: "Building geometry", figure: "section",
    desc: "Size a comfortable, code-friendly stair from total rise, riser height, and going depth.",
    kind: "calculator",
    fields: [num("totalRise", "Total floor-to-floor rise (mm)", 2700, { step: 5 }), num("idealRiser", "Target riser height (mm)", 175, { step: 1 }), num("going", "Going / tread depth (mm)", 250, { step: 1 })],
    engine: {
      outputs: [
        { label: "Number of risers", expr: "Math.round(totalRise/idealRiser)", format: "integer" },
        { label: "Actual riser height", expr: "totalRise/Math.round(totalRise/idealRiser)", format: "number", digits: 1, unit: "mm" },
        { label: "Number of treads", expr: "Math.round(totalRise/idealRiser)-1", format: "integer" },
        { label: "Total run length", expr: "(Math.round(totalRise/idealRiser)-1)*going", format: "integer", unit: "mm" },
        { label: "Pitch angle", expr: "Math.atan((totalRise/Math.round(totalRise/idealRiser))/going)*180/Math.PI", format: "number", digits: 1, unit: "°" }
      ],
      rules: [
        { if: "totalRise/Math.round(totalRise/idealRiser)>190", text: "Riser exceeds ~190 mm — steep and tiring. Add a riser to bring it down." },
        { if: "2*(totalRise/Math.round(totalRise/idealRiser))+going<550 || 2*(totalRise/Math.round(totalRise/idealRiser))+going>700", text: "The 2R + G comfort rule (≈ 550–700 mm) is out of range — adjust the going." },
        { text: "Always confirm riser, going, headroom, and handrail rules against your local building code." }
      ]
    }
  },
  {
    path: "/tools/tile-quantity-calculator/", title: "Tile Quantity Calculator", group: "Cost & quantities", figure: "blueprint",
    desc: "Find how many tiles a floor or wall needs, including a cutting and breakage allowance.",
    kind: "calculator",
    fields: [num("area", "Area to tile (m²)", 18, { step: 0.5 }), num("tileLength", "Tile length (mm)", 300, { step: 5 }), num("tileWidth", "Tile width (mm)", 300, { step: 5 }), rng("waste", "Cutting & breakage (%)", 10, 5, 20)],
    engine: {
      outputs: [
        { label: "Area per tile", expr: "tileLength*tileWidth/1000000", format: "number", digits: 3, unit: "m²" },
        { label: "Tiles (exact fit)", expr: "Math.ceil(area/(tileLength*tileWidth/1000000))", format: "integer" },
        { label: "Tiles incl. waste", expr: "Math.ceil(area*(1+waste/100)/(tileLength*tileWidth/1000000))", format: "integer" }
      ],
      rules: [
        { if: "waste<8", text: "Diagonal layouts and small rooms generate more offcuts — 10–15% waste is safer." },
        { text: "Buy from one batch where possible; shade can vary between production lots. Keep spares for future repairs." }
      ]
    }
  },
  {
    path: "/tools/parking-ratio-calculator/", title: "Parking Ratio Calculator", group: "Performance & compliance", figure: "blueprint",
    desc: "Translate a planning parking ratio into required spaces, accessible bays, and parking area.",
    kind: "calculator",
    fields: [num("floorArea", "Gross floor area (m²)", 1500, { min: 1 }), num("ratio", "Spaces per 100 m²", 2.5, { step: 0.1 }), rng("accessiblePct", "Accessible bays (%)", 5, 0, 15)],
    engine: {
      outputs: [
        { label: "Required spaces", expr: "Math.ceil(floorArea/100*ratio)", format: "integer" },
        { label: "Accessible bays", expr: "Math.max(1, Math.ceil(floorArea/100*ratio*accessiblePct/100))", format: "integer" },
        { label: "Parking area (≈25 m²/bay)", expr: "Math.ceil(floorArea/100*ratio)*25", format: "integer", unit: "m²" }
      ],
      rules: [
        { text: "Parking ratios vary widely by zone and land use — always confirm the requirement with the local planning authority." },
        { text: "Allow ~25–30 m² per bay including aisles. Accessible bays need extra width and a kerb-free route to the entrance." }
      ]
    }
  },
  {
    path: "/tools/occupancy-load-calculator/", title: "Occupancy Load Calculator", group: "Performance & compliance", figure: "section",
    desc: "Estimate occupant load and minimum exits for a space from area and an occupancy factor.",
    kind: "calculator",
    fields: [num("area", "Floor area (m²)", 240, { min: 1 }), num("factor", "Area per person (m²)", 9.3, { step: 0.1 }), num("exits", "Exits provided", 2, { min: 1 })],
    engine: {
      outputs: [
        { label: "Occupant load", expr: "Math.ceil(area/factor)", format: "integer" },
        { label: "Min. exits required", expr: "area/factor>500?3:(area/factor>49?2:1)", format: "integer" },
        { label: "Occupants per exit", expr: "Math.ceil((area/factor)/exits)", format: "integer" }
      ],
      rules: [
        { if: "(area/factor>49?2:1) > exits || (area/factor>500?3:0) > exits", text: "Exits provided may be below the minimum for this occupant load — review the egress strategy." },
        { text: "Occupancy factors differ by use (office ~9.3, assembly much denser). Confirm the right factor in your local code." }
      ]
    }
  },
  {
    path: "/tools/insulation-rvalue-calculator/", title: "Insulation R-Value Calculator", group: "Performance & compliance", figure: "section",
    desc: "Convert insulation thickness and conductivity into R-value and U-value for envelope checks.",
    kind: "calculator",
    fields: [num("thickness", "Material thickness (mm)", 100, { step: 1 }), num("conductivity", "Thermal conductivity λ (W/mK)", 0.035, { step: 0.001 }), sel("climate", "Climate", ["Mild", "Cold", "Hot"], "Cold")],
    engine: {
      outputs: [
        { label: "Thermal resistance R", expr: "(thickness/1000)/conductivity", format: "number", digits: 2, unit: "m²K/W" },
        { label: "U-value", expr: "conductivity/(thickness/1000)", format: "number", digits: 3, unit: "W/m²K" }
      ],
      rules: [
        { if: "(thickness/1000)/conductivity<3", text: "For a {{climate}} climate wall, an R-value below ~3 is usually under target — consider more or better insulation." },
        { text: "This is single-layer resistance only. A full assembly U-value adds every layer plus internal/external surface resistances." }
      ]
    }
  },
  {
    path: "/tools/daylight-factor-calculator/", title: "Daylight Factor Estimator", group: "Performance & compliance", figure: "scale",
    desc: "Get a quick average daylight factor estimate from glazing area, floor area, and glass transmittance.",
    kind: "calculator",
    fields: [num("glazing", "Glazing area (m²)", 6, { step: 0.1 }), num("floor", "Floor area (m²)", 30, { step: 0.5 }), num("transmittance", "Glass visible transmittance (0–1)", 0.7, { step: 0.01 })],
    engine: {
      outputs: [
        { label: "Glazing-to-floor ratio", expr: "glazing/floor*100", format: "number", digits: 1, unit: "%" },
        { label: "Est. average daylight factor", expr: "glazing*transmittance*0.45/floor*100", format: "number", digits: 1, unit: "%", meter: true },
        { label: "Daylight rating", expr: "glazing*transmittance*0.45/floor*100", format: "number", digits: 1, unit: "% DF" }
      ],
      rules: [
        { if: "glazing*transmittance*0.45/floor*100<2", text: "Below ~2% DF reads as dim — most rooms will need electric light during the day." },
        { if: "glazing*transmittance*0.45/floor*100>6", text: "Above ~6% DF can mean glare and overheating; consider shading or a smaller glazing ratio." },
        { text: "This is a rule-of-thumb estimate. Use a daylight simulation for compliance or detailed design." }
      ]
    }
  },
  {
    path: "/tools/ramp-slope-calculator/", title: "Ramp Slope Calculator", group: "Performance & compliance", figure: "section",
    desc: "Check a ramp's gradient, slope percentage, angle, and how many landings it needs.",
    kind: "calculator",
    fields: [num("rise", "Total rise (mm)", 600, { step: 5 }), num("run", "Horizontal run (mm)", 7200, { step: 10 })],
    engine: {
      outputs: [
        { label: "Gradient (1 : x)", expr: "run/rise", format: "number", digits: 1, unit: ": 1" },
        { label: "Slope", expr: "rise/run*100", format: "number", digits: 1, unit: "%" },
        { label: "Angle", expr: "Math.atan(rise/run)*180/Math.PI", format: "number", digits: 1, unit: "°" },
        { label: "Landings (per 750 mm rise)", expr: "Math.max(0, Math.ceil(rise/750)-1)", format: "integer" }
      ],
      rules: [
        { if: "rise/run*100>8.34", text: "Slope exceeds the common 1:12 (8.33%) accessibility maximum — lengthen the run or add a level." },
        { text: "Accessible ramps also need landings, edge protection, and handrails. Confirm dimensions in your local accessibility code." }
      ]
    }
  },
  {
    path: "/tools/unit-converter/", title: "Construction Unit Converter", group: "Building geometry", figure: "blueprint",
    desc: "Convert lengths between metric and imperial units used on architectural drawings.",
    kind: "converter",
    fields: [num("value", "Value", 1, { step: 0.001 }), sel("from", "From unit", ["mm", "cm", "m", "in", "ft", "yd"], "m")],
    engine: { units: { mm: 0.001, cm: 0.01, m: 1, in: 0.0254, ft: 0.3048, yd: 0.9144 } },
    about: "Drawings mix millimetres, metres, and feet. Enter any length and read it back in every common unit at once — handy when working across metric and imperial documentation."
  },
  {
    path: "/tools/decision-matrix/", title: "Design Decision Matrix", group: "Design & documentation", figure: "process",
    desc: "Rank design options against weighted criteria to make a transparent, defensible choice.",
    kind: "matrix",
    fields: [area("rows", "Options (one per line: Name, Quality 1-10, Cost 1-10, Speed 1-10)", "Option A, 8, 6, 7\nOption B, 6, 9, 8\nOption C, 9, 5, 6", 6, "Higher scores are better, even for cost (10 = best value).")],
    engine: { weights: { Quality: 0.4, Cost: 0.3, Speed: 0.3 } },
    about: "Turn a gut-feel decision into a weighted, repeatable score. Edit the criteria weights in your head, score each option 1–10, and the matrix ranks them for you — perfect for client sign-off."
  },
  {
    path: "/tools/materials-schedule/", title: "Materials Schedule Builder", group: "Cost & quantities", figure: "blueprint",
    desc: "Turn a quick list into a costed materials schedule with totals and gap warnings.",
    kind: "schedule",
    fields: [area("rows", "Lines (Item, Qty, Unit cost, Notes)", "Engineered oak flooring, 42, 68, 15mm\nPlasterboard 12.5mm, 60, 9.5, std\nLED downlight, 18, 22, dimmable", 7, "One item per line, comma-separated.")],
    engine: { columns: ["Item", "Qty", "Unit cost", "Notes"], qtyIndex: 1, costIndex: 2 },
    about: "Paste a rough materials list and get an instant costed schedule with a running total and missing-field warnings. Export as CSV straight into your spreadsheet or specification."
  },
  {
    path: "/tools/color-contrast-checker/", title: "Colour Contrast Checker", group: "Design & documentation", figure: "blueprint",
    desc: "Test foreground/background colour pairs against WCAG contrast thresholds for legible signage and UI.",
    kind: "contrast",
    fields: [{ id: "foreground", label: "Foreground / text", type: "color", default: "#14202b" }, { id: "background", label: "Background", type: "color", default: "#f8fafb" }],
    about: "Wayfinding, signage, and digital interfaces all need legible contrast. Pick two colours and check the ratio against WCAG AA/AAA thresholds before you commit them to a palette.",
    faq: [
      { q: "What ratio do I need?", a: "WCAG AA needs 4.5:1 for normal text and 3:1 for large text; AAA needs 7:1 and 4.5:1 respectively." },
      { q: "Does this cover colour blindness?", a: "Contrast helps, but also avoid relying on colour alone to convey meaning. Pair colour with text or icons." },
      { q: "Is my data stored?", a: "No — the calculation runs entirely in your browser." }
    ]
  },
  {
    path: "/tools/render-prompt-generator/", title: "AI Render Prompt Generator", group: "Design & documentation", figure: "process",
    desc: "Generate structured AI image prompts for architectural visualisation from a few choices.",
    kind: "prompt",
    fields: [txt("subject", "Subject / building", "lakeside timber cabin"), sel("style", "Style", ["Modern minimalist", "Scandinavian", "Brutalist", "Mediterranean", "Japandi"], "Scandinavian"), sel("light", "Lighting", ["Golden hour", "Overcast soft", "Blue hour", "Bright midday"], "Golden hour"), area("details", "Key details", "natural materials, large glazing, surrounded by pine forest", 3)],
    engine: {
      variants: [
        { title: "Exterior hero", body: "Architectural photograph of a {{style}} {{subject}}, {{light}} lighting, {{details}}, ultra-realistic, wide-angle, professional real-estate photography, 8k." },
        { title: "Interior view", body: "Interior of a {{style}} {{subject}}, {{light}}, {{details}}, warm natural materials, photorealistic, shallow depth of field, architectural digest style." },
        { title: "Concept sketch", body: "Hand-drawn concept sketch of a {{style}} {{subject}}, loose ink and watercolour, {{details}}, presentation board style, soft daylight." }
      ]
    },
    about: "Good AI renders start with structured prompts. Choose a style, lighting, and details, and get three ready-to-paste prompts for exterior, interior, and concept views."
  },
  {
    path: "/tools/room-program-builder/", title: "Room Program Builder", group: "Design & documentation", figure: "blueprint",
    desc: "Generate a structured room-by-room program (schedule of accommodation) for a brief.",
    kind: "builder",
    fields: [txt("projectName", "Project name", "Coastal family home"), area("rooms", "Rooms & areas (one per line)", "Kitchen/dining — 28 m²\nLiving — 24 m²\nPrimary suite — 22 m²\nBedroom x2 — 14 m² each\nStudy — 9 m²", 6), sel("standard", "Quality standard", ["Standard", "Premium", "Accessible-first"], "Standard")],
    engine: {
      sections: [
        { title: "{{projectName}} — schedule of accommodation", body: "Quality standard: {{standard}}\n\nSpaces:\n{{rooms}}" },
        { title: "Adjacency notes", body: "Group living spaces for daylight and outlook; keep service and circulation compact. Confirm the {{standard}} fit-out level per room with the client." },
        { title: "Review", body: "Verify clear dimensions, accessibility, storage, and servicing for each space before sign-off." }
      ]
    },
    about: "A clean schedule of accommodation anchors every brief. List your spaces and areas, pick a quality standard, and export a tidy room program you can drop into the main document."
  },
  {
    path: "/tools/scope-of-work-builder/", title: "Scope of Work Builder", group: "Design & documentation", figure: "process",
    desc: "Draft a clear scope of work and deliverables list for a design stage in seconds.",
    kind: "builder",
    fields: [txt("projectName", "Project / package", "Stage 2 — Concept Design"), sel("phase", "Phase", ["Feasibility", "Concept", "Developed design", "Technical design", "Construction"], "Concept"), area("deliverables", "Deliverables (one per line)", "Concept plans 1:100\nMassing model\nDesign report\nOutline cost plan", 5)],
    engine: {
      sections: [
        { title: "{{projectName}} — scope of work", body: "Phase: {{phase}}\n\nDeliverables:\n{{deliverables}}" },
        { title: "Inclusions & assumptions", body: "Work covers the {{phase}} phase only. Subsequent phases, statutory fees, surveys, and third-party consultants are excluded unless stated." },
        { title: "Acceptance", body: "Deliverables are issued for client review. Confirm fee, programme, and exclusions in writing before work starts." }
      ]
    },
    about: "Ambiguous scope causes disputes. Pick a phase, list deliverables, and generate a structured scope of work with inclusions, assumptions, and acceptance ready for your engagement letter."
  },
  {
    path: "/tools/sustainability-checklist/", title: "Sustainability Checklist", group: "Performance & compliance", figure: "scale",
    desc: "Score a project's sustainability readiness across passive design, energy, water, and materials.",
    kind: "checklist",
    data: {
      items: [
        { title: "Passive solar orientation considered", weight: 3, category: "Passive design", note: "Main living spaces and glazing oriented for winter sun and summer shading." },
        { title: "External shading designed", weight: 2, category: "Passive design", note: "Overhangs or louvres sized to cut summer glare and overheating." },
        { title: "Insulation above code minimum", weight: 3, category: "Energy", note: "Envelope targets exceed the minimum required R-values." },
        { title: "Airtightness strategy defined", weight: 2, category: "Energy", note: "Continuous air barrier and a tested airtightness target." },
        { title: "Efficient/renewable services", weight: 2, category: "Energy", note: "Heat pump, solar PV, or equivalent low-carbon systems specified." },
        { title: "Rainwater / water reuse", weight: 1, category: "Water", note: "Rainwater harvesting or greywater reuse considered." },
        { title: "Low-impact materials", weight: 2, category: "Materials", note: "Low-embodied-carbon, durable, and responsibly sourced materials prioritised." },
        { title: "Construction waste plan", weight: 1, category: "Materials", note: "Targets for diverting site waste from landfill." }
      ]
    },
    fields: [{ id: "items", label: "Items still OPEN (unresolved)", type: "checklist", default: [], options: ["Passive solar orientation considered", "External shading designed", "Insulation above code minimum", "Airtightness strategy defined", "Efficient/renewable services", "Rainwater / water reuse", "Low-impact materials", "Construction waste plan"] }],
    about: "Tick the items that are still open on your project. The tool scores readiness and lists what to resolve, so sustainability is designed in early rather than bolted on at the end."
  },
  {
    path: "/tools/code-compliance-checklist/", title: "Code Compliance Checklist", group: "Performance & compliance", figure: "blueprint",
    desc: "Track common building-code review items so nothing slips before a permit submission.",
    kind: "checklist",
    data: {
      items: [
        { title: "Means of egress & exit widths", weight: 3, category: "Life safety", note: "Travel distances, exit count, and widths meet code for the occupant load." },
        { title: "Fire separation & ratings", weight: 3, category: "Life safety", note: "Required fire-resistance ratings between occupancies confirmed." },
        { title: "Accessible route & facilities", weight: 3, category: "Accessibility", note: "Step-free entry, accessible WC, and circulation provided." },
        { title: "Structural design coordinated", weight: 2, category: "Structure", note: "Engineer's design integrated and clash-checked with architecture." },
        { title: "Ventilation & daylight minimums", weight: 2, category: "Health", note: "Habitable rooms meet light and air requirements." },
        { title: "Energy/thermal compliance", weight: 2, category: "Energy", note: "Envelope and services meet the energy code." },
        { title: "Boundary, setback & height", weight: 2, category: "Planning", note: "Zoning setbacks, height, and coverage limits satisfied." },
        { title: "Drawings stamped & complete", weight: 1, category: "Submission", note: "All required drawings and certificates assembled for submission." }
      ]
    },
    fields: [{ id: "items", label: "Items still OPEN (unresolved)", type: "checklist", default: [], options: ["Means of egress & exit widths", "Fire separation & ratings", "Accessible route & facilities", "Structural design coordinated", "Ventilation & daylight minimums", "Energy/thermal compliance", "Boundary, setback & height", "Drawings stamped & complete"] }],
    about: "A pre-submission sweep of the items reviewers flag most. Mark what's still open to get a readiness score and a focused punch-list before lodging for a permit. Not a substitute for formal code review.",
    limits: ["This checklist is a prompt, not a code interpretation — always work from the current regulations for your jurisdiction.", "A qualified building surveyor or certifier must review the actual submission.", "Data stays in your browser and is never uploaded."]
  }
];

TOOLS.forEach(renderToolPage);

/* group tools for the index & cross-links */
const TOOL_GROUPS = {};
TOOLS.forEach((t) => { (TOOL_GROUPS[t.group] = TOOL_GROUPS[t.group] || []).push(t); });
const groupIcon = { "Cost & quantities": "dollar", "Building geometry": "ruler", "Performance & compliance": "leaf", "Design & documentation": "palette" };

/* ============================================================
   Tools index
   ============================================================ */
(function toolsIndex() {
  const p = { path: "/tools/", title: "All Tools", desc: "A free suite of architecture and design calculators: cost, area, geometry, performance, and documentation tools that run in your browser." };
  const groups = Object.keys(TOOL_GROUPS).map((g) => `
  <section class="section">
    <div class="section-heading"><h2>${icon(groupIcon[g] || "calc")} ${g}</h2><p>${TOOL_GROUPS[g].length} tools</p></div>
    <div class="card-grid">${TOOL_GROUPS[g].map((t) => `<a class="feature-card" href="${t.path}"><span class="ic">${icon(groupIcon[g] || "calc")}</span><h3>${esc(t.title)}</h3><p>${esc(t.desc)}</p><span class="more">Open tool ${icon("arrow")}</span></a>`).join("")}</div>
  </section>`).join("");
  const html = pageHead(p) + header() +
    `<main id="main">
    <section class="hero"><div class="hero-inner">
      <div><p class="eyebrow">${TOOLS.length} free tools</p><h1>Architecture &amp; design tools</h1><p class="lede">Transparent calculators and builders for every stage of a brief — from first cost estimate to compliance checklist. No login, no upload, no cost.</p>
      <div class="action-row"><a class="button primary" href="/tool/">Open the brief builder ${icon("arrow")}</a><a class="button secondary" href="/guides/">Read the guides</a></div></div>
      <div class="hero-art">${heroArt}</div>
    </div></section>
    ${adUnit()}
    ${groups}
    ${adUnit()}
    </main>` + footer() + scripts(false);
  emit(p.path, html, 0.9);
})();

/* ============================================================
   GUIDES
   ============================================================ */
const GUIDES = [
  {
    slug: "how-to-write-architecture-brief", title: "How to Write an Architecture Brief", figure: "process",
    desc: "A step-by-step method for writing a clear architectural brief that gets the design you actually want.",
    related: ["/tool/", "/tools/room-program-builder/"],
    sections: [
      { h2: "What a brief is for", html: `<p>An architecture brief is the single document that aligns everyone — client, architect, consultants, and contractor — on what is being built, why, and within what limits. A strong brief reduces rework, protects the budget, and gives the design team a clear target to test ideas against.</p><p>Think of it less as a wish list and more as a <strong>decision record</strong>: it captures needs, constraints, and priorities so that later trade-offs can be made on purpose rather than by accident.</p>` },
      { h2: "The five-step process", html: `<figure>${figureProcess}<figcaption>A simple, repeatable briefing sequence.</figcaption></figure><ol><li><strong>Discover</strong> — gather goals, site facts, budget, and the people involved.</li><li><strong>Define</strong> — turn goals into measurable requirements and a room program.</li><li><strong>Draft</strong> — write it up in plain language with priorities ranked.</li><li><strong>Review</strong> — test the draft with stakeholders and resolve conflicts.</li><li><strong>Issue</strong> — sign it off and version-control every later change.</li></ol>` },
      { h2: "What every brief should contain", html: `<ul><li><strong>Vision &amp; objectives</strong> — the one-paragraph reason the project exists.</li><li><strong>Schedule of accommodation</strong> — rooms, areas, and adjacencies.</li><li><strong>Budget &amp; programme</strong> — the money and the dates, with contingency.</li><li><strong>Site &amp; context</strong> — orientation, access, planning constraints.</li><li><strong>Performance targets</strong> — energy, accessibility, acoustics.</li><li><strong>Priorities</strong> — what must happen vs. what would be nice.</li></ul><blockquote><p>If two requirements conflict, the brief should already tell you which one wins.</p></blockquote>` },
      { h2: "Common mistakes to avoid", html: `<p>Briefs fail when they are vague ("modern and spacious"), when they bury the budget, or when they list wants without ranking them. Replace adjectives with numbers wherever you can: areas in m², a budget range, a move-in date, a target energy rating.</p>` },
      { h2: "Turn it into a working document", html: `<p>Use the <a href="/tool/">Brief Builder</a> to draft the structure, the <a href="/tools/room-program-builder/">Room Program Builder</a> for the schedule of accommodation, and the <a href="/tools/project-cost-estimator/">Cost Estimator</a> to sanity-check the budget. Keep the brief versioned — every change after sign-off should be dated and approved.</p>` }
    ]
  },
  {
    slug: "design-brief-vs-scope-of-work", title: "Design Brief vs. Scope of Work", figure: "process",
    desc: "Understand the difference between a design brief and a scope of work, and when you need each.",
    related: ["/tools/scope-of-work-builder/", "/tool/"],
    sections: [
      { h2: "Two documents, two jobs", html: `<p>People often blur these, but they answer different questions. The <strong>design brief</strong> describes <em>what the finished project must achieve</em>. The <strong>scope of work</strong> describes <em>what the design team will do and deliver</em> to get there. One is about the building; the other is about the service.</p>` },
      { h2: "What goes where", html: `<table><thead><tr><th>Design brief</th><th>Scope of work</th></tr></thead><tbody><tr><td>Project vision &amp; goals</td><td>Phases &amp; deliverables</td></tr><tr><td>Room program &amp; areas</td><td>Drawing list &amp; formats</td></tr><tr><td>Budget &amp; quality level</td><td>Fee, programme, milestones</td></tr><tr><td>Performance targets</td><td>Inclusions, exclusions, assumptions</td></tr></tbody></table>` },
      { h2: "Why the distinction matters", html: `<p>Disputes usually trace back to a fuzzy scope, not a fuzzy brief. If the brief changes, the scope (and often the fee) should change with it. Keeping them separate makes that relationship explicit and easier to manage.</p>` },
      { h2: "Build both quickly", html: `<p>Draft the brief with the <a href="/tool/">Brief Builder</a>, then define services with the <a href="/tools/scope-of-work-builder/">Scope of Work Builder</a>. Reference the brief version number inside the scope so the two stay linked.</p>` }
    ]
  },
  {
    slug: "ai-in-architecture-workflows", title: "Using AI in Architecture Workflows", figure: "process",
    desc: "Where AI genuinely helps in an architecture practice — and where human judgement stays essential.",
    related: ["/tools/render-prompt-generator/", "/tool/"],
    sections: [
      { h2: "AI as an assistant, not an architect", html: `<p>AI tools are excellent at accelerating the repetitive edges of practice — drafting briefs, summarising meeting notes, generating option imagery, and producing first-pass schedules. They are not a replacement for design judgement, code knowledge, or professional responsibility.</p>` },
      { h2: "High-value uses today", html: `<ul><li><strong>Briefing &amp; documentation</strong> — structure notes into a clear brief or scope.</li><li><strong>Visualisation</strong> — generate concept imagery to communicate intent early.</li><li><strong>Option exploration</strong> — rapidly sketch alternatives to discuss, not to build.</li><li><strong>Analysis support</strong> — summarise reports, regulations, and precedent.</li></ul>` },
      { h2: "Better prompts, better output", html: `<p>Structured prompts beat vague ones. Specify subject, style, materials, and lighting. The <a href="/tools/render-prompt-generator/">Render Prompt Generator</a> assembles consistent prompts for exterior, interior, and concept views.</p>` },
      { h2: "Guardrails", html: `<div class="callout"><span class="ic">${icon("info")}</span><div><h4>Keep a human in the loop</h4><p>Always verify AI output against the brief, the code, and the site. Treat generated imagery as illustrative, never as a construction document.</p></div></div>` }
    ]
  },
  {
    slug: "space-planning-fundamentals", title: "Space Planning Fundamentals", figure: "blueprint",
    desc: "Core principles of arranging spaces: zoning, circulation, adjacencies, and efficiency.",
    related: ["/tools/floor-area-calculator/", "/tools/room-program-builder/"],
    sections: [
      { h2: "Start with zones, not rooms", html: `<figure>${figureBlueprint}<figcaption>Zoning a plan into living, sleeping, service, and circulation.</figcaption></figure><p>Before placing individual rooms, group the plan into broad zones — public vs. private, served vs. servant, noisy vs. quiet. Good zoning makes a plan feel intuitive and keeps services compact.</p>` },
      { h2: "Circulation is space too", html: `<p>Corridors, stairs, and lobbies can quietly consume 15–25% of a floor. Aim to make circulation do double duty — borrow daylight, frame views, or widen into usable space — rather than treating it as dead area.</p>` },
      { h2: "Adjacencies and flow", html: `<p>Map which spaces need to be next to each other (kitchen–dining), which must be separated (bedrooms–plant room), and how people move between them through a typical day. An adjacency diagram is faster to test than a full plan.</p>` },
      { h2: "Measure efficiency", html: `<p>Track net-to-gross efficiency as the plan develops with the <a href="/tools/floor-area-calculator/">Floor Area Calculator</a>. Capture the room list and areas in the <a href="/tools/room-program-builder/">Room Program Builder</a> so targets and reality stay aligned.</p>` }
    ]
  },
  {
    slug: "sustainable-design-strategies", title: "Sustainable Design Strategies", figure: "scale",
    desc: "Practical, order-of-priority strategies for lower-energy, lower-carbon buildings.",
    related: ["/tools/sustainability-checklist/", "/tools/insulation-rvalue-calculator/"],
    sections: [
      { h2: "Follow the energy hierarchy", html: `<p>Spend effort in the right order: <strong>reduce demand first</strong> (orientation, insulation, airtightness, shading), <strong>then supply efficiently</strong> (heat pumps, good ventilation), and only then <strong>offset</strong> with renewables. Passive measures are cheap, permanent, and maintenance-free.</p>` },
      { h2: "Passive design moves", html: `<figure>${figureScale}<figcaption>Orientation and shading do the heavy lifting for free.</figcaption></figure><ul><li>Orient living spaces and glazing for winter sun, summer shade.</li><li>Right-size glazing — enough for daylight, not so much it overheats.</li><li>Insulate and seal the envelope generously.</li><li>Use thermal mass where day–night temperature swings help.</li></ul>` },
      { h2: "Embodied carbon counts", html: `<p>As operational energy falls, the carbon locked into materials becomes a bigger share of the total. Favour durable, low-impact, and reusable materials, and avoid over-specifying structure.</p>` },
      { h2: "Check it early", html: `<p>Run the <a href="/tools/sustainability-checklist/">Sustainability Checklist</a> at concept stage and test envelope build-ups with the <a href="/tools/insulation-rvalue-calculator/">R-Value Calculator</a>. Sustainability is cheapest when it is designed in, not bolted on.</p>` }
    ]
  },
  {
    slug: "construction-cost-planning", title: "Construction Cost Planning", figure: "blueprint",
    desc: "How to build, test, and protect a realistic project budget from feasibility to tender.",
    related: ["/tools/project-cost-estimator/", "/tools/materials-schedule/"],
    sections: [
      { h2: "Budget early, refine often", html: `<p>The earliest cost plan is a rate per square metre; the last is a priced bill of quantities. Each stage trades breadth for precision. Set the budget at feasibility, then test it at every design milestone before commitments are made.</p>` },
      { h2: "Always carry contingency", html: `<p>Uncertainty is highest at the start, so contingency should be too — often 10–15% early, falling as design certainty grows. A budget without contingency is a budget that will be exceeded.</p>` },
      { h2: "Where money actually goes", html: `<ul><li>Substructure and structure — sensitive to site and spans.</li><li>Envelope — glazing ratio and finish drive cost fast.</li><li>Services — increasingly significant in efficient buildings.</li><li>Fit-out — where quality level shows most.</li><li>Preliminaries, fees, and tax — easy to forget, never small.</li></ul>` },
      { h2: "Tools that keep you honest", html: `<p>Use the <a href="/tools/project-cost-estimator/">Cost Estimator</a> for the top-down rate-based view and the <a href="/tools/materials-schedule/">Materials Schedule</a> for a bottom-up component check. When the two roughly agree, your budget is more trustworthy.</p>` }
    ]
  },
  {
    slug: "accessible-design-essentials", title: "Accessible Design Essentials", figure: "section",
    desc: "The fundamentals of designing buildings everyone can use — entry, circulation, and facilities.",
    related: ["/tools/ramp-slope-calculator/", "/tools/color-contrast-checker/"],
    sections: [
      { h2: "Design for the full range of people", html: `<p>Accessibility is not a niche — it benefits parents with prams, people carrying loads, and all of us as we age. Designing inclusively from the start is far cheaper than retrofitting later.</p>` },
      { h2: "The accessible journey", html: `<ul><li><strong>Arrival</strong> — step-free, well-lit, clearly signed routes.</li><li><strong>Entry</strong> — level or ramped thresholds, easy-to-operate doors.</li><li><strong>Circulation</strong> — generous widths, accessible lifts, resting points.</li><li><strong>Facilities</strong> — accessible WCs and usable fixtures.</li></ul>` },
      { h2: "Get the dimensions right", html: `<p>Ramps, door widths, and turning circles are all regulated. Check ramp gradients and landings with the <a href="/tools/ramp-slope-calculator/">Ramp Slope Calculator</a> — the common maximum is 1:12 (8.33%).</p>` },
      { h2: "Don't forget sensory access", html: `<p>Legible signage and interface contrast matter as much as ramps. Test colour pairs with the <a href="/tools/color-contrast-checker/">Colour Contrast Checker</a>, and never rely on colour alone to convey information.</p>` }
    ]
  },
  {
    slug: "daylighting-design", title: "Daylighting Design", figure: "scale",
    desc: "Bring good natural light into buildings without glare, heat, or wasted energy.",
    related: ["/tools/daylight-factor-calculator/", "/tools/floor-area-calculator/"],
    sections: [
      { h2: "Why daylight matters", html: `<p>Daylight improves wellbeing, productivity, and energy performance. But more glass is not automatically better — uncontrolled light causes glare and overheating that drives up cooling loads.</p>` },
      { h2: "Depth, height, and orientation", html: `<figure>${figureScale}<figcaption>Daylight reaches roughly 2–2.5× the window head height into a room.</figcaption></figure><p>A useful rule of thumb: daylight penetrates about 2 to 2.5 times the window head height. Taller windows light deeper rooms than wider ones at low level. Orientation sets the character — north light (in the southern hemisphere, south) is soft and even; low east/west sun is harsh.</p>` },
      { h2: "Control the downside", html: `<ul><li>Shade east and west glazing where low sun causes glare.</li><li>Use light shelves or high windows to push light deeper.</li><li>Light-coloured surfaces bounce daylight around the room.</li></ul>` },
      { h2: "Estimate it", html: `<p>Get a quick read with the <a href="/tools/daylight-factor-calculator/">Daylight Factor Estimator</a>: aim for roughly 2–5% average daylight factor in habitable rooms, then confirm with simulation for detailed design.</p>` }
    ]
  },
  {
    slug: "choosing-materials", title: "Choosing Materials", figure: "blueprint",
    desc: "A framework for selecting materials that balance performance, cost, durability, and carbon.",
    related: ["/tools/materials-schedule/", "/tools/decision-matrix/"],
    sections: [
      { h2: "Balance five factors", html: `<p>Every material choice trades off <strong>performance, durability, cost, appearance, and impact</strong>. The cheapest option upfront is often the most expensive over a building's life once maintenance and replacement are counted.</p>` },
      { h2: "Think in whole-life terms", html: `<p>Ask how a material weathers, how it is cleaned and repaired, and what happens at end of life. Durable, repairable, and recyclable materials usually win on both cost and carbon over decades.</p>` },
      { h2: "Make the decision visible", html: `<p>When you are choosing between options, score them against weighted criteria with the <a href="/tools/decision-matrix/">Design Decision Matrix</a> so the choice is transparent and defensible to the client.</p>` },
      { h2: "Then quantify", html: `<p>Once selected, capture quantities and budget impact in the <a href="/tools/materials-schedule/">Materials Schedule Builder</a> and feed the total back into your cost plan.</p>` }
    ]
  },
  {
    slug: "client-communication", title: "Communicating With Clients", figure: "process",
    desc: "Keep clients informed, aligned, and confident through every stage of a project.",
    related: ["/tool/", "/tools/scope-of-work-builder/"],
    sections: [
      { h2: "Set expectations early", html: `<p>Most client frustration comes from surprise, not from problems. Agree at the start how you will communicate, how often, what decisions are needed when, and how changes affect cost and time.</p>` },
      { h2: "Show, don't just tell", html: `<p>Clients read drawings differently than designers do. Pair plans with sketches, models, and imagery. A quick render of an option can resolve a discussion that words would prolong for weeks.</p>` },
      { h2: "Make decisions easy", html: `<ul><li>Present a clear recommendation, not just options.</li><li>State the trade-off for each choice (cost, time, quality).</li><li>Record decisions in writing and date them.</li></ul>` },
      { h2: "Anchor it in documents", html: `<p>A signed-off <a href="/tool/">brief</a> and a clear <a href="/tools/scope-of-work-builder/">scope of work</a> are the best communication tools you have — they turn opinions into an agreed reference everyone can return to.</p>` }
    ]
  },
  {
    slug: "reading-floor-plans", title: "How to Read Floor Plans", figure: "blueprint",
    desc: "A beginner-friendly guide to understanding architectural floor plans, symbols, and scale.",
    related: ["/tools/unit-converter/", "/library/"],
    sections: [
      { h2: "What a plan really is", html: `<figure>${figureBlueprint}<figcaption>A floor plan is a horizontal slice through the building.</figcaption></figure><p>A floor plan is a view looking straight down at a horizontal cut taken about a metre above the floor. Walls show as solid poché, openings as gaps, and fixed elements (stairs, fittings, furniture) as standardised symbols.</p>` },
      { h2: "Scale and dimensions", html: `<p>Plans are drawn to scale — 1:100 means one unit on paper equals 100 in reality. Always read the figured dimensions rather than measuring the printout, and check units. The <a href="/tools/unit-converter/">Unit Converter</a> helps when drawings mix metric and imperial.</p>` },
      { h2: "Common symbols", html: `<ul><li><strong>Doors</strong> — an arc showing the swing direction.</li><li><strong>Windows</strong> — thin lines breaking the wall.</li><li><strong>Stairs</strong> — parallel lines with an up/down arrow.</li><li><strong>Levels</strong> — spot heights and section markers.</li></ul>` },
      { h2: "Build your vocabulary", html: `<p>The <a href="/library/">Reference Library</a> explains common terms and conventions so plans, sections, and elevations stop looking like a foreign language.</p>` }
    ]
  }
];

function renderGuide(g) {
  const p = { path: `/guides/${g.slug}/`, title: g.title, desc: g.desc };
  const ids = g.sections.map((s, i) => "s" + i);
  const toc = `<aside class="toc"><strong>On this page</strong>${g.sections.map((s, i) => `<a href="#${ids[i]}">${esc(s.h2)}</a>`).join("")}</aside>`;
  const related = (g.related || []).map((r) => {
    const t = TOOLS.find((x) => x.path === r);
    const label = t ? t.title : (r === "/tool/" ? "Brief Builder" : r === "/library/" ? "Reference Library" : r);
    return `<a class="button secondary sm" href="${r}">${esc(label)} ${icon("arrow")}</a>`;
  }).join("");
  const body = g.sections.map((s, i) => `<h2 id="${ids[i]}">${esc(s.h2)}</h2>${s.html}${i === 1 ? adUnit() : ""}`).join("");
  const article = `<div class="prose content-band">
    <p class="eyebrow">Guide</p>
    <h1>${esc(g.title)}</h1>
    <p class="lede">${esc(g.desc)}</p>
    ${body}
    <h2>Keep going</h2>
    <p>Put this into practice with the related tools:</p>
    <div class="action-row">${related}</div>
  </div>`;
  const breadcrumb = `<div class="section"><div class="breadcrumbs"><a href="/">Home</a><span>/</span><a href="/guides/">Guides</a><span>/</span>${esc(g.title)}</div></div>`;
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.desc, author: { "@type": "Organization", name: ORG }, publisher: { "@type": "Organization", name: ORG }, mainEntityOfPage: DOMAIN + p.path };
  const html = pageHead(p, ld) + header() +
    `<main id="main">${breadcrumb}<article class="section guide-layout">${toc}${article}</article></main>` +
    footer() + scripts(false);
  emit(p.path, html, 0.6);
}
GUIDES.forEach(renderGuide);

/* Guides index */
(function guidesIndex() {
  const p = { path: "/guides/", title: "Guides", desc: "In-depth, practical guides on briefing, space planning, sustainability, cost, accessibility, daylight, and AI in architecture." };
  const cards = GUIDES.map((g) => `<a class="feature-card" href="/guides/${g.slug}/"><span class="ic">${icon("book")}</span><h3>${esc(g.title)}</h3><p>${esc(g.desc)}</p><span class="more">Read guide ${icon("arrow")}</span></a>`).join("");
  const html = pageHead(p) + header() +
    `<main id="main">
    <section class="hero"><div class="hero-inner">
      <div><p class="eyebrow">${GUIDES.length} in-depth guides</p><h1>Guides &amp; playbooks</h1><p class="lede">Practical, jargon-light guidance on briefing, planning, sustainability, cost, and accessibility — each one paired with a working tool.</p>
      <div class="action-row"><a class="button primary" href="/tools/">Browse the tools ${icon("arrow")}</a></div></div>
      <div class="hero-art">${heroArt}</div>
    </div></section>
    ${adUnit()}
    <section class="section"><div class="card-grid">${cards}</div></section>
    ${adUnit()}
    </main>` + footer() + scripts(false);
  emit(p.path, html, 0.8);
})();

/* ============================================================
   HOME (dashboard landing)
   ============================================================ */
(function home() {
  const p = { path: "/", title: "Free briefing & design tools", desc: "Build an architecture brief and run 20+ free design calculators in your browser. No login, no upload, world-class workflow for architects, designers, and clients." };
  const topTools = ["/tools/project-cost-estimator/", "/tools/floor-area-calculator/", "/tools/staircase-calculator/", "/tools/daylight-factor-calculator/", "/tools/decision-matrix/", "/tools/sustainability-checklist/"]
    .map((path) => TOOLS.find((t) => t.path === path))
    .map((t) => `<a class="feature-card" href="${t.path}"><span class="ic">${icon(groupIcon[t.group] || "calc")}</span><h3>${esc(t.title)}</h3><p>${esc(t.desc)}</p><span class="more">Open ${icon("arrow")}</span></a>`).join("");
  const guideCards = GUIDES.slice(0, 3).map((g) => `<a class="feature-card" href="/guides/${g.slug}/"><span class="ic warm">${icon("book")}</span><h3>${esc(g.title)}</h3><p>${esc(g.desc)}</p><span class="more">Read ${icon("arrow")}</span></a>`).join("");
  const ld = { "@context": "https://schema.org", "@type": "WebSite", name: BRAND, url: DOMAIN, potentialAction: { "@type": "SearchAction", target: DOMAIN + "/tools/", "query-input": "required name=q" } };
  const html = pageHead(p, ld) + header() + `
<main id="main">
  <section class="hero"><div class="hero-inner">
    <div>
      <p class="eyebrow">Free · browser-based · no login</p>
      <h1>Plan smarter, brief better.</h1>
      <p class="lede">A world-class toolkit for architecture and design: build a clear brief, run ${TOOLS.length} transparent calculators, and keep every project private on your device.</p>
      <div class="action-row"><a class="button primary" href="/tool/">Open the brief builder ${icon("arrow")}</a><a class="button secondary" href="/tools/">Explore the tools</a></div>
      <div class="hero-stats"><div><strong>${TOOLS.length}</strong><span>Working tools</span></div><div><strong>${GUIDES.length}</strong><span>In-depth guides</span></div><div><strong>100%</strong><span>Free &amp; local</span></div></div>
    </div>
    <div class="hero-art">${heroArt}</div>
  </div></section>

  <section class="section">
    <div class="dashboard-grid">
      <article class="module-card"><span>Saved projects</span><strong data-project-count>0</strong><p>Stored privately in this browser.</p></article>
      <article class="module-card"><span>Tools</span><strong>${TOOLS.length}</strong><p>Calculators &amp; builders.</p></article>
      <article class="module-card"><span>Guides</span><strong>${GUIDES.length}</strong><p>Practical, paired with tools.</p></article>
      <article class="module-card"><span>Export</span><strong>JSON · CSV</strong><p>Copy or download every result.</p></article>
    </div>
  </section>

  ${adUnit()}

  <section class="section">
    <div class="section-heading"><h2>Popular tools</h2><p>Jump straight into the calculators teams reach for most.</p></div>
    <div class="card-grid">${topTools}</div>
    <div class="action-row"><a class="button secondary" href="/tools/">See all ${TOOLS.length} tools ${icon("arrow")}</a></div>
  </section>

  <section class="section">
    <div class="content-band illus-feature">
      <div>
        <p class="eyebrow">The flagship</p>
        <h2>From rough notes to a structured brief</h2>
        <p class="lede">The Brief Builder turns scattered requirements into a clean, sectioned document you can copy, save, and export — the backbone every project deserves.</p>
        <div class="action-row"><a class="button primary" href="/tool/">Start a brief ${icon("arrow")}</a><a class="button ghost" href="/guides/how-to-write-architecture-brief/">How to write a brief</a></div>
      </div>
      <figure>${figureProcess}</figure>
    </div>
  </section>

  ${adUnit()}

  <section class="section">
    <div class="section-heading"><h2>Learn the craft</h2><p>Guides that pair theory with the right tool for the job.</p></div>
    <div class="card-grid">${guideCards}</div>
    <div class="action-row"><a class="button secondary" href="/guides/">All guides ${icon("arrow")}</a></div>
  </section>

  <section class="section">
    <div class="content-band">
      <div class="section-heading"><h2>Why teams use it</h2><p>Built for real, repeat workflows — not thin content.</p></div>
      <div class="card-grid">
        <div class="card"><span class="ic" style="display:grid;place-items:center;width:46px;height:46px;border-radius:12px;background:var(--accent-soft);color:var(--accent-deep);margin-bottom:12px">${icon("shield")}</span><h3>Private by default</h3><p>Everything runs in your browser. No accounts, no uploads, no tracking of your project data.</p></div>
        <div class="card"><span class="ic" style="display:grid;place-items:center;width:46px;height:46px;border-radius:12px;background:var(--accent-soft);color:var(--accent-deep);margin-bottom:12px">${icon("spark")}</span><h3>Transparent maths</h3><p>Every calculator uses clear, industry-standard formulas you can check — not a black box.</p></div>
        <div class="card"><span class="ic" style="display:grid;place-items:center;width:46px;height:46px;border-radius:12px;background:var(--accent-soft);color:var(--accent-deep);margin-bottom:12px">${icon("layers")}</span><h3>End to end</h3><p>Brief, cost, geometry, performance, and documentation — covered in one consistent workspace.</p></div>
      </div>
    </div>
  </section>
</main>` + footer() + scripts(true, {
    title: BRAND, kind: "noop", fields: [], data: {}, engine: {}, examples: [], faq: [], limits: []
  });
  // home loads app.js but has no #toolFields, so boot() safely returns; saas.js handles project count.
  emit("/", html, 1.0);
})();

/* ============================================================
   APP-SHELL FUNCTIONAL PAGES
   ============================================================ */

/* Brief builder (flagship tool) */
(function briefBuilder() {
  const config = {
    title: BRAND, kind: "builder",
    fields: [
      txt("projectName", "Project name", "Coastal family home"),
      sel("audience", "Primary audience", ["Client", "Internal team", "Contractor", "Planning authority"], "Client"),
      sel("tone", "Tone", ["Professional", "Plain language", "Technical", "Concise"], "Professional"),
      txt("budget", "Budget range", "$600k–$750k"),
      area("notes", "Key requirements, constraints & priorities", "4 bedrooms, north-facing living, energy-efficient, single storey preferred, move-in within 14 months.", 4)
    ],
    engine: {
      sections: [
        { title: "{{projectName}} — architecture brief", body: "Audience: {{audience}}\nTone: {{tone}}\nBudget: {{budget}}\n\nRequirements:\n{{notes}}" },
        { title: "Scope & objectives", body: "Deliver a {{tone}} concept for {{projectName}} within the {{budget}} budget. Capture assumptions, exclusions, and the owner's review points." },
        { title: "Review checklist", body: "Confirm names, dates, areas, local planning rules, budget, scope boundaries, and the final sign-off owner before issue." }
      ]
    },
    examples: [
      { title: "Draft in minutes", body: "Enter the essentials and get a clean, sectioned brief ready to refine with your team or client." },
      { title: "Keep it local", body: "Save the brief to this browser and reopen it next visit — no account required." },
      { title: "Export anywhere", body: "Copy the text or download JSON to drop the brief into your document or project tools." }
    ],
    faq: [
      { q: "Is the Brief Builder free?", a: "Yes — it runs entirely in your browser with copy, save, and JSON export, at no cost." },
      { q: "Does it replace an architect?", a: "No. It structures your thinking into a strong first draft; design and approvals still need a qualified professional." },
      { q: "Where are saved briefs kept?", a: "In your browser's local storage. Nothing is uploaded to a server." }
    ],
    limits: DEFAULT_LIMITS
  };
  const p = { path: "/tool/", title: "Brief Builder", h1: "Architecture Brief Builder", lede: "Turn rough requirements into a clean, structured brief you can copy, save, and export." };
  const inner = `${titlePanel(p, "Flagship tool")}
${adUnit()}
<section class="hero-tool" id="tool">
  <div class="tool-panel"><div class="panel-heading"><h2>Inputs</h2><span class="pill">${icon("file")} Live draft</span></div><div class="fields-grid" id="toolFields"></div></div>
  <div class="result-panel"><div class="result-toolbar"><h2>Result</h2><div class="toolbar-row">
    <button class="button secondary sm" id="copyExport" type="button">Copy</button>
    <button class="button secondary sm" type="button" data-save-current>Save</button>
    <button class="button sm" type="button" data-download-current>Download JSON</button>
  </div></div><div id="toolResult"></div></div>
</section>
<section class="content-band"><div class="section-heading"><h2>Use cases</h2><p>Built for real briefing workflows.</p></div><div class="example-grid" id="examples"></div></section>
${adUnit()}
<section class="content-band"><div class="section-heading"><h2>Good to know</h2><p>Always review before issue.</p></div><ul class="checklist" id="limits"></ul></section>
<section class="content-band"><div class="section-heading"><h2>FAQ</h2><p>Quick answers.</p></div><div id="faq"></div></section>`;
  const html = appShell("/tool/", p, inner) + scripts(true, config);
  emit("/tool/", html, 0.9);
})();

/* Library = searchable reference (library tool) */
(function library() {
  const items = [
    { title: "Schedule of accommodation", category: "Briefing", note: "A list of every space with target areas and key requirements.", use: "Briefing", caution: "Keep areas as net or gross consistently." },
    { title: "Net-to-gross ratio", category: "Geometry", note: "Usable floor area divided by total floor area.", use: "Efficiency", caution: "Varies by building type." },
    { title: "Setback", category: "Planning", note: "Required distance between a building and its boundary.", use: "Planning", caution: "Confirm with local zoning." },
    { title: "Floor area ratio (FAR/plot ratio)", category: "Planning", note: "Total floor area relative to site area.", use: "Planning", caution: "Definitions differ by jurisdiction." },
    { title: "U-value", category: "Performance", note: "Rate of heat loss through an element (W/m²K). Lower is better.", use: "Thermal", caution: "Whole-assembly, not single layer." },
    { title: "R-value", category: "Performance", note: "Thermal resistance (m²K/W). Higher is better.", use: "Thermal", caution: "Add surface resistances for assemblies." },
    { title: "Daylight factor", category: "Performance", note: "Indoor vs. outdoor illuminance under an overcast sky (%).", use: "Daylight", caution: "Rule of thumb only; simulate for design." },
    { title: "Occupant load", category: "Compliance", note: "Number of people a space is designed to hold.", use: "Egress", caution: "Use the correct code factor." },
    { title: "Means of egress", category: "Compliance", note: "The continuous, protected path to a safe exit.", use: "Life safety", caution: "Travel distance limits apply." },
    { title: "Contingency", category: "Cost", note: "Budget reserve for uncertainty and change.", use: "Cost", caution: "Reduce as design firms up." },
    { title: "Preliminaries", category: "Cost", note: "Contractor's project-wide costs (site setup, management).", use: "Cost", caution: "Easy to underestimate." },
    { title: "Massing", category: "Design", note: "The overall 3D form and bulk of a building.", use: "Concept", caution: "Test against site and shadows." },
    { title: "Poché", category: "Drawing", note: "The solid fill showing cut walls in plan/section.", use: "Drawing", caution: "Keep line weights consistent." },
    { title: "Section", category: "Drawing", note: "A vertical cut revealing internal heights and structure.", use: "Drawing", caution: "Mark the cut line on plan." },
    { title: "Embodied carbon", category: "Sustainability", note: "Emissions from making, transporting, and disposing of materials.", use: "Carbon", caution: "Growing share as energy improves." },
    { title: "Thermal mass", category: "Sustainability", note: "A material's ability to store and release heat.", use: "Passive", caution: "Only helps with day–night swings." }
  ];
  const cats = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const config = {
    title: "Reference Library", kind: "library",
    fields: [txt("query", "Search terms", "", "Try 'thermal', 'cost', or 'planning'."), sel("category", "Category", cats, "All")],
    data: { items },
    examples: [{ title: "Look it up fast", body: "Search architecture and construction terms with plain-language definitions and cautions." }, { title: "Filter by topic", body: "Narrow to briefing, performance, cost, planning, and more." }, { title: "Build fluency", body: "Use it alongside the guides to get comfortable with drawings and documents." }],
    faq: [{ q: "Is the library exhaustive?", a: "No — it covers the most common terms you'll meet in a brief. Always defer to authoritative codes and standards." }, { q: "Is it free?", a: "Yes, completely, and it runs in your browser." }, { q: "Can I suggest a term?", a: "Yes — use the contact page to send suggestions." }],
    limits: DEFAULT_LIMITS
  };
  const p = { path: "/library/", title: "Reference Library", h1: "Reference Library", lede: "Plain-language definitions of the architecture, design, and construction terms you'll meet in a brief." };
  const inner = `${titlePanel(p, "Reference")}
${adUnit()}
<section class="hero-tool" id="tool">
  <div class="tool-panel"><div class="panel-heading"><h2>Search</h2><span class="pill">${icon("book")} ${items.length} terms</span></div><div class="fields-grid" id="toolFields"></div></div>
  <div class="result-panel"><div class="result-toolbar"><h2>Results</h2><div class="toolbar-row"><button class="button secondary sm" id="copyExport" type="button">Copy</button></div></div><div id="toolResult"></div></div>
</section>
<section class="content-band"><div class="section-heading"><h2>How to use it</h2></div><div class="example-grid" id="examples"></div></section>
${adUnit()}
<section class="content-band"><div class="section-heading"><h2>FAQ</h2></div><div id="faq"></div></section>`;
  const html = appShell("/library/", p, inner) + scripts(true, config);
  emit("/library/", html, 0.7);
})();

/* Checklists = readiness checklist tool */
(function checklists() {
  const items = [
    { title: "Brief signed off by client", weight: 3, category: "Briefing", note: "The brief is agreed and version-controlled." },
    { title: "Budget & contingency agreed", weight: 3, category: "Cost", note: "A realistic budget with contingency is in place." },
    { title: "Site survey & constraints captured", weight: 2, category: "Site", note: "Levels, boundaries, services, and constraints recorded." },
    { title: "Planning/zoning requirements checked", weight: 3, category: "Planning", note: "Setbacks, height, and use confirmed with the authority." },
    { title: "Accessibility strategy defined", weight: 2, category: "Compliance", note: "Step-free route and accessible facilities planned." },
    { title: "Energy & sustainability targets set", weight: 2, category: "Performance", note: "Clear performance targets exist." },
    { title: "Consultants appointed", weight: 1, category: "Team", note: "Structural, services, and other consultants engaged." },
    { title: "Programme & milestones agreed", weight: 1, category: "Programme", note: "Key dates and decision points are scheduled." }
  ];
  const config = {
    title: "Project Readiness Checklist", kind: "checklist",
    data: { items },
    fields: [{ id: "items", label: "Items still OPEN (unresolved)", type: "checklist", default: [], options: items.map((i) => i.title) }],
    examples: [{ title: "Score readiness", body: "Tick what's still open to get a readiness score and a focused punch-list." }, { title: "Run it at each stage", body: "Re-check before every milestone or hand-off." }, { title: "Share the gaps", body: "Copy the open items into your next meeting agenda." }],
    faq: [{ q: "How is the score calculated?", a: "Each open item carries a risk weight; readiness falls as more high-impact items remain open." }, { q: "Is it a substitute for professional review?", a: "No — it's a prompt. Formal reviews still apply." }, { q: "Free?", a: "Yes, and it runs locally in your browser." }],
    limits: DEFAULT_LIMITS
  };
  const p = { path: "/checklists/", title: "Checklists", h1: "Project Readiness Checklist", lede: "Mark what's still open and get an instant readiness score with a prioritised punch-list." };
  const inner = `${titlePanel(p, "Checklist")}
${adUnit()}
<section class="hero-tool" id="tool">
  <div class="tool-panel"><div class="panel-heading"><h2>Open items</h2><span class="pill">${icon("check")} Readiness</span></div><div class="fields-grid" id="toolFields"></div></div>
  <div class="result-panel"><div class="result-toolbar"><h2>Score</h2><div class="toolbar-row"><button class="button secondary sm" id="copyExport" type="button">Copy</button><button class="button sm" type="button" data-download-current>Download JSON</button></div></div><div id="toolResult"></div></div>
</section>
<section class="content-band"><div class="section-heading"><h2>Use cases</h2></div><div class="example-grid" id="examples"></div></section>
${adUnit()}
<section class="content-band"><div class="section-heading"><h2>FAQ</h2></div><div id="faq"></div></section>`;
  const html = appShell("/checklists/", p, inner) + scripts(true, config);
  emit("/checklists/", html, 0.7);
})();

/* Workspace */
(function workspace() {
  const p = { path: "/workspace/", title: "Workspace", h1: "Your workspace", lede: "Every brief and calculation you save lives here — privately, in this browser." };
  const inner = `${titlePanel(p, "Saved projects")}
${adUnit()}
<section class="content-band">
  <div class="result-toolbar"><h2><span class="status-dot"></span>Saved projects</h2><div class="toolbar-row"><button class="button secondary sm" data-clear-projects type="button">Clear all</button><a class="button sm" href="/tool/">New brief ${icon("arrow")}</a></div></div>
  <div class="card-grid" data-project-list></div>
</section>
<section class="content-band illus-feature">
  <div><h2>How saving works</h2><p>Saving stores your inputs and the generated output in this browser's local storage — no account, no upload. Download any project as JSON to back it up or move it to another device.</p>
  <div class="action-row"><a class="button secondary sm" href="/reports/">Go to reports</a><a class="button secondary sm" href="/templates/">Browse templates</a></div></div>
  <figure>${figureProcess}</figure>
</section>`;
  emit("/workspace/", appShell("/workspace/", p, inner) + scripts(false), 0.6);
})();

/* Templates */
(function templates() {
  const tmpl = [
    ["Residential brief", "House / apartment project brief with rooms, budget, and priorities.", "/tool/"],
    ["Renovation brief", "Scope, existing constraints, and must-keep elements for a remodel.", "/tool/"],
    ["Commercial fit-out", "Office or retail fit-out program and performance targets.", "/tool/"],
    ["Room program", "Schedule of accommodation with target areas.", "/tools/room-program-builder/"],
    ["Scope of work", "Deliverables and inclusions for a design phase.", "/tools/scope-of-work-builder/"],
    ["Cost feasibility", "Rate-based budget for early feasibility.", "/tools/project-cost-estimator/"],
    ["Materials schedule", "Costed list of key materials.", "/tools/materials-schedule/"],
    ["Sustainability plan", "Passive, energy, water, and materials readiness.", "/tools/sustainability-checklist/"],
    ["Compliance pre-check", "Common code items before submission.", "/tools/code-compliance-checklist/"]
  ];
  const p = { path: "/templates/", title: "Templates", h1: "Templates", lede: "Pre-shaped starting points that drop you straight into the right tool with the right structure." };
  const cards = tmpl.map(([t, d, u]) => `<a class="template-card feature-card" data-template-card href="${u}"><span class="ic">${icon("layers")}</span><h3>${esc(t)}</h3><p>${esc(d)}</p><span class="more">Use template ${icon("arrow")}</span></a>`).join("");
  const inner = `${titlePanel(p, "Templates")}
${adUnit()}
<section class="content-band">
  <div class="result-toolbar"><h2>Browse templates</h2><div class="toolbar-row"><input type="search" data-template-search placeholder="Filter templates…" aria-label="Filter templates"></div></div>
  <div class="card-grid">${cards}</div>
</section>`;
  emit("/templates/", appShell("/templates/", p, inner) + scripts(false), 0.6);
})();

/* Reports */
(function reports() {
  const p = { path: "/reports/", title: "Reports", h1: "Reports & exports", lede: "Every tool produces a copyable, downloadable result. Here's how to get data out cleanly." };
  const inner = `${titlePanel(p, "Exports")}
${adUnit()}
<section class="content-band">
  <div class="section-heading"><h2>Export formats</h2><p>Move results into your documents and spreadsheets.</p></div>
  <div class="card-grid">
    <div class="card"><span class="ic" style="display:grid;place-items:center;width:46px;height:46px;border-radius:12px;background:var(--accent-soft);color:var(--accent-deep);margin-bottom:12px">${icon("doc")}</span><h3>Copy to clipboard</h3><p>Every tool has a Copy button that places a clean text version on your clipboard, ready to paste.</p></div>
    <div class="card"><span class="ic" style="display:grid;place-items:center;width:46px;height:46px;border-radius:12px;background:var(--accent-soft);color:var(--accent-deep);margin-bottom:12px">${icon("file")}</span><h3>Download JSON</h3><p>Save the full input + output package as JSON to archive or re-import on another device.</p></div>
    <div class="card"><span class="ic" style="display:grid;place-items:center;width:46px;height:46px;border-radius:12px;background:var(--accent-soft);color:var(--accent-deep);margin-bottom:12px">${icon("grid")}</span><h3>CSV from schedules</h3><p>The Materials Schedule exports CSV that opens directly in Excel, Numbers, or Sheets.</p></div>
  </div>
</section>
<section class="content-band">
  <div class="result-toolbar"><h2><span class="status-dot"></span>Recent saved projects</h2><a class="button sm" href="/workspace/">Open workspace ${icon("arrow")}</a></div>
  <div class="card-grid" data-project-list></div>
</section>`;
  emit("/reports/", appShell("/reports/", p, inner) + scripts(false), 0.5);
})();

/* Integrations */
(function integrations() {
  const p = { path: "/integrations/", title: "Integrations", h1: "Integrations", lede: "Connect outputs to the tools you already use — via clean copy, JSON, and CSV." };
  const list = [
    ["Spreadsheets", "grid", "Export a schedule as CSV and open it directly in Excel, Google Sheets, or Numbers."],
    ["Docs & word processors", "doc", "Copy any result as formatted text and paste it into Word, Google Docs, or Pages."],
    ["Notion & wikis", "book", "Paste briefs and checklists into Notion or your team wiki as structured blocks."],
    ["Project management", "check", "Drop checklist gaps and scope items into Asana, Trello, or Jira as tasks."],
    ["Design tools", "palette", "Use render prompts in your AI image tool of choice, and contrast results in your design system."],
    ["Backup & sync", "file", "Download JSON to keep a portable backup or move projects between devices."]
  ];
  const inner = `${titlePanel(p, "Connect")}
${adUnit()}
<section class="content-band"><div class="section-heading"><h2>Works with your stack</h2><p>No API keys, no OAuth — just clean, portable exports.</p></div>
<div class="card-grid">${list.map(([t, ic, d]) => `<div class="card"><span class="ic" style="display:grid;place-items:center;width:46px;height:46px;border-radius:12px;background:var(--accent-soft);color:var(--accent-deep);margin-bottom:12px">${icon(ic)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div></section>`;
  emit("/integrations/", appShell("/integrations/", p, inner) + scripts(false), 0.5);
})();

/* Settings */
(function settings() {
  const p = { path: "/settings/", title: "Settings", h1: "Settings", lede: "Personalise defaults used across the tools. Saved locally in this browser." };
  const inner = `${titlePanel(p, "Preferences")}
${adUnit()}
<section class="content-band" style="max-width:680px">
  <form class="mini-form" onsubmit="return false">
    <label>Default currency<input data-setting="currency" data-default="USD" placeholder="USD"></label>
    <label>Preferred units<select data-setting="units"><option>Metric (m, m²)</option><option>Imperial (ft, ft²)</option></select></label>
    <label>Default contingency (%)<input type="number" data-setting="contingency" data-default="10" min="0" max="30"></label>
    <label>Your name / practice<input data-setting="practice" placeholder="e.g. Studio North"></label>
    <div class="toolbar-row"><button class="button" type="button" data-save-settings>Save settings</button><span data-settings-status class="field-hint"></span></div>
  </form>
</section>`;
  emit("/settings/", appShell("/settings/", p, inner) + scripts(false), 0.4);
})();

/* ============================================================
   INFO PAGES
   ============================================================ */
function basicPage(p, bodyHtml, priority = 0.5, eyebrow = "AI Architecture") {
  const inner = `<div class="section"><div class="breadcrumbs"><a href="/">Home</a><span>/</span>${esc(p.title)}</div></div>
  <section class="section"><div class="prose content-band"><p class="eyebrow">${eyebrow}</p><h1>${esc(p.h1 || p.title)}</h1><p class="lede">${esc(p.lede || p.desc)}</p>${bodyHtml}</div></section>`;
  const html = pageHead(p) + header() + `<main id="main">${inner}</main>` + footer() + scripts(false);
  emit(p.path, html, priority);
}

/* Plans */
(function plans() {
  const p = { path: "/plans/", title: "Plans", desc: "Pricing for Architecture Brief Builder. The core toolkit is free; optional tiers add export and team features." };
  const card = (name, price, period, feats, featured) => `<div class="plan-card${featured ? " featured" : ""}"><h3>${name}</h3><div class="price">${price}<small>${period}</small></div><ul>${feats.map((f) => `<li>${esc(f)}</li>`).join("")}</ul><a class="button ${featured ? "primary" : "secondary"}" href="/tool/">Get started</a></div>`;
  const body = `
  <div class="card-grid" style="margin-top:8px">
    ${card("Free", "$0", "/forever", ["All " + TOOLS.length + " tools", "Local save & JSON export", "Every guide & the library", "No account required"], false)}
    ${card("Pro", "$6", "/month", ["Everything in Free", "Cloud sync across devices", "Branded PDF export", "Priority support"], true)}
    ${card("Studio", "$24", "/month", ["Everything in Pro", "Shared team workspace", "Custom templates", "Multiple seats"], false)}
  </div>
  <h2>Frequently asked</h2>
  <details><summary>Is the free plan really free?</summary><p>Yes. Every tool, guide, and the library are free and run in your browser. Paid tiers only add convenience features like sync and branded export.</p></details>
  <details><summary>Do I need an account?</summary><p>Not for the free plan. Your work is stored locally in your browser.</p></details>
  <details><summary>Can I cancel anytime?</summary><p>Yes — paid plans are month-to-month with no lock-in.</p></details>
  <p style="margin-top:18px"><em>Note: paid tiers are illustrative of the roadmap; the full toolkit is currently free to use.</em></p>`;
  basicPage(p, body, 0.6, "Pricing");
})();

/* FAQ */
(function faq() {
  const p = { path: "/faq/", title: "FAQ", desc: "Answers to common questions about Architecture Brief Builder: cost, privacy, accuracy, and how the tools work." };
  const qs = [
    ["Is everything free?", "The full toolkit — all calculators, the brief builder, guides, and the library — is free and runs in your browser."],
    ["Do you store my data?", "No. Inputs and saved projects live in your browser's local storage. Nothing is uploaded to a server."],
    ["How accurate are the calculators?", "They use transparent, industry-standard formulas suitable for early planning. Always confirm with a qualified professional before construction."],
    ["Can I use the results in a real project?", "Use them as a starting point and a sanity check. Final decisions need professional review and current local regulations."],
    ["Does it work offline?", "Once a page has loaded it runs client-side, though fonts and ads need a connection. Saved projects remain available locally."],
    ["How do I export my work?", "Every tool offers Copy and Download JSON; schedules also export CSV. See the Reports page for details."],
    ["Who is it for?", "Architects, designers, students, builders, and clients who want a fast, private way to plan and communicate a project."]
  ];
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: qs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  const body = qs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
  const inner = `<div class="section"><div class="breadcrumbs"><a href="/">Home</a><span>/</span>FAQ</div></div>
  <section class="section"><div class="prose content-band"><p class="eyebrow">Support</p><h1>Frequently asked questions</h1><p class="lede">${esc(p.desc)}</p>${body}${adUnit()}</div></section>`;
  const html = pageHead(p, ld) + header() + `<main id="main">${inner}</main>` + footer() + scripts(false);
  emit(p.path, html, 0.6);
})();

/* Glossary (links into library) */
(function glossary() {
  const p = { path: "/glossary/", title: "Glossary", desc: "A quick-reference glossary of architecture and construction terms, with a searchable companion library." };
  const terms = [
    ["Adjacency", "How close two spaces need to be in a plan."], ["Brief", "The document defining what a project must achieve."],
    ["Circulation", "Space used to move through a building: corridors, stairs, lobbies."], ["Contingency", "Budget reserve held against uncertainty."],
    ["Daylight factor", "Indoor vs. outdoor light level under an overcast sky (%)."], ["Egress", "The route out of a building in an emergency."],
    ["Embodied carbon", "Emissions from producing and disposing of materials."], ["Elevation", "A flat, head-on view of a building face."],
    ["Massing", "The overall 3D bulk and form of a building."], ["Net-to-gross", "Usable area as a share of total floor area."],
    ["Plot ratio / FAR", "Total floor area relative to site area."], ["Poché", "Solid fill marking cut walls in plan or section."],
    ["R-value", "Thermal resistance — higher insulates better."], ["Section", "A vertical cut through the building."],
    ["Setback", "Required distance from a boundary."], ["Schedule of accommodation", "List of spaces and target areas."],
    ["Thermal mass", "A material's heat-storing capacity."], ["U-value", "Heat-loss rate through an element — lower is better."]
  ];
  const body = `<p>Need to search or filter? The <a href="/library/">Reference Library</a> is the interactive companion to this glossary.</p>
  <div class="term-list">${terms.map(([t, d]) => `<article><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("")}</div>`;
  basicPage(p, body, 0.6, "Reference");
})();

/* Resources */
(function resources() {
  const p = { path: "/resources/", title: "Resources", desc: "Curated next steps: tools, guides, and references to go deeper on architecture and design." };
  const body = `
  <h2>Start here</h2>
  <ul><li><a href="/tool/">Brief Builder</a> — draft a structured brief.</li><li><a href="/tools/">All tools</a> — ${TOOLS.length} calculators and builders.</li><li><a href="/guides/">Guides</a> — practical, paired with tools.</li><li><a href="/library/">Reference Library</a> — searchable definitions.</li></ul>
  <h2>By topic</h2>
  <h3>Briefing</h3><ul><li><a href="/guides/how-to-write-architecture-brief/">How to write an architecture brief</a></li><li><a href="/guides/design-brief-vs-scope-of-work/">Brief vs. scope of work</a></li></ul>
  <h3>Design</h3><ul><li><a href="/guides/space-planning-fundamentals/">Space planning fundamentals</a></li><li><a href="/guides/daylighting-design/">Daylighting design</a></li><li><a href="/guides/choosing-materials/">Choosing materials</a></li></ul>
  <h3>Performance &amp; cost</h3><ul><li><a href="/guides/sustainable-design-strategies/">Sustainable design strategies</a></li><li><a href="/guides/construction-cost-planning/">Construction cost planning</a></li><li><a href="/guides/accessible-design-essentials/">Accessible design essentials</a></li></ul>`;
  basicPage(p, body, 0.5, "Resources");
})();

/* About */
(function about() {
  const p = { path: "/about/", title: "About", desc: "About Architecture Brief Builder — a free, private, browser-based toolkit by ai-architect.com." };
  const body = `
  <p>${BRAND} is a free toolkit from <strong>${ORG}</strong> that helps anyone plan a building project well. It pairs a flagship brief builder with ${TOOLS.length} focused calculators and ${GUIDES.length} in-depth guides.</p>
  <h2>What we believe</h2>
  <ul><li><strong>Clarity beats complexity.</strong> A good brief prevents most project problems.</li><li><strong>Privacy by default.</strong> Your work stays in your browser; we never upload it.</li><li><strong>Transparent tools.</strong> Every calculator shows honest, checkable maths.</li></ul>
  <h2>How it's built</h2>
  <p>The site is a fast static web app — no backend, no tracking of your project data. Tools run entirely client-side, so they're quick and work even on modest connections.</p>
  <div class="callout"><span class="ic">${icon("info")}</span><div><h4>Not professional advice</h4><p>Outputs support early planning and communication. They never replace a licensed architect, engineer, or formal code review.</p></div></div>
  <div class="action-row"><a class="button primary" href="/tool/">Open the brief builder ${icon("arrow")}</a><a class="button secondary" href="/contact/">Contact us</a></div>`;
  basicPage(p, body, 0.5, "About");
})();

/* Contact */
(function contact() {
  const p = { path: "/contact/", title: "Contact", desc: "Get in touch with the Architecture Brief Builder team for feedback, suggestions, or support." };
  const body = `
  <p>We'd love your feedback — feature ideas, new tool requests, or corrections to a guide.</p>
  <h2>Email</h2><p>General &amp; support: <a href="mailto:hello@ai-architect.com">hello@ai-architect.com</a></p>
  <h2>What helps us help you</h2>
  <ul><li>Which tool or page you were using.</li><li>What you expected vs. what happened.</li><li>Your browser and device, for bug reports.</li></ul>
  <div class="callout"><span class="ic">${icon("shield")}</span><div><h4>Privacy</h4><p>We only use your email to reply. We don't add you to lists or share your address. See our <a href="/privacy/">privacy policy</a>.</p></div></div>`;
  basicPage(p, body, 0.4, "Contact");
})();

/* Changelog */
(function changelog() {
  const p = { path: "/changelog/", title: "Changelog", desc: "What's new in Architecture Brief Builder — releases, new tools, and improvements." };
  const body = `
  <h2>2026.06 — Major expansion</h2>
  <ul><li>Launched ${TOOLS.length} working tools across cost, geometry, performance, and documentation.</li><li>Added ${GUIDES.length} in-depth guides, each paired with a relevant tool.</li><li>New world-class design system with illustrations and responsive navigation.</li><li>Reference Library and Glossary added.</li><li>JSON, CSV, and clipboard export across all tools.</li></ul>
  <h2>2026.04 — Workspace</h2>
  <ul><li>Local save, workspace, and templates introduced.</li><li>Settings with per-browser preferences.</li></ul>
  <h2>2026.02 — First release</h2>
  <ul><li>Flagship Brief Builder launched.</li></ul>`;
  basicPage(p, body, 0.4, "Updates");
})();

/* Privacy */
(function privacy() {
  const p = { path: "/privacy/", title: "Privacy Policy", desc: "How Architecture Brief Builder handles data: your project data stays in your browser." };
  const body = `
  <p><em>Last updated: ${new Date().toISOString().slice(0, 10)}.</em></p>
  <h2>Your project data stays local</h2>
  <p>The tools run in your browser. Inputs and saved projects are kept in your browser's local storage and are never transmitted to us.</p>
  <h2>Advertising</h2>
  <p>We display ads via Google AdSense to keep the toolkit free. Google and its partners may use cookies and similar technologies to serve and measure ads based on your visits to this and other sites. You can learn more and manage choices at <a href="https://policies.google.com/technologies/ads" rel="nofollow">Google Ads policies</a> and <a href="https://www.aboutads.info" rel="nofollow">aboutads.info</a>.</p>
  <h2>Analytics</h2>
  <p>We may use privacy-respecting, aggregate analytics to understand which pages are useful. This does not include your project inputs.</p>
  <h2>Cookies</h2>
  <p>Essential local storage powers saving and settings. Third-party advertising cookies are set by Google as described above.</p>
  <h2>Your choices</h2>
  <p>Clearing your browser's site data removes saved projects and settings. You can use ad and cookie controls in your browser and via the links above.</p>
  <h2>Contact</h2>
  <p>Questions? Email <a href="mailto:hello@ai-architect.com">hello@ai-architect.com</a>.</p>`;
  basicPage(p, body, 0.3, "Legal");
})();

/* Terms */
(function terms() {
  const p = { path: "/terms/", title: "Terms of Use", desc: "Terms of use for Architecture Brief Builder by ai-architect.com." };
  const body = `
  <p><em>Last updated: ${new Date().toISOString().slice(0, 10)}.</em></p>
  <h2>Acceptance</h2><p>By using this site you agree to these terms. If you do not agree, please do not use the tools.</p>
  <h2>No professional advice</h2><p>The tools and content are for general information and early planning only. They are not architectural, engineering, legal, or financial advice, and must not be relied on for construction without review by a qualified professional and against current local regulations.</p>
  <h2>No warranty</h2><p>The service is provided "as is" without warranties of any kind. We do not guarantee that calculations are error-free or fit for a particular purpose.</p>
  <h2>Limitation of liability</h2><p>To the maximum extent permitted by law, ${ORG} is not liable for any loss arising from use of, or reliance on, the tools or content.</p>
  <h2>Your content</h2><p>You retain ownership of anything you create. Because data is stored locally, you are responsible for backing it up.</p>
  <h2>Changes</h2><p>We may update these terms; continued use means acceptance of the updated terms.</p>
  <h2>Contact</h2><p>Email <a href="mailto:hello@ai-architect.com">hello@ai-architect.com</a>.</p>`;
  basicPage(p, body, 0.3, "Legal");
})();

/* Examples (kept, upgraded) */
(function examples() {
  const p = { path: "/examples/", title: "Examples", h1: "Examples & use cases", lede: "See how teams use the toolkit end to end — from first idea to a documented, costed brief." };
  const ex = [
    ["Feasibility in an afternoon", "Estimate cost and area, sketch a room program, and produce a one-page brief before the first client call."],
    ["Renovation scoping", "Capture must-keep elements, define scope, and pre-check compliance before committing to design."],
    ["Sustainability-first concept", "Score passive design, test envelope R-values, and set energy targets at concept stage."],
    ["Accessible public space", "Check ramp gradients, occupancy load, and signage contrast for an inclusive design."],
    ["Client decision workshop", "Rank options with the decision matrix so the client signs off on a transparent score."],
    ["AI-assisted concept imagery", "Generate consistent render prompts to communicate three design directions quickly."]
  ];
  const inner = `${titlePanel(p, "Examples")}
${adUnit()}
<section class="content-band"><div class="section-heading"><h2>End-to-end workflows</h2><p>Real sequences you can follow today.</p></div>
<div class="card-grid">${ex.map(([t, d]) => `<article class="workspace-card"><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("")}</div></section>
<section class="content-band illus-feature"><div><h2>Try a workflow now</h2><p>Start with the brief builder, then layer in the calculators you need. Everything saves locally so you can pick up where you left off.</p><div class="action-row"><a class="button primary" href="/tool/">Open brief builder ${icon("arrow")}</a><a class="button secondary" href="/tools/">See all tools</a></div></div><figure>${figureProcess}</figure></section>`;
  emit("/examples/", appShell("/", p, inner) + scripts(false), 0.5);
})();

/* ============================================================
   sitemap + robots
   ============================================================ */
(function sitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = pages.sort((a, b) => b.priority - a.priority).map((u) =>
    `  <url><loc>${DOMAIN}${u.path}</loc><lastmod>${today}</lastmod><changefreq>${u.priority >= 0.8 ? "weekly" : "monthly"}</changefreq><priority>${u.priority.toFixed(1)}</priority></url>`).join("\n");
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
})();

console.log(`Generated ${pages.length} pages.`);
