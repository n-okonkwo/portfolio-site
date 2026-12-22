// =====================================================================
//  ALL SITE CONTENT LIVES HERE. Edit this file; you never need to touch
//  the components.
//
//  TODO("label") marks a missing fact. It renders as a visible amber
//  "TODO: label" chip on the page. Replace it with a real string/URL.
//  Run `npm run todos` to list every TODO still left.
//
//  Honesty rules: only real facts. No invented metrics or clients.
// =====================================================================

export const TODO = (label) => ({ todo: label })

export const site = {
  name: 'Nmesoma Okonkwo',
  role: 'Full-stack developer · AI automation',
  location: 'Lagos, Nigeria',
  // Your deployed URL, e.g. 'https://nmesoma.dev'. Used for SEO/Open Graph tags.
  // If left as TODO, Vercel's production URL is used automatically at build time.
  url: TODO('deployed site URL'),
  lastUpdated: '2026-12-22', // YYYY-MM-DD, shown in the footer
}

export const nav = [
  { id: 'work', label: 'Work' },
  { id: 'lab', label: 'Automation Lab' },
  { id: 'games', label: 'Games' },
  { id: 'process', label: 'How I work' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
]

export const hero = {
  eyebrow: 'Full-stack developer · Lagos',
  headline: 'From spec to shipped: web apps and the automations that run them.',
  subline:
    'Lagos-based full-stack developer working in Django, React and PostgreSQL, now building LLM-powered automations.',
  // Small "spec sheet" beside the headline. Keep it factual.
  facts: [
    { label: 'Based', value: 'Lagos, Nigeria' },
    { label: 'Core', value: 'Django · React · PostgreSQL' },
    { label: 'Now', value: 'LLM-powered automations', status: 'Building' },
  ],
  primaryCta: { label: 'See the work', href: '#work' },
  secondaryCta: { label: 'Contact', href: '#contact' },
}

// status must be one of: 'Live' | 'Building' | 'Prototype' | TODO(...)
export const projects = [
  {
    id: 'skillbridge',
    name: 'SkillBridge',
    tagline: 'A platform for Nigerian university students.',
    status: TODO('status: Live or Building?'),
    problem: TODO('one-line problem SkillBridge solves'),
    built: [
      'Real-time messaging over WebSockets.',
      'Formal permission rules for messaging.',
    ],
    stack: ['WebSockets', TODO('rest of the stack')],
    outcome: TODO('real outcome, if any'),
    links: [{ label: 'Repo or live link', href: TODO('SkillBridge link') }],
  },
  {
    id: 'gngr',
    name: 'GNGR store',
    tagline: 'E-commerce store with payments and affiliates.',
    status: TODO('status: Live?'),
    problem: TODO('problem the GNGR store solves'),
    built: [
      'Online store with Paystack payments.',
      'Admin dashboard.',
      'Affiliate management.',
      'Media storage on Cloudinary.',
    ],
    stack: ['Django', 'React', 'PostgreSQL', 'Cloudinary', 'Paystack'],
    outcome: TODO('real numbers (orders, users, revenue) if you can share them'),
    links: [{ label: 'Live store', href: TODO('GNGR live link') }],
  },
  {
    id: 'kamtek-finance',
    name: 'Kamtek finance & inventory system',
    tagline: 'Internal system for finance and inventory.',
    status: TODO('status: Live?'),
    problem: TODO('problem it solved for Kamtek'),
    built: [
      'Six modules behind JWT authentication.',
      TODO('names of the six modules'),
      'REST API built with Django REST Framework, consumed by a React front end.',
    ],
    stack: ['Django REST Framework', 'React', 'Vite', 'Tailwind CSS', 'PostgreSQL', 'JWT auth'],
    outcome: TODO('real outcome, if any'),
    links: [{ label: 'Link or case notes', href: TODO('Kamtek system link (or remove if private)') }],
  },
  {
    id: 'kamtek-site',
    name: 'Kamtek company website',
    tagline: 'Company website on a custom domain.',
    status: 'Live',
    problem: TODO('why Kamtek needed the site'),
    built: ['Company website built in Django.', 'Deployed on Render with a custom domain.'],
    stack: ['Django', 'Render'],
    outcome: TODO('real outcome, if any'),
    links: [{ label: 'Visit site', href: TODO('Kamtek website live link') }],
  },
]

// Every Automation Lab item is in progress. Status is always "Building".
export const lab = [
  {
    id: 'invoice-extraction',
    name: 'Invoice & receipt extraction',
    goal: 'Use an LLM to extract data from invoices and receipts and feed it into the Kamtek finance and inventory system.',
    plannedStack: [TODO('LLM / API you plan to use'), 'Kamtek DRF API', 'PostgreSQL'],
  },
  {
    id: 'inquiry-triage',
    name: 'Customer inquiry triage',
    goal: 'Triage customer inquiries for the fitness site and draft replies.',
    plannedStack: [TODO('planned stack')],
  },
  // Optional third card. Uncomment and fill in:
  // {
  //   id: 'third',
  //   name: '...',
  //   goal: '...',
  //   plannedStack: ['...'],
  // },
]

export const game = {
  name: 'BASELINE',
  kind: 'Single-player 3D tennis career game',
  status: 'Prototype',
  statusNote: 'Playable prototype, placeholder art',
  engine: ['Godot', 'GDScript'],
  features: [
    'Training drills that change stroke stats and match performance.',
    'In-match energy system.',
    'Five levels of opponent archetypes, driven by a rule-based opponent behaviour system.',
    'Tournaments with entry fees and prize money.',
    'Career map hub.',
    'Full tennis scoring.',
  ],
  iteration: {
    heard:
      'Playtesters said top-level opponents felt like a brick wall, and angle shots never won points.',
    changed:
      'I rebuilt the shot system around court geometry, added pressure on stretched hits, and gave opponents more human reaction times.',
  },
  // YouTube/Vimeo embed URL, e.g. https://www.youtube-nocookie.com/embed/VIDEO_ID
  videoEmbed: TODO('gameplay video embed URL'),
  links: [{ label: 'Windows build / itch.io', href: TODO('Windows build or itch.io link') }],
}

export const workflow = {
  title: 'Spec, build, ship, maintain',
  intro:
    'I write detailed specs (data models, endpoints, rules) and use Claude Code to implement them, then review and test the results myself.',
  steps: [
    { title: 'Spec first', body: 'Data models, endpoints and rules written down before any code.' },
    { title: 'Build in small, tested pieces', body: 'Claude Code implements from the spec; I review and test each piece myself.' },
    { title: 'Ship', body: 'Deploy to a real environment, e.g. the Kamtek site on Render with a custom domain.' },
    { title: 'Run and maintain', body: 'I keep maintaining what I ship: GNGR is my own store, and Kamtek is my family\'s business.' },
  ],
}

// Only tools you have actually used.
export const stack = [
  { group: 'Backend', use: 'APIs, business logic, auth and real-time features.', items: ['Django', 'Django REST Framework', 'WebSockets', 'JWT auth'] },
  { group: 'Frontend', use: 'Interfaces, dashboards and admin screens.', items: ['React', 'Vite', 'Tailwind CSS'] },
  { group: 'Data', use: 'Relational data and media storage.', items: ['PostgreSQL', 'Cloudinary'] },
  { group: 'AI and automation', use: 'Implementing from my specs, then reviewing and testing the output.', items: ['Claude Code', TODO('LLM APIs you have used, if any')] },
  { group: 'Tools', use: 'Payments, deployment and game development.', items: ['Paystack', 'Render', 'Godot', 'GDScript'] },
]

export const about = {
  bio: "I'm a full-stack developer who likes turning messy, manual processes into software that just runs. I've built stores, finance tools and real-time messaging in Django and React, and in my spare time I build games: BASELINE, a 3D tennis career game in Godot.",
  email: 'nmesomao040@gmail.com',
  github: 'https://github.com/n-okonkwo',
  linkedin: TODO('LinkedIn URL'),
  // Put your CV at public/cv.pdf, then change this line to: cv: '/cv.pdf',
  cv: TODO('add public/cv.pdf, then set cv to "/cv.pdf"'),
}
