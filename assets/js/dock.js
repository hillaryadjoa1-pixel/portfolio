/**
 * dock.js — the Dia "sunrise" dock and footer.
 *
 * Formulas are Dia's (diabrowser.com, chunk 5802):
 *   t      = min(clamp(scrollY / 200), clamp((end - scrollY) / 300))
 *            where `end` is the scroll position at which the boundary's
 *            bottom meets the viewport's bottom — so the arc is full at the
 *            top of the page, settles while you read, and rises again just
 *            before the footer.
 *   arc    = 1 - 0.2 * t        pill = 1 - 0.15 * t
 *   halo   opacity 0.7 → 0 over scrollY 0…180, parallax ±2% / ±20px with the mouse
 *   shadow opacity 0 → 1 over scrollY 24…180
 * The mouse parallax uses a spring (stiffness 100, damping 30) like Framer Motion's.
 */

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const map = (v, a, b, c, d) => c + (d - c) * clamp((v - a) / (b - a));

export function initDock() {
  const dock = document.querySelector('[data-dock]');
  if (!dock) return;
  const boundary = dock.closest('[data-sunrise-boundary]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let end = Infinity;

  const measure = () => { if (boundary) end = boundary.getBoundingClientRect().bottom + scrollY - innerHeight; update(); };

  function update() {
    const y = scrollY;
    const t = reduce ? 0 : Math.min(clamp(y / 200), clamp((end - y) / 300));
    dock.style.setProperty('--dock-t', t.toFixed(4));
    dock.style.setProperty('--dock-arc', (1 - 0.2 * t).toFixed(4));
    dock.style.setProperty('--dock-pill', (1 - 0.15 * t).toFixed(4));
    dock.style.setProperty('--halo-o', map(y, 0, 180, 0.7, 0).toFixed(3));
    dock.style.setProperty('--shadow-o', map(y, 24, 180, 0, 1).toFixed(3));
  }

  let ticking = false;
  addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; update(); }); }
  }, { passive: true });
  addEventListener('resize', measure);
  if (boundary) new ResizeObserver(measure).observe(boundary);
  measure();

  // halo parallax: spring toward the pointer
  if (reduce || !matchMedia('(hover: hover)').matches) return;
  const s = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
  let raf = 0, last = 0;
  const step = (now) => {
    const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    for (const [p, v, tgt] of [['x', 'vx', 'tx'], ['y', 'vy', 'ty']]) {
      const f = -100 * (s[p] - s[tgt]) - 30 * s[v];
      s[v] += f * dt; s[p] += s[v] * dt;
    }
    dock.style.setProperty('--hx', `${(s.x * 2).toFixed(3)}%`);
    dock.style.setProperty('--hy', `${(s.y * 20).toFixed(2)}px`);
    const moving = Math.abs(s.x - s.tx) + Math.abs(s.y - s.ty) + Math.abs(s.vx) + Math.abs(s.vy) > 0.001;
    raf = moving ? requestAnimationFrame(step) : 0;
    if (!raf) last = 0;
  };
  addEventListener('mousemove', (e) => {
    s.tx = (e.clientX / innerWidth) * 2 - 1;
    s.ty = (e.clientY / innerHeight) * 2 - 1;
    raf ||= requestAnimationFrame(step);
  }, { passive: true });
}

export function initFooter() {
  const footer = document.querySelector('.site-footer');
  if (!footer) return;
  // reveal once 25% is in view (Dia: useInView({ once: true, amount: 0.25 }))
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { footer.classList.add('in'); io.disconnect(); }
  }, { threshold: 0.25 });
  io.observe(footer);

  const mark = footer.querySelector('.footer-mark svg');
  if (!mark) return;
  // circumference from the radius: getTotalLength() throws while the mark is display:none (< 1000px)
  mark.querySelectorAll('.mark-draw').forEach((c) => c.style.setProperty('--len', (2 * Math.PI * c.r.baseVal.value).toFixed(1)));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  const ticks = mark.querySelector('.mark-ticks');
  const iris = mark.querySelector('.mark-iris');
  // the tick ring turns with scroll
  addEventListener('scroll', () => { ticks.style.setProperty('--spin', `${(scrollY * 0.08) % 360}deg`); }, { passive: true });
  // the inner rings lean toward the pointer
  addEventListener('pointermove', (e) => {
    const r = mark.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 400) * 5;
    iris.style.setProperty('--ix', `${((dx / d) * k).toFixed(2)}px`);
    iris.style.setProperty('--iy', `${((dy / d) * k).toFixed(2)}px`);
  }, { passive: true });
}
