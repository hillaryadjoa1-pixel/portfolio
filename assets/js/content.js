/**
 * content.js — every word on the site lives here.
 *
 * Edit this file to change text, add projects or swap in real images. Nothing
 * else needs to change. Sources: Hillary's CV and voice note (Dec 2026).
 *
 * Images: wherever you see `art: '…'`, the site draws an illustration from the
 * project's model. To use a real photo instead, put the file in assets/img/
 * and replace `art: '…'` with `src: '../assets/img/your-file.jpg'` (paths in
 * project entries are relative to the /work/ pages; `cover`/`row` images on
 * the home page use 'assets/img/…'). See README → "Adding photos".
 */

export const PERSON = {
  name: 'Hillary Adjoa Serwaah Ampong',
  short: 'Hillary Ampong',
  headline: ['Hillary', 'Adjoa', 'Serwaah', 'Ampong'],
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
    tagline: 'How much water can a gel hold — and what does that do to its strength?',
    kind: 'Research · Materials',
    tags: 'Materials research, Statistics, Poster',
    blurb: 'A three-person study of how hydrogels absorb and retain water, and how that changes their mechanical properties — presented as a research poster funded by Ashesi’s Department of Engineering.',
    tint: ['#0f2d35', '#071417'],
    meta: {
      context: 'Ashesi University',
      year: 'Nov – Dec 2024',
      discipline: 'Materials research',
      areas: ['Absorption', 'Mechanics'],
      role: ['Team Member', 'Testing + analysis'],
    },
    credits: [
      { k: 'Team', v: ['Team of three'] },
      { k: 'Funded by', v: ['Ashesi Dept. of', 'Engineering'] },
      { k: 'Output', v: ['Research poster'] },
    ],
    hero: { art: 'exploded', caption: 'Test stack, exploded: frame, platens, swollen sample, load cell.' },
    sections: [
      {
        id: 'at-a-glance', title: 'At a Glance',
        summary: 'Water uptake, retention and mechanical strength.',
        body: [
          'Hydrogels are polymer networks that can soak up many times their own weight in water. That is what makes them useful — and it also changes how they behave under load.',
          'Our team of three set out to measure both sides: how hydrogels absorb and retain water, and what happens to their mechanical properties as they do. We compared swelling rates and mechanical strength with statistical tests and presented the findings in a research poster funded by Ashesi University’s Department of Engineering.',
        ],
      },
      {
        id: 'see-it-in-action', title: 'See it in Action',
        summary: 'The experiment, one stage at a time.',
        media: [
          { art: 'assembled', caption: 'Test stack, assembled' },
          { art: 'how-it-works', caption: 'Swelling sample' },
          { art: 'process', caption: 'Mechanical testing' },
          { art: 'exploded', caption: 'Rig, exploded' },
        ],
      },
      {
        id: 'how-it-works', title: 'Method',
        summary: 'Track swelling over time, then test under load.',
        body: [
          'Absorption and retention were followed over time: how quickly the samples took up water, and how much of it they held on to.',
          'Mechanical tests then looked at how the swollen material responded to load. Because hydrogels vary from sample to sample, we treated the comparison statistically rather than trusting single readings.',
        ],
        figure: { art: 'how-it-works', caption: 'The sample is the whole story: it swells, then it is tested.' },
      },
      {
        id: 'process', title: 'Analysis & Poster',
        summary: 'Statistical tests, then one poster.',
        body: [
          'We used statistical tests to compare swelling rates and mechanical strength, so that the differences we reported were differences in the material rather than noise in the measurements.',
          'The results were distilled into a single research poster, funded by the Department of Engineering.',
        ],
        gallery: [
          { art: 'how-it-works', caption: 'Absorption' },
          { art: 'process', caption: 'Mechanics' },
          { art: 'assembled', caption: 'Set-up' },
        ],
      },
      {
        id: 'reflection', title: 'What I Learned',
        summary: 'Consistency first; results second.',
        body: [
          'Working with a soft, wet, variable material teaches patience: the interesting results only appear once the measurement process is consistent. It was also my first time taking a question all the way to a poster as part of a research team.',
        ],
      },
      {
        id: 'team', title: 'Team & Tools',
        summary: 'Three researchers, one poster.',
        facts: [
          { k: 'My role', v: 'Team member — testing, analysis, poster' },
          { k: 'Team', v: 'Three students' },
          { k: 'Methods', v: 'Swelling / retention tests, mechanical tests, statistical comparison' },
          { k: 'When', v: 'November – December 2024' },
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
    tagline: 'Writing a disease as equations — and choosing how to solve them.',
    kind: 'MATLAB · Numerical methods',
    tags: 'MATLAB, Differential equations, Numerical methods',
    blurb: 'A group project using MATLAB to model obesity-induced Type 2 diabetes and compare different methods for solving the model’s equations.',
    tint: ['#161a2b', '#090a12'],
    meta: {
      context: 'Ashesi University',
      year: '',   // TODO(Hillary): add the semester
      discipline: 'Mathematical modelling',
      areas: ['Modelling', 'Numerics'],
      role: ['Group member', 'MATLAB'],
    },
    credits: [
      { k: 'Built in', v: ['MATLAB'] },
      { k: 'Topic', v: ['Obesity-induced', 'Type 2 diabetes'] },
      { k: 'Focus', v: ['Comparing solvers'] },
    ],
    hero: { art: 'exploded', caption: 'The model as layers: solver at the base, the quantities it tracks above.' },
    sections: [
      {
        id: 'at-a-glance', title: 'At a Glance',
        summary: 'A MATLAB model of obesity-induced Type 2 diabetes.',
        body: [
          'Type 2 diabetes develops as the body’s handling of glucose and insulin drifts out of balance, and obesity is one of its strongest risk factors.',
          'In this group project we used MATLAB to model obesity-induced Type 2 diabetes as a system of equations, then compared different methods for solving them.',
        ],
      },
      {
        id: 'see-it-in-action', title: 'See it in Action',
        summary: 'The model, layer by layer.',
        media: [
          { art: 'assembled', caption: 'The model, stacked' },
          { art: 'how-it-works', caption: 'The coupled quantities' },
          { art: 'process', caption: 'The solver layer' },
          { art: 'exploded', caption: 'All layers, separated' },
        ],
      },
      {
        id: 'how-it-works', title: 'The Model',
        summary: 'Coupled quantities, driven by obesity.',
        body: [
          'Models of this kind link quantities such as blood glucose, insulin and the body’s capacity to produce insulin, with obesity acting on the system through insulin resistance.',
          'Because the equations are coupled, a change in one quantity ripples through the others — which is exactly why they are solved numerically rather than by hand.',
        ],
        figure: { art: 'how-it-works', caption: 'What the model tracks.' },
      },
      {
        id: 'process', title: 'Comparing Solvers',
        summary: 'Same model, different numerical methods.',
        body: [
          'We implemented the model in MATLAB and solved it with different numerical methods, comparing how their results and behaviour differed.',
          'Choosing a method is a trade-off between accuracy, stability and computational cost; seeing those trade-offs play out on a real biological model made them concrete.',
        ],
        gallery: [
          { art: 'how-it-works', caption: 'Model' },
          { art: 'process', caption: 'Solvers' },
          { art: 'assembled', caption: 'Together' },
        ],
      },
      {
        id: 'reflection', title: 'What I Learned',
        summary: 'Engineering is modelling.',
        body: [
          'This project sat between mechanical engineering and medicine, and it showed me how much of engineering is really modelling: deciding what to include, writing it down as equations, and checking that the numbers can be trusted.',
        ],
      },
      {
        id: 'team', title: 'Team & Tools',
        summary: 'Group project in MATLAB.',
        facts: [
          { k: 'Format', v: 'Group project' },
          { k: 'Tools', v: 'MATLAB' },
          { k: 'Focus', v: 'Modelling + numerical methods' },
          { k: 'Topic', v: 'Obesity-induced Type 2 diabetes' },
        ],
      },
    ],
  },

  {
    slug: 'motorcycle',
    index: '05',
    featured: false,
    title: 'Motorcycle System Design',
    tagline: 'One engine, a dozen parts, and everything has to line up.',
    kind: 'CAD · SolidWorks',
    tags: 'SolidWorks, Assemblies, Team design',
    blurb: 'A group design project modelling a motorcycle in SolidWorks. I modelled the engine and its subassembly and worked on integrating it into the full team assembly.',
    tint: ['#20232a', '#0b0c0f'],
    meta: {
      context: 'Ashesi University',
      year: 'Oct – Dec 2024',
      discipline: 'Mechanical design',
      areas: ['CAD', 'Integration'],
      role: ['Team Member', 'Engine subassembly'],
    },
    credits: [
      { k: 'Modelled in', v: ['SolidWorks'] },
      { k: 'My part', v: ['Engine + subassembly'] },
      { k: 'Format', v: ['Group design project'] },
    ],
    hero: { art: 'exploded', caption: 'Engine subassembly, exploded: crankcase to cylinder head.' },
    sections: [
      {
        id: 'at-a-glance', title: 'At a Glance',
        summary: 'I modelled the engine for a team motorcycle in SolidWorks.',
        body: [
          'For this group design project we modelled a complete motorcycle in SolidWorks. I was responsible for the engine and its subassembly, and collaborated on system integration during the final team assembly and presentation.',
        ],
      },
      {
        id: 'see-it-in-action', title: 'See it in Action',
        summary: 'The engine, assembled and apart.',
        media: [
          { art: 'assembled', caption: 'Engine, assembled' },
          { art: 'how-it-works', caption: 'The moving parts' },
          { art: 'process', caption: 'The housing parts' },
          { art: 'exploded', caption: 'Full explode' },
        ],
      },
      {
        id: 'how-it-works', title: 'How It Works',
        summary: 'Piston → rod → crank: linear motion to rotation.',
        body: [
          'An engine is a chain of mechanisms. The piston’s straight-line motion becomes rotation through the connecting rod and crankshaft, while the cylinder and crankcase hold everything in precise alignment.',
          'Modelling it means getting each of those relationships right — every mate is a claim about how two real parts meet.',
        ],
        figure: { art: 'how-it-works', caption: 'The slider–crank at the heart of the engine.' },
      },
      {
        id: 'process', title: 'Build Process',
        summary: 'CAD best practice so it all fit together.',
        body: [
          'I applied CAD best practices — clear references, well-defined sketches and deliberate mates — so parts aligned and stayed compatible within the full motorcycle assembly.',
          'Integration happened during the final team assembly, where my engine subassembly had to fit together with the parts modelled by the rest of the team.',
        ],
        gallery: [
          { art: 'how-it-works', caption: 'Internals' },
          { art: 'process', caption: 'Housing' },
          { art: 'assembled', caption: 'Complete' },
        ],
      },
      {
        id: 'reflection', title: 'What I Learned',
        summary: 'A model is only good if it fits with everyone else’s.',
        body: [
          'A part that looks right on its own can still fail in the assembly. Designing for integration from the start — shared references, agreed interfaces — is what made the final model come together.',
        ],
      },
      {
        id: 'team', title: 'Team & Tools',
        summary: 'Group project, SolidWorks.',
        facts: [
          { k: 'My role', v: 'Engine and subassembly; system integration' },
          { k: 'Tools', v: 'SolidWorks' },
          { k: 'When', v: 'October – December 2024' },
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
  // Put a real photo here (e.g. 'assets/img/hillary.jpg') and it replaces the monogram tile in the collage.
  portrait: null,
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
