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
    await expect(page.locator('[data-dock], .dock-pill')).toHaveCount(0);   // no Close button / next-project dock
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

  for (const slug of SLUGS) {
    test(`"${slug}": the left rail stays put while only the right side scrolls`, async ({ page }) => {
      await page.goto(`work/${slug}.html`);
      await settled(page);
      await page.waitForTimeout(1000);   // entrance animations
      const at = async () => ({
        rail: (await page.locator('.case-rail').boundingBox()).y,
        title: (await page.locator('.case-title').boundingBox()).y,
        body: (await page.locator('.case-hero').boundingBox()).y,
      });
      const before = await at();
      // scroll within the case study itself (past its end the footer arrives and the rail leaves with the page)
      const end = await page.evaluate(() => document.querySelector('.case').getBoundingClientRect().bottom + scrollY - innerHeight);
      for (const y of [0.2, 0.55, 0.95].map((f) => Math.round(end * f))) {
        await page.evaluate((v) => scrollTo(0, v), y);
        await page.waitForTimeout(500);
        const now = await at();
        expect(now.rail).toBeCloseTo(before.rail, 0);
        expect(now.title).toBeCloseTo(before.title, 0);
        expect(now.body).toBeLessThan(before.body - Math.min(300, y / 2));
      }
      // the model is fully visible in the window, whichever rail layout fits
      const windowBottom = page.viewportSize().height;
      const xv = await page.locator('.case-xv .xv-stage').boundingBox();
      expect(xv.height).toBeGreaterThan(150);
      expect(xv.y).toBeGreaterThan(0);
      expect(xv.y + xv.height).toBeLessThanOrEqual(windowBottom + 2);
      if (await page.locator('.case-credits').isVisible()) {
        const credits = await page.locator('.case-credits').boundingBox();
        expect(credits.y + credits.height).toBeLessThanOrEqual(windowBottom + 2);
      }
    });
  }

  test('the rail adapts to the window: full on tall screens, condensed on short ones', async ({ browser }) => {
    for (const [h, keepsCredits] of [[1500, true], [700, false]]) {
      const page = await browser.newPage({ viewport: { width: 1440, height: h } });
      await page.goto('work/korra.html');
      await settled(page);
      await page.waitForTimeout(600);
      expect(await page.locator('.case-credits').isVisible()).toBe(keepsCredits);
      const xv = await page.locator('.case-xv .xv-stage').boundingBox();
      const windowBottom = h;
      expect(xv.height).toBeGreaterThan(150);
      expect(xv.y + xv.height).toBeLessThanOrEqual(windowBottom + 2);
      await page.close();
    }
  });

  test('the exploded view keeps one size while the scroll spy opens and closes sections', async ({ page }) => {
    await page.goto('work/hydrogel.html');
    await settled(page);
    const size = () => page.locator('.case-xv .xv-stage').evaluate((el) => Math.round(el.getBoundingClientRect().width));
    await page.waitForTimeout(800);
    const first = await size();
    for (const id of ['how-it-works', 'process', 'team']) {
      await page.evaluate((i) => { const el = document.getElementById(i); scrollTo(0, el.getBoundingClientRect().top + scrollY - 100); }, id);
      await page.waitForTimeout(700);
      expect(await size()).toBe(first);
    }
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

  test('the end of a case study offers the next project (there is no Close dock)', async ({ page }) => {
    await page.goto('work/t2d-model.html');
    await settled(page);
    await page.locator('.case-next a').click();
    await expect(page).toHaveURL(/work\/motorcycle\.html$/);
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

test.describe('AU Panther Shuttle (from the Team 6 report)', () => {
  test('brief, stats, code excerpt, Pugh charts and honest challenges', async ({ page }) => {
    await page.goto('work/shuttle.html');
    await settled(page);
    await expect(page.locator('.case-kicker')).toHaveText('African Union Panther Shuttle');
    await expect(page.locator('#at-a-glance .stat-row')).toContainText('250 ft');
    // the AU / ISS mission was the course's design scenario, not a real AU project
    await expect(page.locator('#at-a-glance')).toContainText('design scenario');
    await expect(page.locator('#at-a-glance')).not.toContainText('37th summit');
    await expect(page.locator('#how-it-works .case-code code')).toContainText("wing1.write(X);");
    await expect(page.locator('#process .timeline li')).toHaveCount(7);
    await expect(page.locator('#process .case-table.pugh')).toHaveCount(5);
    await expect(page.locator('#reflection .case-list li')).toHaveCount(6);
    await expect(page.locator('#team')).toContainText('Ayishatu Mohammed');
    // student ID numbers from the report must never reach the page
    expect(await page.locator('body').innerText()).not.toMatch(/\b\d{8}\b/);
  });

  test('every Pugh-chart total equals the weighted sum of its scores', async ({ page }) => {
    await page.goto('work/shuttle.html');
    await settled(page);
    const tables = await page.locator('.case-table.pugh').evaluateAll((ts) => ts.map((t) =>
      [...t.querySelectorAll('tbody tr')].map((tr) => [...tr.children].map((c) => c.textContent.trim()))));
    const num = (s) => Number(s.replace('−', '-').replace('+', ''));
    for (const rows of tables) {
      const body = rows.filter((r) => r[0] !== 'Total');
      const total = rows.find((r) => r[0] === 'Total');
      for (let col = 2; col < total.length; col++) {
        const sum = body.reduce((acc, r) => acc + num(r[1]) * num(r[col]), 0);
        expect(sum, `${rows[0][0]}… column ${col}`).toBe(num(total[col]));
      }
    }
  });

  test('exploded rocket: assembled at the top, electronics in How It Works, hatch in Challenges', async ({ page }) => {
    await page.goto('work/shuttle.html');
    await settled(page);
    const fig = page.locator('.case-xv');
    await expect(fig).toHaveClass(/is-assembled/);
    const go = (id) => page.evaluate((i) => { const el = document.getElementById(i); scrollTo(0, el.getBoundingClientRect().top + scrollY - 100); }, id);
    await go('how-it-works');
    await expect(fig.locator('[data-part="electronics"]')).toHaveAttribute('data-role', 'primary');
    await expect(fig.locator('[data-part="nose"]')).toHaveAttribute('data-role', 'dim');
    await go('reflection');
    await expect(fig.locator('[data-part="hatch"]')).toHaveAttribute('data-role', 'primary');
    await expect(fig.locator('[data-part="hatch"]')).toHaveAttribute('data-lift', '');
  });
});

test.describe('Project Film Revival (from the FDE final deck)', () => {
  test('FilmFocus Marketing venture: canvas, Market Day, financials, team', async ({ page }) => {
    await page.goto('work/film-revival.html');
    await settled(page);
    await expect(page.locator('.case-title')).toContainText('FilmFocus Marketing');
    await expect(page.locator('#how-it-works .case-table tbody tr')).toHaveCount(9);   // Business Model Canvas
    await expect(page.locator('#process .timeline')).toContainText('2 Aug 2024');
    const fin = page.locator('#process .case-table tbody tr');
    await expect(fin).toHaveCount(2);
    await expect(fin.nth(1)).toContainText('₵802');
    await expect(fin.nth(1)).toContainText('₵252');
    await expect(page.locator('#team')).toContainText('Pearl Basmath');
    // privacy: no phone number from the poster, and the persona's real name isn't attached to it
    const text = await page.locator('body').innerText();
    expect(text).not.toMatch(/\+?233[\s\d]{8,}/);
    expect(await page.locator('#how-it-works').innerText()).not.toContain('Boafo');
  });
});
