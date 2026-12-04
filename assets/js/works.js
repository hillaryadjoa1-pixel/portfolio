/**
 * works.js — slsh.studio's project-row hover.
 *
 * A card only opens once the pointer has settled on it: it must stay on the
 * card for the "intent" window (160ms, the original default) without racing
 * across it, then a short "dwell" (60ms) later data-open flips to 1 and the
 * CSS in works.css does the rest. Only one card is open at a time, nothing
 * opens mid-scroll, and keyboard focus opens a card immediately.
 *
 * Before opening, each title word's open-state position is measured from an
 * invisible copy (.nm) wrapped to the narrower left column, and stored as
 * --dx / --dy so the words fly there individually — the original's p() routine.
 */

const INTENT = 160, DWELL = 60, MAX_SPEED = 0.9; // px per ms
let openCard = null, lastScroll = 0;

function measure(card) {
  const n = card.querySelector('.n:not(.nm)'), m = card.querySelector('.nm');
  if (!n || !m) return;
  const a = n.querySelectorAll('.w'), b = m.querySelectorAll('.w');
  if (a.length !== b.length) return;
  const nh = n.offsetHeight, mh = m.offsetHeight;
  for (let i = 0; i < a.length; i++) {
    a[i].style.setProperty('--dx', `${b[i].offsetLeft - a[i].offsetLeft}px`);
    a[i].style.setProperty('--dy', `${(b[i].offsetTop - mh) - (a[i].offsetTop - nh)}px`);
  }
}

const open = (card) => {
  if (openCard && openCard !== card) close(openCard);
  measure(card);
  card.dataset.open = '1';
  card.style.zIndex = '2';
  openCard = card;
};
const close = (card) => {
  card.dataset.open = '0';
  card.style.zIndex = '';
  if (openCard === card) openCard = null;
};

export function initWorks() {
  const cards = [...document.querySelectorAll('.slshwr')];
  if (!cards.length) return;
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const stacked = matchMedia('(max-width: 999px)');
  const enabled = () => fine.matches && !stacked.matches;

  addEventListener('scroll', () => { lastScroll = performance.now(); }, { passive: true });

  cards.forEach((card) => {
    let timer = 0, last = null;
    const arm = () => {
      clearTimeout(timer);
      timer = setTimeout(function attempt() {
        if (!enabled()) return;
        if (performance.now() - lastScroll < 150) { timer = setTimeout(attempt, 120); return; }
        timer = setTimeout(() => open(card), DWELL);
      }, INTENT);
    };
    card.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      last = { x: e.clientX, y: e.clientY, t: performance.now() };
      arm();
    });
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || card.dataset.open === '1') return;
      const now = performance.now();
      if (last) {
        const speed = Math.hypot(e.clientX - last.x, e.clientY - last.y) / Math.max(1, now - last.t);
        if (speed > MAX_SPEED) arm();   // still travelling: restart the intent window
      }
      last = { x: e.clientX, y: e.clientY, t: now };
    }, { passive: true });
    card.addEventListener('pointerleave', () => { clearTimeout(timer); close(card); });
    card.addEventListener('focus', () => { if (card.matches(':focus-visible') && !stacked.matches) open(card); });
    card.addEventListener('blur', () => close(card));
  });

  // re-measure on resize/font load so an open card never jumps
  const remeasure = () => cards.forEach(measure);
  new ResizeObserver(remeasure).observe(cards[0]);
  document.fonts?.ready.then(remeasure).catch(() => {});
}
