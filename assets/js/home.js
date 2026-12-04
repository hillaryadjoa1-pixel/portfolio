/**
 * home.js — renders the home page's lists from content.js:
 * selected-work cards (slsh), side-build rows, and the about rows.
 */
import { PERSON, PROJECTS, SIDE_BUILDS, EXPERIENCE, LEADERSHIP, EDUCATION, TOOLKIT, projectBySlug } from './content.js';
import { projectArt, glyphArt } from './art.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const words = (t) => t.split(/\s+/).map((w) => `<span class="w">${esc(w)}</span>`).join(' ');
const ARROW_NE = '<svg class="a" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 15L15 5M7 5h8v8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export function renderLede(el) {
  let i = 0;
  const wrap = (t) => t.split(/(\s+)/).map((w) => (/^\s*$/.test(w) ? w : `<span class="st-w" style="--i:${i++}">${esc(w)}</span>`)).join('');
  el.innerHTML = PERSON.lede.map((part, k) => (k % 2 ? `<em>${wrap(part)}</em>` : wrap(part))).join(' ');
}

function cardMarkup(p) {
  const cover = p.cover?.src || projectArt(p, 'exploded', { aspect: 1.25 });
  const alt = p.cover?.alt || `${p.title}: illustrative exploded view`;
  const second = p.coverHover?.src || projectArt(p, 'assembled', { aspect: 1.25 });
  return `
  <li class="st-io">
    <a class="slshwr" data-open="0" href="work/${p.slug}.html">
      <div class="c"><div class="m">
        <img src="${cover}" alt="${esc(alt)}" draggable="false" decoding="async" loading="lazy">
        <img class="alt" src="${second}" alt="" aria-hidden="true" draggable="false" decoding="async" loading="lazy">
      </div></div>
      <span class="k">${p.index} — ${esc(p.kind)}</span>
      <h3 class="n">${words(p.title)}</h3>
      <div class="n nm" aria-hidden="true">${words(p.title)}</div>
      <div class="d">
        ${ARROW_NE}
        <div class="l">
          <p class="t">${esc(p.tags)}</p>
          <p class="x">${esc(p.blurb)}</p>
          <p class="cta">Read the case study →</p>
        </div>
      </div>
    </a>
  </li>`;
}

function rowMarkup(item, i, { href, img, cap }) {
  const tag = href ? 'a' : 'div';
  const attrs = href ? `href="${href}"` : 'tabindex="0"';
  return `
  <li class="st-io" style="--i:${i}">
    <${tag} class="st-row" ${attrs} data-img="${img}" data-cap="${esc(cap)}">
      <span class="st-row-n">${String(i + 1).padStart(2, '0')}</span>
      <span class="st-row-t">${esc(item.title)}${item.role ? `<small>${esc(item.role)}</small>` : ''}</span>
      <span class="st-row-d">${esc(item.desc)}</span>
      <span class="st-row-v"><i>${esc(item.v)}</i></span>
      <span class="st-row-thumb" aria-hidden="true"><img src="${img}" alt="" loading="lazy" decoding="async"></span>
    </${tag}>
  </li>`;
}

export function renderHome() {
  const works = document.querySelector('[data-render="works"]');
  if (works) works.innerHTML = PROJECTS.filter((p) => p.featured).map(cardMarkup).join('');

  const side = document.querySelector('[data-render="side"]');
  if (side) {
    side.innerHTML = SIDE_BUILDS.map(projectBySlug).map((p, i) =>
      rowMarkup({ title: p.title, desc: p.blurb.split('. ')[0].replace(/\.?$/, '.'), v: 'View →' }, i, {
        href: `work/${p.slug}.html`,
        img: p.cover?.src || projectArt(p, 'exploded', { fit: 0.62 }),
        cap: [p.kind, p.meta.year].filter(Boolean).join(' · '),
      })
    ).join('');
  }

  const list = (sel, items) => {
    const el = document.querySelector(sel);
    if (!el) return;
    el.innerHTML = items.map((it, i) => rowMarkup({ ...it, v: it.when }, i, {
      img: it.image || glyphArt(it),
      cap: `${it.title} · ${it.when}`,
    })).join('');
  };
  list('[data-render="experience"]', EXPERIENCE);
  list('[data-render="leadership"]', LEADERSHIP);
  list('[data-render="education"]', EDUCATION);

  const kit = document.querySelector('[data-render="toolkit"]');
  if (kit) kit.innerHTML = TOOLKIT.map((t) => `<li class="st-io">${esc(t.name)}<span>${esc(t.level)}</span></li>`).join('');
}
