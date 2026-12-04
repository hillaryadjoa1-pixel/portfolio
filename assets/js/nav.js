/**
 * nav.js — theme toggle + the andrewquarcoo.pages.dev navigation.
 *
 * Expandable tabs: clicking a tab expands it and scrolls to its section;
 * scrolling expands whichever tab's section holds the middle of the viewport;
 * clicking anywhere outside the pill collapses it again. The left side rail
 * mirrors the same state. On case pages the tabs are plain links home.
 */

const SECTION_FOR_TAB = ['intro', 'work', 'about', 'contact'];

export function initTheme() {
  const root = document.documentElement;
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const resolve = () => {
    const t = root.dataset.theme || (mq.matches ? 'dark' : 'light');
    root.dataset.themeResolved = t;
    const btn = document.querySelector('.theme-toggle');
    if (btn) btn.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'dark' ? '#0f0f0e' : '#f4f4f2');
    window.dispatchEvent(new CustomEvent('themechange', { detail: t }));
  };
  mq.addEventListener('change', resolve);
  document.querySelector('.theme-toggle')?.addEventListener('click', () => {
    const next = root.dataset.themeResolved === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
    resolve();
  });
  resolve();
}

export function initNav({ home }) {
  const tabs = [...document.querySelectorAll('.tab-button')];
  const rail = [...document.querySelectorAll('.side-rail button')];
  let active = null;

  const setActive = (i) => {
    active = i;
    tabs.forEach((t, k) => {
      t.classList.toggle('active', k === i);
      if (k === i) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
    });
    rail.forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
  };

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = id === 'intro' ? 0 : el.getBoundingClientRect().top + scrollY - 96;
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  };

  if (!home) {
    // case pages: "Work" stays expanded, the tabs simply link home
    setActive(1);
    return;
  }

  tabs.forEach((t, i) => t.addEventListener('click', (e) => {
    e.preventDefault();
    setActive(i);
    scrollToId(SECTION_FOR_TAB[i]);
    history.replaceState(null, '', i === 0 ? location.pathname : `#${SECTION_FOR_TAB[i]}`);
  }));
  rail.forEach((b, i) => b.addEventListener('click', () => { setActive(i); scrollToId(SECTION_FOR_TAB[i]); }));

  // click outside collapses (Andrew's behaviour)
  document.addEventListener('click', (e) => {
    if (active !== null && !e.target.closest('.expandable-tabs') && !e.target.closest('.side-rail')) {
      tabs.forEach((t) => t.classList.remove('active'));
      active = null;
    }
  });

  // scroll spy: the section containing the middle of the viewport
  const spy = () => {
    const mid = scrollY + innerHeight / 2;
    let found = 0;
    SECTION_FOR_TAB.forEach((id, i) => {
      const el = document.getElementById(id);
      if (!el) return;
      const top = el.getBoundingClientRect().top + scrollY;
      if (mid >= top) found = i;
    });
    // at the very bottom the footer is "contact" even if it is short
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) found = SECTION_FOR_TAB.length - 1;
    if (found !== active) setActive(found);
  };
  let t = 0;
  window.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(spy, 100); }, { passive: true });
  spy();
}
