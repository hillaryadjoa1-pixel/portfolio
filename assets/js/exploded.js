/**
 * exploded.js — section-aware exploded view.
 *
 * A straight port of ryan01989.github.io/spotifyWheel/media/exploded/exploded.js:
 * the parts that belong to the section being read light up, the rest dim and
 * step out of the way, and sections that want the whole device collapse the
 * parts together and dissolve to the assembled picture. Constants (GAP, LIFT,
 * the 35% spy line, the phone fallback) are the originals.
 *
 * Differences: layers are inline SVG generated from models.js (no PNGs or
 * manifest fetch), and the stage reports its aspect ratio to CSS.
 */
import { Pen, drawShapes } from './iso.js';

const GAP = 36;          // dimmed parts above/below the highlight step away by this (canvas px)
const LIFT_PX = 14;      // extra lift for the strongest-emphasis parts
const SPY_LINE = 0.35;   // a section is "current" once its top passes 35% of the viewport
const NARROW = '(max-width: 900px)';
const DEFAULT = { mode: 'assembled' };

const NS = 'http://www.w3.org/2000/svg';

/** Render one part at its exploded position; returns markup + screen bounds. */
function renderPart(part) {
  const pen = new Pen();
  drawShapes(pen, part.shapes, part.ez);
  return { markup: pen.markup(), bounds: pen.bounds };
}

function renderAssembled(model) {
  const pen = new Pen();
  for (const name of model.assembled) {
    const part = model.parts.find((p) => p.name === name);
    drawShapes(pen, part.shapes.filter((s) => s.k !== 'label'), 0);
  }
  return { markup: pen.markup(), bounds: pen.bounds };
}

export function buildExploded(fig, model, { onState } = {}) {
  const rendered = model.parts.map((p) => ({ part: p, ...renderPart(p) }));
  const asmR = renderAssembled(model);

  // the stage covers every layer at rest, stepped away, lifted, and collapsed
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const grow = (b, dy = 0) => {
    x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y + dy);
    x1 = Math.max(x1, b.x + b.w); y1 = Math.max(y1, b.y + b.h + dy);
  };
  rendered.forEach(({ bounds, part }) => { grow(bounds, -GAP - LIFT_PX); grow(bounds, GAP); grow(bounds, part.ez); });
  grow(asmR.bounds);
  const pad = 12; x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
  const SW = x1 - x0, SH = y1 - y0;
  const viewBox = `${x0} ${y0} ${SW} ${SH}`;

  const stage = document.createElement('div');
  stage.className = 'xv-stage';
  stage.style.aspectRatio = `${SW} / ${SH}`;
  fig.style.setProperty('--xv-ar', (SW / SH).toFixed(4));

  const svg = (cls, markup) => {
    const el = document.createElementNS(NS, 'svg');
    el.setAttribute('viewBox', viewBox);
    el.setAttribute('class', cls);
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = markup;
    return el;
  };

  const group = document.createElement('div');
  group.className = 'xv-parts';
  stage.appendChild(group);
  const parts = {};
  rendered.forEach(({ part, markup, bounds }) => {
    const el = svg('xv-layer', markup);
    el.dataset.part = part.name;
    group.appendChild(el);
    parts[part.name] = { el, ez: part.ez, cy: bounds.y + bounds.h / 2, y0: bounds.y, y1: bounds.y + bounds.h };
  });
  stage.appendChild(svg('xv-assembled', asmR.markup));

  fig.insertBefore(stage, fig.firstChild);
  fig.classList.add('xv-ready');
  const cap = fig.querySelector('figcaption .xv-cap');

  let scale = 1, current = null, leaveTimer = 0;

  function apply(state, force) {
    if (state === current && !force) return;
    const wasAssembled = fig.classList.contains('is-assembled');
    current = state;
    const assembled = state.mode === 'assembled';
    clearTimeout(leaveTimer);
    if (wasAssembled && !assembled) {
      fig.classList.add('xv-leaving');
      leaveTimer = setTimeout(() => fig.classList.remove('xv-leaving'), 1700);
    } else if (assembled) fig.classList.remove('xv-leaving');
    fig.classList.toggle('is-assembled', assembled);

    const prim = new Set(state.primary || []), sec = new Set(state.secondary || []);
    const lift = new Set(state.lift || []), ghost = new Set(state.ghost || []);
    let top = Infinity, bot = -Infinity;
    for (const [n, p] of Object.entries(parts)) if (prim.has(n) || sec.has(n)) { top = Math.min(top, p.y0); bot = Math.max(bot, p.y1); }

    for (const [name, p] of Object.entries(parts)) {
      let k = 0, dy = 0, role = 'dim';
      if (assembled) { k = 1; role = 'asm'; }
      else if (prim.has(name)) { role = 'primary'; if (lift.has(name)) dy = -LIFT_PX; }
      else if (sec.has(name)) role = 'secondary';
      else {
        if (ghost.has(name)) role = 'ghost';
        if (p.cy < top) dy = -GAP; else if (p.cy > bot) dy = GAP;
      }
      const ty = (p.ez * k + dy) * scale;
      p.el.style.transform = `translate(0px, ${ty.toFixed(2)}px)`;
      p.el.dataset.role = role;
      if (role === 'primary' && lift.has(name)) p.el.dataset.lift = ''; else delete p.el.dataset.lift;
    }
    if (cap) cap.textContent = state.caption || (assembled ? 'Assembled' : '');
    fig.setAttribute('aria-label', `Exploded view${state.caption ? ': ' + state.caption : ''}`);
    onState && onState(state);
  }

  const measure = () => { scale = stage.clientWidth / SW || 1; apply(current || DEFAULT, true); };

  // ---- which section is current ----
  const ids = Object.keys(model.states).filter((id) => document.getElementById(id));
  const narrow = window.matchMedia(NARROW);
  function spy() {
    if (narrow.matches) return apply(DEFAULT);
    const line = window.innerHeight * SPY_LINE;
    let best = null, bestTop = -Infinity;
    for (const id of ids) {
      const t = document.getElementById(id).getBoundingClientRect().top;
      if (t <= line && t > bestTop) { best = id; bestTop = t; }
    }
    apply(best ? model.states[best] : DEFAULT);
  }
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; spy(); }); }
  }, { passive: true });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-section]');
    const id = a && a.dataset.section;
    if (id && model.states[id] && !narrow.matches) apply(model.states[id]);   // respond immediately; scrolling confirms it
  });
  narrow.addEventListener('change', spy);
  new ResizeObserver(measure).observe(stage);
  scale = stage.clientWidth / SW || 1;
  spy();

  return { apply, spy, get state() { return current; } };
}
