/**
 * Folds the whole exported site into a single self-contained HTML file.
 *
 *   pnpm build && node scripts/single-file.mjs preview.html
 *
 * For sharing a working preview somewhere that can only take one file and
 * cannot fetch anything — an Artifact, an email attachment, a USB stick. Every
 * page is included and the navigation works, via hash routing.
 *
 * It inlines the stylesheet, the fonts and every photograph, drops the Next.js
 * bundles, and replaces them with a small script that handles routing, the
 * scroll reveals, the price menu's tier filter and the mobile nav.
 *
 * This is a viewing convenience, not a build target. The real site ships from
 * `out/` as normal, where all of that is React and every page is its own URL.
 */

import { readFile, writeFile, stat } from "node:fs/promises";
import path from "node:path";

const target = process.argv[2] ?? "preview.html";
const root = "out";

/** Every visitable route. Order sets the nav order in the preview. */
const ROUTES = [
  "/",
  "/services",
  "/services/cuts-and-styling",
  "/services/mens-hair",
  "/services/hair-color",
  "/services/hair-extensions",
  "/services/treatments",
  "/services/spa-and-massage",
  "/services/skin-and-nails",
  "/services/makeup",
  "/menu",
  "/about",
  "/founder",
  "/team",
  "/gallery",
  "/reviews",
  "/visit",
];

const fileFor = (route) =>
  path.join(root, route === "/" ? "index.html" : `${route.replace(/^\//, "")}.html`);

const mime = (file) =>
  ({
    ".woff2": "font/woff2",
    ".webp": "image/webp",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".svg": "image/svg+xml",
  })[path.extname(file)] ?? "application/octet-stream";

async function dataUri(urlPath) {
  const buf = await readFile(path.join(root, urlPath.split("?")[0]));
  return `data:${mime(urlPath)};base64,${buf.toString("base64")}`;
}

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/* ------------------------------------------------------------------ shell */
const shellSource = await readFile(fileFor("/"), "utf8");
let shell = shellSource;

/* ---- stylesheet, with its fonts folded in -------------------------------- */
const cssHref = shell.match(/href="(\/_next\/static\/[^"]+\.css)"/)?.[1];
if (!cssHref) throw new Error("no stylesheet found");

let css = await readFile(path.join(root, cssHref), "utf8");

// Next writes font URLs relative to the stylesheet (`url(../media/x.woff2)`),
// so they resolve against the CSS file's own directory, not the site root.
// Only the preloaded subsets get embedded: next/font emits a face per unicode
// range, and inlining all thirteen would triple the file for glyphs this site
// never sets.
const cssDir = path.posix.dirname(cssHref);
const preloaded = new Set(
  [...shell.matchAll(/\/_next\/static\/media\/([^"?]+\.woff2)/g)].map((m) => m[1]),
);
for (const url of new Set([...css.matchAll(/url\(([^)"']+\.woff2?)\)/g)].map((m) => m[1]))) {
  const file = path.posix.basename(url);
  if (!preloaded.has(file)) {
    css = css.replace(
      new RegExp(`@font-face\\{[^}]*${escapeRe(file)}[^}]*\\}`, "g"),
      "",
    );
    continue;
  }
  const resolved = path.posix.normalize(path.posix.join(cssDir, url));
  css = css.replaceAll(`url(${url})`, `url(${await dataUri(resolved)})`);
}

shell = shell.replace(
  new RegExp(`<link[^>]*href="${escapeRe(cssHref)}"[^>]*>`, "g"),
  `<style>${css}\n/* preview-only */\n.pv-page[hidden]{display:none}\n</style>`,
);

/* ---- every page's <main>, stacked into one document ---------------------- */
const pages = [];
for (const route of ROUTES) {
  const html = await readFile(fileFor(route), "utf8");
  const main = html.match(/<main id="main"[^>]*>([\s\S]*)<\/main>/)?.[1];
  if (!main) throw new Error("no <main> in " + route);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
  pages.push({ route, main, title });
}

const stacked = pages
  .map(
    (p, i) =>
      `<div class="pv-page" data-route="${p.route}" data-title="${p.title.replace(/"/g, "&quot;")}"${i ? " hidden" : ""}>${p.main}</div>`,
  )
  .join("");

shell = shell.replace(
  /<main id="main"[^>]*>[\s\S]*<\/main>/,
  `<main id="main">${stacked}</main>`,
);

/* ---- internal links become hash routes ----------------------------------- */
// Longest first, so /services/hair-color is rewritten before /services.
for (const route of [...ROUTES].sort((a, b) => b.length - a.length)) {
  shell = shell.replaceAll(`href="${route}"`, `href="#${route}"`);
}

/* ---- photographs, stored once and applied at runtime --------------------- */
// Inlining each occurrence would repeat the same picture across pages and take
// the file from ~2MB to well over 10.
const imagePaths = [...new Set([...shell.matchAll(/src="(\/img\/[^"\\]+)"/g)].map((m) => m[1]))];
const imageMap = {};
for (const p of imagePaths) imageMap[p] = await dataUri(p);
for (const p of imagePaths) shell = shell.replaceAll(`src="${p}"`, `data-img="${p}"`);

for (const p of new Set([...shell.matchAll(/srcset="(\/img\/[^"\\]+)"/gi)].map((m) => m[1]))) {
  shell = shell.replaceAll(new RegExp(`srcset="${escapeRe(p)}"`, "gi"), `srcset="${await dataUri(p)}"`);
}

/* ---- drop the framework, keep the behaviour ------------------------------ */
shell = shell
  .replace(/<script[^>]*src="[^"]*"[^>]*><\/script>/g, "")
  .replace(/<script[^>]*>[\s\S]*?<\/script>/g, "")
  .replace(/<link[^>]*rel="preload"[^>]*>/g, "");

// The site's own script, unchanged. The film is served beside the preview.
const siteJs = await readFile("public/site.js", "utf8");
shell = shell
  .replaceAll('data-src="/video/hero.mp4"', 'data-src="hero.mp4"')
  .replaceAll('data-tall="/video/hero-tall.mp4"', 'data-tall="hero-tall.mp4"')
  .replace(/(<body[^>]*>)/, "$1<script>document.documentElement.classList.add('js');if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('no-intro');setTimeout(function(){document.documentElement.classList.add('ready')},5000)</script>");

const runtime = `
<script>
(function () {
  var IMG = ${JSON.stringify(imageMap)};
  var doc = document;

  /* -- photographs ------------------------------------------------------- */
  doc.querySelectorAll('img[data-img]').forEach(function (el) {
    var src = IMG[el.getAttribute('data-img')];
    if (src) el.src = src;
  });

  /* -- routing ----------------------------------------------------------- */
  var pages = [].slice.call(doc.querySelectorAll('.pv-page'));

  function show(route) {
    var match = pages.filter(function (p) { return p.dataset.route === route; })[0] || pages[0];
    pages.forEach(function (p) { p.hidden = p !== match; });
    if (match.dataset.title) doc.title = match.dataset.title;

    // Light up the matching nav item.
    doc.querySelectorAll('header a[href^="#/"]').forEach(function (a) {
      var href = a.getAttribute('href').slice(1);
      var on = href === route || (href !== '/' && route.indexOf(href + '/') === 0);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });

    if (window.__dechen) window.__dechen.arm();
    window.scrollTo(0, 0);
  }

  function route() {
    var hash = location.hash.slice(1);
    // Anything not starting with / is an in-page anchor, not a route.
    if (hash && hash.charAt(0) !== '/') {
      var el = doc.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    show(hash || '/');
  }

  window.addEventListener('hashchange', route);
  route();
})();
</script>
<script>${siteJs}</script>`;

shell = shell.replace("</body>", () => runtime + "</body>");

await writeFile(target, shell);
const { size } = await stat(target);
console.log(
  `${target} — ${Math.round(size / 1024)}KB, ${pages.length} pages, ${imagePaths.length} images`,
);
