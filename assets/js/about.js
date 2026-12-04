/**
 * about.js — renders about.html from content.js, after lucaslima.design/about:
 * crumb + headline, body copy, a collage card (click to enlarge), Experience /
 * Leadership / Education lists in his "Career" style, a grouped toolkit like
 * his "Tech stack", and the giant name mark whose letters slide up.
 */
import { PERSON, PROJECTS, ABOUT, EXPERIENCE, LEADERSHIP, EDUCATION, TOOLKIT, projectBySlug } from './content.js';
import { projectArt, glyphArt, frame, GLYPHS, asset } from './art.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* 16px line icons (stand-ins for the company/tool logos on the original) */
const ICON_PATHS = {
  wrench: '<path d="M10.5 2.5a3 3 0 0 0-3.9 3.9L2.5 10.5a1.4 1.4 0 0 0 2 2l4.1-4.1a3 3 0 0 0 3.9-3.9l-1.8 1.8-1.6-.4-.4-1.6z"/>',
  tower: '<path d="M8 1.5v2M5 5.5h6l-1 3H6zM6.5 8.5 5.5 14.5M9.5 8.5l1 6M4.5 14.5h7"/>',
  compass: '<circle cx="8" cy="8" r="6"/><path d="m10.5 5.5-1.5 3.5-3.5 1.5 1.5-3.5z"/>',
  cross: '<rect x="2" y="3.5" width="12" height="10" rx="2"/><path d="M8 6v5M5.5 8.5h5"/>',
  people: '<circle cx="5.5" cy="5.5" r="2"/><circle cx="11" cy="6" r="1.7"/><path d="M2 13.5c.4-2.4 1.8-3.5 3.5-3.5s3.1 1.1 3.5 3.5M9.5 10.3c.5-.3 1-.4 1.5-.4 1.5 0 2.6 1 3 3.1"/>',
  mic: '<rect x="6" y="1.5" width="4" height="8" rx="2"/><path d="M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2.5M5.5 14.5h5"/>',
  building: '<path d="M2.5 14.5v-9l5.5-3 5.5 3v9zM6 14.5v-3h4v3M5.5 7h1M9.5 7h1"/>',
  book: '<path d="M2.5 3.5c2-1 4-1 5.5.3 1.5-1.3 3.5-1.3 5.5-.3v10c-2-1-4-1-5.5.3-1.5-1.3-3.5-1.3-5.5-.3zM8 3.8v10.3"/>',
  cube: '<path d="m8 1.8 5.5 3v6.4L8 14.2l-5.5-3V4.8zM2.5 4.8 8 7.8l5.5-3M8 7.8v6.4"/>',
  printer: '<path d="M4.5 6V2.5h7V6M4.5 11.5h-2v-5h11v5h-2M4.5 9.5h7v4h-7z"/>',
  wave: '<path d="M1.5 9.5c1.5 0 2-5 3.5-5s2.2 7 3.8 7 2-4 3.2-4 1.5 2 2.5 2"/>',
  braces: '<path d="M5.5 2.5c-1.5 0-2 .7-2 2v1.6c0 .9-.5 1.4-1.4 1.9.9.5 1.4 1 1.4 1.9v1.6c0 1.3.5 2 2 2M10.5 2.5c1.5 0 2 .7 2 2v1.6c0 .9.5 1.4 1.4 1.9-.9.5-1.4 1-1.4 1.9v1.6c0 1.3-.5 2-2 2"/>',
  terminal: '<rect x="1.5" y="2.5" width="13" height="11" rx="2"/><path d="m4.5 6 2.5 2-2.5 2M8.5 10.5h3"/>',
  doc: '<path d="M4 1.5h5.5L12.5 4.5v10H4zM9.5 1.5v3h3M6 8h4.5M6 10.5h4.5"/>',
  speech: '<path d="M2.5 3.5h11v7.5H7l-3 2.5V11H2.5z"/>',
};
const icon = (k, cls = 'simple-logo') =>
  `<svg class="${cls}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[k] || ''}</svg>`;

/* -------------------------------------------------------------- collage */
const FLAG = '<svg viewBox="0 0 30 20" preserveAspectRatio="none" aria-hidden="true" style="width:100%;height:100%;display:block"><rect width="30" height="20" fill="#006b3f"/><rect width="30" height="13.34" fill="#fcd116"/><rect width="30" height="6.67" fill="#ce1126"/><path d="M15 6.9l.86 2.64h2.78l-2.25 1.63.86 2.64L15 12.18l-2.25 1.63.86-2.64-2.25-1.63h2.78z" fill="#000"/></svg>';

function collageMarkup() {
  const art = (slug, look, aspect) => projectArt(projectBySlug(slug), look, { aspect, tag: '', foot: '', brackets: false, fit: 0.78 });
  const glyph = (name, tint) => frame({ draw: (pen) => GLYPHS[name](pen), tint, fit: 0.66, brackets: false });
  const portrait = ABOUT.portrait
    ? `<img src="${asset(ABOUT.portrait)}" alt="${esc(PERSON.short)}" style="object-position:50% 30%">`
    : `<div class="mono-tile"><div>HA<small>${esc(PERSON.short.toUpperCase())}</small></div></div>`;
  // [left, top, width, height, rotation, spread-x, spread-y, inner]
  const tiles = [
    [6, 16, 23, 42, -8, -1, -0.4, `<img src="${asset('assets/img/hydrogel/lab.webp')}" alt="" style="object-position:88% 40%">`],
    [38, 2, 22, 36, 4, 0, -1, `<img src="${asset('assets/img/motorcycle/assembly-2.webp')}" alt="" style="background:#fff;object-fit:contain">`],
    [67, 17, 24, 43, 9, 1, -0.3, `<img src="${art('film-revival', 'exploded', 3 / 4)}" alt="">`],
    [16, 55, 22, 34, -11, -1, 1, `<img src="${glyph('workshop', ['#2b1712', '#100806'])}" alt="">`],
    [27, 26, 44, 32, 0, 0, 0, `<img src="${art('korra', 'exploded', 44 / 32 * 1245 / 930)}" alt="">`],
    [43, 57, 21, 37, 2, 0, 1, portrait],
  ];
  const icons = [
    ['icon', 21, 6, 10, null, -6, -1, -1, '#16181c', '#f4f4f2', 'cube'],
    ['flag', 58, 10, 12, 8, 10, 1, -1],
    ['icon', 67, 63, 10, null, 8, 1, 1, '#d9653b', '#fff4ec', 'wave'],
  ];
  const tileHTML = tiles.map(([l, t, w, h, r, sx, sy, inner]) =>
    `<span class="tile" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%;--r:${r}deg;--sx:${sx};--sy:${sy}">${inner}</span>`).join('');
  const iconHTML = icons.map(([kind, l, t, w, h, r, sx, sy, bg, fg, ic]) => kind === 'flag'
    ? `<span class="tile flag" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%;--r:${r}deg;--sx:${sx};--sy:${sy}">${FLAG}</span>`
    : `<span class="tile icon" style="left:${l}%;top:${t}%;width:${w}%;aspect-ratio:1;--r:${r}deg;--sx:${sx};--sy:${sy};background:${bg};color:${fg}">${icon(ic, '')}</span>`).join('');
  return `<div class="collage" role="img" aria-label="A collage: Hillary, her hydrogel lab work, the Fast Rider motorcycle model, project models, tools and the Ghana flag">${tileHTML}${iconHTML}</div>`;
}

/* ---------------------------------------------------------------- lists */
function rowsMarkup(items) {
  return items.map((it, i) => `
    <li class="simple-row" data-in style="--d:${i}" data-img="${it.image || glyphArt(it)}" data-cap="${esc([it.title, it.when].filter(Boolean).join(' · '))}">
      <span class="simple-row-head">${icon(it.icon)}<span class="simple-row-title">${esc(it.title)}</span>${it.when ? `<span class="about-years">${esc(it.when)}</span>` : ''}</span>
      <span class="simple-row-desc">${esc(it.role)}</span>
    </li>`).join('');
}

function bodyMarkup() {
  return ABOUT.body.map((para) => `<p data-in>${para.map((part) => {
    if (typeof part === 'string') return esc(part);
    const [text, slug] = part;
    return `<a class="simple-link" href="work/${slug}.html">${esc(text)}</a>`;
  }).join('')}</p>`).join('');
}

export function renderAbout() {
  const root = document.querySelector('[data-render="about"]');
  if (!root) return;
  const known = new Set(PROJECTS.map((p) => p.slug));
  ABOUT.body.flat().filter(Array.isArray).forEach(([, slug]) => { if (!known.has(slug)) console.warn(`[about] unknown project link: ${slug}`); });

  root.innerHTML = `
    <header class="about-hero">
      <p class="about-crumb st-hr" style="--i:3"><span>About</span></p>
      <h1 class="about-title">${esc(ABOUT.title)}</h1>
    </header>
    ${bodyMarkup()}
    <figure class="about-card" data-in>
      <div class="about-card-surface">
        <button type="button" class="zoom-trigger" aria-label="Enlarge collage">${collageMarkup()}</button>
      </div>
    </figure>
    <section aria-labelledby="experience-heading">
      <h2 id="experience-heading" data-in>Experience</h2>
      <ul class="about-list" data-preview="outside">${rowsMarkup(EXPERIENCE)}</ul>
    </section>
    <section aria-labelledby="leadership-heading">
      <h2 id="leadership-heading" data-in>Leadership &amp; community</h2>
      <ul class="about-list" data-preview="outside">${rowsMarkup(LEADERSHIP)}</ul>
    </section>
    <section aria-labelledby="education-heading">
      <h2 id="education-heading" data-in>Education</h2>
      <ul class="about-list" data-preview="outside">${rowsMarkup(EDUCATION)}</ul>
    </section>
    <section aria-labelledby="toolkit-heading">
      <h2 id="toolkit-heading" data-in>Toolkit</h2>
      ${TOOLKIT.map((g, i) => `
      <div class="about-stack" data-in style="--d:${i}">
        <h3>${esc(g.group)}</h3>
        <ul>${g.items.map(([name, ic]) => `<li>${icon(ic, '')}${esc(name)}</li>`).join('')}</ul>
      </div>`).join('')}
    </section>`;

  const mark = document.querySelector('[data-render="mark"]');
  if (mark) {
    mark.outerHTML = `<div class="st-mark" aria-hidden="true">${[...PERSON.short].map((ch, i) => `<span style="--i:${i}">${esc(ch)}</span>`).join('')}</div>`;
  }
}

/** Fit the name mark edge to edge, as the original does with cqw units. */
function fitMark(mark) {
  mark.style.fontSize = '100px';
  const natural = [...mark.children].reduce((s, c) => s + c.getBoundingClientRect().width, 0);
  mark.style.fontSize = `${(100 * mark.clientWidth) / natural * 0.995}px`;
}

export function initAbout() {
  // entrances: [data-in] → "" once 12% visible
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.dataset.in = ''; io.unobserve(e.target); }
  }, { threshold: 0.12 });
  document.querySelectorAll('.about-page [data-in]').forEach((el) => { el.dataset.in = 'pending'; io.observe(el); });

  const mark = document.querySelector('.st-mark');
  if (mark) {
    const fit = () => fitMark(mark);
    fit();
    document.fonts?.ready.then(fit);
    addEventListener('resize', fit);
    const mo = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { mark.classList.add('in'); mo.disconnect(); }
    }, { threshold: 0.3 });
    mo.observe(mark);
  }

  // click the collage to enlarge it (the original's zoom-trigger)
  const trigger = document.querySelector('.zoom-trigger');
  if (!trigger) return;
  const zoom = document.createElement('div');
  zoom.className = 'collage-zoom';
  zoom.setAttribute('role', 'dialog');
  zoom.setAttribute('aria-modal', 'true');
  zoom.setAttribute('aria-label', 'Collage, enlarged');
  document.body.appendChild(zoom);
  const close = () => { zoom.classList.remove('open'); trigger.focus(); };
  trigger.addEventListener('click', () => {
    zoom.innerHTML = `<div class="about-card-surface">${trigger.innerHTML}</div>`;
    zoom.tabIndex = -1;
    requestAnimationFrame(() => { zoom.classList.add('open'); zoom.focus(); });
  });
  zoom.addEventListener('click', close);
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && zoom.classList.contains('open')) close(); });
}
