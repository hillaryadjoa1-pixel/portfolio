/**
 * dots.js — the interactive dot-grid background from lucaslima.design.
 * A 50px grid of 1px dots that scrolls with the page; dots near the pointer
 * are pushed away, and pressing pulls them in (eased). Fine pointers only.
 * Constants are the originals.
 */
const W = 50, PUSH_R = W * 6, PUSH = W * 0.25, PULL_R = PUSH_R * 1.25, PULL = W * 0.32;
const smooth = (e) => e * e * (3 - 2 * e);
const outPow = (e, p) => 1 - (1 - e) ** p;

export function initDots() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'st-dots';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let pointer = null, raf = 0;
  const pull = { x: 0, y: 0, from: 0, to: 0, start: 0, ms: 1, power: 2 };
  const level = (t) => {
    const k = reduce.matches ? 1 : Math.min(1, (t - pull.start) / pull.ms);
    return pull.from + (pull.to - pull.from) * outPow(k, pull.power);
  };

  const frame = (now) => {
    raf = 0;
    const w = canvas.clientWidth, h = canvas.clientHeight, d = level(now);
    ctx.clearRect(0, 0, w, h);
    ctx.beginPath();
    for (let x = 0; x <= w + W; x += W) {
      for (let y = -(scrollY % W); y <= h + W; y += W) {
        let px = x, py = y;
        if (pointer) {
          const dx = x - pointer.x, dy = y - pointer.y, dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < PUSH_R) { const k = smooth(1 - dist / PUSH_R) * PUSH; px += (dx / dist) * k; py += (dy / dist) * k; }
        }
        if (d > 0) {
          const dx = x - pull.x, dy = y - pull.y, dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < PULL_R) { const k = smooth(1 - dist / PULL_R) * PULL * d; px -= (dx / dist) * k; py -= (dy / dist) * k; }
        }
        ctx.moveTo(px + 1, py);
        ctx.arc(px, py, 1, 0, Math.PI * 2);
      }
    }
    ctx.fill();
    if (!reduce.matches && now - pull.start < pull.ms) raf = requestAnimationFrame(frame);
  };
  const draw = () => { raf ||= requestAnimationFrame(frame); };
  const color = () => { ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--dot').trim() || 'rgb(50 50 50 / .35)'; draw(); };
  const size = () => {
    const r = devicePixelRatio || 1;
    canvas.width = Math.round(canvas.clientWidth * r);
    canvas.height = Math.round(canvas.clientHeight * r);
    ctx.setTransform(r, 0, 0, r, 0, 0);
    color();
  };
  const ease = (to, ms, power) => { const now = performance.now(); Object.assign(pull, { from: level(now), to, start: now, ms, power }); draw(); };

  size();
  canvas.dataset.on = '';
  addEventListener('resize', size);
  addEventListener('scroll', draw, { passive: true });
  addEventListener('themechange', () => requestAnimationFrame(color));
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { pointer = { x: e.clientX, y: e.clientY }; draw(); } }, { passive: true });
  addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') { Object.assign(pull, { x: e.clientX, y: e.clientY }); ease(1, 250, 2); } }, { passive: true });
  addEventListener('pointerup', () => ease(0, 600, 3));
  document.documentElement.addEventListener('pointerleave', () => { pointer = null; draw(); });
}
