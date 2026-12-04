import { test, expect } from '@playwright/test';
import { watchErrors, settled } from './helpers.js';

test.describe('about page (lucaslima.design/about)', () => {
  test('renders cleanly with crumb, headline, body and lists', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('about.html');
    await settled(page);
    await expect(page).toHaveTitle('About | Hillary Ampong');
    await expect(page.locator('.about-crumb')).toHaveText('About');
    await expect(page.locator('h1.about-title')).toContainText('I’m Hillary');
    await expect(page.locator('.about-page > p')).toHaveCount(4);
    await expect(page.locator('#experience-heading + .about-list .simple-row')).toHaveCount(2);
    await expect(page.locator('#leadership-heading + .about-list .simple-row')).toHaveCount(4);
    await expect(page.locator('#education-heading + .about-list .simple-row')).toHaveCount(2);
    await expect(page.locator('.about-stack')).toHaveCount(4);
    await expect(page.locator('.about-page')).toContainText('Ghana Civil Aviation Authority');
    await expect(page.locator('.about-page')).toContainText('J.A. Plant Pool');
    expect(errors).toEqual([]);
  });

  test('"About" is the expanded tab, and Contact takes over at the footer', async ({ page }) => {
    await page.goto('about.html');
    await settled(page);
    await expect(page.locator('.tab-button[data-tab="2"]')).toHaveClass(/active/);
    await expect(page.locator('.side-rail')).toHaveCount(0);
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await expect(page.locator('.tab-button[data-tab="3"]')).toHaveClass(/active/);
  });

  test('body links point at real case studies', async ({ page, request }) => {
    await page.goto('about.html');
    await settled(page);
    const hrefs = await page.locator('.about-page .simple-link').evaluateAll((a) => a.map((x) => x.href));
    expect(hrefs.length).toBe(3);
    for (const h of hrefs) expect((await request.get(h)).status(), h).toBe(200);
  });

  test('entrances: [data-in] elements reveal as they scroll into view', async ({ page }) => {
    await page.goto('about.html');
    await settled(page);
    const last = page.locator('.about-stack').last();
    await expect(last).toHaveAttribute('data-in', 'pending');
    await last.scrollIntoViewIfNeeded();
    await expect(last).toHaveAttribute('data-in', '');
  });

  test('collage: tiles render and clicking enlarges it; Escape closes', async ({ page }) => {
    await page.goto('about.html');
    await settled(page);
    await expect(page.locator('.collage .tile')).toHaveCount(9);
    const trigger = page.locator('.zoom-trigger');
    await trigger.scrollIntoViewIfNeeded();
    await trigger.click();
    const zoom = page.locator('.collage-zoom');
    await expect(zoom).toHaveClass(/open/);
    const box = await zoom.locator('.about-card-surface').boundingBox();
    expect(box.width).toBeGreaterThan(1000);
    await page.keyboard.press('Escape');
    await expect(zoom).not.toHaveClass(/open/);
    await expect(trigger).toBeFocused();
  });

  test('row hover shows its image beside the column, and dims the other rows', async ({ page }) => {
    await page.goto('about.html');
    await settled(page);
    const rows = page.locator('#leadership-heading + .about-list .simple-row');
    await rows.first().evaluate((el) => el.scrollIntoView({ block: 'center' }));   // clear of the sticky dock
    // let the 0.9s entrance finish, or Playwright re-scrolls for stability (and scrolling hides the preview)
    await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== 'running' || a.effect?.getTiming().iterations === Infinity));
    await rows.nth(1).hover();
    const preview = page.locator('.row-preview');
    await expect(preview).toHaveClass(/on/);
    await expect(preview.locator('img.show')).toHaveAttribute('src', await rows.nth(1).getAttribute('data-img'));
    await page.waitForTimeout(700);
    const [pb, rb] = await Promise.all([preview.boundingBox(), rows.nth(1).boundingBox()]);
    expect(pb.x).toBeGreaterThanOrEqual(rb.x + rb.width);           // outside the reading column
    const dim = await rows.nth(0).evaluate((el) => getComputedStyle(el).color);
    const lit = await rows.nth(1).evaluate((el) => getComputedStyle(el).color);
    expect(dim).not.toBe(lit);
  });

  test('name mark fits edge to edge, keeps its descenders, and slides up', async ({ page }) => {
    await page.goto('about.html');
    await settled(page);
    const mark = page.locator('.st-mark');
    await mark.scrollIntoViewIfNeeded();
    await expect(mark).toHaveClass(/in/);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1400);
    const geo = await mark.evaluate((el) => {
      const spans = [...el.children].map((c) => c.getBoundingClientRect());
      const cs = getComputedStyle(el);
      return { width: el.clientWidth, used: spans.reduce((s, r) => s + r.width, 0), pad: parseFloat(cs.paddingBottom) / parseFloat(cs.fontSize) };
    });
    expect(Math.abs(geo.width - geo.used)).toBeLessThan(geo.width * 0.02);
    expect(geo.pad).toBeGreaterThanOrEqual(0.18);   // overflow:hidden must not clip the y / g descenders
  });

  test('nav links from other pages reach the About page', async ({ page }) => {
    await page.addInitScript(() => sessionStorage.setItem('intro', '1'));
    await page.goto('work/korra.html');
    await settled(page);
    await page.locator('.tab-button[data-tab="2"]').click();
    await expect(page).toHaveURL(/about\.html$/);
    await expect(page.locator('h1.about-title')).toBeVisible();
  });
});
