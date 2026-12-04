/**
 * chrome.js — markup shared by every page: navigation, theme toggle, side
 * rail, the sunrise dock and the footer. Rendered once from here so the home
 * page and all case studies stay identical.
 */
import { PERSON, PROJECTS } from './content.js';

const ICONS = {
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  work: '<rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  about: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  contact: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
};
const icon = (k) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;
const ARROW = '<svg aria-hidden="true" viewBox="0 0 15 12" fill="none"><path d="M9 1l5 5-5 5M14 6H1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/**
 * Tabs link to their pages; a tab whose section is on the current page also
 * carries data-target so nav.js scrolls to it instead of navigating.
 */
export function navMarkup(base, page) {
  const tab = (i, href, k, label, target) =>
    `<a class="tab-button" data-tab="${i}" href="${href}"${target ? ` data-target="${target}"` : ''}>${icon(k)}<span class="tab-text">${label}</span></a>`;
  const home = page === 'home';
  return `
  <nav class="site-nav st-hr" style="--i:0" aria-label="Site">
    <div class="expandable-tabs">
      ${tab(0, `${base}index.html`, 'home', 'Home', home && 'intro')}
      ${tab(1, `${base}index.html#work`, 'work', 'Work', home && 'work')}
      <div class="tab-separator" aria-hidden="true"></div>
      ${tab(2, `${base}about.html`, 'about', 'About')}
      ${tab(3, '#contact', 'contact', 'Contact', 'contact')}
    </div>
  </nav>
  <button class="theme-toggle st-hr" style="--i:2" type="button" aria-label="Toggle theme">
    <svg class="i-sun" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clip-rule="evenodd"/></svg>
    <svg class="i-moon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/></svg>
  </button>
  ${home ? `<nav class="side-rail st-hr" style="--i:3" aria-label="Sections">
    <ul>
      <li><button type="button" data-target="intro" aria-label="Go to intro"></button></li>
      <li><button type="button" data-target="work" aria-label="Go to selected work"></button></li>
      <li><button type="button" data-target="builds" aria-label="Go to side builds"></button></li>
      <li><button type="button" data-target="contact" aria-label="Go to contact"></button></li>
    </ul>
  </nav>` : ''}`;
}

/** The sunrise dock. `cta` = { href, label, note } */
export function dockMarkup({ href, label, note }) {
  return `
  <div class="dock" data-dock>
    <div class="dock-arcwrap" aria-hidden="true">
      <div class="dock-ellipse">
        <div class="dock-inner">
          <div class="dock-halo-pos"><div class="dock-halo-rise"><div class="dock-halo"></div></div></div>
          <div class="dock-shadow"></div>
          <div class="dock-fill"></div>
        </div>
      </div>
    </div>
    <div class="dock-cta">
      <div class="dock-cta-inner">
        <a class="dock-pill" href="${href}">${label}${ARROW}</a>
        ${note ? `<p class="dock-note">${note}</p>` : ''}
      </div>
    </div>
  </div>`;
}

function markSVG() {
  const ticks = Array.from({ length: 48 }, (_, i) => {
    const a = (i / 48) * Math.PI * 2, r0 = i % 4 ? 38.5 : 36.5, r1 = 41;
    const p = (r) => `${(51 + Math.cos(a) * r).toFixed(2)} ${(51 + Math.sin(a) * r).toFixed(2)}`;
    return `<line x1="${p(r0).split(' ')[0]}" y1="${p(r0).split(' ')[1]}" x2="${p(r1).split(' ')[0]}" y2="${p(r1).split(' ')[1]}"/>`;
  }).join('');
  return `<svg viewBox="0 0 102 102" role="img" aria-label="${PERSON.short} mark">
    <circle class="mark-ring mark-draw" style="--n:0" cx="51" cy="51" r="47"/>
    <g class="mark-ticks">${ticks}</g>
    <circle class="mark-ring mark-draw" style="--n:1" cx="51" cy="51" r="30"/>
    <g class="mark-iris">
      <circle class="mark-ring mark-draw" style="--n:2" cx="51" cy="51" r="19.5"/>
      <circle class="mark-ring mark-draw" style="--n:3" cx="51" cy="51" r="7.4"/>
    </g>
    <g class="mark-orbit"><circle cx="51" cy="4" r="2.2"/></g>
  </svg>`;
}

export function footerMarkup(base) {
  const year = new Date().getFullYear();
  const col = (n, title, links) => `
    <div class="fr" style="--n:${n}">
      <h3>${title}</h3>
      <ul>${links.map(([href, text, ext]) => `<li><a href="${href}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${text}${ext ? '<span class="sr-only"> (opens in a new tab)</span>' : ''}</a></li>`).join('')}</ul>
    </div>`;
  return `
  <footer class="site-footer" id="contact" role="contentinfo">
    <div class="footer-grid">
      <nav class="footer-links" aria-label="Footer links">
        ${col(0, 'Navigate', [[`${base}index.html`, 'Home'], [`${base}index.html#work`, 'Work'], [`${base}about.html`, 'About'], [`mailto:${PERSON.email}`, 'Contact']])}
        ${col(1, 'Projects', PROJECTS.map((p) => [`${base}work/${p.slug}.html`, p.title.replace('Hydrogel Absorption & Mechanics', 'Hydrogel Research')]))}
        ${col(2, 'Connect', [[`mailto:${PERSON.email}`, 'Email'], [PERSON.linkedin, 'LinkedIn', true], [`mailto:${PERSON.schoolEmail}`, 'Ashesi email']])}
        <div class="footer-mark fr" style="--n:3">${markSVG()}</div>
      </nav>
      <div class="footer-base">
        <div class="footer-copy fr" style="--n:4"><span>Copyright</span><span>© ${year}</span></div>
        <div class="footer-credit fr" style="--n:5"><p><strong>${PERSON.name}</strong><br>${PERSON.role}</p></div>
        <p class="footer-place fr" style="--n:6">Made in ${PERSON.place}</p>
        <ul class="footer-mobile" aria-label="Legal information">
          <li class="fr" style="--n:4">Copyright</li><li class="fr" style="--n:5">© ${year}</li><li class="fr" style="--n:6">${PERSON.place}</li>
        </ul>
      </div>
    </div>
  </footer>`;
}
