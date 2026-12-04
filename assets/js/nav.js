/**
 * nav.js — theme toggle + the andrewquarcoo.pages.dev navigation.
 *
 * Expandable tabs: clicking a tab expands it; if its section is on this page
 * (data-target) it scrolls there, otherwise it navigates. Scrolling expands
 * whichever tab's section holds the middle of the viewport; on pages where the
 * current page has its own tab (About, or Work on a case study) that tab is
 * the resting state. Clicking outside the pill collapses it again. The left
 * side rail (home only) mirrors the section in view.
 */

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

const PAGE_TAB = { home: null, about: 2, case: 1 };

export function initNav({ page }) {
  const tabs = [...document.querySelectorAll('.tab-button')];
  const rail = [...document.querySelectorAll('.side-rail button')];
  const pageTab = PAGE_TAB[page] ?? null;
  let active = null;

  const setActive = (i) => {
    active = i;
    tabs.forEach((t, k) => {
      t.classList.toggle('active', k === i);
      if (k === i) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
    });
  };

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = id === 'intro' ? 0 : el.getBoundingClientRect().top + scrollY - 96;
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  };

  tabs.forEach((t, i) => t.addEventListener('click', (e) => {
    const id = t.dataset.target;
    setActive(i);
    if (!id || !document.getElementById(id)) return;   // a real link: let it navigate
    e.preventDefault();
    scrollToId(id);
    if (page === 'home') history.replaceState(null, '', id === 'intro' ? location.pathname : `#${id}`);
  }));
  rail.forEach((b) => b.addEventListener('click', () => scrollToId(b.dataset.target)));

  // click outside collapses (Andrew's behaviour)
  document.addEventListener('click', (e) => {
    if (active !== null && !e.target.closest('.expandable-tabs') && !e.target.closest('.side-rail')) {
      tabs.forEach((t) => t.classList.remove('active'));
      active = null;
    }
  });

  // scroll spy over the sections that exist on this page
  const atBottom = () => innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const sectionInView = (ids) => {
    const mid = scrollY + innerHeight / 2;
    let found = null;
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el && mid >= el.getBoundingClientRect().top + scrollY) found = id;
    });
    return atBottom() && ids.includes('contact') ? 'contact' : found;
  };
  const tabIds = tabs.map((t) => t.dataset.target).filter((id) => id && document.getElementById(id));
  const railIds = rail.map((b) => b.dataset.target);

  const spy = () => {
    const id = sectionInView(tabIds);
    const i = id ? tabs.findIndex((t) => t.dataset.target === id) : pageTab;
    if (i !== active && i !== null) setActive(i);
    if (rail.length) {
      const r = sectionInView(railIds) || railIds[0];
      rail.forEach((b) => b.setAttribute('aria-current', String(b.dataset.target === r)));
    }
  };
  let t = 0;
  window.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(spy, 100); }, { passive: true });
  spy();
}
