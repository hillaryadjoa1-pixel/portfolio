# Hillary Ampong — Portfolio

Portfolio site for **Hillary Adjoa Serwaah Ampong**, Mechanical Engineering student at Ashesi University.

Plain **HTML, CSS and vanilla JavaScript** (ES modules). No framework, no bundler, no build step needed to view it. It deploys to **GitHub Pages** or **Cloudflare Pages**.

```
npm run serve      # http://localhost:4173  (any static server works)
npm test           # Playwright suite: desktop + mobile
npm run pages      # regenerate work/*.html after adding or renaming a project
npm run build      # copy the public site into _site/ (what gets deployed)
```

> ES modules don't load from `file://`. Open the site through a server (`npm run serve`), not by double-clicking `index.html`.

---

## Stack choice

| Option | Verdict |
|---|---|
| **Static HTML/CSS/JS** ✅ | Everything here is presentation and interaction. There's no data or auth, so a framework would only add a build step and weight. Every effect is ~100 lines of readable JS. |
| **GitHub Pages** ✅ (default) | Free and lives next to the code. Serves straight from the repo — no build needed. |
| **Cloudflare Pages** ✅ (also works) | Faster global CDN, preview URLs per branch and built-in analytics. Build command `npm run build`, output directory `_site`. Pick this for a custom domain with Cloudflare DNS. |

Either host is fine. Run `npm test` before pushing — there is no CI.

---

## What came from where

Each reference site was reverse-engineered from its production source (HTML, CSS and JS bundles). These are re-implementations of the same mechanics, not copies of their code.

| Feature | Reference | How it works here |
|---|---|---|
| **Navigation**: centred pill of icon tabs; the active tab expands to show its label; scroll-spy; click outside collapses; left side-rail bars; theme toggle | andrewquarcoo.pages.dev | `assets/js/nav.js`, `assets/css/nav.css`. Same easing (`cubic-bezier(.16,1,.3,1)`), same 0 → 200px label reveal. |
| **Loading animation**: the name's words fill the screen stacked, rise out of masks, then scale and slide into the one-line headline. Plays once per session. | lucaslima.design | `assets/js/intro.js`. The original's phase machine (`idle → go → run → done`) and timings, generalised from 3 words to 4. The headline is auto-fitted to the line width. |
| **Hero**: big uppercase name and a word-by-word blurred lede. The email (left), "design and code" tag (right) and expertise list were removed as asked. | lucaslima.design | `index.html`, `assets/css/home.css` |
| **Interactive dot grid** background | lucaslima.design | `assets/js/dots.js` (original constants) |
| **Rows** ("things I've built on the side"): ink wipe on hover, title nudge | lucaslima.design | `assets/css/home.css` (`.st-row`) |
| **About page**: uppercase crumb, big first-person headline, 540px reading column, white collage card (click to enlarge), Career-style lists (icon · title · years, role below; hovering one dims the rest), grouped "Tech stack" → Toolkit, and the giant name mark whose letters slide up | lucaslima.design/about | `about.html`, `assets/js/about.js`, `assets/css/about.css`. Same keyframes (`st-o`/`st-y`/`st-s`) and type scale. The collage is built from HTML tiles (project art, Ghana flag, tool icons, a portrait slot) because there are no photos yet. |
| **New: image pop-up on row hover.** One floating preview on the right of the hovered row (beside the column on the About page). It springs toward the pointer, tilts with speed and cross-fades between rows. Touch devices get inline thumbnails instead. | (new) | `assets/js/rows.js` |
| **Selected work cards**: after a short hover dwell the image slides left, each title word flies to its measured spot, and the tags and description fade in | slsh.studio | `assets/js/works.js`, `assets/css/works.css`. Same intent (160ms) and dwell (60ms) defaults, `--dx/--dy` word measurement and easing. |
| **Sunrise dock**: a huge page-coloured ellipse whose top sits sticky at the viewport bottom with a yellow halo behind it. Full at the top, flattens to 80% while you read, rises again before the footer. The CTA pill persists. | diabrowser.com | `assets/js/dock.js`, `assets/css/dock.css`. Dia's exact formulas: `t = min(y/200, (end−y)/300)`, `arc = 1−0.2t`, `pill = 1−0.15t`, halo 0.7→0 over 0–180px with spring parallax. |
| **Footer**: mono uppercase link columns, a circle mark and a staggered reveal at 25% visibility. The mark "acts": rings draw in, the tick ring turns with scroll and the inner rings lean toward the cursor. | diabrowser.com | `assets/js/chrome.js`, `assets/js/dock.js` |
| **Case-study layout**: sticky left rail (kicker, serif title, meta grid, `+/−` accordions, credits) beside rounded media cards with corner brackets | amoscimpean.com/work/marble-imaging | `assets/js/case.js`, `assets/css/case.css`. The rail is "sticky-bottom", so on short screens the section list and exploded view stay visible. |
| **Section structure + left-rail sections**: At a Glance → See it in Action → How It Works → Build Process → What I Learned → Team & Tools, moved into the left rail as scroll-spied `+/−` accordions | ryan01989.github.io/spotifyWheel | `assets/js/case.js` |
| **Exploded view**: highlights the parts for the section being read; dims and ghosts the rest and steps them away; dissolves to the assembled device | ryan01989.github.io/spotifyWheel | `assets/js/exploded.js` (same GAP/LIFT/spy-line constants and two-step dissolve), `assets/css/exploded.css`. Parts are drawn as isometric SVG by `assets/js/iso.js` from `assets/js/models.js`. |

---

## Editing content

**All words live in `assets/js/content.js`:** person details, projects (with every case-study section), and the About page (`ABOUT` headline and paragraphs, experience, leadership, education, toolkit). Change text there; nothing else needs touching.

### Add a project
1. Add an entry to `PROJECTS` in `content.js` (copy an existing one). `featured: true` makes it a work card. To list it as a "built on the side" row instead, add its slug to `SIDE_BUILDS`.
2. Add a model for its exploded view in `assets/js/models.js` (same `slug`). It's optional: without one, the rail simply has no exploded view.
3. Run `npm run pages` to create `work/<slug>.html`, then `npm test`.

### Adding photos (replacing the generated illustrations)
Until real images exist, every image slot is drawn from the project's isometric model and labelled *illustrative*. To use a real photo or slide:

1. Put the file in `assets/img/` (e.g. `assets/img/hydrogel/poster.jpg`). JPG/WebP, ~2000px wide max.
2. In `content.js`, replace an `art: '…'` entry with a `src`:
   ```js
   { src: '../assets/img/hydrogel/poster.jpg', alt: 'Research poster', caption: 'Our poster' }
   ```
   (Case-study paths start with `../` because those pages live in `/work/`.)
3. For a work card cover, add `cover: { src: 'assets/img/hydrogel/cover.jpg', alt: '…' }` (and optionally `coverHover` for the image shown when the card opens).
4. For an experience/leadership row, add `image: 'assets/img/…'`.
5. For Hillary's portrait in the About collage, set `ABOUT.portrait: 'assets/img/hillary.jpg'`. It replaces the "HA" monogram tile.

### Things to confirm with Hillary
- **GCAA internship dates.** They aren't on the CV, so the row says "Internship".
- **Ashesi email.** The CV says `@ahesi.edu.gh`; the site uses `@ashesi.edu.gh`.
- **Project Film Revival.** What problem it tackled, the MVP itself, team size and dates. The copy is deliberately general until then.
- **MATLAB T2D project.** Which numerical methods were compared, plus any plots (great "See it in Action" images).
- **Hydrogel study.** The poster image and the actual tests used.
- **Phone number.** Deliberately left off the public site. Add it to `PERSON` if she wants it shown.

---

## Deploying

### GitHub Pages
1. Push to `main`.
2. **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`.**
3. The site is served as-is (`.nojekyll` is included so nothing is processed).

### Cloudflare Pages
**Workers & Pages → Create → Pages → Connect to Git**, then set:
- Build command: `npm run build`
- Build output directory: `_site`

### After you have a URL
- Set absolute social-preview URLs: change `og:image` in `index.html` (and in `scripts/generate-pages.mjs`) to `https://your-domain/assets/img/og.png`.
- Run `SITE_URL=https://your-domain npm run pages` to write `sitemap.xml`.
- Regenerate the preview image with `npm run og` (renders `assets/img/og.png` from the live hero).

---

## Project layout

```
index.html                 home page shell
about.html                 about page shell
work/<slug>.html           case-study shells (generated by npm run pages)
404.html                   self-contained not-found page
assets/css/
  base.css                 tokens (light/dark), reset, entrance helpers
  nav.css                  Andrew-style nav, side rail, theme toggle
  home.css                 hero, intro, section heads, rows, row preview
  works.css                slsh-style work cards
  dock.css                 Dia sunrise dock + footer
  about.css                Lucas-style about page
  case.css                 case-study layout
  exploded.css             exploded-view roles + dissolve
assets/js/
  main.js                  entry point; wires everything per page
  content.js               ← all copy and data
  chrome.js                shared nav / dock / footer markup
  nav.js  intro.js  dots.js  rows.js  works.js  dock.js
  home.js  about.js  case.js   page renderers
  iso.js                   isometric SVG renderer
  models.js                exploded-view parts per project
  art.js                   generated illustrations (covers, media, row images)
  exploded.js              section-aware exploded view
scripts/                   generate-pages, build, og
tests/                     Playwright specs (desktop + mobile) — run with npm test
```

## Accessibility and robustness
- Respects `prefers-reduced-motion` everywhere: no stacked intro, instant transitions, no parallax.
- Keyboard: skip link, visible focus, focus opens work cards, accordions are real buttons with `aria-expanded`, and Esc closes the lightbox.
- Light and dark themes follow the OS until the visitor picks one (remembered).
- If the JS modules fail to load, a 4-second failsafe in `<head>` un-hides all content.
- The tests cover every page for console errors, broken images, dead internal links, horizontal overflow on mobile, and the behaviour of every borrowed interaction.
