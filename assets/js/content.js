/**
 * content.js — every word on the site lives here.
 *
 * Edit this file to change text, add projects or swap in real images. Nothing
 * else needs to change. Sources: Hillary's CV and voice note, her hydrogel
 * research poster, the APE final presentation (The Eigen Team) and the CAD
 * final presentation "The Fast Rider!" (Group 6). Originals: source-docs/.
 *
 * Images: wherever you see `art: '…'`, the site draws an illustration from the
 * project's model. To use a real photo instead, put the file in assets/img/
 * and use `src: 'assets/img/your-file.webp'`. Paths are always written from
 * the site root; pages inside /work/ fix them up automatically. Add
 * `fit: 'contain'` for charts, tables and renders that must not be cropped.
 * See README → "Adding photos".
 */

export const PERSON = {
  name: 'Hillary Adjoa Serwah Ampong',
  short: 'Hillary Ampong',
  headline: ['Hillary', 'Adjoa', 'Serwah', 'Ampong'],
  role: 'Mechanical Engineering student, Ashesi University',
  email: 'hillaryampong1@gmail.com',
  // The CV lists "hillary.ampong@ahesi.edu.gh" — almost certainly a typo for ashesi.
  schoolEmail: 'hillary.ampong@ashesi.edu.gh',
  linkedin: 'https://www.linkedin.com/in/hillary-ampong/',
  place: 'Ghana',
  // Lede: odd entries are emphasised (ink colour), even entries are plain.
  lede: [
    'Hillary Ampong is a Ghanaian',
    'mechanical engineering',
    'student at Ashesi University who learns how things work by',
    'modelling, testing and taking them apart.',
  ],
};

/* --------------------------------------------------------------------------
   Projects — each one gets a work card (if `featured`) and a case-study page
   at work/<slug>.html.
   Sections follow the Spotify Wheel write-up: at-a-glance → see-it-in-action
   → how-it-works → process → reflection → team. `summary` is the one-liner
   shown under each +/− heading in the left rail.
   -------------------------------------------------------------------------- */
export const PROJECTS = [
  {
    slug: 'korra',
    index: '01',
    featured: true,
    title: 'Korra Smart Water Sensor',
    tagline: 'Knowing where every litre of a shared tank goes.',
    kind: 'IoT · Sensors · CAD',
    tags: 'Sensors, ESP32, SolidWorks',
    blurb: 'A dual-channel flow monitor that tracks real-time water use from a shared polytank — two YF-S201 sensors, one ESP32, and an enclosure modelled in SolidWorks.',
    tint: ['#14263a', '#081019'],
    meta: {
      context: 'Ashesi University',
      year: 'Sept – Dec 2025',
      discipline: 'Embedded systems',
      areas: ['Sensing', 'Enclosure CAD'],
      role: ['Team Member', 'Assembly + SolidWorks'],
    },
    credits: [
      { k: 'Built at', v: ['Ashesi University'] },
      { k: 'Hardware', v: ['ESP32', 'YF-S201 ×2'] },
      { k: 'Modelled in', v: ['SolidWorks'] },
    ],
    hero: { art: 'exploded', caption: 'Korra, exploded: flow sensors, enclosure, standoffs, ESP32 and lid.' },
    sections: [
      {
        id: 'at-a-glance', title: 'At a Glance',
        summary: 'A dual-channel water monitor for a shared polytank.',
        body: [
          'Korra is a smart water monitoring system for a shared polytank. Two YF-S201 flow sensors sit on separate lines and report to a single ESP32, so the people sharing the tank can see real-time consumption on each line instead of guessing who used what.',
          'I assisted in assembling the dual-channel flow monitoring system, modelled the full assembly — components and enclosure housing — in SolidWorks, and helped make sure the team’s deliverables and reports were submitted on time.',
        ],
      },
      {
        id: 'see-it-in-action', title: 'See it in Action',
        summary: 'The system and its parts, view by view.',
        media: [
          { art: 'assembled', caption: 'Assembled unit on its two supply lines' },
          { art: 'how-it-works', caption: 'Sensing: two flow channels into one ESP32' },
          { art: 'process', caption: 'Enclosure housing and lid' },
          { art: 'exploded', caption: 'Full exploded assembly' },
        ],
      },
      {
        id: 'how-it-works', title: 'How It Works',
        summary: 'Rotor pulses → pulse counting → litres per line.',
        body: [
          'Each YF-S201 contains a small rotor and a Hall-effect sensor. As water flows through, the rotor spins and the sensor emits a train of pulses whose frequency rises with the flow rate.',
          'The ESP32 counts pulses on two inputs at once, converts them into flow rate and accumulated volume, and keeps the two channels separate — so each line from the tank has its own record, in real time.',
          'Running both channels through one microcontroller keeps the hardware compact while still giving per-line visibility, which is the whole point of a dual-channel design.',
        ],
        figure: { art: 'how-it-works', caption: 'Flow sensors and controller, highlighted.' },
      },
      {
        id: 'process', title: 'Build Process',
        summary: 'Assembly, then an enclosure modelled around real parts.',
        body: [
          'I helped assemble the system, then modelled the assembly in SolidWorks — starting from the sensors and controller and building the enclosure housing around them, so mating parts, cable routes and mounting points could be checked before anything was fabricated.',
          'Alongside the build, I kept an eye on the team’s deliverables and reports so they went in on time.',
        ],
        gallery: [
          { art: 'process', caption: 'Housing + lid' },
          { art: 'how-it-works', caption: 'Electronics' },
          { art: 'assembled', caption: 'Closed up' },
        ],
      },
      {
        id: 'reflection', title: 'What I Learned',
        summary: 'A sensor is half the job until it is housed and mounted.',
        body: [
          'Korra was a lesson in integration: a sensor that works on the bench is only half the job until it is housed, wired and mounted where it is actually used. Modelling the enclosure around real component dimensions made that gap visible early.',
        ],
      },
      {
        id: 'team', title: 'Team & Tools',
        summary: 'Who built it and what with.',
        facts: [
          { k: 'My role', v: 'Team member — assembly, SolidWorks modelling, deliverables' },
          { k: 'Hardware', v: 'ESP32, 2 × YF-S201 flow sensors' },
          { k: 'Software', v: 'SolidWorks' },
          { k: 'When', v: 'September – December 2025' },
        ],
      },
    ],
  },

  {
    slug: 'hydrogel',
    index: '02',
    featured: true,
    title: 'Hydrogel Absorption & Mechanics',
    tagline: 'Is the natural alternative always better?',
    kind: 'Research · Materials',
    tags: 'Materials research, Compression testing, Statistics',
    blurb: 'As the Standard Deviants, a team of three, we compared a synthetic (PVA–borax) and a natural (starch-based) hydrogel for water absorption, retention and mechanical strength, with agriculture in mind. Funded by Ashesi’s Department of Engineering.',
    tint: ['#0f2d35', '#071417'],
    // Source: research poster “Is the natural alternative always better?” (Standard Deviants)
    cover: { src: 'assets/img/hydrogel/lab.webp', alt: 'Hillary and a teammate preparing hydrogel samples in the lab' },
    coverHover: { src: 'assets/img/hydrogel/poster.webp' },
    meta: {
      context: 'Ashesi University',
      year: 'Nov – Dec 2024',
      discipline: 'Materials research',
      areas: ['Absorption & retention', 'Compression testing'],
      role: ['Team Member', 'Standard Deviants'],
    },
    credits: [
      { k: 'Team', v: ['Standard Deviants', '(team of three)'] },
      { k: 'Funded by', v: ['Ashesi Dept. of', 'Engineering'] },
      { k: 'Output', v: ['Research poster'] },
    ],
    hero: { src: 'assets/img/hydrogel/lab.webp', alt: 'Hillary and a teammate preparing hydrogel samples at a lab bench', caption: 'In the lab: preparing the hydrogel samples.' },
    sections: [
      {
        id: 'at-a-glance', title: 'At a Glance',
        summary: 'Synthetic vs natural hydrogels: water uptake, retention and strength.',
        body: [
          'Hydrogels have become valuable in agriculture for their ability to absorb and release water many times their weight. They hold water around a plant’s roots and release it, along with fertiliser, over time. But hydrogels vary: natural ones, like those made from starch, are valued for being biodegradable and environmentally friendly, while synthetic ones, like PVA-based hydrogels, offer consistent absorption and retention, as well as customisability.',
          'Our team, the Standard Deviants, asked whether the natural alternative is always better. We compared the water absorption, retention and mechanical properties of a synthetic and a natural hydrogel, and presented our findings in a research poster funded by Ashesi University’s Department of Engineering.',
        ],
        stats: [
          { v: '2', k: 'hydrogel formulations' },
          { v: '12.5 mL', k: 'per sample' },
          { v: '24 h', k: 'drying at 40 °C' },
          { v: '5%', k: 'significance level' },
        ],
      },
      {
        id: 'see-it-in-action', title: 'See it in Action',
        summary: 'The poster, the lab, and the science behind it.',
        media: [
          { src: 'assets/img/hydrogel/poster.webp', alt: 'The full research poster', caption: 'The poster: “Is the natural alternative always better?”', fit: 'contain' },
          { src: 'assets/img/hydrogel/lab.webp', alt: 'Preparing samples in the lab', caption: 'Preparing samples at the bench' },
          { src: 'assets/img/hydrogel/crosslinking.webp', alt: 'Diagram: water entering a cross-linked polymer to form a hydrogel', caption: 'Water swells a dry cross-linked polymer into a hydrogel', fit: 'contain' },
          { src: 'assets/img/hydrogel/agriculture.webp', alt: 'Diagram: hydrogels absorbing water and releasing fertiliser in soil', caption: 'Why it matters: absorbing water and releasing fertiliser in soil', fit: 'contain', bg: '#000' },
        ],
      },
      {
        id: 'how-it-works', title: 'Method',
        summary: 'Two formulations, dried, soaked, weighed, then compressed.',
        body: [
          'We hypothesised that the synthetic hydrogel would absorb water faster and in greater amounts per mass, and would be stiffer and tougher than the natural one.',
          'We prepared six 12.5 mL samples of two formulations: a synthetic hydrogel of 10% PVA and 10% borax (2:1), and a natural one of 15% starch, 10% borax and 5% PVA (2:1:0.5).',
          'After a 24-hour incubation at 40 °C to dry them, the samples were submerged in equal volumes of water until the first signs of breakdown appeared. Mass measurements tracked each sample’s swelling rate, peak swelling ratio, equilibrium water content (EWC) and water retention capacity (WRC).',
          'Compression tests then provided stress–strain data for calculating Young’s modulus, resilience, proportional limit and elastic strain limit. We used true stress and true strain, rather than engineering stress and strain, to calculate the elastic moduli, proportional limits and resilience.',
        ],
        figure: { src: 'assets/img/hydrogel/crosslinking.webp', alt: 'Polymer cross-linking diagram', caption: 'As the dry, cross-linked polymer absorbs water, the network swells into a hydrogel.', fit: 'contain' },
      },
      {
        id: 'process', title: 'Analysis',
        summary: 'Two-sample t-tests on every property.',
        body: [
          'We used two-sample t-tests at the 5% significance level to look for differences in swelling ratio, water uptake, EWC and WRC between the natural and synthetic hydrogels. The same tests compared their proportional limits, Young’s moduli and resilience.',
        ],
        gallery: {
          cols: 2,
          items: [
            { src: 'assets/img/hydrogel/fig1-swelling.webp', alt: 'Line chart of swelling ratio over time', caption: 'Figure 1: average swelling ratio of the synthetic and natural samples over time.', fit: 'contain' },
            { src: 'assets/img/hydrogel/fig2-swelling-uptake.webp', alt: 'Bar chart of peak swelling ratio and water uptake', caption: 'Figure 2: average peak swelling ratio and peak water uptake, synthetic (red) vs natural (blue).', fit: 'contain' },
            { src: 'assets/img/hydrogel/fig3-retention.webp', alt: 'Bar chart of water retention capacity and equilibrium water content', caption: 'Figure 3: average water retention capacity and equilibrium water content (%), synthetic (red) vs bio-based (blue).', fit: 'contain' },
            { src: 'assets/img/hydrogel/fig4-mechanical.webp', alt: 'Bar chart of proportional limit, Young’s modulus and resilience', caption: 'Figure 4: average proportional limit, Young’s modulus and resilience (kPa), synthetic (red) vs natural (blue).', fit: 'contain' },
          ],
        },
      },
      {
        id: 'reflection', title: 'Findings',
        summary: 'Synthetic absorbs more; natural is tougher.',
        body: [
          'Our statistical tests revealed significant differences in the hydrophilic properties of the natural and synthetic hydrogels. As hypothesised, the synthetic hydrogel had higher peak swelling ratios and swelled faster.',
          'Contrary to our second hypothesis, the natural hydrogel proved tougher, with a greater elastic modulus, proportional limit and resilience.',
          'So is the natural alternative always better? It depends on the job. Synthetic hydrogels absorbed water faster and held more, which makes them ideal for water-retention applications; natural hydrogels were mechanically tougher and more durable. These insights can guide hydrogel selection for specific agricultural needs, balancing efficiency and sustainability.',
        ],
      },
      {
        id: 'team', title: 'Team & Credits',
        summary: 'The Standard Deviants, funded by Ashesi Engineering.',
        facts: [
          { k: 'Team: Standard Deviants', v: 'Hillary Adjoa Serwah Ampong, Reuben Kwadwo Kwako Asare Badu, Autumn O’Cannor Gyamfua Essilfie' },
          { k: 'Funding', v: 'Department of Engineering, Ashesi University, Ghana' },
          { k: 'Methods', v: 'Swelling and retention tests, compression testing, two-sample t-tests' },
          { k: 'When', v: 'November – December 2024' },
        ],
        links: [
          { href: 'assets/docs/hydrogel-poster.pdf', label: 'Download the research poster (PDF, 1.6 MB)' },
        ],
        refs: [
          'Paggi, U. (2017). Mechanical properties of hydrogels for pillars fabrication and biological applications [Undergraduate thesis, Università degli Studi di Padova].',
          'Riedo, C., Caldera, F., Poli, T., & Chiantore, O. (n.d.). Poly(vinylalcohol)-borate hydrogels with improved features for the cleaning of cultural heritage surfaces. Heritage Science, 3(1). https://doi.org/10.1186/s40494-015-0053-2',
          'Song, B., & Sanborn, B. (n.d.). Relationship of compressive stress-strain response of engineering materials obtained at constant engineering and true strain rates. Sandia National Laboratories. SAND2018-1933J.',
        ],
      },
    ],
  },

  {
    slug: 'film-revival',
    index: '03',
    featured: true,
    title: 'Project Film Revival',
    tagline: 'Leading a team from a problem worth solving to a minimum viable product.',
    kind: 'Design · Entrepreneurship',
    tags: 'Team lead, Human-centred design, MVP',
    blurb: 'A Foundations of Design & Entrepreneurship project at Ashesi, where I led the team and helped design our minimum viable product.',
    tint: ['#2b1712', '#120806'],
    meta: {
      context: 'Ashesi · FDE course',
      year: '',   // TODO(Hillary): add the semester
      discipline: 'Design + entrepreneurship',
      areas: ['Research', 'MVP design'],
      role: ['Team Lead', 'MVP design'],
    },
    credits: [
      { k: 'Course', v: ['Foundations of Design', '& Entrepreneurship'] },
      { k: 'My role', v: ['Team Lead'] },
      { k: 'Output', v: ['Minimum viable product'] },
    ],
    hero: { art: 'exploded', caption: 'The project as a stack: empathise, define, ideate, prototype — and the MVP on top.' },
    sections: [
      {
        id: 'at-a-glance', title: 'At a Glance',
        summary: 'I led the team and helped design the MVP.',
        body: [
          'Project Film Revival came out of my Foundations of Design and Entrepreneurship (FDE) course at Ashesi. I led the team through the course’s design process and helped design our minimum viable product — the smallest version of the idea we could put in front of real people to learn from.',
        ],
      },
      {
        id: 'see-it-in-action', title: 'See it in Action',
        summary: 'From research to a working MVP.',
        media: [
          { art: 'assembled', caption: 'The full process, stacked' },
          { art: 'how-it-works', caption: 'Understand → define → ideate' },
          { art: 'process', caption: 'Prototype and MVP' },
          { art: 'exploded', caption: 'Every stage, pulled apart' },
        ],
      },
      {
        id: 'how-it-works', title: 'The Approach',
        summary: 'Human-centred design, stage by stage.',
        body: [
          'FDE teaches human-centred design: understand the people you are designing for, define the real problem, generate ideas, then prototype and test. Each stage narrows the idea until what is left is worth building.',
        ],
        figure: { art: 'how-it-works', caption: 'The early stages carry the most weight.' },
      },
      {
        id: 'process', title: 'Building the MVP',
        summary: 'Deciding what the MVP must include — and leave out.',
        body: [
          'As team lead I kept the work moving between stages — dividing tasks, setting checkpoints and keeping decisions grounded in what we learned from the people we spoke to.',
          'On the MVP, I helped decide what it had to include to test our core assumption, and just as importantly what it could leave out.',
        ],
        gallery: [
          { art: 'how-it-works', caption: 'Research' },
          { art: 'process', caption: 'Prototype' },
          { art: 'assembled', caption: 'Together' },
        ],
      },
      {
        id: 'reflection', title: 'What I Learned',
        summary: 'Leading people, not just a plan.',
        body: [
          'Leading peers is different from leading a plan. The plan is the easy part; keeping a team aligned, motivated and honest about what the evidence says is the real work — and the part I learned most from.',
        ],
      },
      {
        id: 'team', title: 'Team & Tools',
        summary: 'The course, the role, the output.',
        facts: [
          { k: 'My role', v: 'Team lead; MVP design' },
          { k: 'Course', v: 'Foundations of Design & Entrepreneurship, Ashesi' },
          { k: 'Method', v: 'Human-centred design' },
          { k: 'Output', v: 'Minimum viable product' },
        ],
      },
    ],
  },

  {
    slug: 't2d-model',
    index: '04',
    featured: true,
    title: 'Modelling Type 2 Diabetes',
    tagline: 'Seventeen ODE solvers, one stiff model, and the solver that held up.',
    kind: 'MATLAB · Numerical methods',
    tags: 'MATLAB, ODE solvers, Statistical testing',
    blurb: 'With The Eigen Team, I modelled obesity-induced Type 2 diabetes mellitus in MATLAB, benchmarked 17 ODE solvers against ode15s using statistical tests and error analysis, and found ode23s to be the next best.',
    tint: ['#161a2b', '#090a12'],
    // Source: APE final presentation “Obesity Induced Type 2 Diabetes Mellitus” (The Eigen Team, 28 April 2025)
    coverHover: { src: 'assets/img/t2d/insulin-plot.webp' },
    meta: {
      context: 'Ashesi · APE course',
      year: 'Apr 2025',
      discipline: 'Mathematical modelling',
      areas: ['ODE modelling', 'Solver benchmarking'],
      role: ['Team Member', 'The Eigen Team'],
    },
    credits: [
      { k: 'Team', v: ['The Eigen Team', '(four members)'] },
      { k: 'Built in', v: ['MATLAB'] },
      { k: 'Presented', v: ['28 April 2025'] },
    ],
    hero: { src: 'assets/img/t2d/insulin-plot.webp', alt: 'MATLAB plot of insulin concentration over 12 hours', caption: 'Insulin concentration (g/cm³) over a simulated 12 hours, from our MATLAB model.', fit: 'contain' },
    sections: [
      {
        id: 'at-a-glance', title: 'At a Glance',
        summary: 'A MATLAB model of obesity-induced Type 2 diabetes, and a solver shoot-out.',
        body: [
          'Diabetes is a global health challenge, and mathematical modelling of glucose–insulin dynamics can guide better treatments.',
          'For our APE final project, my team, The Eigen Team, used MATLAB to numerically solve a model of obesity-induced Type 2 diabetes mellitus involving several blood metabolites and hormones. We compared different solvers, then visualised the results through plots and animations.',
        ],
        stats: [
          { v: '17', k: 'ODE solvers compared' },
          { v: '5', k: 'statistical tests per pair' },
          { v: '5', k: 'error metrics' },
          { v: '12 h', k: 'simulated window' },
        ],
      },
      {
        id: 'see-it-in-action', title: 'See it in Action',
        summary: 'Plots and animated MATLAB figures from the model.',
        media: [
          { src: 'assets/img/t2d/insulin-plot.webp', alt: 'Insulin over time', caption: 'Insulin over 12 hours', fit: 'contain' },
          { src: 'assets/img/t2d/anim-1.webp', alt: 'Animated MATLAB figure, frame', caption: 'Animated solution, variable 1', fit: 'contain' },
          { src: 'assets/img/t2d/anim-3.webp', alt: 'Animated MATLAB figure, frame', caption: 'Animated solution, variable 2', fit: 'contain' },
          { src: 'assets/img/t2d/anim-2.webp', alt: 'Animated MATLAB figure, frame', caption: 'Animated solution, variable 3', fit: 'contain' },
        ],
      },
      {
        id: 'how-it-works', title: 'The Model',
        summary: 'Coupled ODEs for glucose, insulin and more, solved with ode15s.',
        body: [
          'The model is a system of coupled ordinary differential equations. Its parameters describe how glucose moves through the body: a meal source, early elimination, consumption through GLUT-4 and production through GLUT-2. The rates are given per day and converted to hours.',
          'We set initial values for each quantity the model tracks, including glucose and insulin, and collected them into one initial-state vector. We then simulated a 12-hour window, solved the system with ode15s, and plotted each variable over time.',
        ],
        gallery: {
          cols: 2,
          items: [
            { src: 'assets/img/t2d/code-1.webp', alt: 'MATLAB code: parameters and initial conditions', caption: 'Parameters, initial conditions and the 12-hour time span', fit: 'contain' },
            { src: 'assets/img/t2d/code-2.webp', alt: 'MATLAB code: equations, ode15s call and plotting', caption: 'The ODE system, the ode15s call, and plotting', fit: 'contain' },
          ],
        },
      },
      {
        id: 'process', title: 'Comparing Solvers',
        summary: '17 solvers vs ode15s: 5 statistical tests, then 5 error metrics.',
        body: [
          'Using ode15s as the reference solution, we compared it with 16 other MATLAB ODE solvers, 17 in total. For each pair we ran five statistical tests: the t-test, the F-test for variances, the Wilcoxon signed-rank test, the Kolmogorov–Smirnov test and the Ansari–Bradley test.',
          'Wherever a test detected a statistically significant difference, we followed up with five error metrics: mean absolute error (MAE), mean squared error (MSE), root mean squared error (RMSE), maximum absolute error (MaxAE) and mean absolute percentage error (MAPE). MAPE put the solvers into categories, and the average of MSE, MAE, RMSE and MaxAE picked the best.',
          'The error analysis put those differences in perspective. In the examples below, mean absolute errors were on the order of 10⁻²⁰ and MAPE rounded to 0.0000%: statistically detectable, but numerically tiny.',
        ],
        gallery: {
          cols: 2,
          items: [
            { src: 'assets/img/t2d/solver-plan.webp', alt: 'Benchmark, error analysis, pick the best', caption: 'The plan: benchmark against ode15s, analyse errors, pick the best', fit: 'contain' },
            { src: 'assets/img/t2d/stats-ode23s.webp', alt: 'Statistical test table: ode15s vs ode23s', caption: 'Statistical tests: ode15s vs ode23s', fit: 'contain' },
            { src: 'assets/img/t2d/stats-ode23t.webp', alt: 'Statistical test table: ode15s vs ode23t', caption: 'Statistical tests: ode15s vs ode23t', fit: 'contain' },
            { src: 'assets/img/t2d/stats-ode23tb.webp', alt: 'Statistical test table: ode15s vs ode23tb', caption: 'Statistical tests: ode15s vs ode23tb', fit: 'contain' },
            { src: 'assets/img/t2d/errors-1.webp', alt: 'Error metrics table', caption: 'Error metrics where a difference was detected', fit: 'contain' },
            { src: 'assets/img/t2d/errors-2.webp', alt: 'Error metrics table', caption: 'Error metrics, a second comparison', fit: 'contain' },
          ],
        },
      },
      {
        id: 'reflection', title: 'Findings & Lessons',
        summary: 'ode23s came second; stiff equations defeat explicit solvers.',
        body: [
          'We found ode23s to be the next best solver after our original choice, ode15s, which delivered superior accuracy. Visualisations like phase planes and animations brought the model to life.',
        ],
        list: [
          'Stiffness: the glucose–insulin ODEs are stiff, which causes numerical instability in explicit solvers.',
          'Solver limits: explicit solvers like Euler and RK4 failed to converge, so implicit solvers like ode15s were necessary.',
          'Computational cost: the simulations were resource-intensive and slowed MATLAB down on standard hardware.',
          'Next time: run the simulations on more powerful hardware, such as a high-performance computing cluster.',
        ],
        after: [
          'Looking ahead, integrating real patient data and optimising solvers for real-time use could transform diabetes management.',
        ],
      },
      {
        id: 'team', title: 'Team & Credits',
        summary: 'The Eigen Team, April 2025.',
        facts: [
          { k: 'The Eigen Team', v: 'Maame Kraba Obosu, Hillary Ampong, Jennifer Emefa Agbedor, Ebubechukwu Ikeji' },
          { k: 'Tools', v: 'MATLAB: ode15s and 16 other ODE solvers' },
          { k: 'Course', v: 'APE final project, Ashesi University' },
          { k: 'Presented', v: '28 April 2025' },
        ],
      },
    ],
  },

  {
    slug: 'motorcycle',
    index: '05',
    featured: false,
    title: 'Motorcycle System Design',
    tagline: '“The Fast Rider!” A complete motorcycle, modelled part by part in SolidWorks.',
    kind: 'CAD · SolidWorks',
    tags: 'SolidWorks, Assemblies, Motion study',
    blurb: 'Group 6’s CAD final project: a complete motorcycle modelled in SolidWorks, from individual parts to five subassemblies, a main assembly and a motion study of the engine. I modelled the engine and its subassembly.',
    tint: ['#1c2738', '#0a0f16'],
    // Source: CAD final presentation “The Fast Rider!” (Group 6)
    cover: { src: 'assets/img/motorcycle/assembly-1.webp', alt: 'The Fast Rider motorcycle, main SolidWorks assembly' },
    meta: {
      context: 'Ashesi · CAD course',
      year: 'Oct – Dec 2024',
      discipline: 'Mechanical design',
      areas: ['Part modelling', 'Assembly + motion'],
      role: ['Team Member', 'Engine + subassembly'],
    },
    credits: [
      { k: 'Team', v: ['Group 6 (six members)'] },
      { k: 'Modelled in', v: ['SolidWorks'] },
      { k: 'Presented', v: ['19 December'] },
    ],
    hero: { src: 'assets/img/motorcycle/assembly-1.webp', alt: 'Main assembly of the Fast Rider in SolidWorks', caption: 'The Fast Rider: the main assembly in SolidWorks.', fit: 'contain' },
    sections: [
      {
        id: 'at-a-glance', title: 'At a Glance',
        summary: 'A whole motorcycle in SolidWorks; my part was the engine.',
        body: [
          'For our CAD final project, Group 6 designed “The Fast Rider!”, a complete motorcycle modelled in SolidWorks. We built it from individual parts up to subassemblies, a full main assembly, and a motion study of the engine.',
          'I modelled the engine and its subassembly, and collaborated on system integration during the final team assembly and presentation.',
          'We pitched the bike as a campus ride service: quick trips to Berekuso and back for students, at 20 cedis a trip, with convenience, speed, affordability and reliability as the selling points.',
        ],
        stats: [
          { v: '16', k: 'named parts, plus engine components' },
          { v: '5', k: 'subassemblies' },
          { v: '6', k: 'weeks, 5 Nov – 19 Dec' },
          { v: '6', k: 'team members' },
        ],
      },
      {
        id: 'see-it-in-action', title: 'See it in Action',
        summary: 'The main assembly and the engine motion study.',
        media: [
          { src: 'assets/img/motorcycle/assembly-1.webp', alt: 'Main assembly, side view', caption: 'Main assembly, three-quarter view', fit: 'contain' },
          { src: 'assets/img/motorcycle/assembly-2.webp', alt: 'Main assembly, front view', caption: 'Main assembly, front view', fit: 'contain' },
          { src: 'assets/img/motorcycle/motion-engine.webp', alt: 'Motion study of the engine with a transparent block', caption: 'Motion study of the engine', fit: 'contain' },
          { src: 'assets/img/motorcycle/solidworks-wip.webp', alt: 'SolidWorks window with the motorcycle in progress', caption: 'Work in progress in SolidWorks', fit: 'contain' },
        ],
      },
      {
        id: 'how-it-works', title: 'The Engine',
        summary: 'Piston, rod, flywheel, valves: the parts I worked on.',
        body: [
          'An engine is a chain of mechanisms. The piston’s straight-line motion becomes rotation through the connecting rod and crank, while the valves, gear chain and sprockets keep everything in time, all held in alignment by the engine block.',
          'Modelling it means getting each of those relationships right, because every mate is a claim about how two real parts meet. The motion study let us check that the engine actually moves the way it should.',
        ],
        parts: [
          { src: 'assets/img/motorcycle/piston.webp', label: 'Piston' },
          { src: 'assets/img/motorcycle/connecting-rod.webp', label: 'Connecting rod' },
          { src: 'assets/img/motorcycle/valve.webp', label: 'Valve' },
          { src: 'assets/img/motorcycle/flywheel.webp', label: 'Flywheel' },
          { src: 'assets/img/motorcycle/gear-chain.webp', label: 'Gear chain' },
        ],
        figure: { src: 'assets/img/motorcycle/motion-engine.webp', alt: 'Engine motion study', caption: 'Motion study of the engine: a transparent block shows the moving internals.', fit: 'contain' },
      },
      {
        id: 'process', title: 'Build Process',
        summary: 'Parts → subassemblies → main assembly, over six weeks.',
        body: [
          'We worked in stages: first individual parts and their drawings, then subassemblies, then the full motorcycle.',
        ],
        timeline: [
          { when: '5 – 16 Nov', what: 'Part making: modelling and drawing every part' },
          { when: '17 Nov – 2 Dec', what: 'Subassemblies and drawings' },
          { when: '3 – 7 Dec', what: 'Main assembly of all the subassemblies' },
          { when: '8 – 18 Dec', what: 'Buffer period: wrapping up and building the slides' },
          { when: '19 Dec', what: 'Presentation' },
        ],
        partsTitle: 'Parts made',
        parts: [
          { src: 'assets/img/motorcycle/chassis.webp', label: 'Chassis' },
          { src: 'assets/img/motorcycle/rim.webp', label: 'Rim' },
          { src: 'assets/img/motorcycle/tyre.webp', label: 'Tyre' },
          { src: 'assets/img/motorcycle/disk-brake.webp', label: 'Disk brake' },
          { src: 'assets/img/motorcycle/exhaust.webp', label: 'Exhaust' },
          { src: 'assets/img/motorcycle/headlight.webp', label: 'Headlight' },
          { src: 'assets/img/motorcycle/handlebars.webp', label: 'Handlebars' },
          { src: 'assets/img/motorcycle/mirror.webp', label: 'Mirror' },
          { src: 'assets/img/motorcycle/seat.webp', label: 'Seat' },
          { src: 'assets/img/motorcycle/mudguard.webp', label: 'Mudguard' },
          { src: 'assets/img/motorcycle/foot-peg.webp', label: 'Foot peg' },
        ],
        parts2Title: 'Subassemblies',
        parts2: [
          { src: 'assets/img/motorcycle/sub-frame.webp', label: 'Frame' },
          { src: 'assets/img/motorcycle/sub-wheel.webp', label: 'Wheel' },
          { src: 'assets/img/motorcycle/sub-engine.webp', label: 'Engine' },
          { src: 'assets/img/motorcycle/sub-engine-block.webp', label: 'Engine block' },
          { src: 'assets/img/motorcycle/sub-rear-shock.webp', label: 'Rear shock absorber' },
        ],
        tableTitle: 'Key SolidWorks features used',
        table: {
          head: ['Feature', 'What we used it for'],
          rows: [
            ['Loft and Sweep', 'Creating intricate curves and complex shapes'],
            ['Extrude Base and Cut', 'Adding or removing material along a straight path'],
            ['Fillet', 'Rounding edges and transitions for smoothness and aesthetics'],
            ['Wrap', 'Mapping sketches onto curved surfaces to emboss, deboss or cut'],
            ['Linear, Circular & Curve Patterns', 'Repeating features along a line, around an axis, or along a curve'],
            ['Mirror', 'Copying features or bodies symmetrically across a plane'],
            ['Reference Geometry', 'Planes, axes and points for precise sketching and alignment'],
            ['Parametric Modeling', 'Precise, parameter-driven design changes'],
            ['Assembly Mates', 'Standard (coincident, parallel, perpendicular, concentric), advanced (width) and mechanical (gears, cams)'],
            ['Motion Analysis', 'Testing and simulating the moving parts'],
          ],
        },
      },
      {
        id: 'reflection', title: 'Challenges & Lessons',
        summary: 'No tutorial, no reference parts, and a team to coordinate.',
        body: [
          'There was no comprehensive video to follow and no reference for many parts, so we worked from similar models and researched together. We broke complex geometry down into smaller parts, and kept the timeline adjustable when things slipped.',
        ],
        table: {
          head: ['Challenge', 'How we handled it'],
          rows: [
            ['No comprehensive video to follow', 'Used similar models as references'],
            ['Unavailable part references', 'Collaborative research'],
            ['Timeline disruptions', 'An adjustable timeline'],
            ['Complex geometries', 'Breaking complex parts down'],
            ['Team coordination', 'Frequent updates'],
          ],
        },
        after: [
          'What we took away: scaling mastery, problem-solving, time management, teamwork and communication, more advanced SolidWorks skills, and the habit of always having a backup plan.',
        ],
      },
      {
        id: 'team', title: 'Team & Credits',
        summary: 'Group 6.',
        facts: [
          { k: 'Group 6', v: 'Hillary, Sedem, Rachel, Yoofi, Sarah, Roger' },
          { k: 'My role', v: 'Engine and its subassembly; system integration' },
          { k: 'Tools', v: 'SolidWorks: parts, drawings, assemblies, motion analysis' },
          { k: 'Presented', v: '19 December 2024' },
        ],
        links: [
          { href: 'assets/docs/fast-rider-cad-presentation.pdf', label: 'Download the final presentation (PDF, 4.8 MB)' },
        ],
      },
    ],
  },

  {
    slug: 'shuttle',
    index: '06',
    featured: false,
    title: 'Engineering Shuttle',
    tagline: 'Designed in SolidWorks, printed to the millimetre, written up in full.',
    kind: 'CAD · 3D printing',
    tags: 'SolidWorks, 3D printing, Technical writing',
    blurb: 'A team shuttle project: I designed key components in SolidWorks, 3D printed them with care for accurate measurements, and authored the team’s final report.',
    tint: ['#2a1c12', '#100a06'],
    meta: {
      context: 'Ashesi University',
      year: 'Apr 2024',
      discipline: 'Design + fabrication',
      areas: ['CAD', '3D printing'],
      role: ['Team Member', 'Final report author'],
    },
    credits: [
      { k: 'Modelled in', v: ['SolidWorks'] },
      { k: 'Made with', v: ['3D printing'] },
      { k: 'Wrote', v: ['Final team report'] },
    ],
    hero: { art: 'exploded', caption: 'Shuttle, exploded: wheels, chassis, drive, printed parts, body.' },
    sections: [
      {
        id: 'at-a-glance', title: 'At a Glance',
        summary: 'Key components designed, printed and documented.',
        body: [
          'For our team’s shuttle I used SolidWorks to design key components, 3D printed them with attention to accurate measurements, and authored the team’s comprehensive final report.',
        ],
      },
      {
        id: 'see-it-in-action', title: 'See it in Action',
        summary: 'The shuttle, assembled and apart.',
        media: [
          { art: 'assembled', caption: 'Assembled shuttle' },
          { art: 'how-it-works', caption: 'Drive and chassis' },
          { art: 'process', caption: 'Printed components' },
          { art: 'exploded', caption: 'Full explode' },
        ],
      },
      {
        id: 'how-it-works', title: 'How It Works',
        summary: 'A chassis, a drive, and parts that hold it together.',
        body: [
          'The shuttle comes down to a chassis, a drive, and the components that hold everything in place. The parts I designed had to fit the rest of the build exactly — which is where measurement and tolerance came in.',
        ],
        figure: { art: 'how-it-works', caption: 'Drive, chassis and wheels.' },
      },
      {
        id: 'process', title: 'Build Process',
        summary: 'Design → print → measure → report.',
        body: [
          'I modelled the components in SolidWorks, then 3D printed them, checking measurements so printed parts matched their designs.',
          'I then wrote the team’s final report, documenting the design and build from start to finish.',
        ],
        gallery: [
          { art: 'process', caption: 'Printed parts' },
          { art: 'how-it-works', caption: 'Drive' },
          { art: 'assembled', caption: 'Complete' },
        ],
      },
      {
        id: 'reflection', title: 'What I Learned',
        summary: 'Printed is not the same as designed.',
        body: [
          'A 3D printer does not print exactly what you draw. Measuring printed parts against the model — and adjusting — was my first real lesson in tolerances.',
        ],
      },
      {
        id: 'team', title: 'Team & Tools',
        summary: 'SolidWorks, a printer and a report.',
        facts: [
          { k: 'My role', v: 'Component design, 3D printing, final report' },
          { k: 'Tools', v: 'SolidWorks, 3D printing' },
          { k: 'When', v: 'April 2024' },
        ],
      },
    ],
  },
];

/* --------------------------------------------------------------------------
   Side builds are listed as hover rows on the home page. Everything below is
   the About page (about.html), laid out after lucaslima.design/about.
   Rows: `icon` picks a small line icon (ICONS in about.js); `glyph` picks the
   generated hover image (GLYPHS in art.js) unless you give `image`.
   -------------------------------------------------------------------------- */
export const SIDE_BUILDS = ['motorcycle', 'shuttle'];   // projects listed as rows rather than cards

export const ABOUT = {
  title: 'I’m Hillary, a mechanical engineering student in Berekuso, Ghana.',
  // Paragraphs. [text, 'slug'] pairs inside a paragraph become links to case studies.
  body: [
    ['I study Mechanical Engineering at Ashesi University and expect to graduate in 2027. I learn best with my hands on the problem — modelling parts in SolidWorks, 3D printing them, testing materials, or working on an engine in a workshop.'],
    ['I’ve interned at J.A. Plant Pool, in the light-duty vehicle workshop, and in the Air Traffic Safety Department of the Ghana Civil Aviation Authority — where I learnt so many things.'],
    ['Outside class I serve as a peer coach and a student first responder, and I once moderated Engineering Chat and Chop for the Classes of ’28 and ’29.'],
    ['Some projects I’m proud of: ', ['research on hydrogels', 'hydrogel'], ', leading ', ['Project Film Revival', 'film-revival'], ', and a ', ['MATLAB model of Type 2 diabetes', 't2d-model'], '.'],
  ],
  // Portrait for the About collage (from the APE team slide). Set to null to show the "HA" monogram instead.
  portrait: 'assets/img/hillary.webp',
};

export const EXPERIENCE = [
  {
    title: 'J.A. Plant Pool Ghana Ltd',
    role: 'Mechanical Engineering Intern · Light-duty vehicle workshop',
    desc: 'Servicing and repairing light-duty vehicles: oil and filter changes, system checks and troubleshooting alongside the mechanics.',
    when: 'Jul – Aug 2025',
    icon: 'wrench', glyph: 'workshop', tint: ['#2b1712', '#100806'],
  },
  {
    title: 'Ghana Civil Aviation Authority',
    role: 'Intern · Air Traffic Safety Department',
    desc: 'An internship in the Authority’s Air Traffic Safety Department.',
    when: '',   // TODO(Hillary): add the dates
    icon: 'tower', glyph: 'tower', tint: ['#14263a', '#081019'],
  },
];

export const LEADERSHIP = [
  {
    title: 'Peer Coach',
    role: 'Ashesi University · about 20 freshmen so far',
    desc: 'Guiding freshmen through the move from high school to university, pointing them to the Writing and Math centres and helping them build study strategies.',
    when: 'Oct 2025 – Present',
    icon: 'compass', glyph: 'books', tint: ['#1c2330', '#0a0d12'],
  },
  {
    title: 'Student First Responder',
    role: 'Ashesi University',
    desc: 'Peer education on consent and bystander intervention, and a confidential bridge to International Programs and Campus Cohesion for incident referrals.',
    when: 'Jul 2025 – Present',
    icon: 'cross', glyph: 'firstaid', tint: ['#2a1414', '#100707'],
  },
  {
    title: 'Buddy Up Volunteer',
    role: 'Ashesi University · four freshmen',
    desc: 'A structured peer mentorship easing four Ghanaian freshmen’s social and cultural adjustment.',
    when: 'Jan 2025 – May 2026',
    icon: 'people', glyph: 'buddies', tint: ['#13232a', '#070f12'],
  },
  {
    title: 'Engineering Chat & Chop',
    role: 'Moderator · Classes of ’28 and ’29',
    desc: 'Moderated the programme for the engineering Classes of ’28 and ’29.',
    when: '',
    icon: 'mic', glyph: 'chatchop', tint: ['#2a1d12', '#100b06'],
  },
];

export const EDUCATION = [
  {
    title: 'Ashesi University',
    role: 'BSc. Mechanical Engineering · Berekuso, Eastern Region',
    desc: 'BSc. Mechanical Engineering.',
    when: 'Expected 2027',
    icon: 'building', glyph: 'campus', tint: ['#2a1712', '#100906'],
  },
  {
    title: 'Ghana Christian International High School',
    role: 'O Level and A Level · Sota, Greater Accra',
    desc: 'O Level and A Level.',
    when: '2019 – 2023',
    icon: 'book', glyph: 'school', tint: ['#14262a', '#081012'],
  },
];

// Grouped like Lucas Lima's "Tech stack".
export const TOOLKIT = [
  { group: 'Design & fabrication', items: [['SolidWorks', 'cube'], ['3D printing', 'printer'], ['Workshop tools', 'wrench']] },
  { group: 'Modelling & programming', items: [['MATLAB', 'wave'], ['Python · entry level', 'braces'], ['C · entry level', 'terminal']] },
  { group: 'Productivity', items: [['Microsoft Office · intermediate', 'doc']] },
  { group: 'Languages', items: [['English · advanced', 'speech']] },
];

export const projectBySlug = (slug) => PROJECTS.find((p) => p.slug === slug);
