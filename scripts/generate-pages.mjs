#!/usr/bin/env node
/**
 * Generates one static HTML shell per project in work/<slug>.html from
 * assets/js/content.js, so every case study has its own URL, <title> and
 * description (good for sharing and search). Run after adding a project:
 *
 *   npm run pages
 *
 * Set SITE_URL (e.g. https://hillaryampong.github.io/portfolio) to also write
 * sitemap.xml with absolute URLs.
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PROJECTS } from '../assets/js/content.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const shell = (p) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(p.title)} — Hillary Ampong</title>
  <meta name="description" content="${esc(p.blurb)}">
  <meta name="theme-color" content="#f4f4f2">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${esc(p.title)} — Hillary Ampong">
  <meta property="og:description" content="${esc(p.blurb)}">
  <meta property="og:image" content="../assets/img/og.png">
  <link rel="icon" type="image/svg+xml" href="../assets/img/favicon.svg">
  <script>
    (function () {
      var d = document.documentElement;
      d.dataset.js = ''; d.dataset.navigated = '';
      try { var t = localStorage.getItem('theme'); if (t) d.dataset.theme = t; } catch (e) {}
      setTimeout(function () { if (d.dataset.js !== 'live') delete d.dataset.js; }, 4000);
    })();
  </script>
  <link rel="preconnect" href="https://api.fontshare.com">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600&display=swap">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Newsreader:opsz,wght@6..72,400;6..72,500&display=swap">
  <link rel="stylesheet" href="../assets/css/base.css">
  <link rel="stylesheet" href="../assets/css/nav.css">
  <link rel="stylesheet" href="../assets/css/case.css">
  <link rel="stylesheet" href="../assets/css/exploded.css">
  <link rel="stylesheet" href="../assets/css/dock.css">
  <script type="module" src="../assets/js/main.js"></script>
</head>
<body data-page="case" data-project="${p.slug}">
  <a class="skip-link" href="#main">Skip to content</a>
  <div data-render="nav"></div>
  <div data-sunrise-boundary>
    <main id="main" class="case" data-render="case" tabindex="-1">
      <noscript><p>${esc(p.title)} — ${esc(p.blurb)}</p></noscript>
    </main>
    <div data-render="dock"></div>
  </div>
  <div data-render="footer"></div>
</body>
</html>
`;

mkdirSync(join(root, 'work'), { recursive: true });
for (const p of PROJECTS) {
  writeFileSync(join(root, 'work', `${p.slug}.html`), shell(p));
  console.log(`work/${p.slug}.html`);
}

if (process.env.SITE_URL) {
  const base = process.env.SITE_URL.replace(/\/$/, '');
  const urls = ['', ...PROJECTS.map((p) => `work/${p.slug}.html`)];
  writeFileSync(join(root, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${base}/${u}</loc></url>`).join('\n') + '\n</urlset>\n');
  console.log('sitemap.xml');
}
