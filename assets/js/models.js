/**
 * models.js: the parts that make up each project's exploded view.
 *
 * Every model is a list of parts, bottom to top. A part has:
 *   name    id used by the section states below
 *   ez      how far it floats above its assembled position in the exploded
 *           view (iso units; the assembled picture collapses it back down)
 *   shapes  iso.js primitives at their *assembled* positions
 *
 * `assembled` lists the parts drawn in the closed-up picture (internal parts
 * are left out, exactly like the Spotify Wheel's assembled render).
 * `states` maps a case-study section id to what the exploded view shows while
 * that section is being read, using the same vocabulary as Spotify Wheel's exploded.js:
 *   mode: 'assembled' | 'focus', primary / secondary / ghost / lift: [names], caption
 *
 * These are illustrative models drawn for the site (marked as such in the UI),
 * not CAD exports. Swap in real renders later if you like (see README).
 */

const A = 'assembled';
const asm = (caption = '') => ({ mode: A, caption });

export const MODELS = {
  /* ---------------------------------------------------------------- Korra */
  korra: {
    parts: [
      {
        name: 'pipes', ez: 0,
        shapes: [
          { k: 'cyl', axis: 'x', x: -100, y: -30, z: 7, r: 7, h: 200, c: '#9fb4c4' },
          { k: 'cyl', axis: 'x', x: -24, y: -30, z: 7, r: 13, h: 48, c: '#2b2d31' },
          { k: 'box', x: 0, y: -30, z: 17, w: 16, d: 10, h: 8, c: '#3a3d42' },
          { k: 'cyl', axis: 'x', x: -100, y: 30, z: 7, r: 7, h: 200, c: '#9fb4c4' },
          { k: 'cyl', axis: 'x', x: -24, y: 30, z: 7, r: 13, h: 48, c: '#2b2d31' },
          { k: 'box', x: 0, y: 30, z: 17, w: 16, d: 10, h: 8, c: '#3a3d42' },
          { k: 'label', x: 24, y: 30, z: 12, text: 'YF-S201 flow sensors ×2', reach: 96 },
        ],
      },
      {
        name: 'base', ez: 62,
        shapes: [
          { k: 'tray', z: 30, w: 170, d: 120, h: 44, c: '#e6e2d9', t: 5 },
          { k: 'cyl', axis: 'y', x: -48, y: 60, z: 50, r: 6, h: 7, c: '#3a3d42' },
          { k: 'cyl', axis: 'y', x: 48, y: 60, z: 50, r: 6, h: 7, c: '#3a3d42' },
          { k: 'label', x: 85, y: 0, z: 52, text: 'Enclosure housing', reach: 48 },
        ],
      },
      {
        name: 'standoffs', ez: 96,
        shapes: [
          { k: 'cyl', x: -28, y: -12, z: 35, r: 3, h: 10, c: '#c9a54a' },
          { k: 'cyl', x: -28, y: 12, z: 35, r: 3, h: 10, c: '#c9a54a' },
          { k: 'cyl', x: 28, y: -12, z: 35, r: 3, h: 10, c: '#c9a54a' },
          { k: 'cyl', x: 28, y: 12, z: 35, r: 3, h: 10, c: '#c9a54a' },
          { k: 'label', x: 28, y: 12, z: 45, text: 'Standoffs', reach: 104 },
        ],
      },
      {
        name: 'board', ez: 124,
        shapes: [
          { k: 'box', z: 45, w: 74, d: 32, h: 2.5, c: '#1d3246', top: '#25425d' },
          { k: 'box', x: 0, y: -13.5, z: 47.5, w: 58, d: 3, h: 5, c: '#141414' },
          { k: 'box', x: -34, y: 0, z: 47.5, w: 7, d: 9, h: 3.5, c: '#a4a9b0' },
          { k: 'box', x: -8, y: 0, z: 47.5, w: 8, d: 8, h: 1.6, c: '#121212' },
          { k: 'box', x: 20, y: 0, z: 47.5, w: 25, d: 18, h: 3, c: '#bfc4ca' },
          { k: 'box', x: 0, y: 13.5, z: 47.5, w: 58, d: 3, h: 5, c: '#141414' },
          { k: 'label', x: 30, y: 6, z: 51, text: 'ESP32', reach: 84 },
        ],
      },
      {
        name: 'lid', ez: 176,
        shapes: [
          { k: 'box', z: 74, w: 170, d: 120, h: 7, c: '#efece6' },
          ...[0, 1, 2, 3, 4].map((i) => ({ k: 'box', x: -60 + i * 11, y: -24, z: 81, w: 4.5, d: 44, h: 0.8, c: '#b9b5aa' })),
          { k: 'cyl', x: 58, y: 38, z: 81, r: 4, h: 1.2, c: '#6cc6f0' },
          { k: 'label', x: 85, y: -20, z: 78, text: 'Lid', reach: 52 },
        ],
      },
    ],
    assembled: ['pipes', 'base', 'lid'],
    states: {
      'at-a-glance': asm(),
      'see-it-in-action': asm(),
      'how-it-works': { mode: 'focus', primary: ['pipes', 'board'], secondary: ['standoffs'], caption: 'Two flow sensors reporting to one ESP32' },
      process: { mode: 'focus', primary: ['base', 'lid'], ghost: ['board', 'standoffs'], caption: 'Enclosure housing, modelled in SolidWorks' },
      reflection: asm(),
      team: asm(),
    },
  },

  /* ------------------------------------------------------------- Hydrogel */
  hydrogel: {
    parts: [
      { name: 'frame', ez: 0, shapes: [
        { k: 'box', w: 170, d: 116, h: 12, c: '#2f343a' },
        { k: 'label', x: 85, y: 0, z: 6, text: 'Test frame', reach: 40 },
      ] },
      { name: 'platen-low', ez: 42, shapes: [
        { k: 'cyl', z: 12, r: 46, h: 10, c: '#b9bfc6' },
        { k: 'label', x: 46, y: 0, z: 17, text: 'Platen', reach: 80 },
      ] },
      { name: 'sample', ez: 92, shapes: [
        { k: 'cyl', z: 22, r: 28, h: 20, c: '#55bcd9', o: 0.95 },
        { k: 'cyl', z: 20, r: 37, h: 25, c: '#a6e2f2', o: 0.38 },
        { k: 'label', x: 37, y: 0, z: 34, text: 'Sample: PVA–borax or starch', reach: 88 },
      ] },
      { name: 'platen-high', ez: 136, shapes: [
        { k: 'cyl', z: 47, r: 46, h: 10, c: '#b9bfc6' },
        { k: 'label', x: 46, y: 0, z: 52, text: 'Platen', reach: 80 },
      ] },
      { name: 'loadcell', ez: 178, shapes: [
        { k: 'cyl', z: 57, r: 17, h: 22, c: '#d8a640' },
        { k: 'box', z: 79, w: 150, d: 40, h: 14, c: '#3b4048' },
        { k: 'label', x: 75, y: 0, z: 86, text: 'Load cell + crosshead', reach: 36 },
      ] },
    ],
    assembled: ['frame', 'platen-low', 'sample', 'platen-high', 'loadcell'],
    states: {
      'at-a-glance': asm(),
      'see-it-in-action': asm(),
      'how-it-works': { mode: 'focus', primary: ['sample'], caption: 'Swelling: water uptake, EWC and retention' },
      process: { mode: 'focus', primary: ['platen-low', 'sample', 'platen-high', 'loadcell'], secondary: ['frame'], caption: 'Compression test → Young’s modulus, resilience' },
      reflection: asm(),
      team: asm(),
    },
  },

  /* --------------------------------------------------------- Film Revival */
  // FilmFocus Marketing as a stack: problem → customer → value proposition →
  // the MVP website → Market Day on top.
  'film-revival': {
    parts: [
      { name: 'problem', ez: 0, shapes: [
        { k: 'box', w: 176, d: 120, h: 9, c: '#9fb4c4' },
        { k: 'topText', x: 0, y: 0, z: 9, text: 'PROBLEM', c: '#14243f', size: 11 },
        { k: 'label', x: 88, y: 0, z: 4, text: 'Under-advertised films', reach: 30 },
      ] },
      { name: 'customer', ez: 40, shapes: [
        { k: 'box', z: 9, w: 176, d: 120, h: 9, c: '#e0a458' },
        { k: 'topText', x: 0, y: 0, z: 18, text: 'CUSTOMER', c: '#4a2c07', size: 11 },
        { k: 'label', x: 88, y: 0, z: 13, text: 'Film creatives', reach: 30 },
      ] },
      { name: 'value', ez: 80, shapes: [
        { k: 'box', z: 18, w: 176, d: 120, h: 9, c: '#d9653b' },
        { k: 'box', x: -50, y: -34, z: 27, w: 22, d: 22, h: 1.5, c: '#ffe48c' },
        { k: 'box', x: -20, y: -38, z: 27, w: 22, d: 22, h: 1.5, c: '#f6cabf' },
        { k: 'box', x: -48, y: -4, z: 27, w: 22, d: 22, h: 1.5, c: '#cfe8df' },
        { k: 'topText', x: 22, y: 26, z: 27, text: 'VALUE PROP', c: '#3a140a', size: 11 },
        { k: 'label', x: 88, y: 0, z: 22, text: 'Guerrilla marketing', reach: 30 },
      ] },
      { name: 'platform', ez: 122, shapes: [
        { k: 'box', z: 27, w: 176, d: 120, h: 9, c: '#0f47a8' },
        { k: 'topText', x: -40, y: 30, z: 36, text: 'MVP', c: '#e8edf3', size: 11 },
        { k: 'label', x: 88, y: 0, z: 31, text: 'Booking website', reach: 30 },
      ] },
      { name: 'site', ez: 168, shapes: [
        { k: 'box', x: 36, y: -10, z: 36, w: 48, d: 88, h: 7, c: '#16181c' },
        { k: 'box', x: 36, y: -10, z: 43, w: 42, d: 80, h: 0.6, c: '#2a3442', top: '#1b5fd1' },
        { k: 'box', x: 36, y: -30, z: 43.6, w: 30, d: 20, h: 0.6, c: '#f3f1ea' },
        { k: 'box', x: 36, y: 0, z: 43.6, w: 30, d: 8, h: 0.6, c: '#ffe48c' },
        { k: 'box', x: 36, y: 14, z: 43.6, w: 30, d: 8, h: 0.6, c: '#f3f1ea' },
        { k: 'label', x: 60, y: -10, z: 43, text: 'The website', reach: 58 },
      ] },
    ],
    assembled: ['problem', 'customer', 'value', 'platform', 'site'],
    states: {
      'at-a-glance': asm(),
      'see-it-in-action': asm(),
      'how-it-works': { mode: 'focus', primary: ['problem', 'customer', 'value'], caption: 'Problem, customer, value proposition' },
      process: { mode: 'focus', primary: ['platform', 'site'], lift: ['site'], caption: 'The MVP website, then launch and Market Day' },
      reflection: asm(),
      team: asm(),
    },
  },

  /* ------------------------------------------------------------ T2D model */
  't2d-model': {
    parts: [
      { name: 'solver', ez: 0, shapes: [
        { k: 'box', w: 176, d: 124, h: 11, c: '#23272e', top: '#2c323b' },
        { k: 'topText', x: 0, y: 0, z: 11, text: 'MATLAB · ode15s + 16 SOLVERS', c: '#9fb4c4', size: 9 },
        { k: 'label', x: 88, y: 0, z: 5, text: 'Solver comparison', reach: 30 },
      ] },
      { name: 'glucose', ez: 46, shapes: [
        { k: 'box', z: 11, w: 156, d: 108, h: 8, c: '#4f8fd6' },
        { k: 'topText', x: 0, y: 0, z: 19, text: 'GLUCOSE', c: '#0d2747', size: 11 },
        { k: 'label', x: 78, y: 0, z: 15, text: 'Blood glucose', reach: 40 },
      ] },
      { name: 'insulin', ez: 88, shapes: [
        { k: 'box', z: 19, w: 156, d: 108, h: 8, c: '#5fb39a' },
        { k: 'topText', x: 0, y: 0, z: 27, text: 'INSULIN', c: '#103b2f', size: 11 },
        { k: 'label', x: 78, y: 0, z: 23, text: 'Insulin', reach: 40 },
      ] },
      { name: 'beta', ez: 130, shapes: [
        { k: 'box', z: 27, w: 156, d: 108, h: 8, c: '#e0a458' },
        { k: 'topText', x: 0, y: 0, z: 35, text: 'GLUT-4 · GLUT-2', c: '#4a2c07', size: 11 },
        { k: 'label', x: 78, y: 0, z: 31, text: 'Glucose transport', reach: 40 },
      ] },
      { name: 'obesity', ez: 174, shapes: [
        { k: 'box', z: 35, w: 156, d: 108, h: 8, c: '#d9653b' },
        { k: 'topText', x: 0, y: 0, z: 43, text: 'OBESITY → RESISTANCE', c: '#3a140a', size: 10 },
        { k: 'label', x: 78, y: 0, z: 39, text: 'Driver: obesity', reach: 40 },
      ] },
    ],
    assembled: ['solver', 'glucose', 'insulin', 'beta', 'obesity'],
    states: {
      'at-a-glance': asm(),
      'see-it-in-action': asm(),
      'how-it-works': { mode: 'focus', primary: ['glucose', 'insulin', 'beta', 'obesity'], caption: 'Coupled ODEs: glucose, insulin and transport' },
      process: { mode: 'focus', primary: ['solver'], ghost: ['glucose', 'insulin', 'beta', 'obesity'], caption: '17 solvers benchmarked against ode15s' },
      reflection: asm(),
      team: asm(),
    },
  },

  /* ----------------------------------------------------------- Motorcycle */
  motorcycle: {
    parts: [
      { name: 'crankcase', ez: 0, shapes: [
        { k: 'box', w: 132, d: 92, h: 56, c: '#8b9299' },
        { k: 'cyl', axis: 'y', x: -24, y: 46, z: 28, r: 24, h: 6, c: '#a3aab2' },
        { k: 'cyl', axis: 'y', x: 36, y: 46, z: 22, r: 12, h: 5, c: '#a3aab2' },
        { k: 'label', x: 66, y: -20, z: 40, text: 'Crankcase', reach: 52 },
      ] },
      { name: 'crankshaft', ez: 78, shapes: [
        { k: 'cyl', axis: 'y', x: 0, y: -64, z: 28, r: 5, h: 50, c: '#c4c9cf' },
        { k: 'cyl', axis: 'y', x: 0, y: -14, z: 28, r: 24, h: 9, c: '#9ea5ad' },
        { k: 'cyl', axis: 'y', x: 0, y: -5, z: 40, r: 5, h: 10, c: '#c4c9cf' },
        { k: 'cyl', axis: 'y', x: 0, y: 5, z: 28, r: 24, h: 9, c: '#9ea5ad' },
        { k: 'cyl', axis: 'y', x: 0, y: 14, z: 28, r: 5, h: 50, c: '#c4c9cf' },
        { k: 'label', x: 20, y: 10, z: 28, text: 'Flywheel + crank', reach: 84 },
      ] },
      { name: 'conrod', ez: 112, shapes: [
        { k: 'cyl', axis: 'y', x: 0, y: -4, z: 40, r: 9, h: 8, c: '#b5bcc4' },
        { k: 'box', x: 0, y: 0, z: 40, w: 9, d: 7, h: 46, c: '#b5bcc4' },
        { k: 'cyl', axis: 'y', x: 0, y: -4, z: 86, r: 6, h: 8, c: '#b5bcc4' },
        { k: 'label', x: 4, y: 0, z: 64, text: 'Connecting rod', reach: 100 },
      ] },
      { name: 'piston', ez: 150, shapes: [
        { k: 'cyl', z: 80, r: 23, h: 19, c: '#c9ced4' },
        { k: 'cyl', z: 99, r: 23, h: 1.6, c: '#646b73' },
        { k: 'cyl', z: 100.6, r: 23, h: 3, c: '#c9ced4' },
        { k: 'cyl', z: 103.6, r: 23, h: 1.6, c: '#646b73' },
        { k: 'cyl', z: 105.2, r: 23, h: 3, c: '#d3d8dd' },
        { k: 'label', x: 23, y: 0, z: 96, text: 'Piston', reach: 86 },
      ] },
      { name: 'cylinder', ez: 196, shapes: [
        { k: 'cyl', z: 56, r: 27, h: 66, c: '#5d646b' },
        ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ k: 'box', z: 60 + i * 7.6, w: 78, d: 78, h: 3.2, c: '#9aa1a8' })),
        { k: 'label', x: 39, y: -10, z: 92, text: 'Finned cylinder', reach: 70 },
      ] },
      { name: 'head', ez: 240, shapes: [
        { k: 'box', z: 122, w: 72, d: 72, h: 10, c: '#a7aeb5' },
        { k: 'box', z: 132, w: 80, d: 80, h: 3, c: '#b9c0c7' },
        { k: 'box', z: 138, w: 80, d: 80, h: 3, c: '#b9c0c7' },
        { k: 'box', z: 144, w: 54, d: 54, h: 10, c: '#7d858d' },
        { k: 'cyl', x: 20, y: 20, z: 141, r: 5, h: 16, c: '#ececec' },
        { k: 'cyl', x: 20, y: 20, z: 157, r: 2.2, h: 5, c: '#8a8f95' },
        { k: 'label', x: 40, y: -14, z: 136, text: 'Cylinder head', reach: 70 },
      ] },
    ],
    assembled: ['crankcase', 'cylinder', 'head'],
    states: {
      'at-a-glance': asm(),
      'see-it-in-action': asm(),
      'how-it-works': { mode: 'focus', primary: ['piston', 'conrod', 'crankshaft'], caption: 'Slider–crank: piston, connecting rod, crankshaft' },
      process: { mode: 'focus', primary: ['crankcase', 'cylinder', 'head'], ghost: ['piston', 'conrod', 'crankshaft'], caption: 'Engine subassembly, modelled in SolidWorks' },
      reflection: asm(),
      team: asm(),
    },
  },

  /* -------------------------------------------------------------- Shuttle */
  // African Union Panther Shuttle (Team 6): proportions from the report:
  // 70 cm × 6 cm PVC body, three servo-driven dynamic fins 120° apart at the
  // base, two static fins near the top, 3D-printed nose and base.
  shuttle: {
    parts: [
      { name: 'fuel', ez: 0, shapes: [
        { k: 'cyl', z: 0, r: 9, h: 24, c: '#c8423a' },
        { k: 'label', x: 9, y: 0, z: 10, text: 'Fuel tube (small PVC)', reach: 96 },
      ] },
      { name: 'dfin-rear', ez: 22, shapes: [
        { k: 'fin', z: 24, r: 17, span: 24, root: 34, tip: 14, sweep: -8, angle: 255, c: '#f2c418' },
      ] },
      { name: 'base', ez: 22, shapes: [
        { k: 'cyl', z: 24, r: 17, h: 26, c: '#f2c418' },
        { k: 'box', x: 12, y: 8, z: 32, w: 4, d: 8, h: 10, c: '#1c1d20' },
        { k: 'label', x: 17, y: 0, z: 40, text: '3D-printed base', reach: 92 },
      ] },
      { name: 'dfins', ez: 22, shapes: [
        { k: 'fin', z: 24, r: 17, span: 24, root: 34, tip: 14, sweep: -8, angle: 135, c: '#f2c418' },
        { k: 'fin', z: 24, r: 17, span: 24, root: 34, tip: 14, sweep: -8, angle: 15, c: '#f2c418' },
        { k: 'label', x: 39, y: 10, z: 26, text: 'Dynamic fins ×3', reach: 60 },
      ] },
      { name: 'servos', ez: 46, shapes: [
        ...[255, 15, 135].map((a) => ({ k: 'box', x: Math.cos((a * Math.PI) / 180) * 9, y: Math.sin((a * Math.PI) / 180) * 9, z: 34, w: 8, d: 8, h: 10, c: '#2f6fd6' })),
        { k: 'label', x: 13, y: 3, z: 40, text: 'MG90S servos ×3', reach: 84 },
      ] },
      { name: 'body', ez: 70, shapes: [
        { k: 'cyl', z: 50, r: 16, h: 150, c: '#8f9399' },
        { k: 'cyl', z: 50, r: 16.4, h: 8, c: '#c8423a' },
        { k: 'box', x: 12, y: 12, z: 150, w: 2, d: 6, h: 8, c: '#1c1d20' },
        { k: 'label', x: 16, y: 0, z: 120, text: 'PVC body · 70 × 6 cm', reach: 82 },
      ] },
      { name: 'sfins', ez: 70, shapes: [
        { k: 'fin', z: 160, r: 16, span: 11, root: 24, tip: 10, sweep: 6, angle: 135, c: '#d4d7db' },
        { k: 'fin', z: 160, r: 16, span: 11, root: 24, tip: 10, sweep: 6, angle: 315, c: '#d4d7db' },
        { k: 'label', x: 19, y: -19, z: 170, text: 'Static fins ×2 (laser-cut)', reach: 54 },
      ] },
      { name: 'electronics', ez: 182, shapes: [
        { k: 'box', z: 90, w: 10, d: 26, h: 44, c: '#1f6b3a', top: '#2c8a4d' },
        { k: 'box', x: 6, y: 0, z: 118, w: 3, d: 12, h: 10, c: '#c9ccd1' },
        { k: 'label', x: 6, y: 6, z: 110, text: 'Custom PCB · ATmega328P + MPU6050 + GPS', reach: 64 },
      ] },
      { name: 'hatch', ez: 162, shapes: [
        { k: 'box', z: 160, w: 9, d: 12, h: 10, c: '#2f6fd6' },
        { k: 'cyl', z: 170, r: 11, h: 10, c: '#f2efe8' },
        { k: 'box', z: 180, w: 14, d: 14, h: 10, c: '#d7d3c8' },
        { k: 'label', x: 7, y: 7, z: 185, text: 'Hatch servo · parachute · 250 g payload', reach: 70 },
      ] },
      { name: 'nose', ez: 158, shapes: [
        { k: 'cone', z: 200, r: 16, r2: 3, h: 46, c: '#d98c4e' },
        { k: 'cone', z: 246, r: 3, r2: 0, h: 4, c: '#d98c4e' },
        { k: 'label', x: 10, y: 0, z: 214, text: '3D-printed nose', reach: 74 },
      ] },
    ],
    assembled: ['fuel', 'dfin-rear', 'base', 'dfins', 'body', 'sfins', 'nose'],
    states: {
      'at-a-glance': asm(),
      'see-it-in-action': asm(),
      'how-it-works': { mode: 'focus', primary: ['electronics', 'servos', 'dfins', 'dfin-rear'], secondary: ['hatch'], caption: 'PCB, servos and the stabilising fins' },
      process: { mode: 'focus', primary: ['nose', 'base', 'dfins', 'dfin-rear', 'sfins'], secondary: ['body'], caption: '3D-printed nose, base and fins; laser-cut static fins' },
      reflection: { mode: 'focus', primary: ['hatch', 'fuel'], lift: ['hatch'], caption: 'Where it fought back: the hatch release and the fuel' },
      team: asm(),
    },
  },
};
