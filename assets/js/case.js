/**
 * case.js — builds a case-study page from content.js.
 *
 * Left rail (Amos Cimpean layout): kicker, serif title, meta grid, the
 * Spotify Wheel "On this page" sections as +/− accordions, the exploded view,
 * and credits. The section being read is scroll-spied: its accordion opens and
 * the exploded view follows. Clicking a heading jumps to that section.
 * Body (Spotify Wheel structure): hero media, then each section in turn.
 */
import { PROJECTS, projectBySlug } from './content.js';
import { MODELS } from './models.js';
import { imageFor, projectArt } from './art.js';
import { buildExploded } from './exploded.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const SPY_LINE = 0.35;

function media(spec, p, aspect, cls = '') {
  const src = imageFor(spec, p, aspect);
  const alt = spec.alt || spec.caption || p.title;
  return `<div class="media-card ${spec.src ? '' : 'brackets'} ${cls}"><img class="zoomable" src="${src}" alt="${esc(alt)}" loading="lazy" decoding="async" data-cap="${esc(spec.caption || '')}"></div>`;
}

function readingTime(p) {
  const text = p.sections.flatMap((s) => [...(s.body || []), ...(s.facts || []).map((f) => f.v)]).join(' ');
  const glance = (p.sections[0].body || []).join(' ');
  const mins = (t) => Math.max(1, Math.round(t.split(/\s+/).length / 200));
  return { glance: mins(glance), full: Math.max(mins(text), 2) };
}

function sectionMarkup(s, p, i) {
  let inner = '';
  if (s.body) inner += `<div class="case-prose">${s.body.map((t) => `<p>${esc(t)}</p>`).join('')}</div>`;
  if (s.media) inner += `<div class="demo-grid">${s.media.map((m) => `<figure>${media(m, p, 4 / 3)}<figcaption>${esc(m.caption)}</figcaption></figure>`).join('')}</div>`;
  if (s.figure) inner += `<figure class="case-fig">${media(s.figure, p, 16 / 9)}<figcaption>${esc(s.figure.caption)}</figcaption></figure>`;
  if (s.gallery) inner += `<div class="gallery">${s.gallery.map((m) => `<figure>${media(m, p, 1)}<figcaption>${esc(m.caption)}</figcaption></figure>`).join('')}</div>`;
  if (s.facts) inner += `<dl class="facts">${s.facts.map((f) => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('')}</dl>`;
  return `<section class="case-section" id="${s.id}" aria-labelledby="h-${s.id}">
    <h2 id="h-${s.id}"><small>${String(i + 1).padStart(2, '0')}</small>${esc(s.title)}</h2>${inner}</section>`;
}

export function renderCase(slug) {
  const p = projectBySlug(slug);
  const main = document.querySelector('[data-render="case"]');
  if (!p || !main) return null;
  const idx = PROJECTS.indexOf(p);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const rt = readingTime(p);
  const m = p.meta;

  main.innerHTML = `
  <aside class="case-rail" aria-label="Project information">
    <p class="case-kicker">${esc(p.title)}</p>
    <h1 class="case-title">${esc(p.tagline)}</h1>
    <dl class="case-meta">
      <div class="case-meta-row">
        <div><dt>Context</dt><dd>${esc(m.context)}</dd></div>
        <div><dt>Year</dt><dd>${esc(m.year || '—')}</dd></div>
        <div><dt>Discipline</dt><dd>${esc(m.discipline)}</dd></div>
      </div>
      <div class="case-meta-row">
        <div><dt>Areas</dt><dd>${m.areas.map((a) => `<span>${esc(a)}</span>`).join('')}</dd></div>
        <div style="grid-column: span 2"><dt>Role</dt><dd>${m.role.map((a) => `<span>${esc(a)}</span>`).join('')}</dd></div>
      </div>
    </dl>
    <div class="case-toc">
      <p class="case-toc-title">On this page</p>
      ${p.sections.map((s, i) => `
      <div class="case-acc-item" data-for="${s.id}">
        <button class="case-acc" type="button" aria-expanded="${i === 0}" aria-controls="acc-${s.id}" data-section="${s.id}">
          <span>${esc(s.title)}</span><span class="pm" aria-hidden="true"></span>
        </button>
        <div class="case-acc-panel" id="acc-${s.id}" role="region" aria-label="${esc(s.title)}"><div>
          <p>${esc(s.summary)}</p><a href="#${s.id}" data-section="${s.id}" data-jump>Read section ↓</a>
        </div></div>
      </div>`).join('')}
    </div>
    <figure class="xv case-xv" aria-label="Exploded view">
      <figcaption><span class="xv-cap">Assembled</span><span class="xv-tag">Illustrative model</span></figcaption>
    </figure>
    <dl class="case-credits">
      ${p.credits.map((c) => `<div class="case-credit"><dt>${esc(c.k)}</dt><dd>${c.v.map((v) => `<span>${esc(v)}</span>`).join('')}</dd></div>`).join('')}
    </dl>
  </aside>

  <article class="case-body">
    <figure class="case-hero">
      ${media(p.hero, p, 16 / 9)}
      <figcaption>${esc(p.hero.caption)}</figcaption>
    </figure>
    <p class="case-readtime"><span><b>${rt.glance} min</b> at a glance</span><span>·</span><span><b>${rt.full} min</b> full read</span><span>·</span><span>${esc(p.kind)}</span></p>
    ${p.sections.map((s, i) => sectionMarkup(s, p, i)).join('')}
    <aside class="case-next" aria-label="Next project">
      <p class="case-next-label">Next project</p>
      <a href="${next.slug}.html">
        <div><p class="case-next-name">${esc(next.title)}</p><p class="case-next-desc">${esc(next.tagline)}</p></div>
        <div class="media-card brackets"><img src="${next.cover?.src || projectArt(next, 'exploded', { aspect: 1.6 })}" alt="${esc(next.title)}" loading="lazy" decoding="async"></div>
      </a>
    </aside>
  </article>`;

  document.title = `${p.title} — Hillary Ampong`;
  return { project: p, next };
}

export function initCase(project) {
  const items = [...document.querySelectorAll('.case-acc-item')];
  const buttons = items.map((it) => it.querySelector('.case-acc'));
  const narrow = matchMedia('(max-width: 900px)');
  let current = null;

  const setOpen = (btn, open) => btn.setAttribute('aria-expanded', String(open));

  const jump = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - window.innerHeight * SPY_LINE + 40, behavior: reduce ? 'auto' : 'smooth' });
  };

  buttons.forEach((btn) => btn.addEventListener('click', () => {
    const id = btn.dataset.section;
    const open = btn.getAttribute('aria-expanded') !== 'true';
    setOpen(btn, open);
    if (open && id !== current) jump(id);
  }));
  document.querySelectorAll('[data-jump]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); jump(a.dataset.section); }));

  // scroll spy: the current section's accordion opens, the others close
  const ids = items.map((it) => it.dataset.for);
  const spy = () => {
    const line = innerHeight * SPY_LINE;
    let best = ids[0], bestTop = -Infinity;
    for (const id of ids) {
      const t = document.getElementById(id).getBoundingClientRect().top;
      if (t <= line && t > bestTop) { best = id; bestTop = t; }
    }
    if (best === current) return;
    current = best;
    items.forEach((it, i) => {
      const on = it.dataset.for === best;
      it.classList.toggle('current', on);
      if (!narrow.matches) setOpen(buttons[i], on);
    });
  };
  let ticking = false;
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; spy(); }); } }, { passive: true });
  spy();

  // exploded view
  const fig = document.querySelector('.case-xv');
  const model = MODELS[project.slug];
  if (fig && model) buildExploded(fig, model);

  // sticky-bottom rail: pin at 112px if it fits, otherwise where its bottom clears the dock
  const rail = document.querySelector('.case-rail');
  const dock = document.querySelector('[data-dock]');
  const fitRail = () => {
    const dockH = dock && !narrow.matches ? dock.getBoundingClientRect().height : 0;
    const top = Math.min(112, innerHeight - rail.offsetHeight - dockH - 12);
    rail.style.setProperty('--rail-top', `${Math.round(top)}px`);
  };
  addEventListener('resize', fitRail);
  new ResizeObserver(fitRail).observe(rail);
  fitRail();

  initLightbox();
}

function initLightbox() {
  const box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Image viewer');
  box.innerHTML = '<img alt=""><p></p>';
  document.body.appendChild(box);
  const img = box.querySelector('img'), cap = box.querySelector('p');
  let opener = null;
  const close = () => { box.classList.remove('open'); opener?.focus?.(); };
  document.addEventListener('click', (e) => {
    const z = e.target.closest('img.zoomable');
    if (z) {
      opener = z;
      img.src = z.currentSrc || z.src; img.alt = z.alt; cap.textContent = z.dataset.cap || '';
      box.classList.add('open'); box.tabIndex = -1; box.focus();
    } else if (e.target.closest('.lightbox')) close();
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && box.classList.contains('open')) close(); });
}
