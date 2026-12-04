/**
 * art.js — generated artwork.
 *
 * Until real photos are added, every image slot on the site (work-card covers,
 * case-study media, row previews) is drawn here from the same isometric models
 * used by the exploded views. Each piece is a self-contained SVG data URL:
 * dark tinted ground, faint drafting grid, corner brackets (after Amos
 * Cimpean's Marble Imaging frames), mono labels, and the model.
 *
 * Any slot can be overridden with a real image path in content.js.
 */
import { Pen, drawShapes, box, cyl, sphere } from './iso.js';
import { MODELS } from './models.js';

const W = 1200, H = 900;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const toURL = (svg) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);

/** Model → drawing, in one of three looks: 'assembled', 'exploded', or a section state id. */
function drawModel(pen, slug, look = 'exploded') {
  const m = MODELS[slug];
  if (!m) return;
  const noLabels = (s) => s.k !== 'label';
  if (look === 'assembled') {
    for (const name of m.assembled) drawShapes(pen, m.parts.find((p) => p.name === name).shapes.filter(noLabels), 0);
    return;
  }
  const state = look === 'exploded' ? null : m.states[look];
  const focus = state && state.mode !== 'assembled';
  const lit = new Set([...(state?.primary || []), ...(state?.secondary || [])]);
  for (const p of m.parts) {
    const on = !focus || lit.has(p.name);
    const ghost = focus && (state.ghost || []).includes(p.name);
    const start = pen.out.length;
    drawShapes(pen, p.shapes.filter(noLabels), p.ez);
    if (!on) {
      const inner = pen.out.splice(start).join('');
      pen.out.push(`<g filter="url(#mono)" opacity="${ghost ? 0.16 : 0.34}">${inner}</g>`);
    }
  }
}

/** Small isometric scenes for rows that are not projects (experience, roles…). */
export const GLYPHS = {
  workshop(pen) {
    box(pen, { w: 190, d: 96, h: 5, c: '#4b5058' });
    for (const x of [-40, 40]) cyl(pen, { axis: 'y', x, y: -36, z: 19, r: 14, h: 9, c: '#222428' });
    box(pen, { z: 16, w: 128, d: 62, h: 24, c: '#c9473a' });
    box(pen, { x: -8, z: 40, w: 64, d: 56, h: 20, c: '#e4e1d9' });
    box(pen, { x: -8, z: 60, w: 56, d: 48, h: 1, c: '#2b3440' });
    for (const x of [-40, 40]) cyl(pen, { axis: 'y', x, y: 27, z: 19, r: 14, h: 9, c: '#222428' });
    box(pen, { x: 78, y: 0, z: 5, w: 6, d: 6, h: 70, c: '#d9a640' });
  },
  tower(pen) {
    box(pen, { w: 80, d: 80, h: 10, c: '#6b7179' });
    cyl(pen, { z: 10, r: 15, h: 112, c: '#e8e5de' });
    cyl(pen, { z: 122, r: 31, h: 8, c: '#cfcac0' });
    cyl(pen, { z: 130, r: 29, h: 20, c: '#2f4f6b' });
    cyl(pen, { z: 150, r: 33, h: 5, c: '#e8e5de' });
    cyl(pen, { z: 155, r: 1.6, h: 30, c: '#9aa0a6' });
    sphere(pen, { z: 188, r: 4, c: '#ff5a3c' });
  },
  books(pen, cols = ['#d9653b', '#4f8fd6', '#e0a458', '#5fb39a']) {
    cols.forEach((c, i) => box(pen, { x: (i % 2 ? 8 : -6), y: (i % 2 ? -6 : 4), z: i * 15, w: 120, d: 82, h: 14, c, top: '#f3efe6' }));
  },
  firstaid(pen) {
    box(pen, { w: 120, d: 84, h: 56, c: '#ece9e2' });
    box(pen, { z: 56, w: 56, d: 16, h: 1.2, c: '#d33f2f' });
    box(pen, { z: 56, w: 16, d: 56, h: 1.2, c: '#d33f2f' });
    box(pen, { x: -2, y: -10, z: 56, w: 70, d: 10, h: 10, c: '#3a3d42' });
  },
  buddies(pen) {
    cyl(pen, { r: 70, h: 5, c: '#3b4048' });
    cyl(pen, { x: -24, y: -14, z: 5, r: 15, h: 44, c: '#4f8fd6' });
    sphere(pen, { x: -24, y: -14, z: 64, r: 13, c: '#4f8fd6' });
    cyl(pen, { x: 22, y: 16, z: 5, r: 15, h: 52, c: '#d9653b' });
    sphere(pen, { x: 22, y: 16, z: 72, r: 13, c: '#d9653b' });
  },
  chatchop(pen) {
    cyl(pen, { x: -30, y: -20, r: 26, h: 4, c: '#2b2d31' });
    cyl(pen, { x: -30, y: -20, z: 4, r: 2.2, h: 84, c: '#9aa0a6' });
    sphere(pen, { x: -30, y: -20, z: 100, r: 14, c: '#3a3d42' });
    cyl(pen, { x: 46, y: 24, r: 34, h: 18, c: '#f0b48f', hole: 29 });
    sphere(pen, { x: 46, y: 24, z: 20, r: 9, c: '#e0a458' });
    sphere(pen, { x: 34, y: 34, z: 19, r: 8, c: '#d9653b' });
  },
  campus(pen) {
    box(pen, { w: 210, d: 120, h: 5, c: '#4b5058' });
    box(pen, { x: -40, y: -18, z: 5, w: 90, d: 60, h: 56, c: '#b5523a' });
    box(pen, { x: 48, y: 10, z: 5, w: 96, d: 52, h: 36, c: '#c46a4f' });
    box(pen, { x: -40, y: -18, z: 61, w: 96, d: 66, h: 4, c: '#e8e5de' });
    box(pen, { x: 48, y: 10, z: 41, w: 102, d: 58, h: 4, c: '#e8e5de' });
  },
  school(pen) {
    GLYPHS.books(pen, ['#5fb39a', '#e8e5de', '#4f8fd6']);
    box(pen, { z: 45, w: 70, d: 70, h: 4, c: '#1d1f23' });
    cyl(pen, { z: 32, r: 18, h: 13, c: '#1d1f23' });
    sphere(pen, { x: 30, y: 30, z: 40, r: 4, c: '#e0a458' });
  },
};

/**
 * Compose a frame around a drawing.
 *   draw(pen)  draws the subject; it is scaled to fit the frame
 *   tint       [top, bottom] background colours
 *   tag / foot mono labels (top-left / bottom-left)
 */
export function frame({ draw, tint = ['#1b1f26', '#0c0d10'], tag = '', foot = '', fit = 0.74, w = W, h = H, brackets = true }) {
  const pen = new Pen();
  draw(pen);
  const b = pen.bounds;
  const s = Math.min((w * fit) / b.w, (h * fit) / b.h);
  const tx = w / 2 - (b.x + b.w / 2) * s, ty = h / 2 - (b.y + b.h / 2) * s + h * 0.02;
  const grid = [];
  for (let x = 60; x < w; x += 60) grid.push(`M${x} 0V${h}`);
  for (let y = 60; y < h; y += 60) grid.push(`M0 ${y}H${w}`);
  const br = (x, y, dx, dy) => `M${x} ${y + dy * 26}V${y}H${x + dx * 26}`;
  const mono = 'ui-monospace, SFMono-Regular, Menlo, monospace';
  return toURL(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${tint[0]}"/><stop offset="1" stop-color="${tint[1]}"/></linearGradient>` +
    `<radialGradient id="glow" cx="0.5" cy="0.55" r="0.55"><stop offset="0" stop-color="#ffffff" stop-opacity="0.09"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>` +
    `<filter id="mono"><feColorMatrix type="saturate" values="0"/></filter>` +
    `<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter>${pen.defs.join('')}</defs>` +
    `<rect width="${w}" height="${h}" fill="url(#bg)"/><rect width="${w}" height="${h}" fill="url(#glow)"/>` +
    `<path d="${grid.join('')}" stroke="#ffffff" stroke-opacity="0.045" stroke-width="1"/>` +
    `<ellipse cx="${w / 2}" cy="${h * 0.8}" rx="${w * 0.26}" ry="${h * 0.04}" fill="#000" opacity="0.35" filter="url(#soft)"/>` +
    `<g transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${s.toFixed(4)})">${pen.out.join('')}</g>` +
    (brackets ? `<path d="${br(36, 36, 1, 1)}${br(w - 36, 36, -1, 1)}${br(36, h - 36, 1, -1)}${br(w - 36, h - 36, -1, -1)}" fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="2"/>` : '') +
    (tag ? `<text x="62" y="74" fill="#fff" fill-opacity="0.62" font-family="${mono}" font-size="17" letter-spacing="1.6">${esc(tag.toUpperCase())}</text>` : '') +
    (foot ? `<text x="${w - 62}" y="74" text-anchor="end" fill="#fff" fill-opacity="0.38" font-family="${mono}" font-size="15" letter-spacing="1.4">${esc(foot.toUpperCase())}</text>` : '') +
    `</svg>`
  );
}

/** Artwork for a project, in a given look. */
export function projectArt(project, look = 'exploded', extra = {}) {
  const aspect = extra.aspect || 4 / 3;
  return frame({
    w: W, h: Math.round(W / aspect),
    draw: (pen) => drawModel(pen, project.slug, look),
    tint: project.tint,
    tag: extra.tag ?? `[ ${project.index} ]  ${project.title}`,
    foot: extra.foot ?? (look === 'assembled' ? 'Fig. assembled · illustrative' : 'Fig. exploded · illustrative'),
    fit: extra.fit ?? (look === 'assembled' ? 0.56 : 0.7),
    brackets: extra.brackets ?? true,
  });
}

/** Artwork for a non-project row (experience, leadership, education). */
export function glyphArt(item) {
  return frame({
    draw: (pen) => GLYPHS[item.glyph](pen),
    tint: item.tint || ['#1b1f26', '#0c0d10'],
    tag: item.tag || item.title,
    foot: item.when || '',
    fit: 0.6,
  });
}

/** Content paths are written from the site root; pages in /work/ need "../" in front. */
const BASE = typeof document !== 'undefined' && document.body?.dataset.page === 'case' ? '../' : '';
export const asset = (src) => (/^(?:[a-z]+:|\/|\.\.\/)/i.test(src) ? src : BASE + src);

/** Resolve an image source: a real path wins, otherwise draw one at the slot's aspect ratio. */
export function imageFor(spec, project, aspect) {
  if (spec && spec.src) return asset(spec.src);
  return projectArt(project, (spec && spec.art) || 'exploded', { ...spec, aspect });
}
