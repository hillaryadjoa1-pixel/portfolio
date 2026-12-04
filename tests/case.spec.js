import { test, expect } from '@playwright/test';
import { watchErrors, settled, SLUGS } from './helpers.js';

for (const slug of SLUGS) {
  test(`case study "${slug}" renders cleanly`, async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto(`work/${slug}.html`);
    await settled(page);
    await expect(page.locator('.case-title')).not.toBeEmpty();
    await expect(page.locator('.case-acc')).toHaveCount(6);
    await expect(page.locator('.case-section')).toHaveCount(6);
    await expect(page.locator('.xv .xv-layer').first()).toBeAttached();
    await expect(page.locator('.tab-button[data-tab="1"]')).toHaveClass(/active/);   // "Work" stays open
    await expect(page.locator('.dock-pill')).toHaveText(/Close/);
    // every image is a real, decodable picture (decoded fresh, so lazy loading can't stall this)
    const broken = await page.evaluate(() => Promise.all([...document.images].map((img) => new Promise((resolve) => {
      const probe = new Image();
      const t = setTimeout(() => resolve(img.src.slice(0, 60)), 8000);
      probe.onload = () => { clearTimeout(t); resolve(probe.naturalWidth ? null : img.src.slice(0, 60)); };
      probe.onerror = () => { clearTimeout(t); resolve(img.src.slice(0, 60)); };
      probe.src = img.src;
    }))).then((r) => r.filter(Boolean)));
    expect(broken).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test.describe('case rail (Amos layout + Spotify Wheel sections)', () => {
  test('scroll spy opens the current section’s accordion', async ({ page }) => {
    await page.goto('work/korra.html');
    await settled(page);
    await expect(page.locator('.case-acc-item[data-for="at-a-glance"] .case-acc')).toHaveAttribute('aria-expanded', 'true');
    await page.evaluate(() => { const el = document.getElementById('how-it-works'); scrollTo(0, el.getBoundingClientRect().top + scrollY - 100); });
    const how = page.locator('.case-acc-item[data-for="how-it-works"]');
    await expect(how).toHaveClass(/current/);
    await expect(how.locator('.case-acc')).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('.case-acc-item[data-for="at-a-glance"] .case-acc')).toHaveAttribute('aria-expanded', 'false');
  });

  test('+/− toggles a panel and clicking a heading jumps to its section', async ({ page }) => {
    await page.goto('work/hydrogel.html');
    await settled(page);
    const btn = page.locator('.case-acc-item[data-for="process"] .case-acc');
    await btn.click();
    await expect(btn).toHaveAttribute('aria-expanded', 'true');
    await expect.poll(() => page.evaluate(() => document.getElementById('process').getBoundingClientRect().top)).toBeLessThan(400);
    await expect(page.locator('.case-acc-item[data-for="process"]')).toHaveClass(/current/);
    // let the smooth scroll finish so the spy is settled before collapsing
    await expect.poll(async () => { const a = await page.evaluate(() => scrollY); await page.waitForTimeout(150); return a === await page.evaluate(() => scrollY); }).toBe(true);
    await btn.click();
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
  });

  test('rail stays in view while reading (sticky-bottom)', async ({ page }) => {
    await page.goto('work/motorcycle.html');
    await settled(page);
    await page.evaluate(() => scrollTo(0, 1800));
    await page.waitForTimeout(300);
    const xv = await page.locator('.case-xv .xv-stage').boundingBox();
    expect(xv.y).toBeGreaterThan(0);
    expect(xv.y + xv.height).toBeLessThan(900);
  });
});

test.describe('exploded view (Spotify Wheel rig)', () => {
  test('assembled at the top, focused parts per section', async ({ page }) => {
    await page.goto('work/korra.html');
    await settled(page);
    const fig = page.locator('.case-xv');
    await expect(fig).toHaveClass(/is-assembled/);
    await page.evaluate(() => { const el = document.getElementById('how-it-works'); scrollTo(0, el.getBoundingClientRect().top + scrollY - 100); });
    await expect(fig).not.toHaveClass(/is-assembled/);
    await expect(fig.locator('[data-part="board"]')).toHaveAttribute('data-role', 'primary');
    await expect(fig.locator('[data-part="pipes"]')).toHaveAttribute('data-role', 'primary');
    await expect(fig.locator('[data-part="lid"]')).toHaveAttribute('data-role', 'dim');
    await expect(fig.locator('figcaption .xv-cap')).toHaveText('Two flow sensors reporting to one ESP32');
    await page.evaluate(() => { const el = document.getElementById('process'); scrollTo(0, el.getBoundingClientRect().top + scrollY - 100); });
    await expect(fig.locator('[data-part="lid"]')).toHaveAttribute('data-role', 'primary');
    await expect(fig.locator('[data-part="board"]')).toHaveAttribute('data-role', 'ghost');
  });

  test('dimmed parts above the highlight step away (GAP)', async ({ page }) => {
    await page.goto('work/motorcycle.html');
    await settled(page);
    await page.evaluate(() => { const el = document.getElementById('how-it-works'); scrollTo(0, el.getBoundingClientRect().top + scrollY - 100); });
    const head = page.locator('.case-xv [data-part="head"]');
    await expect(head).toHaveAttribute('data-role', 'dim');
    const ty = await head.evaluate((el) => parseFloat(el.style.transform.split(',')[1]));
    expect(ty).toBeLessThan(0);     // moved up, out of the way
  });

  test('Close returns to the work section of the home page', async ({ page }) => {
    await page.goto('work/t2d-model.html');
    await settled(page);
    await page.locator('.dock-pill').click();
    await expect(page).toHaveURL(/index\.html#work$/);
    await expect.poll(() => page.evaluate(() => document.getElementById('work').getBoundingClientRect().top)).toBeLessThan(250);
  });
});

test('lightbox opens on a media click and closes with Escape', async ({ page }) => {
  await page.goto('work/shuttle.html');
  await settled(page);
  const img = page.locator('.demo-grid img').first();
  await img.scrollIntoViewIfNeeded();
  await img.click();
  await expect(page.locator('.lightbox')).toHaveClass(/open/);
  await page.keyboard.press('Escape');
  await expect(page.locator('.lightbox')).not.toHaveClass(/open/);
});

test.describe('real project material (from the PDFs)', () => {
  test('hydrogel: lab photo hero, four poster figures, poster download and references', async ({ page, request }) => {
    await page.goto('work/hydrogel.html');
    await settled(page);
    await expect(page.locator('.case-hero img')).toHaveAttribute('src', '../assets/img/hydrogel/lab.webp');
    await expect(page.locator('#process .gallery img')).toHaveCount(4);
    await expect(page.locator('#at-a-glance .stat-row > div')).toHaveCount(4);
    await expect(page.locator('#how-it-works')).toContainText('10% PVA and 10% borax (2:1)');
    await expect(page.locator('#reflection')).toContainText('natural hydrogel proved tougher');
    await expect(page.locator('#team')).toContainText('Reuben Kwadwo Kwako Asare Badu');
    await expect(page.locator('.refs li')).toHaveCount(3);
    const pdf = await request.get(await page.locator('.case-links a').first().evaluate((a) => a.href));
    expect(pdf.status()).toBe(200);
    expect(pdf.headers()['content-type']).toContain('pdf');
  });

  test('T2D: solver benchmark facts, tables and lessons', async ({ page }) => {
    await page.goto('work/t2d-model.html');
    await settled(page);
    await expect(page.locator('#at-a-glance .stat-row')).toContainText('17');
    await expect(page.locator('#process')).toContainText('Kolmogorov–Smirnov');
    await expect(page.locator('#process .gallery img')).toHaveCount(6);
    await expect(page.locator('#reflection .case-list li')).toHaveCount(4);
    await expect(page.locator('#reflection')).toContainText('ode23s');
    await expect(page.locator('#team')).toContainText('The Eigen Team');
  });

  test('motorcycle: parts and subassembly grids, timeline, feature and challenge tables', async ({ page }) => {
    await page.goto('work/motorcycle.html');
    await settled(page);
    await expect(page.locator('#how-it-works .parts-grid li')).toHaveCount(5);
    await expect(page.locator('#process .parts-grid')).toHaveCount(2);
    await expect(page.locator('#process .timeline li')).toHaveCount(5);
    await expect(page.locator('#process .case-table tbody tr')).toHaveCount(10);
    await expect(page.locator('#reflection .case-table tbody tr')).toHaveCount(5);
    await expect(page.locator('#at-a-glance')).toContainText('20 cedis');
    // part renders zoom in the lightbox like any media
    await page.locator('#process .parts-grid img').first().scrollIntoViewIfNeeded();
    await page.locator('#process .parts-grid img').first().click();
    await expect(page.locator('.lightbox')).toHaveClass(/open/);
  });

  test('about collage uses Hillary’s portrait', async ({ page }) => {
    await page.goto('about.html');
    await settled(page);
    await expect(page.locator('.collage img[src="assets/img/hillary.webp"]')).toHaveCount(1);
  });
});
