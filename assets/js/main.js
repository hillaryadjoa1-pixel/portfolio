/**
 * main.js — entry point for every page.
 * <body data-page="home"> or <body data-page="case" data-project="slug">.
 */
import { PERSON, projectBySlug } from './content.js';
import { navMarkup, dockMarkup, footerMarkup } from './chrome.js';
import { initTheme, initNav } from './nav.js';
import { initDots } from './dots.js';
import { runIntro, fitHeadline } from './intro.js';
import { renderHome, renderLede } from './home.js';
import { initRowPreview } from './rows.js';
import { initWorks } from './works.js';
import { initDock, initFooter } from './dock.js';
import { renderCase, initCase } from './case.js';
import { renderAbout, initAbout } from './about.js';

const root = document.documentElement;
const body = document.body;
const page = body.dataset.page;
const base = page === 'case' ? '../' : '';
const SAY_HELLO = { href: `mailto:${PERSON.email}`, label: 'Get in touch', note: `<a href="mailto:${PERSON.email}">${PERSON.email}</a>` };

function reveal() {
  const els = document.querySelectorAll('.st-io:not(.in)');
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { threshold: 0.12 });
  els.forEach((el) => io.observe(el));
}

/** Nav, footer, and — on pages that have one — the sunrise dock with its CTA. */
function chrome(cta) {
  document.querySelector('[data-render="nav"]').outerHTML = navMarkup(base, page);
  if (cta) document.querySelector('[data-render="dock"]').outerHTML = dockMarkup(cta);
  document.querySelector('[data-render="footer"]').outerHTML = footerMarkup(base);
}

if (page === 'home') {
  chrome(SAY_HELLO);
  renderLede(document.querySelector('.st-lede'));
  renderHome();
} else if (page === 'about') {
  chrome(SAY_HELLO);
  renderAbout();
} else if (page === 'case') {
  const slug = body.dataset.project;
  const p = projectBySlug(slug);
  renderCase(slug);
  chrome();   // case studies have no dock: the left rail stays put, only the body scrolls
  if (p) initCase(p);
}

// each feature starts on its own, so one failure can't take the rest down
const start = (name, fn) => { try { fn(); } catch (err) { console.error(`[${name}]`, err); } };
start('theme', initTheme);
start('nav', () => initNav({ page }));
if (page === 'about') start('about', initAbout);
start('dots', initDots);
start('works', initWorks);
start('rows', initRowPreview);
start('dock', initDock);
start('footer', initFooter);
root.dataset.js = 'live';
reveal();

if (page === 'home') {
  const home = document.querySelector('.st-home');
  const h1 = home.querySelector('.st-big');
  runIntro(home, { play: root.dataset.intro === 'play' });
  let t = 0;
  const refit = () => { clearTimeout(t); t = setTimeout(() => fitHeadline(h1), 120); };
  addEventListener('resize', refit);
  // the intro may start on a fallback font if General Sans is slow; refit when it lands
  document.fonts?.addEventListener?.('loadingdone', refit);
  document.fonts?.ready.then(refit);

  // arriving with a hash (e.g. "Close" on a case study → #work): land there
  if (location.hash) {
    const target = document.querySelector(location.hash);
    if (target) requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
  }
}
