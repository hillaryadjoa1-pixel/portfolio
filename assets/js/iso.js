/**
 * iso.js — a tiny isometric SVG renderer.
 *
 * Draws boxes, open trays, cylinders (along x, y or z), cones, fins and spheres in a 30°
 * isometric projection, with simple three-tone shading. It powers both the
 * exploded views on case pages and the generated cover artwork, so every
 * illustration on the site shares one visual language.
 *
 * Coordinates: x runs right-and-down, y runs left-and-down, z is up.
 * A Pen collects SVG markup plus the 2D bounds of everything drawn.
 */

const C = Math.cos(Math.PI / 6);
const S = 0.5;

/** Project a 3D point to 2D screen space. */
export const P = (x, y, z) => [(x - y) * C, (x + y) * S - z];

const r2 = (n) => Math.round(n * 100) / 100;
const pts = (a) => a.map((p) => `${r2(p[0])},${r2(p[1])}`).join(' ');

/** Mix a hex colour toward white (k > 0) or black (k < 0). */
export function shade(hex, k) {
  const n = hex.replace('#', '');
  const full = n.length === 3 ? n.split('').map((c) => c + c).join('') : n;
  const v = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
  const t = k > 0 ? 255 : 0;
  const a = Math.abs(k);
  return '#' + v.map((c) => Math.round(c + (t - c) * a).toString(16).padStart(2, '0')).join('');
}

let uid = 0;
const nextId = (p) => `${p}${(uid++).toString(36)}`;

export class Pen {
  constructor() {
    this.out = [];
    this.defs = [];
    this.b = [Infinity, Infinity, -Infinity, -Infinity];
  }
  grow(points) {
    for (const [x, y] of points) {
      if (x < this.b[0]) this.b[0] = x;
      if (y < this.b[1]) this.b[1] = y;
      if (x > this.b[2]) this.b[2] = x;
      if (y > this.b[3]) this.b[3] = y;
    }
  }
  poly(points, fill, extra = '') {
    this.grow(points);
    this.out.push(`<polygon points="${pts(points)}" fill="${fill}" ${extra}/>`);
  }
  raw(svg, points = []) {
    this.grow(points);
    this.out.push(svg);
  }
  get bounds() {
    const [x0, y0, x1, y1] = this.b;
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }
  markup() {
    return (this.defs.length ? `<defs>${this.defs.join('')}</defs>` : '') + this.out.join('');
  }
}

const edge = (c) => `stroke="${shade(c, -0.32)}" stroke-width="0.6" stroke-linejoin="round"`;
const op = (o) => (o != null && o < 1 ? `fill-opacity="${o}"` : '');

/** Solid box centred on (x, y), sitting on z. */
export function box(pen, { x = 0, y = 0, z = 0, w, d, h, c, o, top }) {
  const x0 = x - w / 2, y0 = y - d / 2, x1 = x + w / 2, y1 = y + d / 2, zt = z + h;
  const e = edge(c) + ' ' + op(o);
  pen.poly([P(x0, y1, zt), P(x1, y1, zt), P(x1, y1, z), P(x0, y1, z)], c, e);                 // front-left (+y)
  pen.poly([P(x1, y0, zt), P(x1, y1, zt), P(x1, y1, z), P(x1, y0, z)], shade(c, -0.2), e);    // front-right (+x)
  pen.poly([P(x0, y0, zt), P(x1, y0, zt), P(x1, y1, zt), P(x0, y1, zt)], top || shade(c, 0.2), e); // top
}

/** Open-topped box (an enclosure base): outer walls, rim, and a shaded cavity. */
export function tray(pen, { x = 0, y = 0, z = 0, w, d, h, c, t = 5 }) {
  const x0 = x - w / 2, y0 = y - d / 2, x1 = x + w / 2, y1 = y + d / 2, zt = z + h, zf = z + t;
  const e = edge(c);
  pen.poly([P(x0, y1, zt), P(x1, y1, zt), P(x1, y1, z), P(x0, y1, z)], c, e);
  pen.poly([P(x1, y0, zt), P(x1, y1, zt), P(x1, y1, z), P(x1, y0, z)], shade(c, -0.2), e);
  pen.poly([P(x0, y0, zt), P(x1, y0, zt), P(x1, y1, zt), P(x0, y1, zt)], shade(c, 0.2), e);
  const ix0 = x0 + t, iy0 = y0 + t, ix1 = x1 - t, iy1 = y1 - t;
  const hole = [P(ix0, iy0, zt), P(ix1, iy0, zt), P(ix1, iy1, zt), P(ix0, iy1, zt)];
  const id = nextId('cl');
  pen.defs.push(`<clipPath id="${id}"><polygon points="${pts(hole)}"/></clipPath>`);
  pen.raw(
    `<g clip-path="url(#${id})">` +
      `<polygon points="${pts([P(ix0, iy0, zf), P(ix1, iy0, zf), P(ix1, iy1, zf), P(ix0, iy1, zf)])}" fill="${shade(c, -0.38)}"/>` +
      `<polygon points="${pts([P(ix0, iy0, zt), P(ix0, iy1, zt), P(ix0, iy1, zf), P(ix0, iy0, zf)])}" fill="${shade(c, -0.12)}"/>` +
      `<polygon points="${pts([P(ix0, iy0, zt), P(ix1, iy0, zt), P(ix1, iy0, zf), P(ix0, iy0, zf)])}" fill="${shade(c, -0.26)}"/>` +
    `</g>`
  );
}

function ring(cx, cy, cz, r, axis, n = 44) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, u = Math.cos(a) * r, v = Math.sin(a) * r;
    if (axis === 'z') out.push(P(cx + u, cy + v, cz));
    else if (axis === 'x') out.push(P(cx, cy + u, cz + v));
    else out.push(P(cx + u, cy, cz + v));
  }
  return out;
}

function hull(points) {
  const p = points.map((q) => [q[0], q[1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const q of p) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}

/**
 * Cylinder. For axis 'z', (x, y, z) is the centre of the bottom face; for
 * 'x' / 'y' it is the centre of the face at the low end of that axis.
 * hole: radius of a through-hole shown on the visible cap.
 */
export function cyl(pen, { x = 0, y = 0, z = 0, r, h, c, axis = 'z', hole, o }) {
  const e = edge(c) + ' ' + op(o);
  const end = axis === 'z' ? [x, y, z + h] : axis === 'x' ? [x + h, y, z] : [x, y + h, z];
  const a = ring(x, y, z, r, axis), b = ring(end[0], end[1], end[2], r, axis);
  const side = hull(a.concat(b));
  const gid = nextId('g');
  const [sx0] = P(x - r * 1.4, y + r * 1.4, z), [sx1] = P(x + r * 1.4, y - r * 1.4, z);
  if (axis === 'z') {
    pen.defs.push(
      `<linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="${r2(sx0)}" x2="${r2(sx1)}" y1="0" y2="0">` +
      `<stop offset="0" stop-color="${shade(c, -0.05)}"/><stop offset="0.55" stop-color="${shade(c, 0.08)}"/><stop offset="1" stop-color="${shade(c, -0.3)}"/></linearGradient>`
    );
    pen.poly(side, `url(#${gid})`, e);
  } else {
    pen.poly(side, shade(c, axis === 'x' ? -0.18 : -0.02), e);
  }
  pen.poly(b, axis === 'z' ? shade(c, 0.2) : axis === 'x' ? shade(c, 0.02) : shade(c, 0.12), e);
  if (hole) pen.poly(ring(end[0], end[1], end[2], hole, axis), shade(c, -0.45), edge(c));
}

/** Vertical frustum / cone: bottom radius r, top radius r2 (0 for a point), sitting on z. */
export function cone(pen, { x = 0, y = 0, z = 0, r, r2: top = 0, h, c, o }) {
  const e = edge(c) + ' ' + op(o);
  const a = ring(x, y, z, r, 'z');
  const b = top > 0 ? ring(x, y, z + h, top, 'z') : [P(x, y, z + h)];
  const gid = nextId('g');
  const [sx0] = P(x - r * 1.4, y + r * 1.4, z), [sx1] = P(x + r * 1.4, y - r * 1.4, z);
  pen.defs.push(
    `<linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="${r2(sx0)}" x2="${r2(sx1)}" y1="0" y2="0">` +
    `<stop offset="0" stop-color="${shade(c, -0.05)}"/><stop offset="0.55" stop-color="${shade(c, 0.12)}"/><stop offset="1" stop-color="${shade(c, -0.3)}"/></linearGradient>`
  );
  pen.poly(hull(a.concat(b)), `url(#${gid})`, e);
  if (top > 0) pen.poly(b, shade(c, 0.2), e);
}

/**
 * A fin in the radial plane at `angle` degrees around a vertical body axis
 * through (x, y): root along radius r from z to z + root, tip at radius r + span
 * from z + sweep to z + sweep + tip.
 */
export function fin(pen, { x = 0, y = 0, z = 0, r, span, root, tip, sweep = 0, angle, c }) {
  const t = (angle * Math.PI) / 180, ux = Math.cos(t), uy = Math.sin(t);
  const at = (rad, zz) => P(x + ux * rad, y + uy * rad, zz);
  // faces turned toward the viewer (+x, +y) read lighter
  const facing = Math.abs(ux - uy) / Math.SQRT2;
  pen.poly([at(r, z), at(r, z + root), at(r + span, z + sweep + tip), at(r + span, z + sweep)], shade(c, 0.12 - 0.3 * (1 - facing)), edge(c));
}

/** Shaded sphere centred at (x, y, z). */
export function sphere(pen, { x = 0, y = 0, z = 0, r, c, o }) {
  const [cx, cy] = P(x, y, z);
  const id = nextId('s');
  pen.defs.push(
    `<radialGradient id="${id}" cx="0.36" cy="0.32" r="0.75"><stop offset="0" stop-color="${shade(c, 0.45)}"/>` +
    `<stop offset="0.6" stop-color="${c}"/><stop offset="1" stop-color="${shade(c, -0.35)}"/></radialGradient>`
  );
  pen.raw(`<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r}" fill="url(#${id})" ${op(o)}/>`, [[cx - r, cy - r], [cx + r, cy + r]]);
}

/** Flat text drawn on the top plane of a slab (isometric skew). */
export function topText(pen, { x = 0, y = 0, z, text, c = '#fff', size = 9, weight = 500 }) {
  const [cx, cy] = P(x, y, z);
  pen.raw(
    `<text transform="translate(${r2(cx)} ${r2(cy)}) matrix(0.866 0.5 -0.866 0.5 0 0)" fill="${c}" font-size="${size}" ` +
    `font-weight="${weight}" font-family="ui-monospace, Menlo, monospace" text-anchor="middle" dominant-baseline="middle" letter-spacing="0.5">${text}</text>`
  );
}

/** Leader-line label: a dot on the part, a line out to the side, and text. */
export function label(pen, { x = 0, y = 0, z = 0, text, side = 'r', reach = 70 }) {
  const [px, py] = P(x, y, z);
  const tx = side === 'r' ? px + reach : px - reach;
  const anchor = side === 'r' ? 'start' : 'end';
  pen.raw(
    `<g class="xv-lbl"><line x1="${r2(px)}" y1="${r2(py)}" x2="${r2(tx)}" y2="${r2(py)}"/>` +
    `<circle cx="${r2(px)}" cy="${r2(py)}" r="2"/>` +
    `<text x="${r2(tx + (side === 'r' ? 4 : -4))}" y="${r2(py + 3.2)}" text-anchor="${anchor}">${text}</text></g>`,
    [[tx + (side === 'r' ? 110 : -110), py - 8], [tx, py + 8]]
  );
}

const PRIMS = { box, tray, cyl, cone, fin, sphere, topText, label };

/** Draw a list of shape specs ({ k: 'box', ...opts }) with an optional z lift. */
export function drawShapes(pen, shapes, dz = 0) {
  for (const s of shapes) {
    const { k, ...opts } = s;
    if (typeof opts.z === 'number') opts.z += dz;
    else opts.z = dz;
    PRIMS[k](pen, opts);
  }
}
