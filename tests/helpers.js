import { expect } from '@playwright/test';

/** Collect console errors and uncaught exceptions for a page. */
export function watchErrors(page) {
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  return errors;
}

/** Skip the once-per-session intro so a test starts on a settled page. */
export async function skipIntro(page) {
  await page.addInitScript(() => { try { sessionStorage.setItem('intro', '1'); } catch {} });
}

export async function settled(page) {
  await expect(page.locator('html')).toHaveAttribute('data-js', 'live');
}

export const SLUGS = ['korra', 'hydrogel', 'film-revival', 't2d-model', 'motorcycle', 'shuttle'];
