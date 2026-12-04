/**
 * rows.js — hover rows with a floating image preview.
 *
 * The rows themselves are lucaslima.design's ".st-row" (ink fill wipes up,
 * title nudges right) and, on the About page, his compact ".simple-row". New here: hovering a row reveals its image on the
 * right-hand side. One shared preview element follows the pointer with a
 * spring, tilts slightly with horizontal speed, and crossfades between rows
 * instead of blinking out when you move from one row to the next.
 */

export function initRowPreview() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const rows = [...document.querySelectorAll('.st-row[data-img], .simple-row[data-img]')];
  if (!rows.length) return;

  const el = document.createElement('div');
  el.className = 'row-preview';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<div class="rp-frame"><img alt="" decoding="async"><img alt="" decoding="async"><span class="rp-cap"></span></div>';
  document.body.appendChild(el);
  const imgs = [...el.querySelectorAll('img')];
  const cap = el.querySelector('.rp-cap');
  let front = 0, current = null, raf = 0, hideTimer = 0;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // spring state
  const pos = { x: 0, y: 0 }, target = { x: 0, y: 0 };
  let vx = 0, lastX = 0, rot = 0;

  const size = () => ({ w: el.offsetWidth, h: el.offsetHeight });

  const place = (row, px, py) => {
    const r = row.getBoundingClientRect();
    const { w, h } = size();
    // right-hand side of the row: just inside the date column on full-width
    // rows, or beside the column for narrow lists (About) when there's room
    const outside = row.closest('[data-preview="outside"]') && r.right + 48 + w <= innerWidth - 24;
    const anchor = outside ? r.right + 48 : Math.min(r.right - w - 48, innerWidth - w - 24);
    target.x = (outside ? anchor : Math.max(r.left + r.width * 0.5, anchor)) + (px - (r.left + r.width / 2)) * 0.05;
    // stay attached to the row, leaning a little toward the pointer
    const cy = r.top + r.height / 2;
    target.y = Math.min(Math.max(cy - h / 2 + (py - cy) * 0.35, 12), innerHeight - h - 12);
  };

  const tick = () => {
    raf = 0;
    const k = reduce ? 1 : 0.16;
    pos.x += (target.x - pos.x) * k;
    pos.y += (target.y - pos.y) * k;
    vx = pos.x - lastX; lastX = pos.x;
    rot += (Math.max(-6, Math.min(6, vx * 0.35)) - rot) * 0.12;
    el.style.setProperty('--x', `${pos.x.toFixed(1)}px`);
    el.style.setProperty('--y', `${pos.y.toFixed(1)}px`);
    el.style.setProperty('--r', `${reduce ? 0 : rot.toFixed(2)}deg`);
    if (Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) + Math.abs(rot) > 0.2) raf = requestAnimationFrame(tick);
  };
  const kick = () => { raf ||= requestAnimationFrame(tick); };

  const show = (row, px, py) => {
    clearTimeout(hideTimer);
    if (current !== row) {
      const src = row.dataset.img;
      const next = imgs[1 - front];
      next.src = src;
      imgs[front].classList.remove('show');
      next.classList.add('show');
      front = 1 - front;
      cap.textContent = row.dataset.cap || '';
      const wasHidden = !el.classList.contains('on');
      current = row;
      place(row, px, py);
      if (wasHidden) { pos.x = target.x; pos.y = target.y + 30; lastX = pos.x; }
    }
    el.classList.add('on');
    kick();
  };
  const hide = () => {
    hideTimer = setTimeout(() => { el.classList.remove('on'); current = null; }, 60);
  };

  rows.forEach((row) => {
    row.addEventListener('pointerenter', (e) => show(row, e.clientX, e.clientY));
    row.addEventListener('pointermove', (e) => { place(row, e.clientX, e.clientY); kick(); }, { passive: true });
    row.addEventListener('pointerleave', hide);
    row.addEventListener('focus', () => { const r = row.getBoundingClientRect(); show(row, r.left + r.width * 0.6, r.top + r.height / 2); });
    row.addEventListener('blur', hide);
  });
  addEventListener('scroll', () => { if (current) { el.classList.remove('on'); current = null; } }, { passive: true });

  // warm the cache so the first hover is instant
  rows.forEach((row) => { const i = new Image(); i.src = row.dataset.img; });
}
