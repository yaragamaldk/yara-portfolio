/**
 * Homepage copy & data — the single place to edit words on the homepage.
 * Source of truth: Figma › Website v2 › "01 — Home" (desktop 2006:10405, mobile 2006:10529).
 *
 * Line breaks inside titles ("\n") are intentional — they match the Figma layout.
 * Anything marked TODO(confirm) is placeholder copy that still needs Yara's sign-off.
 */

import { icons } from "@/lib/assets";
import { categories, projectBySlug } from "./projects";
import { routes, site } from "./site";

/* -------------------------------------------------------------------------- */
/* Hero                                                                       */
/* -------------------------------------------------------------------------- */

export const hero = {
  artboardLabel: "#  yara-gamal / home",
  sizeTag: { desktop: "554 × 356", mobile: "324 × 211" },
  selectionNote: "that's me — selected & ready to ship",
  intro: {
    text: "Product & UX/UI designer crafting dashboards, design systems and e-commerce experiences for teams in Egypt, the Gulf",
    flourish: "and beyond",
  },
  status: "Open to projects & roles",
  ctas: [
    { label: "SEE MY WORK", href: routes.work, icon: icons.computer20Dark, variant: "primary" },
    { label: "LET'S TALK", href: routes.contact, icon: icons.phoneCall20Accent, variant: "outline" },
    { label: "DOWNLOAD CV", href: site.cvUrl, icon: icons.cloudDownload20Light, variant: "secondary", download: true },
  ],
} as const;

/** Hero "inspector" card — three tabs, like a Figma right panel. */
export const inspector = {
  tabs: ["Design", "Prototype", "Inspect"] as const,
  design: {
    rows: [
      { label: "LAYER", value: "Yara Gamal" },
      { label: "ROLE", value: "Product & UX/UI Designer" },
      { label: "BASED", value: "Egypt" },
      { label: "CLIENTS", value: "Egypt · GCC · worldwide" },
    ],
    speaks: { label: "SPEAKS", english: "English", arabic: "العربية" },
    status: { label: "STATUS", value: "Open to projects & roles" },
    components: { label: "COMPONENTS", tags: ["Dashboards", "Design systems", "E-commerce", "Websites"] },
  },
  prototype: {
    flow: { label: "FLOW", value: "▶  Hello" },
    links: [
      { label: "ON CLICK", value: "Selected work", href: routes.work, arrow: true },
      { label: "ON HOVER", value: "About me", href: routes.about, arrow: true },
      { label: "ON DRAG", value: "↔  The seam", arrow: false },
    ],
    process: { label: "PROCESS", steps: ["Discover", "Define", "Design", "Ship"] },
    specs: [
      { label: "ANIMATION", value: "Smart animate · 300ms" },
      { label: "EASING", value: "Ease out" },
      { label: "RESPONSE", value: "Replies within 24h" },
    ],
    present: { label: "▶  Present", hint: "let's talk", href: routes.contact },
  },
  inspect: {
    code: {
      label: "CODE",
      languages: ["CSS", "English", "العربية"],
      selector: ".yara-gamal",
      lines: [
        ["role", "product-designer"],
        ["based", "egypt"],
        ["markets", "egypt, gcc"],
        ["shipped", "40+ projects"],
        ["direction", "ltr | rtl"],
        ["past-life", "video-editing"],
      ],
    },
    tools: { label: "TOOLS", items: ["Figma", "Adobe Suite", "Claude", "Higgsfield"] },
    assets: {
      label: "ASSETS",
      files: [{ name: "CV.pdf", meta: "PDF · 3 pages", href: site.cvUrl }],
    },
  },
} as const;

/** "Trusted by" marquee. w/h = Figma box size at desktop (mobile scales to 80%). */
export const clientLogos = [
  { name: "Subrate", src: "/logos/subrate.svg", w: 100, h: 26 },
  { name: "Miran Hills", src: "/logos/miran-hills.svg", w: 136, h: 24 },
  { name: "New Egypt Gold", src: "/logos/new-egypt-gold.png", w: 46, h: 32 },
  { name: "Petzania", src: "/logos/petzania.svg", w: 61, h: 36 },
  { name: "Esproses", src: "/logos/esproses.svg", w: 129, h: 32 },
  { name: "Polo Avenue", src: "/logos/polo-avenue.svg", w: 124, h: 20 },
  { name: "Revenyu", src: "/logos/revenyu.svg", w: 95, h: 24 },
  { name: "AmlakOne", src: "/logos/amlakone.svg", w: 86, h: 32 },
  { name: "Sharedrobe", src: "/logos/sharedrobe.svg", w: 136, h: 18 },
  { name: "Hammersmith Energy", src: "/logos/hse-solar.svg", w: 101, h: 28 },
  { name: "Nile Fresh", src: "/logos/nile-fresh.svg", w: 59, h: 34 },
  { name: "Kidzonet", src: "/logos/kidzonet.svg", w: 132, h: 28 },
  { name: "Mr. Home", src: "/logos/mr-home.svg", w: 93, h: 24 },
  { name: "D'oro", src: "/logos/doro.svg", w: 67, h: 32 },
  { name: "DiNova", src: "/logos/dinova.svg", w: 50, h: 34 },
  { name: "Jet", src: "/logos/jet.svg", w: 40, h: 34 },
  { name: "Qaws", src: "/logos/qaws.svg", w: 65, h: 26 },
  { name: "Layered", src: "/logos/layered.svg", w: 114, h: 24 },
] as const;

/* -------------------------------------------------------------------------- */
/* 01 · Audience router                                                       */
/* -------------------------------------------------------------------------- */

export const audience = {
  eyebrow: "START HERE — (01)",
  title: "WHAT BRINGS\nYOU HERE?", // "\n" = mobile line break only
  note: ["pick one. or all three —", "I won't judge."],
  cards: [
    {
      eyebrow: "01 · FOR BUSINESSES",
      title: "WEBSITES &\nONLINE STORES",
      body: "You need a website or online store that turns visitors into customers.",
      cta: "START A PROJECT",
      href: routes.contact,
      tone: "dark",
    },
    {
      eyebrow: "02 · FOR PRODUCT TEAMS",
      title: "DASHBOARDS & SAAS PRODUCTS",
      body: "You need a dashboard, SaaS product or design system that scales without chaos.",
      cta: "SEE PRODUCT WORK",
      href: routes.work,
      tone: "dark",
    },
    {
      eyebrow: "03 · FOR RECRUITERS",
      title: "HIRING A PRODUCT DESIGNER",
      body: "You need someone who can own complex product work end to end.",
      cta: "DOWNLOAD CV",
      href: site.cvUrl,
      tone: "accent",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* 02 · Story                                                                 */
/* -------------------------------------------------------------------------- */

export const story = {
  eyebrow: "MY STORY — (02)",
  rec: "REC",
  titleLines: ["I USED TO CUT FILMS.", "NOW I CUT THROUGH"],
  titleHighlight: "COMPLEXITY.",
  body: "Before UX, I led a video-editing team delivering for clients across different markets and cultures. Storytelling, pacing and fast adaptation still shape every product I design.",
  cta: { label: "READ MY STORY", href: routes.about },
  note: ["still obsessed with", "pacing.. and spacing"],
} as const;

/**
 * Story timeline (an editing-software timeline).
 * All x/width values are pixels inside the 936px lanes — Jan 2021 → Jan 2028,
 * ~11.14px per month — copied from Figma so the layout matches exactly.
 */
export const timeline = {
  file: "TIMELINE — yara_gamal_story_v4_FINAL.prproj",
  timecode: "JUN 2025 / NOW · OCT 2026",
  scrubHint: "SCROLL OR DRAG THE PLAYHEAD THROUGH MY STORY",
  tapHint: "TAP A CHAPTER OR DRAG THE PLAYHEAD",
  chaptersLabel: "4 CHAPTERS — 1 STORY",
  ruler: {
    years: [
      { label: "2021", tick: 48, text: 52 },
      { label: "2022", tick: 182, text: 188 },
      { label: "2023", tick: 315, text: 320 },
      { label: "2024", tick: 449, text: 452 },
      { label: "2025", tick: 583, text: 588 },
      { label: "2026", tick: 717, text: 720 },
      { label: "2027", tick: 850, text: 856 },
      { label: "", tick: 983, text: 0 },
    ],
    halfTicks: [115, 249, 382, 516, 650, 783, 917],
    now: { tick: 816, label: 792 },
  },
  tracks: {
    projects: [
      { label: "Layered", x: 268, w: 88 },
      { label: "New Egypt Gold", x: 360, w: 120 },
      { label: "Miran Hills", x: 484 },
      { label: "Subrate", x: 588, highlight: true },
      { label: "Qaws", x: 664, w: 96 },
    ],
    focus: { label: "CH.03 · DASHBOARDS, SYSTEMS & STORES", x: 268, w: 496 },
    career: [
      { label: "CH.01 · VIDEO EDITOR → TEAM LEAD", x: 0, w: 264, kind: "clip" },
      { label: "⨯ DISSOLVE · 2023 → AUG 24", x: 268, w: 220, kind: "transition" },
      { label: "CH.02 · UX/UI", x: 492, w: 272, kind: "clip-active" },
      { label: "CH.04 · PRODUCT MGMT", x: 768, w: 168, kind: "upcoming" },
    ],
  },
  /** Audio waveform bar heights (px). Remaining length is drawn as faded dots. */
  waveform: [
    4, 16, 26, 29, 32, 27, 24, 19, 8, 10, 11, 14, 15, 9, 8, 5, 8, 8, 9, 16, 19, 25, 28, 23, 20, 9, 11, 23, 27, 34, 31,
    30, 25, 14, 7, 12, 19, 23, 19, 18, 11, 9, 8, 5, 9, 9, 15, 20, 18, 19, 11, 6, 17, 22, 31, 31, 33, 30, 19, 11, 10, 20,
    28, 27, 27, 20, 16, 12, 5, 10, 7, 7, 10, 10, 13, 9, 8, 11, 15, 24, 26, 30, 31, 22, 16, 5, 17, 27, 30, 33, 28, 24,
    19, 8, 11, 12, 16, 17, 11, 10, 4, 7, 8, 9, 15, 17, 23, 27, 22, 18, 8, 12, 23, 28, 34, 32, 30, 25, 13, 8, 13, 21, 25,
    21, 20, 12, 10, 9, 5,
  ],
  waveformDots: 26,
  /**
   * Playhead x in track-row coordinates (the 984px row: 44px label + 4px gap + 936px lane).
   * 648 is where Figma parks it — inside CH.03 "now playing".
   */
  playheadDefault: 648,
  playheadRange: [48, 982] as const,
  /**
   * Chapters shown in the "Now playing" readout while scrubbing.
   * `from` = playhead x (track-row coordinates) at which the chapter takes over.
   */
  chapters: [
    {
      id: "CH.01",
      from: 48,
      years: "2021 — AUG 2024",
      title: "VIDEO EDITOR → TEAM LEAD",
      // TODO(confirm): CH.01 / CH.02 / CH.04 readout copy is drafted — only CH.03 is in Figma.
      body: "Led a video-editing team delivering for clients across different markets and cultures.",
      carried: ["Storytelling", "Pacing", "Team lead", "Feedback loops"],
    },
    {
      id: "CH.02",
      from: 316,
      years: "2023 — NOW",
      title: "UX/UI",
      body: "From timelines to interfaces: user flows, wireframes and UI for web and mobile.",
      carried: ["UX audits", "User flows", "Wireframes", "UI"],
    },
    {
      id: "CH.03",
      from: 540,
      years: "2023 — NOW",
      title: "DASHBOARDS, SYSTEMS & STORES",
      body: "Government portals, real-estate platforms and e-commerce, built on design systems I own end to end.",
      carried: ["Design systems", "Tokens", "Dashboards", "E-commerce"],
    },
    {
      id: "CH.04",
      from: 816,
      years: "OCT 2026 — NEXT",
      title: "PRODUCT MANAGEMENT",
      body: "Studying product management to connect design decisions to business outcomes.",
      carried: ["Discovery", "Prioritisation", "Roadmaps", "Metrics"],
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* 03 · Selected work                                                         */
/* -------------------------------------------------------------------------- */

export const work = {
  eyebrow: "SELECTED WORK — (03)",
  title: "PROJECTS",
  note: ["every project is", "its own world.", "step inside."],
  filters: ["All work", ...categories.map((c) => c.label)] as const,
  emptyState: "No app case studies on the homepage yet.", // TODO(confirm)
  viewAll: { label: "VIEW ALL WORK", href: routes.work },
  /** Homepage picks ("All work") — full data lives in content/projects.ts. */
  projects: ["subrate", "government-platform", "layered", "miran-hills"].map(projectBySlug),
  /** A category filter draws from every project (picks first), up to this many cards. */
  perFilter: 4,
} as const;

export type WorkFilter = (typeof work.filters)[number];

/* -------------------------------------------------------------------------- */
/* 04 · Sectors                                                               */
/* -------------------------------------------------------------------------- */

export const sectors = {
  eyebrow: "INDUSTRIES — (04)",
  title: "SECTORS I DESIGN FOR",
  intro:
    "Different industries, same discipline: understand the business, simplify the complexity, design for the people using it every day.",
  note: ["yes, gold AND dog grooming.", "range."],
  cta: "SEE WORK",
  items: [
    { n: "01", title: "E-COMMERCE\n& RETAIL", body: "Stores, product pages, checkout", tone: "dark" },
    { n: "02", title: "SAAS &\nCRM", body: "Pipelines, records, workflows", tone: "dark" },
    { n: "03", title: "AI & SOCIAL INTELLIGENCE", body: "Listening, insights, AI agents", tone: "accent" },
    { n: "04", title: "REAL ESTATE\n& PROPTECH", body: "Listings, launches, brokers", tone: "dark" },
    { n: "05", title: "GOVERNMENT & PUBLIC SECTOR", body: "Portals, permits, reporting", tone: "dark" },
    { n: "06", title: "LUXURY, GOLD\n& JEWELRY", body: "Trust-led premium commerce", tone: "dark" },
    { n: "07", title: "FOOD &\nBEVERAGE", body: "Menus, stores, ordering", tone: "dark" },
    { n: "08", title: "PET\nSERVICES", body: "Booking, care, community", tone: "dark" },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* 05 · Services                                                              */
/* -------------------------------------------------------------------------- */

export const services = {
  eyebrow: "SERVICES — (05)",
  title: "WHAT I CAN DO FOR YOU",
  note: ["#03 is my favorite child.", "don't tell the others."],
  /** Index of the item open on first load on desktop (Figma shows #02 expanded). */
  defaultOpen: 1,
  viewAll: { label: "VIEW ALL SERVICES", href: routes.services },
  items: [
    {
      n: "01",
      title: "PRODUCT & UX/UI DESIGN",
      body: "UX audits, user flows, wireframes and polished UI for web and mobile products — designed around real user tasks.",
      seenIn: ["Subrate", "Petzania", "Mr. Home", "Qaws"],
      deliverables: [
        "UX audit & competitor analysis",
        "User flows & information architecture",
        "Wireframes & high-fidelity UI",
        "Clickable prototypes",
      ],
      tags: ["UX audits", "User flows", "Wireframes", "Prototyping", "Web & mobile"],
    },
    {
      n: "02",
      title: "DASHBOARDS &\nDESIGN SYSTEMS",
      body: "Data-heavy dashboards and scalable component libraries with tokens, states and documentation — in English and Arabic.",
      seenIn: ["Subrate", "Gov platform (NDA)", "Sharedrobe"],
      deliverables: [
        "Dashboard & data-viz design",
        "Component library in Figma",
        "Design tokens & theming",
        "Documentation & handoff",
      ],
      tags: ["Dashboards", "Component libraries", "Design tokens", "Arabic / RTL"],
    },
    {
      n: "03",
      title: "WEBSITES & E-COMMERCE",
      body: "Marketing sites and online stores designed to convert — delivered dev-ready and taken live with my development partner.",
      seenIn: ["Layered", "New Egypt Gold", "Esproses", "Miran Hills", "PROJECX"],
      deliverables: [
        "Sitemap & content structure",
        "Landing & product pages",
        "Cart & checkout UX",
        "Development & launch (with partner)",
      ],
      tags: ["Websites", "E-commerce", "Motion", "Responsive", "Dev handoff"],
    },
  ],
  labels: { seenIn: "SEEN IN", deliverables: "WHAT YOU GET" },
} as const;

/* -------------------------------------------------------------------------- */
/* 06 · Process                                                               */
/* -------------------------------------------------------------------------- */

export const process = {
  eyebrow: "HOW I WORK — (06)",
  title: "FROM BRIEF TO LIVE",
  note: ["step 05: celebrate", "with dessert."],
  steps: [
    { n: "01", title: "DISCOVER", body: "Goals, users, constraints — and what success looks like for the business." },
    { n: "02", title: "DEFINE", body: "Flows, structure and information architecture before a single pixel." },
    { n: "03", title: "DESIGN", body: "UI, design system and prototypes, reviewed with you every week." },
    { n: "04", title: "DELIVER", body: "Dev-ready files, specs and design QA — until it's live and right." },
  ],
  partner: {
    eyebrow: "BUILD PARTNER",
    title: `I design. ${site.partner.shortName} builds.`,
    body: "My development partner turns my designs into fast, responsive, production-ready websites — one team from Figma to launch.",
    cta: { label: `SEE ${site.partner.shortName.toUpperCase()} WORK`, href: site.partner.url },
  },
  markets: {
    eyebrow: "ACROSS MARKETS & CULTURES",
    title: "Based in Egypt. Working worldwide.",
    body: "I've worked with teams in Egypt, the Gulf and international clients — so I adapt quickly to new markets, languages and ways of working.",
  },
} as const;

/* -------------------------------------------------------------------------- */
/* 07 · FAQ                                                                   */
/* -------------------------------------------------------------------------- */

export const faq = {
  eyebrow: "FAQ — (07)",
  title: "QUESTIONS,\nANSWERED.",
  intro: ["Can't find yours? Ask me directly —", "I usually reply within two business days."],
  cta: { label: "ASK ME ANYTHING", href: routes.contact },
  items: [
    {
      q: "Do you work with clients outside Egypt?",
      a: "Yes. I'm based in Egypt and work remotely with teams across Egypt, the Gulf and internationally — with overlapping hours, clear weekly updates and async-friendly files.",
    },
    {
      q: "What kind of projects do you take on?",
      a: "Web and mobile products, data-heavy dashboards, design systems, and websites or online stores. I can own a full project or join for one phase. I don't do brand identity; if you have one, I build on it.",
    },
    {
      q: "Do you develop the websites too?",
      a: "I design, and my development partner builds. You get one team from Figma to launch: dev-ready files, a build I review against the design, then domain and deployment.",
    },
    {
      q: "Can you design in Arabic (RTL)?",
      a: "Yes. I design bilingual Arabic / English products and mirror them for RTL — navigation, icons, numbers, tables and type pairing.",
    },
    {
      q: "How does a project usually start?",
      a: "With a short call about your goal, users and timeline. I then send a scope with phases, deliverables and dates. Once it's agreed, we start with discovery — an audit of what exists, then the sitemap or user flows — before any UI.",
    },
    {
      q: "Are you open to full-time roles?",
      a: "Yes, for the right product team. Download my CV or reach me through the hiring form on the contact page, and I'll reply within two business days.",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Contact CTA (shared closing section)                                       */
/* -------------------------------------------------------------------------- */

export const contactCta = {
  eyebrow: "HAVE A PROJECT OR A ROLE IN MIND?",
  titleLines: ["LET'S WORK", "TOGETHER"],
  note: ["go on, I don't bite.", "my cat might."],
  actions: [
    {
      label: "SEND A MESSAGE",
      href: `mailto:${site.email}`,
      icon: icons.commentHeart20Accent,
      variant: "on-accent-solid",
    },
    { label: "BOOK A 20-MIN CALL", href: site.bookingUrl, icon: icons.phoneCall20Dark, variant: "on-accent-outline" },
    {
      label: "DOWNLOAD CV",
      href: site.cvUrl,
      icon: icons.cloudDownload20Dark,
      variant: "on-accent-outline",
      download: true,
    },
  ],
  meta: [site.email, site.timezone, "Remote worldwide"],
} as const;
