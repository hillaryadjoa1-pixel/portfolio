# Hillary Ampong: Portfolio

Portfolio site for **Hillary Adjoa Serwah Ampong**, Mechanical Engineering student at Ashesi University.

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
| **GitHub Pages** ✅ (default) | Free and lives next to the code. Serves straight from the repo, with no build needed. |
| **Cloudflare Pages** ✅ (also works) | Faster global CDN, preview URLs per branch and built-in analytics. Build command `npm run build`, output directory `_site`. Pick this for a custom domain with Cloudflare DNS. |

Either host is fine. Run `npm test` before pushing; there is no CI.

---

## What came from where

Each reference site was reverse-engineered from its production source (HTML, CSS and JS bundles). These are re-implementations of the same mechanics, not copies of their code.

| Feature | Reference | How it works here |
|---|---|---|
| **Navigation**: centred pill of icon tabs; the active tab expands to show its label; scroll-spy; click outside collapses; theme toggle | andrewquarcoo.pages.dev | `assets/js/nav.js`, `assets/css/nav.css`. Same easing (`cubic-bezier(.16,1,.3,1)`), same 0 → 200px label reveal. |
| **Loading animation**: the name's words fill the screen stacked, rise out of masks, then scale and slide into the one-line headline. Plays once per session. | lucaslima.design | `assets/js/intro.js`. The original's phase machine (`idle → go → run → done`) and timings, generalised from 3 words to 4. The headline is auto-fitted to the line width. |
| **Hero**: big uppercase name and a word-by-word blurred lede. The email (left), "design and code" tag (right) and expertise list were removed as asked. | lucaslima.design | `index.html`, `assets/css/home.css` |
| **Interactive dot grid** background | lucaslima.design | `assets/js/dots.js` (original constants) |
| **Rows** ("things I've built on the side"): ink wipe on hover, title nudge | lucaslima.design | `assets/css/home.css` (`.st-row`) |
| **About page**: uppercase crumb, big first-person headline, 540px reading column, white collage card (click to enlarge), Career-style lists (icon · title · years, role below; hovering one dims the rest), grouped "Tech stack" → Toolkit, and the giant name mark whose letters slide up | lucaslima.design/about | `about.html`, `assets/js/about.js`, `assets/css/about.css`. Same keyframes (`st-o`/`st-y`/`st-s`) and type scale. The collage is built from HTML tiles (project art, Ghana flag, tool icons, a portrait slot) because there are no photos yet. |
| **New: image pop-up on row hover.** One floating preview on the right of the hovered row (beside the column on the About page). It springs toward the pointer, tilts with speed and cross-fades between rows. Touch devices get inline thumbnails instead. | (new) | `assets/js/rows.js` |
| **Selected work cards**: after a short hover dwell the image slides left, each title word flies to its measured spot, and the tags and description fade in | slsh.studio | `assets/js/works.js`, `assets/css/works.css`. Same intent (160ms) and dwell (60ms) defaults, `--dx/--dy` word measurement and easing. |
| **Sunrise dock**: a huge page-coloured ellipse whose top sits sticky at the viewport bottom with a yellow halo behind it. Full at the top, flattens to 80% while you read, rises again before the footer. The CTA pill persists. | diabrowser.com | `assets/js/dock.js`, `assets/css/dock.css`. Dia's exact formulas: `t = min(y/200, (end−y)/300)`, `arc = 1−0.2t`, `pill = 1−0.15t`, halo 0.7→0 over 0–180px with spring parallax. |
| **Footer**: mono uppercase link columns, a circle mark and a staggered reveal at 25% visibility. The mark "acts": rings draw in, the tick ring turns with scroll and the inner rings lean toward the cursor. | diabrowser.com | `assets/js/chrome.js`, `assets/js/dock.js` |
| **Case-study layout**: a left rail (kicker, serif title, meta grid, `+/−` accordions, exploded view, credits) pinned for the whole read while only the right-hand media column scrolls; no dock on case pages | amoscimpean.com/work/marble-imaging | `assets/js/case.js`, `assets/css/case.css`. The rail fills the window height and gives things up in order so the exploded view always fits: credits, then the second meta row, then it sets the section list and model side by side. |
| **Section structure + left-rail sections**: At a Glance → See it in Action → How It Works → Build Process → What I Learned → Team & Tools, moved into the left rail as scroll-spied `+/−` accordions | ryan01989.github.io/spotifyWheel | `assets/js/case.js` |
| **Exploded view**: highlights the parts for the section being read; dims and ghosts the rest and steps them away; dissolves to the assembled device | ryan01989.github.io/spotifyWheel | `assets/js/exploded.js` (same GAP/LIFT/spy-line constants and two-step dissolve), `assets/css/exploded.css`. Parts are drawn as isometric SVG by `assets/js/iso.js` from `assets/js/models.js`. |

---

## Editing content

**All words live in `assets/js/content.js`:** person details, projects (with every case-study section), and the About page (`ABOUT` headline and paragraphs, experience, leadership, education, toolkit). Change text there; nothing else needs touching.

### Add a project
1. Add an entry to `PROJECTS` in `content.js` (copy an existing one). `featured: true` makes it a work card. To list it as a "built on the side" row instead, add its slug to `SIDE_BUILDS`.
2. Add a model for its exploded view in `assets/js/models.js` (same `slug`). It's optional: without one, the rail simply has no exploded view.
3. Run `npm run pages` to create `work/<slug>.html`, then `npm test`.

### Adding photos
Real images live in `assets/img/<project>/` as WebP (~1600px max). Write paths from the site root; pages in `/work/` add the `../` themselves.

```js
{ src: 'assets/img/hydrogel/fig1-swelling.webp', alt: 'Swelling ratio over time', caption: 'Figure 1 …', fit: 'contain' }
```
- `fit: 'contain'` shows charts, tables and CAD renders whole on white instead of cropping them. `bg: '#000'` changes that backdrop.
- Work cards: `cover: { src, alt }` and optionally `coverHover: { src }` (shown when the card opens).
- Rows: `image: 'assets/img/…'`. About collage portrait: `ABOUT.portrait`.
- Anything without a `src` falls back to the generated isometric illustration (labelled *illustrative*).

Case-study sections can contain, in reading order: `body`, `stats`, `list`, `timeline`, `media`, `parts` (+`partsTitle`), `figure`, `gallery` (`{ cols, items }`), `parts2`, `table` (+`tableTitle`), `after`, `facts`, `links`, `refs`.

### Source documents
The hydrogel, T2D and motorcycle case studies come from Hillary's own material:

| Document | Used for |
|---|---|
| Research poster, *Is the natural alternative always better?* (Standard Deviants) | Hydrogel: method, results, figures 1–4, lab photo, diagrams, references. Published as `assets/docs/hydrogel-poster.pdf`. |
| DE/NM (Differential Equations and Numerical Methods) final presentation, *Obesity Induced Type 2 Diabetes Mellitus* (The Eigen Team, 28 Apr 2025) | T2D: model, solver benchmark, statistical and error tables, plots, lessons. Hillary's portrait (About page). |
| CAD final presentation, *The Fast Rider!* (Group 6) | Motorcycle: parts and subassembly renders, timeline, SolidWorks features, challenges, assembly and motion study. Published as `assets/docs/fast-rider-cad-presentation.pdf`. |
| FDE final deck *Film Focus Marketing* (`Final.pdf`, 2024) | Film Revival: the problem, FilmFocus Marketing, value proposition, customer profile (described without the real client's name or photo), MVP website and metrics, market sizing, Business Model Canvas (re-typed as a table), marketing tactics, launch and Market Day (2 Aug 2024) results, financials, feedback, lessons and team. Only people-free images are used; the phone number on the event poster is cropped off. |
| *African Union Project Shuttle Report* (Team 6, ENGR112, 19 Apr 2024), plus the team's Arduino sketches, Proteus project and SolidWorks files | Shuttle: the AU brief, specifications, 7-stage design cycle, all five Pugh charts (re-typed as tables; a test re-checks every total), electronics, a code excerpt, challenges and lessons; the sketch, the low-fidelity prototype, the PCB layout, the Proteus simulation and a cropped photo of the built shuttle. |

The originals live in `source-docs/`, `Shuttle report files. Team 6/` and `Final.pdf`, all **git-ignored**. The DE/NM deck contains teammates' personal photos and the shuttle report lists student ID numbers, so neither is ever published (a test checks that no 8-digit ID reaches the shuttle page). The shuttle photo is cropped from a team photo, with the edge of a teammate's face blurred. The SolidWorks files use the post-2015 format, so they can't be rendered without SolidWorks, and the shuttle's exploded view is drawn from the report's dimensions instead. Images were extracted at full resolution with `pdfimages` and re-encoded to WebP. Canva placeholder charts ("Item 1–5") and stock photos in the decks were deliberately left out.

### Things to confirm with Hillary
- **Ashesi email.** The CV says `@ahesi.edu.gh`; the site uses `@ashesi.edu.gh`.
- **Project Film Revival: Hillary's role.** Her voice note says she "led a team"; the deck lists her as Product Development personnel (CEO: Setumte Fumey-Baidoe). The site follows the deck until this is confirmed.
- **Korra Smart Water Sensor.** Photos or CAD screenshots would replace the illustrations.
- **Shuttle.** SolidWorks screenshots (from `Exploded view.SLDASM` or `Drawing.SLDDRW`) would be a great addition. The pressure-sensor Pugh chart says "MS6511", but its reference is the MS5611, so the site uses MS5611. The African Union / ISS mission is the course's fictional design scenario (the report words it as fact); the site always presents it as a scenario.
- **Motorcycle challenges table.** The deck lists challenges and solutions as two columns; the site pairs each challenge with its most likely solution.
- **Teammates.** Names appear as they do on the poster and slides. Only Hillary's photo is used.
- **Phone number.** Deliberately left off the public site.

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
  nav.css                  Andrew-style nav, theme toggle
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
tests/                     Playwright specs (desktop + mobile); run with npm test
```

## Accessibility and robustness
- Respects `prefers-reduced-motion` everywhere: no stacked intro, instant transitions, no parallax.
- Keyboard: skip link, visible focus, focus opens work cards, accordions are real buttons with `aria-expanded`, and Esc closes the lightbox.
- Light and dark themes follow the OS until the visitor picks one (remembered).
- If the JS modules fail to load, a 4-second failsafe in `<head>` un-hides all content.
- The tests cover every page for console errors, broken images, dead internal links, horizontal overflow on mobile, and the behaviour of every borrowed interaction.
