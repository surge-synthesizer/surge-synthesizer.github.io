/*
 * Writes dist/: a redirect for every URL this site served before Surge XT
 * moved to surge-synth-team.org, plus the files in public/.
 *
 * GitHub Pages cannot send a 301, so each redirect is a page that forwards in
 * the browser. It carries the #fragment across, which a meta refresh does not
 * reliably do: Surge before 1.4 opens its in-app help as /manual-xt/#anchor,
 * and the doc-set roots it lands on over there resolve the anchor to the page
 * that now holds it.
 *
 * Run: node build.mjs
 */

import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const SITE = "https://surge-synth-team.org";
const DIST = "dist";

/** Old path -> new path. A key ending in .html is a file; any other is a folder. */
const REDIRECTS = {
    "": "/surge-xt/",
    about: "/about/",
    clap: "/about/",
    feedback: "/contact/",
    faq: "/surge-xt/faq/",
    downloads: "/surge-xt/downloads/",
    nightly_XT: "/surge-xt/nightly/",
    accessibility: "/surge-xt/accessibility/",
    "reviews-media": "/surge-xt/reviews/",
    touchosc: "/surge-xt/touchosc/",
    "skin-library": "/surge-xt/skins/",
    "skin-manual": "/surge-xt/skins/authoring/",
    // What Surge 1.9 opens from its menu.
    "skin-manual.html": "/surge-xt/skins/authoring/",
    // Superseded by the skin authoring guide.
    "skin-engine": "/surge-xt/skins/authoring/",
    changelog: "/surge-xt/changelog/",
    nightlychangelog: "/surge-xt/changelog/nightly/",
    "old-changelogs": "/surge-xt/changelog/archive/",
    "manual-xt": "/surge-xt/manual/",
    "manual-xt-nightly": "/surge-xt/manual-nightly/",
    manual: "/surge-xt/manual/archive/1.9/",
    // A retired German translation of the Surge 1.x manual.
    "manual-DE": "/surge-xt/manual/archive/1.9/",
    rack_xt_manual: "/surge-xt/manual-rack/",
    // The VCV Rack manual for Surge 1.x, superseded by the Surge XT modules' own.
    rack_manual: "/surge-xt/manual-rack/",
    "tuning-guide": "/surge-xt/microtuning-guide/",
};

const escape = (text) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

function page(to) {
    const url = escape(SITE + to);

    return `<!doctype html>
<meta charset="utf-8">
<title>Moved to ${url}</title>
<link rel="canonical" href="${url}">
<script>location.replace(${JSON.stringify(SITE + to)} + location.hash)</script>
<noscript><meta http-equiv="refresh" content="0;url=${url}"></noscript>
<p>This page has moved to <a href="${url}">${url}</a>.</p>
`;
}

const NOT_FOUND = `<!doctype html>
<meta charset="utf-8">
<title>Page not found</title>
<meta name="robots" content="noindex">
<p>This page does not exist. Surge XT and the rest of the Surge Synth Team's
work now live at <a href="${SITE}/">${SITE.replace("https://", "")}</a>.</p>
`;

rmSync(DIST, { recursive: true, force: true });
cpSync("public", DIST, { recursive: true });

for (const [from, to] of Object.entries(REDIRECTS)) {
    const file = join(DIST, from.endsWith(".html") ? from : join(from, "index.html"));

    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, page(to));
}

writeFileSync(join(DIST, "404.html"), NOT_FOUND);

console.log(`${Object.keys(REDIRECTS).length} redirects written to ${DIST}/.`);
