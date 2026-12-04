/**
 * content.js: every word on the site lives here.
 *
 * Edit this file to change text, add projects or swap in real images. Nothing
 * else needs to change. Sources: Hillary's CV and voice note, her hydrogel
 * research poster, the DE/NM final presentation (The Eigen Team), the CAD
 * final presentation "The Fast Rider!" (Group 6), the FDE final deck "Film Focus
 * Marketing" (Project Film Revival) and the AU Panther Shuttle
 * report + Arduino code (Team 6). Originals: source-docs/ and the shuttle
 * folder, both git-ignored.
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
  // The CV lists "hillary.ampong@ahesi.edu.gh", almost certainly a typo for ashesi.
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
   Projects: each one gets a work card (if `featured`) and a case-study page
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
    blurb: 'A dual-channel flow monitor that tracks real-time water use from a shared polytank: two YF-S201 sensors, one ESP32, and an enclosure modelled in SolidWorks.',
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
          'I assisted in assembling the dual-channel flow monitoring system, modelled the full assembly (components and enclosure housing) in SolidWorks, and helped make sure the team’s deliverables and reports were submitted on time.',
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
          'The ESP32 counts pulses on two inputs at once, converts them into flow rate and accumulated volume, and keeps the two channels separate, so each line from the tank has its own record, in real time.',
          'Running both channels through one microcontroller keeps the hardware compact while still giving per-line visibility, which is the whole point of a dual-channel design.',
        ],
        figure: { art: 'how-it-works', caption: 'Flow sensors and controller, highlighted.' },
      },
      {
        id: 'process', title: 'Build Process',
        summary: 'Assembly, then an enclosure modelled around real parts.',
        body: [
          'I helped assemble the system, then modelled the assembly in SolidWorks, starting from the sensors and controller and building the enclosure housing around them, so mating parts, cable routes and mounting points could be checked before anything was fabricated.',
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
          { k: 'My role', v: 'Team member: assembly, SolidWorks modelling, deliverables' },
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
    tagline: 'FilmFocus Marketing: guerrilla marketing for Ghanaian film creatives.',
    kind: 'Design · Entrepreneurship',
    tags: 'Venture design, MVP website, Guerrilla marketing',
    blurb: 'An FDE venture: FilmFocus Marketing, a service that helps Ghanaian film creatives market their work with tailored guerrilla techniques. I worked in product development on our MVP website, then we launched, ran a Market Day film screening and turned a profit.',
    tint: ['#14243f', '#080e1a'],
    // Source: FDE final presentation “Film Focus Marketing” (2024). People appear in many slides;
    // only people-free images are used, and the customer persona is described without a name.
    cover: { src: 'assets/img/film-revival/cover.webp', alt: 'The FilmFocus Marketing flyer and the poem-and-QR poster for the film RED' },
    coverHover: { src: 'assets/img/film-revival/market-day-board.webp' },
    meta: {
      context: 'Ashesi · FDE course',
      year: '2024',
      discipline: 'Design + entrepreneurship',
      areas: ['Venture design', 'Marketing'],
      role: ['Product Development', 'MVP website'],
    },
    credits: [
      { k: 'Venture', v: ['FilmFocus Marketing'] },
      { k: 'Team', v: ['Ten members'] },
      { k: 'Market Day', v: ['2 August 2024'] },
    ],
    hero: { src: 'assets/img/film-revival/hero.webp', alt: 'The FilmFocus Marketing flyer, a poem-and-QR guerrilla poster, and the Market Day screening poster', caption: 'The brand, the guerrilla marketing, and the Market Day screening.', fit: 'contain', bg: '#f6f5f1' },
    sections: [
      {
        id: 'at-a-glance', title: 'At a Glance',
        summary: 'A film-marketing venture, from problem to Market Day profit.',
        body: [
          'Project Film Revival came out of my Foundations of Design and Entrepreneurship (FDE) course at Ashesi. Our team started from a problem: Ghanaian films get limited engagement because Ghanaian content is advertised inefficiently.',
          'Our answer was FilmFocus Marketing, a service that lets Ghanaian creatives partner with us to market their content effectively. We provide customised marketing services using guerrilla marketing techniques, tailored to each creative’s preferences, target audience and desired brand perception.',
          'I worked in product development, helping design our minimum viable product: the FilmFocus Marketing website, where creatives could find and book our services.',
        ],
        stats: [
          { v: '₵30.68M', k: 'total addressable market' },
          { v: '₵4.9M', k: 'serviceable obtainable market' },
          { v: '₵252', k: 'profit on Market Day' },
          { v: '10', k: 'team members' },
        ],
      },
      {
        id: 'see-it-in-action', title: 'See it in Action',
        summary: 'Flyer, street marketing, and the Market Day screening.',
        media: [
          { src: 'assets/img/film-revival/flyer.webp', alt: 'FilmFocus Marketing flyer: tailored marketing strategies for film creatives', caption: 'The FilmFocus Marketing flyer', fit: 'contain', bg: '#0f47a8' },
          { src: 'assets/img/film-revival/market-day-board.webp', alt: 'Hand-lettered FilmFocus Marketing board at Market Day', caption: 'Our hand-lettered board at Market Day' },
          { src: 'assets/img/film-revival/qr-poem-poster.webp', alt: 'A poem teaser for the film RED with a QR code', caption: 'Guerrilla marketing: a poem teaser and QR code for RED', fit: 'contain', bg: '#8a4a2a' },
          { src: 'assets/img/film-revival/event-poster.webp', alt: 'Poster for the film screening of RED and a talk with Larry ‘KLM’ Boafo', caption: 'The Market Day screening of RED, with a talk from its filmmaker', fit: 'contain', bg: '#d9d9d9' },
        ],
      },
      {
        id: 'how-it-works', title: 'The Venture',
        summary: 'Who we served, what we offered, and how the business works.',
        body: [
          'We designed for a specific kind of customer: a small-time film creative, about 30, with a university degree in performing arts. They love what they do, have an audience of under 1,000 consistent viewers, and are interested in new and unique ways to market their work.',
        ],
        list: [
          'Their pains: distribution hurdles, limited funding, and standing out in a crowded market.',
          'Their goals: gain recognition, build a larger audience, and secure future funding.',
          'Their traits: passionate, risk-taking, resourceful and tech-savvy.',
        ],
        after: [
          'Value creation came from customised marketing strategies tailored to Ghanaian film creatives, to raise their visibility and success. Value delivery came through our online platform, which let creatives book our services seamlessly. To judge the MVP, we tracked three questions: how many people visited the site, what feedback they gave, and how many booked our services.',
        ],
        tableTitle: 'Business Model Canvas',
        table: {
          head: ['Block', 'FilmFocus Marketing'],
          rows: [
            ['Customer segments', 'Independent filmmakers; film production companies; film festivals and event organisers; actors, directors and other film creatives'],
            ['Value propositions', 'Tailored marketing strategies that align with each creative’s vision and goals; expertise in reaching and engaging the desired audience; high-quality promotional content that stands out in a competitive market'],
            ['Channels', 'Direct outreach through industry events, film festivals and networking; digital marketing through social media, email and a professional website; referrals and word of mouth from satisfied clients'],
            ['Customer relationships', 'One-on-one consultations and strategy sessions; regular updates and performance reports; feedback loops to keep improving the marketing'],
            ['Key activities', 'Market research to understand target audiences; managing social media campaigns and online presence; organising events'],
            ['Key resources', 'Film industry networks and contacts; social media management tools; market research tools and databases'],
            ['Key partners', 'Film production companies; film festivals; social media platforms and influencers'],
            ['Cost structure', 'Market research and data analytics tools; advertising and promotional expenses; event organisation and participation fees'],
            ['Revenue streams', 'Fees for customised marketing strategies; content creation services (social media content); commission from successful campaigns and events; sponsorship and partnership deals with industry players'],
          ],
        },
        figure: { src: 'assets/img/film-revival/market-sizing.webp', alt: 'Market sizing: TAM GHC 30.68 million, SAM GHC 12.27 million, SOM GHC 4.9 million', caption: 'Market sizing: ₵30.68M total addressable, ₵12.27M serviceable available, ₵4.9M serviceable obtainable.', fit: 'contain' },
      },
      {
        id: 'process', title: 'Launch & Market Day',
        summary: 'Guerrilla tactics, a launch, and a screening that turned a profit.',
        body: [
          'Our marketing plan used personalised outreach, street art, a social media challenge, and collaboration with local stores. In practice, that meant email marketing, door-to-door advertising, flyers and video ads, and posters with QR codes placed where people would stumble on them.',
        ],
        timeline: [
          { when: 'Launch', what: 'Two people showed interest at the launch event alone; we followed up with personal outreach, and both stayed in active conversation with us' },
          { when: '2 Aug 2024', what: 'Market Day: a screening of the film RED followed by a talk on filmmaking with its filmmaker, Larry ‘KLM’ Boafo, at Ashesi (RB 100)' },
        ],
        tableTitle: 'Financials',
        table: {
          head: ['Event', 'Customers', 'Amount made', 'Expenses', 'Profit'],
          rows: [
            ['Launch', '2', '₵0', '₵70', '₵0'],
            ['Market Day', '1', '₵802', '₵550 (popcorn)', '₵252'],
          ],
        },
        gallery: {
          cols: 2,
          items: [
            { src: 'assets/img/film-revival/financials.webp', alt: 'Chart of amount made, expenses and net profit at launch and Market Day', caption: 'Launch vs Market Day: amount made, expenses and net profit', fit: 'contain' },
            { src: 'assets/img/film-revival/projections.webp', alt: 'Chart of projected revenue, cost and net profit over five months', caption: 'Five-month projections: revenue, cost and net profit', fit: 'contain' },
            { src: 'assets/img/film-revival/qr-street-art.webp', alt: 'A QR code taped to a tiled floor', caption: 'Street art: QR codes where people would find them', fit: 'contain', bg: '#8a4a2a' },
            { src: 'assets/img/film-revival/logo.webp', alt: 'The FilmFocus Marketing FF monogram', caption: 'The FilmFocus Marketing mark', fit: 'contain' },
          ],
        },
      },
      {
        id: 'reflection', title: 'Findings & Lessons',
        summary: 'Viable, desirable, feasible, and kept going as a project.',
        body: [
          'Market Day visitors told us three things:',
        ],
        list: [
          'Broader use: the idea shouldn’t only focus on film creatives, because it applies in other areas too.',
          'Worth keeping: it is an idea worth keeping.',
          'Scale it: we should consider scaling the business.',
        ],
        after: [
          'We judged the venture viable (a financially strong model driven by growing demand for Ghanaian film marketing), desirable (film creatives sought our services) and feasible (we had the expertise to develop creative marketing strategies). Our transition plan was to keep FilmFocus Marketing going as a project, starting by telling our current clients about the shift.',
          'What I took away: communication is a tool in its own right, behind every successful business is a good team, and anyone can be an entrepreneur with the right tutoring and resources.',
        ],
      },
      {
        id: 'team', title: 'Team & Credits',
        summary: 'Ten people, one venture.',
        facts: [
          { k: 'Leadership', v: 'Setumte Fumey-Baidoe (CEO), Emanuella Annan (COO), Austine Awiah (CMO), Bradley Nii Odartey Addy-Lamptey (CFO)' },
          { k: 'Product development', v: 'Hillary Ampong, Pearl Basmath' },
          { k: 'Marketing, sales and finance', v: 'Phebe Okwesie Arthur and Vigil Biaku (marketing), Moctar Salifou (sales), Deborah Agossou (finance)' },
          { k: 'Course', v: 'Foundations of Design and Entrepreneurship (FDE), Ashesi University' },
        ],
        refs: [
          'Africa No Filter. (n.d.). New report on Africa’s creative and cultural industries. Africa No Filter. Retrieved August 12, 2024.',
          'Forbes Africa. (2022, April 1). Meet the future of Africa’s creative film and TV industry. Forbes Africa. https://www.forbesafrica.com/brand-voice/2022/04/01/meet-the-future-of-africas-creative-film-and-tv-industry/',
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
    // Source: DE/NM (Differential Equations and Numerical Methods) final presentation
    // “Obesity Induced Type 2 Diabetes Mellitus” (The Eigen Team, 28 April 2025)
    coverHover: { src: 'assets/img/t2d/insulin-plot.webp' },
    meta: {
      context: 'Ashesi · DE/NM course',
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
          'For our Differential Equations and Numerical Methods (DE/NM) final project, my team, The Eigen Team, used MATLAB to numerically solve a model of obesity-induced Type 2 diabetes mellitus involving several blood metabolites and hormones. We compared different solvers, then visualised the results through plots and animations.',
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
          { k: 'Course', v: 'Differential Equations and Numerical Methods (DE/NM), Ashesi University' },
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
        summary: 'Few videos to follow, missing references, and a team to coordinate.',
        body: [
          'Only a few parts of the motorcycle had videos we could follow. For the rest, we found similar models and scaled them to fit our CAD model, and where a part had no reference at all, we researched it together. We broke complex geometry down into smaller parts, and kept the timeline adjustable when things slipped.',
        ],
        table: {
          head: ['Challenge', 'How we handled it'],
          rows: [
            ['Only a limited number of videos to follow, covering a few parts', 'Used similar models and scaled them to our CAD model'],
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
    title: 'African Union Panther Shuttle',
    tagline: 'A rocket-style shuttle to carry a 250 g lab module, and bring it home by parachute.',
    kind: 'CAD · Fabrication · Electronics',
    tags: 'SolidWorks, 3D printing, PCB design, Arduino',
    blurb: 'For an ENGR112 design scenario, Team 6 designed a rocket-style shuttle to deliver a lab module: SolidWorks CAD, 3D-printed and laser-cut parts, a custom PCB, servo-driven stabilising fins and parachute recovery. I designed key components, 3D printed them, and authored the final report.',
    tint: ['#2a1c12', '#100a06'],
    // Source: “African Union Project Shuttle Report”, Team 6, ENGR112 (19 April 2024), plus the team's Arduino sketches.
    // The AU / ISS mission is the course's fictional design scenario: always present it as such.
    cover: { src: 'assets/img/shuttle/cover.webp', alt: 'The low-fidelity prototype beside the built shuttle' },
    meta: {
      context: 'Ashesi · ENGR112',
      year: 'Apr 2024',
      discipline: 'Aerospace design',
      areas: ['CAD + fabrication', 'Electronics + code'],
      role: ['Team Member', 'CAD, 3D printing, report'],
    },
    credits: [
      { k: 'Team', v: ['Team 6, Cohort B', '(five members)'] },
      { k: 'Course', v: ['ENGR112: Intro to', 'Engineering'] },
      { k: 'Report', v: ['19 April 2024'] },
    ],
    hero: { src: 'assets/img/shuttle/hero-sketch-to-shuttle.webp', alt: 'From a hand sketch, to a bottle-and-cardboard prototype, to the built shuttle', caption: 'From sketch, to low-fidelity prototype, to the built shuttle.', fit: 'contain', bg: '#f6f5f1' },
    sections: [
      {
        id: 'at-a-glance', title: 'At a Glance',
        summary: 'A course design competition, framed as a mission to the ISS.',
        body: [
          'Introduction to Engineering set first-year students a design scenario: the African Union wants to send a research lab module to the International Space Station, and needs a shuttle that can deliver it. Teams competed to design the best prototype, which the brief called the African Union Panther Shuttle (AUPS). The scenario was a framing for the course competition, not a real AU project.',
          'Our team, Team 6 of Cohort B, took a shuttle from problem definition to a competition-day prototype through the seven stages of the design cycle. That meant SolidWorks models, 3D-printed and laser-cut parts, a custom PCB, Arduino code, and a lot of iteration. I designed key components in SolidWorks, 3D printed them with attention to accurate measurements, and authored the team’s final report.',
        ],
        stats: [
          { v: '250 ft', k: 'target altitude' },
          { v: '250 g', k: 'payload to deliver' },
          { v: '70 × 6 cm', k: 'PVC body' },
          { v: '7', k: 'design-cycle stages' },
        ],
      },
      {
        id: 'see-it-in-action', title: 'See it in Action',
        summary: 'Sketch, prototype, PCB and the finished shuttle.',
        media: [
          { src: 'assets/img/shuttle/built.webp', alt: 'The built shuttle: orange 3D-printed nose, grey PVC body, yellow fins', caption: 'The built shuttle', fit: 'contain', bg: '#eceae4' },
          { src: 'assets/img/shuttle/prototype.webp', alt: 'Low-fidelity prototype from a plastic bottle and cardboard', caption: 'Low-fidelity prototype: bottle, cardboard, glue' },
          { src: 'assets/img/shuttle/sketch.webp', alt: 'Hand sketch of the parachute system', caption: 'Sketch of the parachute system', fit: 'contain' },
          { src: 'assets/img/shuttle/pcb-layout.webp', alt: 'PCB layout with red and blue traces', caption: 'The custom PCB layout', fit: 'contain', bg: '#000' },
        ],
      },
      {
        id: 'how-it-works', title: 'How It Works',
        summary: 'Fins that steer, a hatch that opens, a board that senses.',
        body: [
          'The shuttle has to take off, stabilise itself, reach at least 250 ft, deliver a 250 g payload (in the scenario, for the ISS’s robotic arms to grab), and return safely, with the payload recovered using an onboard GPS and a parachute. The fuel is a sugar and potassium hydroxide mixture, chosen to keep costs down.',
          'Stability comes from fins. Three dynamic fins, 3D printed and glued to the propellers of MG90S servo motors, sit roughly 120° apart at the base, around the smaller PVC fuel tube. Two static fins near the top of the main PVC body control the airflow.',
          'Recovery is mechanical. Ropes from the parachute pass through holes in the nose and the PVC body and wrap around a gear. When the hatch servo’s propeller rotates, it releases them and the parachute and payload come free.',
          'All of it runs from a custom PCB built around an ATmega328P-AU, with an MPU6050 accelerometer and gyroscope, a BMP280 pressure sensor, an ATGM336H GPS module and antenna, telemetry for the ground station, a CH340C USB bridge, MG90S servos, and a rocker switch and push button.',
        ],
        code: {
          caption: 'Stabilisation, from the team’s Arduino sketch: gyroscope angles (−90° to 90°) mapped onto the three fin servos (0° to 180°).',
          text: `void stabilization(){
  X=map(gyro.refresh('A', 'X'), -90, 90, 0, 180);
  Y=map(gyro.refresh('A', 'Y'), -90, 90, 0, 180);
  Z=map(gyro.refresh('A', 'Z'), -90, 90, 0, 180);
   wing1.write(X);
   delay(15);
   wing2.write(Y);
   delay(15);
   wing3.write(Z);
}`,
        },
        figure: { src: 'assets/img/shuttle/proteus-simulation.webp', alt: 'Proteus schematic simulation of the shuttle electronics', caption: 'The electronics, simulated in Proteus before the board was made.', fit: 'contain' },
      },
      {
        id: 'process', title: 'Design Process',
        summary: 'Seven stages, from problem to test, with Pugh charts.',
        timeline: [
          { when: 'Stage 1', what: 'Identify the problem: stakeholders, specifications, limitations and hazards' },
          { when: 'Stage 2', what: 'Brainstorm: ten shapes from bird-like to bottle-like, grouped into rocket and non-rocket ideas' },
          { when: 'Stage 3', what: 'Experiment: a detailed sketch, then a low-fidelity prototype from a bottle and cardboard' },
          { when: 'Stage 4', what: 'Choose the best idea: a 3D model in SolidWorks, visualised in OpenRocket' },
          { when: 'Stage 5', what: 'Work out details: a 70 cm × 6 cm body, plus static and dynamic fin dimensions' },
          { when: 'Stage 6', what: 'Build: 3D print, laser cut, mill, drill, sand, assemble, and design and solder the PCB' },
          { when: 'Stage 7', what: 'Test: hatch release, centre of mass vs centre of pressure, fin angles' },
        ],
        body: [
          'Fabrication used most of the lab. We 3D printed the dynamic fins, the bottom part that holds them, and the nose. We laser cut the static fins and the placeholders for the PCB, payload and parachute on the Boss Laser. The electric mill and drill cut holes and shapes for mounting components on the PVC pipe, and a belt sander and sandpaper smoothed the edges.',
        ],
        tablesIntro: 'We used Pugh charts to weigh the options for each subsystem against a baseline. Weights run from 1 to 3, and each option scores +1, 0 or −1 against the baseline.',
        tables: [
          { title: 'Pugh chart: hatch release system', head: ['Criterion', 'Weight', 'Manual (baseline)', 'Regulated mechanical', 'Electromagnetic', 'Pneumatic'], rows: [
            ['Weight', '3', '0', '+1', '0', '−1'],
            ['Ease of operation', '3', '0', '+1', '0', '+1'],
            ['Reliability', '3', '0', '0', '+1', '0'],
            ['Cost', '1', '0', '−1', '−1', '+1'],
            ['Survives the environment', '2', '0', '+1', '0', '−1'],
            ['Total', '', '0', '7', '2', '−1'],
          ] },
          { title: 'Pugh chart: pressure sensor', head: ['Criterion', 'Weight', 'BMP280 (baseline)', 'BME280', 'MPL3115A2', 'MS5611'], rows: [
            ['Accuracy', '3', '0', '+1', '+1', '+1'],
            ['Resolution', '2', '0', '+1', '+1', '+1'],
            ['Power consumption', '1', '0', '−1', '0', '0'],
            ['Size', '2', '0', '+1', '+1', '+1'],
            ['Cost', '1', '0', '0', '−1', '0'],
            ['Total', '', '0', '6', '6', '7'],
          ] },
          { title: 'Pugh chart: GPS module', head: ['Criterion', 'Weight', 'ATGM336H (baseline)', 'Telit SE868V3', 'Quectel L76-L', 'u-blox NEO-M8N'], rows: [
            ['Accuracy', '3', '0', '+1', '0', '+1'],
            ['Cost-effectiveness', '1', '0', '−1', '+1', '+1'],
            ['Power consumption', '2', '0', '+1', '+1', '0'],
            ['Size', '2', '0', '+1', '+1', '+1'],
            ['Interface', '3', '0', '0', '−1', '+1'],
            ['Total', '', '0', '6', '2', '9'],
          ] },
          { title: 'Pugh chart: microcontroller', head: ['Criterion', 'Weight', 'ATmega328P-AU (baseline)', 'ESP32', 'STM32F4', 'Raspberry Pi'], rows: [
            ['Memory', '3', '0', '+1', '+1', '+1'],
            ['Processing capability', '3', '0', '+1', '+1', '+1'],
            ['Power consumption', '2', '0', '−1', '0', '−1'],
            ['Size', '1', '0', '0', '0', '−1'],
            ['Cost', '2', '0', '−1', '−1', '−1'],
            ['Total', '', '0', '2', '4', '1'],
          ] },
          { title: 'Pugh chart: accelerometer', head: ['Criterion', 'Weight', 'MPU6050 (baseline)', 'LIS3DH', 'BMA180', 'ADXL345'], rows: [
            ['Accuracy', '3', '0', '0', '0', '−1'],
            ['Range', '3', '0', '−1', '+1', '0'],
            ['Power consumption', '2', '0', '+1', '0', '+1'],
            ['Cost', '3', '0', '+1', '0', '+1'],
            ['Total', '', '0', '2', '3', '2'],
          ] },
        ],
        after: [
          'The winners for a future build: a mechanical hatch release, an STM32F4 microcontroller, a BMA180 accelerometer, a u-blox NEO-M8N GPS and an MS5611 pressure sensor.',
        ],
        gallery: {
          cols: 2,
          items: [
            { src: 'assets/img/shuttle/pcb-layout.webp', alt: 'PCB layout', caption: 'PCB layout, designed in Fusion 360 and fabricated by a PCB service', fit: 'contain', bg: '#000' },
            { src: 'assets/img/shuttle/proteus-simulation.webp', alt: 'Proteus simulation', caption: 'Circuit simulation in Proteus', fit: 'contain' },
          ],
        },
      },
      {
        id: 'reflection', title: 'Challenges & Lessons',
        summary: 'A fried PCB, a failed hatch, fuel that wouldn’t light, and what held up.',
        body: [
          'Not everything went to plan, and the report says so honestly.',
        ],
        list: [
          'Too few 3D printers: there were only a few for the whole first-year class, and they had technical glitches, so we planned every print carefully rather than wait for promised extra printers.',
          'Too close to the flame: the exhaust hole in the bottom part sat right next to the servos, where the ignited fuel would burn them. We printed an extra part with the same hole dimensions to move it.',
          'The hatch release failed: after reworking the design at the last minute, we printed a new nose.',
          'The PCB got fried: incorrectly placed wires burned out the board, and coding complexity slowed assembly further.',
          'Missing parts: no BMP280 sensors were available, so altitude came from the GPS instead.',
          'Competition day: the fuel would not ignite properly in the smaller PVC tube, so we fell back on the parachute system.',
        ],
        after: [
          'What held up: balancing the shuttle on a string to locate its centre of mass and centre of pressure showed the design had real potential for stable flight.',
          'Next time: use the components the Pugh charts picked, which are more efficient and cheaper; replace the PVC with a material the burning fuel can’t destroy; and add a communication link to the ground station.',
        ],
      },
      {
        id: 'team', title: 'Team & Credits',
        summary: 'Team 6, Cohort B, ENGR112.',
        facts: [
          { k: 'Team 6 · Cohort B', v: 'Hillary Ampong, Ayishatu Mohammed, Ruth Arhin, Moses Dayes, Jescaps Antwi' },
          { k: 'My role', v: 'Key components in SolidWorks, 3D printing them accurately, and authoring the final report' },
          { k: 'Course', v: 'ENGR112: Introduction to Engineering, Department of Engineering, Ashesi University' },
          { k: 'Tools', v: 'SolidWorks, OpenRocket, Fusion 360, Proteus, Arduino IDE, 3D printers, Boss Laser cutter, mill and drill' },
          { k: 'Report', v: '19 April 2024' },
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
    ['I study Mechanical Engineering at Ashesi University and expect to graduate in 2027. I learn best with my hands on the problem: modelling parts in SolidWorks, 3D printing them, testing materials, or working on an engine in a workshop.'],
    ['I’ve interned at J.A. Plant Pool, in the light-duty vehicle workshop, and in the Air Traffic Safety Department of the Ghana Civil Aviation Authority, where I learnt so many things.'],
    ['Outside class I serve as a peer coach and a student first responder, and I once moderated Engineering Chat and Chop for the Classes of ’28 and ’29.'],
    ['Some projects I’m proud of: ', ['research on hydrogels', 'hydrogel'], ', building ', ['Project Film Revival', 'film-revival'], ', and a ', ['MATLAB model of Type 2 diabetes', 't2d-model'], '.'],
  ],
  // Portrait for the About collage (from the DE/NM team slide). Set to null to show the "HA" monogram instead.
  portrait: 'assets/img/hillary.webp',
};

export const EXPERIENCE = [
  {
    title: 'Ghana Civil Aviation Authority',
    role: 'Intern · Air Traffic Safety Department',
    desc: 'An internship in the Authority’s Air Traffic Safety Department.',
    when: 'Aug 2026',
    icon: 'tower', glyph: 'tower', tint: ['#14263a', '#081019'],
  },
  {
    title: 'J.A. Plant Pool Ghana Ltd',
    role: 'Mechanical Engineering Intern · Light-duty vehicle workshop',
    desc: 'Servicing and repairing light-duty vehicles: oil and filter changes, system checks and troubleshooting alongside the mechanics.',
    when: 'Jul – Aug 2025',
    icon: 'wrench', glyph: 'workshop', tint: ['#2b1712', '#100806'],
  },
];

export const LEADERSHIP = [
  {
    title: 'Engineering Chat & Chop',
    role: 'Moderator · Classes of ’28 and ’29',
    desc: 'Moderated the programme for the engineering Classes of ’28 and ’29.',
    when: 'Nov 2026',
    icon: 'mic', glyph: 'chatchop', tint: ['#2a1d12', '#100b06'],
  },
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
