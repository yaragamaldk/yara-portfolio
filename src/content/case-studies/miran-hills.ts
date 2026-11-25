/**
 * Miran Hills (Hacienda Ras El Hekma) case study — copy and data.
 * Source of truth: Figma › Case Studies › "09 — Case study /work/hacienda" (2052:24877).
 * The client is Miran Hills; every meeting was with Palm Hills' marketing team.
 */

const img = (name: string) => `/case-studies/miran-hills/${name}.webp`;

export const miran = {
  slug: "miran-hills",
  url: "https://miranhills.com",
  meta: {
    title: "Miran Hills — Hacienda Ras El Hekma case study · Yara Gamal",
    description:
      "Miran Hills’ website for Hacienda Ras El Hekma — a UAE developer’s Egyptian debut, co-branded with Palm Hills, that zooms from 4.8 km of shoreline down to the floor plan.",
  },

  crumb: "WORK  /  HACIENDA RAS EL HEKMA",
  logo: img("logo-hacienda"),
  lockup: img("lockup"),
  tags: [
    { text: "●  Live at miranhills.com", live: true },
    { text: "Miran Hills × Palm Hills" },
    { text: "Ras El Hekma, Egypt" },
  ],
  intro:
    "Ras El Hekma is the most talked-about stretch of Egypt’s North Coast — and Hacienda is Palm Hills’ flagship there, built with Miran Hills, a UAE developer making its Egyptian debut. I designed Miran Hills’ website around it: a site that has to introduce a new name to Egypt, borrow the trust of a famous one, and sell a 4.8 km shoreline down to the floor plan.",
  visit: "Visit miranhills.com",
  zoomLink: { label: "Zoom into a villa", href: "#shoreline" },

  kpis: [
    { label: "MY ROLE", value: "Lead UX/UI designer", detail: "+ content & imagery direction" },
    { label: "CLIENT", value: "Miran Hills", detail: "Through PROJECX" },
    { label: "SCOPE", value: "Hacienda website", detail: "Desktop + mobile" },
    { label: "YEAR", value: "2026", detail: "Live · miranhills.com" },
  ],

  cover: {
    desktop: { src: img("projects"), alt: "The Hacienda project page — the shoreline from above" },
    mobile: { src: img("mhome"), alt: "The Miran Hills homepage on mobile" },
    sticker: "4.8 km of Mediterranean",
  },

  legend: {
    title: "SITE PLAN",
    sub: "Hacienda case study · not to scale",
    note: "↑ chapters are plots on the master plan — the one you’re standing on is filled",
  },

  chapters: [
    { id: "brief", n: "P01", label: "The brief" },
    { id: "co-branding", n: "P02", label: "Two developers, one address" },
    { id: "shoreline", n: "P03", label: "Shoreline to floor plan", star: true },
    { id: "content", n: "P04", label: "Renders, plans, words" },
    { id: "system", n: "P05", label: "The system" },
    { id: "mobile", n: "P06", label: "375 px" },
    { id: "live", n: "P07", label: "Live" },
  ],

  brief: {
    eyebrow: "01  ·  The brief",
    title: "A new name on a famous coast",
    intro:
      "Ras El Hekma is the most watched stretch of Egypt’s North Coast. Hacienda is Palm Hills’ flagship there — 1,400 acres and 4.8 km of Mediterranean shoreline — developed together with Miran Hills, a UAE developer arriving in Egypt for the first time.",
    key: "A UAE brand Egypt didn’t know yet, launched on the coast everyone was watching.",
    cards: [
      {
        tag: "The client",
        title: "Miran Hills",
        body: "A UAE-headquartered luxury developer — Hacienda is its Egyptian debut.",
      },
      {
        tag: "The partner",
        title: "Palm Hills",
        body: "One of Egypt’s best-known developers: 50 landmark projects and a 40 million sqm land bank. We met their marketing team throughout.",
      },
      {
        tag: "My part",
        title: "Website, end to end",
        body: "UX and UI of every page, the design system, content and imagery direction, and presenting the work to Palm Hills.",
      },
    ],
  },

  coBrand: {
    eyebrow: "02  ·  Co-branding",
    title: "Two developers, one address",
    intro:
      "Our client was Miran Hills, but every meeting was with Palm Hills’ marketing team. The site had to introduce Miran without hiding behind Palm Hills — and borrow Palm Hills’ trust without looking like their site. We agreed the rules together in those meetings.",
    key: "Miran leads the site; Palm Hills vouches for the address; Hacienda is where the two logos sit side by side.",
    rules: [
      { tag: "RULE 01", title: "Miran leads", body: "Miran’s logo, story and tone own the site: “The UAE taught us how to dream.”" },
      {
        tag: "RULE 02",
        title: "Palm Hills vouches",
        body: "A dedicated section — “The pride of an address” — lets Palm Hills’ track record speak for the location.",
      },
      {
        tag: "RULE 03",
        title: "Together on Hacienda",
        body: "One lockup, Miran × Palm Hills, on the collaboration section and the project hero.",
        dark: true,
      },
    ],
    shots: [
      { src: img("collab"), caption: "The collaboration section" },
      { src: img("pride"), caption: "“The pride of an address”" },
    ],
    meetings: {
      title: "What came out of the Palm Hills meetings",
      items: [
        ["Co-branding rules", "— who leads where, and the shared lockup"],
        ["Content", "— renders, master plan, unit plans and project facts from Palm Hills"],
        ["Approvals", "— screens presented and signed off by their marketing team"],
      ] as const,
    },
  },

  zoom: {
    eyebrow: "03 ★  ·  The biggest decision",
    title: "From shoreline to floor plan",
    intro:
      "Luxury real-estate sites usually stop at a beautiful render and a “register interest” form. Buyers here are spending villa money, so the site keeps zooming until they can see the rooms: from the coastline, to the master plan, to the community, to the house type, to one villa, to its plan.",
    key: "Six zoom levels, one continuous path — from 4.8 km of coast to the room you’d wake up in.",
    levels: [
      { scale: "SCALE  1 : 50 000", title: "The coast", body: "4.8 km of Mediterranean shoreline, 1,400 acres — the first thing you see.", src: img("z1") },
      { scale: "SCALE  1 : 10 000", title: "The master plan", body: "86% of the land given to green spaces and water, read as one map.", src: img("z2") },
      { scale: "SCALE  1 : 2 000", title: "The community", body: "Lagoons, beach, marina, dining — each a tile you can open.", src: img("z3") },
      {
        scale: "SCALE  1 : 500",
        title: "The house types",
        body: "Villas, twinhouses, chalets and beach homes, with starting size, rooms and baths.",
        src: img("z4"),
      },
      {
        scale: "SCALE  1 : 200",
        title: "The villa",
        body: "Five villa models, each with its own gallery — shoreline, beachfront, bay line, coastal, crest.",
        src: img("z5"),
      },
      {
        scale: "SCALE  1 : 100",
        title: "The floor plan",
        body: "Unit plan beside the render, with rooms, baths, land and built-up area underneath.",
        src: img("z6"),
      },
    ],
    numbers: [
      { value: "4.8 km", label: "of shoreline" },
      { value: "1,400", label: "acres" },
      { value: "86%", label: "green space & water" },
      { value: "15", label: "home models with plans", dark: true },
    ],
  },

  content: {
    eyebrow: "04  ·  Content & imagery direction",
    title: "Renders, plans and words",
    intro:
      "I chose which renders lead, paired every render with its plan, and set the tone of the copy: short uppercase headlines that sound like a promise, and calm paragraphs that sound like a brochure you’d keep.",
    key: "Every render earns its place next to a plan — beauty and proof on the same row.",
    headlines: [
      { text: "“Where excellence meets the world.”", dark: true },
      { text: "“The UAE taught us how to dream.”" },
      { text: "“The pride of an address.”", dark: true },
      { text: "“The Mediterranean’s most extraordinary shoreline.”", wide: true },
      { text: "“Begin the conversation.”", dark: true, wide: true },
    ],
    villas: { src: img("villas"), alt: "Beachfront villa — the render beside its unit plan" },
  },

  system: {
    eyebrow: "05  ·  Design system",
    title: "A quiet system for loud views",
    intro:
      "The renders do the shouting, so the interface stays calm: a deep navy, a coastal blue for facts, cream instead of white, and one wide, light typeface for every headline.",
    key: "Navy for trust, blue for facts, cream for calm — 58 variables behind it.",
    ramps: [
      { name: "Blue", swatches: ["#D5E0EB", "#ABC1D7", "#82A2C3", "#5882AF", "#416488", "#2D455E", "#1E2E3F", "#17222F", "#080B10"] },
      { name: "Orange", swatches: ["#FFF8F0", "#FFEAD1", "#FFDAAD", "#FFB255", "#FF8C00", "#D57500", "#AA5D00", "#804600", "#2A1700"] },
      { name: "Greyscale", swatches: ["#FFFFFF", "#FFF8F0", "#E8E8E8", "#D2D2D2", "#BBBBBB", "#8F8F8F", "#626262", "#424242", "#000000"] },
    ],
    type: {
      nord: { tag: "NORD Light · headings", sample: "Where excellence meets the world", scale: "H1 64 · H2 44 · H3 32 · H4 28 · H5 24" },
      mont: {
        tag: "Montserrat · reading",
        sample: "Rising along the pristine shores of Ras El Hekma, spanning over 1,400 acres along 4.8 km of Mediterranean shoreline.",
      },
    },
    numbers: [
      { value: "58", label: "variables" },
      { value: "34", label: "colour styles" },
      { value: "35", label: "text styles" },
      { value: "12", label: "component sets" },
    ],
  },

  mobile: {
    eyebrow: "06  ·  Mobile",
    title: "The coast in one hand",
    intro:
      "Real-estate links travel by WhatsApp, so the phone matters. The mobile pages keep the zoom path intact: hero, collaboration, the project, house types — one thumb-scroll from the coastline to a plan.",
    key: "The same path, from coast to plan, on a phone.",
    phones: [
      { src: img("m-home"), caption: "Home" },
      { src: img("m-projects"), caption: "Hacienda" },
      { src: img("m-about"), caption: "About" },
      { src: img("m-contact"), caption: "Contact" },
    ],
  },

  live: {
    eyebrow: "07  ·  Live",
    title: "Live at miranhills.com",
    intro: "Shipped and public — and presented to Palm Hills along the way.",
    key: "Miran Hills’ first website in Egypt, live on the country’s most talked-about coast.",
    band: "LIVE  ·  MIRANHILLS.COM",
    button: "VISIT THE SITE",
    learned: {
      tag: "What I’d tell the next designer",
      items: [
        {
          title: "Know who’s really in the room.",
          body: "The client paid, the partner approved. Designing for both meant agreeing the brand rules first.",
        },
        { title: "Luxury buyers want proof.", body: "A render sells a feeling; the plan beside it sells the villa." },
        { title: "Let the content shout.", body: "With renders this strong, the best interface is the one you barely notice." },
      ],
    },
  },

  exit: { title: "You’re leaving Ras El Hekma", button: "BACK TO YARA’S STUDIO" },
  next: { label: "NEXT CASE STUDY", slug: "amlakone", back: "BACK TO ALL WORK" },
} as const;
