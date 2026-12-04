import { test, expect } from '@playwright/test';
import { skipIntro, settled, SLUGS } from './helpers.js';

const PAGES = ['./', 'about.html', ...SLUGS.map((s) => `work/${s}.html`)];

test('every internal link resolves', async ({ page, request }) => {
  await skipIntro(page);
  const seen = new Set();
  for (const url of PAGES) {
    await page.goto(url);
    await settled(page);
    const hrefs = await page.locator('a[href]').evaluateAll((as) => as.map((a) => a.href));
    hrefs.filter((h) => h.startsWith('http://localhost')).forEach((h) => seen.add(h.split('#')[0]));
  }
  for (const href of seen) {
    const res = await request.get(href);
    expect(res.status(), href).toBe(200);
  }
  expect(seen.size).toBeGreaterThan(6);
});

test('unknown URLs get the 404 page', async ({ request }) => {
  const res = await request.get('404.html');
  expect(res.status()).toBe(200);
  expect(await res.text()).toContain('took itself apart');
});

test('content still shows if JavaScript modules fail', async ({ page }) => {
  await page.route('**/assets/js/main.js', (r) => r.abort());
  await page.goto('./');
  // the head-script failsafe removes [data-js] after 4s so nothing stays hidden
  await expect(page.locator('html')).not.toHaveAttribute('data-js', /.*/, { timeout: 6000 });
  await expect(page.locator('.st-lede')).toBeVisible();
  await expect(page.locator('.st-wi').first()).toBeVisible();
});

test('every page has a title, description and a single h1', async ({ page }) => {
  await skipIntro(page);
  for (const url of PAGES) {
    await page.goto(url);
    await settled(page);
    await expect(page).toHaveTitle(/Hillary Ampong/);
    expect(await page.locator('meta[name="description"]').getAttribute('content')).toBeTruthy();
    await expect(page.locator('h1')).toHaveCount(1);
  }
});

test('keyboard focus opens a work card', async ({ page }) => {
  await skipIntro(page);
  await page.goto('./#work');
  await settled(page);
  await page.locator('.slshwr').first().focus();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await expect(page.locator('.slshwr').first()).toHaveAttribute('data-open', '1');
});

test('no em dashes anywhere a visitor can read them', async ({ page }) => {
  await skipIntro(page);
  for (const url of [...PAGES, 'about.html', '404.html']) {
    await page.goto(url);
    await page.waitForTimeout(300);
    const text = await page.evaluate(() => [
      document.title,
      document.body.innerText,
      ...[...document.querySelectorAll('[alt], [aria-label], meta[content], [data-cap]')]
        .map((e) => e.getAttribute('alt') || e.getAttribute('aria-label') || e.getAttribute('content') || e.dataset.cap),
    ].join('\n'));
    expect(text, url).not.toContain('—');
  }
});
