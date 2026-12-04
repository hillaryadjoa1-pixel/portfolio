#!/usr/bin/env node
/**
 * Renders the social-preview image (assets/img/og.png, 1200×630) from the
 * live hero. Needs the site served locally: `npm run serve` in another tab.
 *   npm run og            (uses http://localhost:4173/)
 *   OG_URL=… npm run og   (any other address)
 */
import { chromium } from '@playwright/test';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const url = process.env.OG_URL || 'http://localhost:4173/';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1, colorScheme: 'light' });
await page.addInitScript(() => sessionStorage.setItem('intro', '1'));
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForSelector('.st-home[data-phase="done"]');
await page.addStyleTag({ content: '.site-nav,.theme-toggle,.side-rail,.st-dots{display:none!important} .st-big{padding-top:150px!important} .st-lede-row{margin-top:70px!important}' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(2600);
await page.screenshot({ path: join(root, 'assets/img/og.png') });
await browser.close();
console.log('assets/img/og.png');
