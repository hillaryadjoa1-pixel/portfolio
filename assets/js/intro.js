/**
 * intro.js — the loading animation from lucaslima.design, generalised from
 * three words ("Senior Product Designer") to any number of words.
 *
 * Phases on .st-home[data-phase]: idle → go → run → done
 *  1. Fonts load (or 1.2s passes).
 *  2. First visit of the session: every headline word is scaled up to fill the
 *     screen width and stacked one per line in the middle of the viewport.
 *  3. Words rise out of their masks one after another (900ms, 90ms apart).
 *  4. Each word scales back down and slides into its place in the headline
 *     (1000ms from 920ms), then the lines drop into the single row (950ms from 1200ms).
 * Later visits in the same session just do the mask rise. Reduced motion skips it.
 */

const EASE_OUT = 'cubic-bezier(.19, 1, .22, 1)';
const EASE_IN_OUT = 'cubic-bezier(.76, 0, .24, 1)';

export function fitHeadline(h1) {
  // make the words fill the line exactly (the original tunes a vw factor for 3 words)
  if (!h1 || innerWidth <= 720) { if (h1) h1.style.fontSize = ''; return; }
  h1.style.fontSize = '100px';
  const words = [...h1.querySelectorAll('.st-wd')];
  const gap = 0.18 * 100 * (words.length - 1);
  const natural = words.reduce((s, w) => s + w.getBoundingClientRect().width, 0) + gap;
  const avail = h1.clientWidth;
  h1.style.fontSize = `${Math.min(240, (100 * avail) / natural) * 0.995}px`;
}

export function runIntro(home, { play }) {
  const root = document.documentElement;
  const h1 = home.querySelector('.st-big');
  let cancelled = false;
  const anims = [];
  const setPhase = (p) => { home.dataset.phase = p; };

  const finish = () => {
    anims.forEach((a) => a.cancel());
    home.querySelectorAll('.st-wd, .st-ws').forEach((el) => { el.style.transform = ''; });
    delete root.dataset.introLock;
    if (!cancelled) setPhase('done');
  };

  try { sessionStorage.setItem('intro', '1'); } catch {}

  const fontsReady = Promise.race([
    document.fonts ? document.fonts.load('500 1em "General Sans"').catch(() => {}) : Promise.resolve(),
    new Promise((r) => setTimeout(r, 1200)),
  ]);

  return fontsReady.then(() => {
    if (cancelled) return;
    fitHeadline(h1);
    setPhase('go');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setPhase('done'); return; }

    const wd = [...home.querySelectorAll('.st-wd')];
    const ws = [...home.querySelectorAll('.st-ws')];
    const wi = [...home.querySelectorAll('.st-wi')];

    if (!play) {
      wi.forEach((el, i) => anims.push(el.animate([{ transform: 'translateY(102%)' }, { transform: 'none' }], { duration: 800, delay: i * 60, easing: EASE_OUT, fill: 'both' })));
      return anims.at(-1).finished.then(finish, () => {});
    }

    if (scrollY > 0) scrollTo(0, 0);
    root.dataset.introLock = '';
    const n = wd.length;
    const gutter = innerWidth <= 720 ? 16 : 32;
    const rects = wd.map((el) => el.getBoundingClientRect());
    const scale = Math.min(
      (innerWidth - 2 * gutter) / Math.max(...rects.map((r) => r.width)),
      (innerHeight * 0.86) / (rects[0].height * n * 0.86)
    );
    const line = rects[0].height * scale * 0.86;
    const top = (innerHeight - line * n) / 2;
    const sT = rects.map((r) => `translateX(${gutter - r.left}px) scale(${scale})`);
    const dT = rects.map((r, i) => `translateY(${top + i * line - r.top}px)`);
    ws.forEach((el, i) => { el.style.transform = sT[i]; });
    wd.forEach((el, i) => { el.style.transform = dT[i]; });
    setPhase('run');
    setTimeout(() => { if (!cancelled && home.dataset.phase === 'run') setPhase('go'); }, 1600);

    wi.forEach((el, i) => anims.push(el.animate([{ transform: 'translateY(102%)' }, { transform: 'none' }], { duration: 900, delay: 80 + i * 90, easing: EASE_OUT, fill: 'both' })));
    ws.forEach((el, i) => anims.push(el.animate([{ transform: sT[i] }, { transform: 'translateX(0) scale(1)' }], { duration: 1000, delay: 920 + (n - 3) * 90, easing: EASE_IN_OUT, fill: 'both' })));
    wd.forEach((el, i) => anims.push(el.animate([{ transform: dT[i] }, { transform: 'translateY(0)' }], { duration: 950, delay: 1200 + (n - 3) * 90, easing: EASE_IN_OUT, fill: 'both' })));
    addEventListener('resize', finish, { once: true });
    return anims.at(-1).finished.then(finish, () => {});
  });
}
