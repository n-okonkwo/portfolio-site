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
  lastUpdated: '2026-12-23', // YYYY-MM-DD, shown in the footer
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

// ---------------------------------------------------------------------
//  PROJECTS
//  status:      'Live' | 'Built (demo only)' | 'Building'
//  summary:     plain-language description, always visible on the card
//  note:        optional small line under the summary
//  liveUrl:     URL, or null if not deployed (shows a "Not deployed" badge
//               and no live-site button)
//  liveLabel:   optional button text (default "View live site")
//  repoUrl:     URL | TODO(...) | null (null = private, shows "Code is private")
//               | leave the field out to show nothing
//  videoUrl:    YouTube/Vimeo embed URL or .mp4 file in /public | TODO(...)
//  screenshots: [{ src: '/screenshots/x.png', alt: 'what it shows' }] | TODO(...)
//               (put image files in public/screenshots/)
// ---------------------------------------------------------------------
export const projects = [
  {
    id: 'skillbridge',
    name: 'SkillBridge',
    status: 'Built (demo only)',
    summary:
      'A website that helps Nigerian university students find paid work through their school. Students and employers can message each other instantly, with rules about who can contact whom to keep it safe.',
    built: [
      'Real-time messaging over WebSockets.',
      'Formal permission rules for messaging.',
    ],
    stack: ['WebSockets', TODO('rest of the stack')],
    outcome: TODO('real outcome, if any'),
    liveUrl: null,
    repoUrl: TODO('GitHub link, if public'),
    videoUrl: TODO('demo recording'),
    screenshots: TODO('SkillBridge screenshots'),
  },
  {
    id: 'gngr',
    name: 'GNGR store',
    status: 'Live',
    summary:
      'An online store for a sportswear brand I started. Customers browse and pay online, the owner manages products and orders from a dashboard, and people who promote the brand are tracked.',
    note: 'The brand has since been renamed TouchHeaven.',
    built: [
      'Online store with Paystack payments.',
      'Admin dashboard.',
      'Affiliate management.',
      'Media storage on Cloudinary.',
    ],
    stack: ['Django', 'React', 'PostgreSQL', 'Cloudinary', 'Paystack'],
    outcome: TODO('real numbers (orders, users, revenue) if you can share them'),
    liveUrl: 'https://gngrfit.store',
    repoUrl: TODO('GNGR repo link, if public'),
  },
  {
    id: 'kamtek-finance',
    name: 'Kamtek finance & inventory system',
    status: 'Built (demo only)',
    summary: "A tool that helps my father's engineering company track its money and stock in one place.",
    built: [
      'Six modules behind JWT authentication.',
      TODO('names of the six modules'),
      'REST API built with Django REST Framework, consumed by a React front end.',
    ],
    stack: ['Django REST Framework', 'React', 'Vite', 'Tailwind CSS', 'PostgreSQL', 'JWT auth'],
    outcome: TODO('real outcome, if any'),
    liveUrl: null,
    repoUrl: null, // private
    videoUrl: TODO('screen recording with fake data'),
    screenshots: TODO('Kamtek system screenshots (fake data)'),
  },
  {
    id: 'kamtek-site',
    name: 'Kamtek website',
    status: 'Live',
    summary:
      "The public website for my father's engineering company, so clients can see what it offers and get in touch.",
    built: ['Company website built in Django.', 'Deployed on Render with a custom domain.'],
    stack: ['Django', 'Render'],
    outcome: TODO('real outcome, if any'),
    liveUrl: 'https://kamtekserve.com.ng',
  },
]

// Every Automation Lab item is in progress: status is always "Building" and
// each card shows a disabled "Coming soon" button.
export const lab = [
  {
    id: 'invoice-extraction',
    name: 'Invoice reader',
    goal: 'Use an LLM to extract data from invoices and receipts and feed it into the Kamtek finance and inventory system.',
    plannedStack: [TODO('LLM / API you plan to use'), 'Kamtek DRF API', 'PostgreSQL'],
  },
  {
    id: 'inquiry-triage',
    name: 'Inquiry assistant',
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
  status: 'Playable prototype',
  statusNote: 'Placeholder art',
  summary:
    "A tennis career game. You train your player's strokes, enter tournaments, and what you practise changes how your matches play out.",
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
  // YouTube/Vimeo embed URL (e.g. https://www.youtube-nocookie.com/embed/VIDEO_ID) or an .mp4 in /public
  videoUrl: TODO('gameplay clip'),
  liveUrl: 'https://mesooo.itch.io/baseline',
  liveLabel: 'Play on itch.io',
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
