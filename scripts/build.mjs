#!/usr/bin/env node
/**
 * Copies just the public site into _site/ (what GitHub Pages and Cloudflare
 * Pages publish), leaving tests, scripts and node_modules behind.
 */
import { cpSync, rmSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, '_site');
const PUBLIC = ['index.html', 'about.html', '404.html', 'robots.txt', '.nojekyll', 'sitemap.xml', 'assets', 'work'];

rmSync(out, { recursive: true, force: true });
mkdirSync(out);
for (const f of PUBLIC) {
  if (existsSync(join(root, f))) cpSync(join(root, f), join(out, f), { recursive: true });
}
console.log(`Built ${PUBLIC.filter((f) => existsSync(join(root, f))).join(', ')} → _site/`);
