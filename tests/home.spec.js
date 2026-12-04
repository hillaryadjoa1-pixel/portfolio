import { test, expect } from '@playwright/test';
import { watchErrors, skipIntro, settled } from './helpers.js';

test.describe('home page', () => {
  test('loads cleanly with the full name as the headline', async ({ page }) => {
    const errors = watchErrors(page);
    await skipIntro(page);
    await page.goto('./');
    await settled(page);
    await expect(page).toHaveTitle(/Hillary Ampong/);
    const h1 = page.locator('h1.st-big');
    await expect(h1).toHaveAttribute('aria-label', 'Hillary Adjoa Serwah Ampong');
    await expect(h1.locator('.st-wi')).toHaveText(['Hillary', 'Adjoa', 'Serwah', 'Ampong']);
    await expect(page.locator('.st-home')).toHaveAttribute('data-phase', 'done');
    expect(errors).toEqual([]);
  });

  test('headline is fitted to one line, edge to edge', async ({ page }) => {
    await skipIntro(page);
    await page.goto('./');
    await expect(page.locator('.st-home')).toHaveAttribute('data-phase', 'done');
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);   // refit is debounced
    const geo = await page.evaluate(() => {
      const h1 = document.querySelector('.st-big');
      const words = [...h1.querySelectorAll('.st-wd')].map((w) => w.getBoundingClientRect());
      const box = h1.getBoundingClientRect();
      const pad = parseFloat(getComputedStyle(h1).paddingLeft) || 0;
      return { tops: words.map((r) => Math.round(r.top)), first: words[0].left, last: words.at(-1).right, left: box.left + pad, right: box.right };
    });
    expect(new Set(geo.tops).size).toBe(1);
    expect(Math.abs(geo.first - geo.left)).toBeLessThan(4);
    expect(Math.abs(geo.right - geo.last)).toBeLessThan(12);
  });

  test('intro plays once per session, then is skipped', async ({ page }) => {
    await page.goto('./');
    await expect(page.locator('html')).toHaveAttribute('data-intro', 'play');
    await expect(page.locator('.st-home')).toHaveAttribute('data-phase', 'run', { timeout: 5000 });
    await expect(page.locator('.st-home')).toHaveAttribute('data-phase', 'done', { timeout: 8000 });
    expect(await page.evaluate(() => sessionStorage.getItem('intro'))).toBe('1');
    await page.reload();
    await expect(page.locator('html')).not.toHaveAttribute('data-intro', 'play');
    await expect(page.locator('.st-home')).toHaveAttribute('data-phase', 'done');
  });

  test('reduced motion skips the stacked intro', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto('./');
    await expect(page.locator('.st-home')).toHaveAttribute('data-phase', 'done', { timeout: 3000 });
    await ctx.close();
  });

  test('lede and lists are rendered from content', async ({ page }) => {
    await skipIntro(page);
    await page.goto('./');
    await expect(page.locator('.st-lede')).toContainText('mechanical engineering');
    await expect(page.locator('.works > li')).toHaveCount(4);
    await expect(page.locator('[data-render="side"] .st-row')).toHaveCount(2);
    await expect(page.locator('#about')).toHaveCount(0);   // about lives on about.html now
  });
});

test.describe('navigation (Andrew Quarcoo pattern)', () => {
  test('tab click scrolls, expands its label, and click-outside collapses', async ({ page }) => {
    await skipIntro(page);
    await page.goto('./');
    await settled(page);
    const work = page.locator('.tab-button[data-tab="1"]');
    await work.click();
    await expect(work).toHaveClass(/active/);
    await expect.poll(() => page.evaluate(() => document.getElementById('work').getBoundingClientRect().top)).toBeLessThan(200);
    await expect.poll(() => work.locator('.tab-text').evaluate((el) => el.getBoundingClientRect().width)).toBeGreaterThan(20);
    // let the smooth scroll (and the spy's 100ms debounce) finish, or the spy re-expands the tab
    await expect.poll(async () => { const a = await page.evaluate(() => scrollY); await page.waitForTimeout(250); return a === await page.evaluate(() => scrollY); }).toBe(true);
    await page.mouse.click(8, 300);   // empty left gutter
    await expect(work).not.toHaveClass(/active/);
  });

  test('scroll spy follows the section in view', async ({ page }) => {
    await skipIntro(page);
    await page.goto('./');
    await settled(page);
    await expect(page.locator('.tab-button[data-tab="0"]')).toHaveClass(/active/);
    await page.evaluate(() => document.getElementById('work').scrollIntoView());
    await expect(page.locator('.tab-button[data-tab="1"]')).toHaveClass(/active/);
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await expect(page.locator('.tab-button[data-tab="3"]')).toHaveClass(/active/);
  });

  test('there is no side rail', async ({ page }) => {
    await skipIntro(page);
    await page.goto('./');
    await settled(page);
    await expect(page.locator('.side-rail')).toHaveCount(0);
  });

  test('nav pill is centred (no transform clash with the entrance animation)', async ({ page }) => {
    await skipIntro(page);
    await page.goto('./');
    await settled(page);
    await page.waitForTimeout(900);
    const r = await page.locator('.site-nav').boundingBox();
    expect(Math.abs(r.x + r.width / 2 - 720)).toBeLessThan(3);
  });

  test('theme toggle is the last item in the nav pill and never expands', async ({ page }) => {
    await skipIntro(page);
    await page.goto('./');
    await settled(page);
    await expect(page.locator('.expandable-tabs > :last-child')).toHaveClass(/theme-toggle/);
    await page.locator('.theme-toggle').click();
    await expect(page.locator('.theme-toggle')).not.toHaveClass(/active/);
  });

  test('theme toggle switches and persists', async ({ page }) => {
    await skipIntro(page);
    await page.goto('./');
    await settled(page);
    const before = await page.locator('html').getAttribute('data-theme-resolved');
    await page.locator('.theme-toggle').click();
    const after = await page.locator('html').getAttribute('data-theme-resolved');
    expect(after).not.toBe(before);
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme-resolved', after);
    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(bg).toBe(after === 'dark' ? 'rgb(15, 15, 14)' : 'rgb(244, 244, 242)');
  });
});

test.describe('selected work (slsh.studio hover)', () => {
  test('a card opens only after the hover dwell, and closes on leave', async ({ page }) => {
    await skipIntro(page);
    await page.goto('./#work');
    await settled(page);
    const card = page.locator('.slshwr').first();
    await card.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const box = await card.boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 4 });
    await page.waitForTimeout(80);
    await expect(card).toHaveAttribute('data-open', '0');        // still inside the intent window
    await expect(card).toHaveAttribute('data-open', '1', { timeout: 1500 });
    const dx = await card.locator('.n:not(.nm) .w').last().evaluate((w) => w.style.getPropertyValue('--dx'));
    expect(dx).toMatch(/px$/);
    await page.mouse.move(5, box.y - 200);
    await expect(card).toHaveAttribute('data-open', '0');
  });

  test('only one card is open at a time', async ({ page }) => {
    await skipIntro(page);
    await page.goto('./#work');
    await settled(page);
    const cards = page.locator('.slshwr');
    await cards.nth(0).hover();
    await expect(cards.nth(0)).toHaveAttribute('data-open', '1', { timeout: 1500 });
    await cards.nth(1).scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await cards.nth(1).hover();
    await expect(cards.nth(1)).toHaveAttribute('data-open', '1', { timeout: 1500 });
    await expect(page.locator('.slshwr[data-open="1"]')).toHaveCount(1);
  });

  test('cards link to their case studies', async ({ page }) => {
    await skipIntro(page);
    await page.goto('./');
    const hrefs = await page.locator('.slshwr').evaluateAll((a) => a.map((x) => x.getAttribute('href')));
    expect(hrefs).toEqual(['work/korra.html', 'work/hydrogel.html', 'work/film-revival.html', 'work/t2d-model.html']);
  });
});

test.describe('rows with image preview (Lucas Lima + new pop-up)', () => {
  test('hovering a row reveals its image on the right-hand side', async ({ page }) => {
    await skipIntro(page);
    await page.goto('./#builds');
    await settled(page);
    const row = page.locator('[data-render="side"] .st-row').first();
    await row.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await row.hover();
    const preview = page.locator('.row-preview');
    await expect(preview).toHaveClass(/on/);
    const src = await row.getAttribute('data-img');
    await expect(preview.locator('img.show')).toHaveAttribute('src', src);
    await page.waitForTimeout(700);
    const [pb, rb] = await Promise.all([preview.boundingBox(), row.boundingBox()]);
    expect(pb.x).toBeGreaterThan(rb.x + rb.width / 2);                 // right-hand side
    expect(pb.y + pb.height / 2).toBeGreaterThan(rb.y - pb.height);    // attached to the row
    expect(pb.y + pb.height / 2).toBeLessThan(rb.y + rb.height + pb.height);
  });

  test('moving between rows swaps the image; leaving hides it', async ({ page }) => {
    await skipIntro(page);
    await page.goto('./#builds');
    await settled(page);
    const rows = page.locator('[data-render="side"] .st-row');
    await rows.first().scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await rows.nth(0).hover();
    await rows.nth(1).hover();
    await expect(page.locator('.row-preview img.show')).toHaveAttribute('src', await rows.nth(1).getAttribute('data-img'));
    await page.mouse.move(2, 2);
    await expect(page.locator('.row-preview')).not.toHaveClass(/on/);
  });
});

test.describe('sunrise dock + footer (Dia)', () => {
  test('dock variables follow Dia’s formulas through the page', async ({ page }) => {
    await skipIntro(page);
    await page.goto('./');
    await settled(page);
    const vars = () => page.locator('[data-dock]').evaluate((d) => ({
      t: +d.style.getPropertyValue('--dock-t'), arc: +d.style.getPropertyValue('--dock-arc'), pill: +d.style.getPropertyValue('--dock-pill'),
      halo: +d.style.getPropertyValue('--halo-o'),
    }));
    let v = await vars();
    expect(v.t).toBe(0); expect(v.arc).toBe(1); expect(v.halo).toBeCloseTo(0.7, 2);
    await page.evaluate(() => scrollTo(0, 100));
    // Dia: t = scrollY / 200 near the top (use the real scrollY; layout can settle it a pixel off)
    await expect.poll(async () => (await vars()).t - (await page.evaluate(() => scrollY)) / 200).toBeCloseTo(0, 3);
    await page.evaluate(() => scrollTo(0, 1200));
    await expect.poll(async () => (await vars()).t).toBe(1);
    v = await vars();
    expect(v.arc).toBeCloseTo(0.8, 3); expect(v.pill).toBeCloseTo(0.85, 3); expect(v.halo).toBe(0);
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await expect.poll(async () => (await vars()).t).toBeLessThan(0.05);
  });

  test('dock is sticky at the bottom of the viewport while reading', async ({ page }) => {
    await skipIntro(page);
    await page.goto('./');
    await settled(page);
    await page.evaluate(() => scrollTo(0, 2000));
    await page.waitForTimeout(200);
    const b = await page.locator('[data-dock]').boundingBox();
    expect(Math.abs(b.y + b.height - 900)).toBeLessThan(2);
    await expect(page.locator('.dock-pill')).toHaveAttribute('href', 'mailto:hillaryampong1@gmail.com');
  });

  test('footer reveals and lists every project', async ({ page }) => {
    await skipIntro(page);
    await page.goto('./');
    await settled(page);
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await expect(page.locator('.site-footer')).toHaveClass(/in/);
    await expect(page.locator('.site-footer .fr').first()).toHaveCSS('opacity', '1');
    await expect(page.locator('.footer-links a[href^="work/"]')).toHaveCount(6);
    await expect(page.locator('.footer-links a[href="about.html"]')).toHaveCount(1);
    await expect(page.locator('.footer-links a[href*="linkedin.com/in/hillary-ampong"]')).toHaveCount(1);
  });
});
