import { test, expect } from '@playwright/test';
import { skipIntro, settled, watchErrors, SLUGS } from './helpers.js';

const PAGES = ['./', 'about.html', ...SLUGS.map((s) => `work/${s}.html`)];

test('no horizontal scrolling and no script errors on any page', async ({ page }) => {
  const errors = watchErrors(page);
  await skipIntro(page);
  for (const url of PAGES) {
    await page.goto(url);
    await settled(page);
    const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    expect(sw, url).toBeLessThanOrEqual(cw);
  }
  expect(errors).toEqual([]);
});

test('nav pill, with the theme toggle inside, fits the screen', async ({ page }) => {
  await skipIntro(page);
  await page.goto('./');
  await settled(page);
  await page.waitForTimeout(900);
  const nav = await page.locator('.site-nav').boundingBox();
  const btn = await page.locator('.site-nav .theme-toggle').boundingBox();
  expect(nav.x).toBeGreaterThanOrEqual(0);
  expect(nav.x + nav.width).toBeLessThanOrEqual(page.viewportSize().width);
  expect(btn.x + btn.width).toBeLessThanOrEqual(nav.x + nav.width);
});

test('headline stacks one word per line', async ({ page }) => {
  await skipIntro(page);
  await page.goto('./');
  await expect(page.locator('.st-home')).toHaveAttribute('data-phase', 'done');
  const tops = await page.locator('.st-wd').evaluateAll((w) => w.map((x) => Math.round(x.getBoundingClientRect().top)));
  expect(new Set(tops).size).toBe(4);
});

test('touch layout: cards are stacked with text visible, rows show thumbnails', async ({ page }) => {
  await skipIntro(page);
  await page.goto('./#work');
  await settled(page);
  await expect(page.locator('.slshwr .x').first()).toBeVisible();
  await expect(page.locator('.st-row-thumb').first()).toBeVisible();
  await expect(page.locator('.row-preview')).toHaveCount(0);
});

test('case page: rail stacks above the body, exploded view shows the assembled device', async ({ page }) => {
  await page.goto('work/korra.html');
  await settled(page);
  const rail = await page.locator('.case-rail').boundingBox();
  const body = await page.locator('.case-body').boundingBox();
  expect(rail.y + rail.height).toBeLessThanOrEqual(body.y + 1);
  await page.evaluate(() => document.getElementById('how-it-works').scrollIntoView());
  await expect(page.locator('.case-xv')).toHaveClass(/is-assembled/);
});
