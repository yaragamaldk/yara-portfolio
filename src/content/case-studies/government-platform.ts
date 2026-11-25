/**
 * Government platform case study — copy and data.
 * Source of truth: Figma › Case Studies ›
 * "10 — Case study /work/government-platform" (2052:25829).
 *
 * NDA: never name the product or the client. Every dashboard screen is
 * exported already blurred (and with the client logo covered) from Figma.
 */

const img = (name: string) => `/case-studies/government-platform/${name}.webp`;

export type GovTone = "white" | "dark";

export const gov = {
  slug: "government-platform",
  meta: {
    title: "Government platform — case study · Yara Gamal",
    description:
      "The government dashboard that watches a Gulf market’s property ads: it checks each ad’s permit, flags violations and routes them to investigators. Designed in Arabic first and English second.",
  },

  crumb: "WORK  /  GOVERNMENT PLATFORM (NDA)",
  logoPlate: "CLIENT LOGO · NDA",
  tags: [
    { text: "●  Government · under NDA", tone: "gold" as const },
    { text: "Real-estate ad monitoring", tone: "white" as const },
    { text: "Arabic + English", tone: "white" as const },
  ],
  intro:
    "Every day, thousands of property ads go up across a Gulf market’s listing platforms — and some of them are fake, unlicensed or misleading. This is the government dashboard that watches them: it checks each ad’s permit, flags violations and routes them to investigators. I designed it end to end, in Arabic first and English second.",
  ndaButton: "Government platform · NDA",
  follow: { label: "Follow one ad", href: "#ad-to-verdict" },

  kpis: [
    { label: "MY ROLE", value: "Lead product designer", detail: "UX · UI · design system" },
    { label: "CLIENT", value: "Gulf property regulator", detail: "Through PROJECX · NDA" },
    { label: "SCOPE", value: "Regulator dashboard", detail: "Arabic + English" },
    { label: "YEAR", value: "2026", detail: "70% fewer fake listings" },
  ],

  cover: {
    desktop: { src: img("home"), alt: "The dashboard home (blurred for the NDA)" },
    mobile: { src: img("mhome"), alt: "The dashboard on mobile, in Arabic (blurred for the NDA)" },
    sticker: "Data blurred · NDA",
  },

  /** The sticky rail — chapters are exhibits in one case file. */
  file: {
    title: "CASE FILE",
    code: "V-001",
    closed: "Closed",
    open: "Under review",
    note: "↑ chapters are exhibits in one case file — the one on your desk is under review",
  },

  chapters: [
    { id: "brief", n: "01", label: "The brief" },
    { id: "pm", n: "02", label: "Working with the PM" },
    { id: "ad-to-verdict", n: "03", label: "From ad to verdict", star: true },
    { id: "arabic-first", n: "04", label: "Arabic first" },
    { id: "who-handles-what", n: "05", label: "Who handles what" },
    { id: "whole-country", n: "06", label: "The whole country" },
    { id: "help-center", n: "07", label: "The help center" },
    { id: "system", n: "08", label: "The system" },
    { id: "handover", n: "09", label: "Handover" },
  ],

  brief: {
    eyebrow: "01  ·  The brief",
    title: "Watching every property ad in the country",
    intro:
      "A Gulf property regulator needed to see every real-estate ad published across the big listing platforms — and act on the ones without a valid permit, with misleading prices, or posted by unlicensed brokers. That needed one place to see, check and act.",
    key: "One screen to see every ad, one click to check its permit, one flow to act on it.",
    cards: [
      {
        tag: "THE USERS",
        title: "Supervisors & investigators",
        body: "People who review hundreds of ads a day, in Arabic, and need to defend every decision they make.",
      },
      {
        tag: "THE PROBLEM",
        title: "Fake and unlicensed listings",
        body: "Ads without a permit, with wrong prices or contact details, scattered across platforms and hard to prove.",
      },
      {
        tag: "MY PART",
        title: "The whole platform",
        body: "UX and UI for every module in Arabic and English, the design system, the help center and the user guide — working with the PM.",
      },
    ],
    nda: "This is a government platform under NDA. The client isn’t named and every screen is blurred so no data can be read — the structure is what’s on show.",
  },

  pm: {
    eyebrow: "02  ·  Working with the PM",
    title: "Requirements in, roles out",
    intro:
      "The PM brought the regulator’s requirements and processes. I turned them into who does what: three kinds of user, the modules each one sees, and the states every screen can be in — then took them back to the PM to check against the rules.",
    key: "Every requirement became a role, a module and a set of states — signed off with the PM.",
    roles: [
      { tag: "ADMIN", title: "Sets up the system", body: "Users, roles & permissions, assignment rules, settings" },
      {
        tag: "SUPERVISOR",
        title: "Watches the whole picture",
        body: "Dashboard, reports, the country map, team performance",
      },
      {
        tag: "INVESTIGATOR",
        title: "Works the cases",
        body: "Ads, permit checks, violations, notes and referrals",
        dark: true,
      },
    ],
  },

  chain: {
    eyebrow: "03 ★  ·  The biggest decision",
    title: "From ad to verdict",
    intro:
      "An investigator’s day is a chain: spot a suspicious ad, check its permit, file the violation, hand it to the right person, keep the record. Spread across different tools, every link is a chance to lose the thread. I designed the platform as that chain — every step one action away from the next, and every action written down.",
    key: "Five steps, one case, no tool-switching — and a record a regulator can stand behind.",
    steps: [
      {
        n: "1",
        tag: "STEP 01",
        title: "Flagged",
        body: "Ads from the listing platforms land in one feed, with status, advertiser, platform and assignee on every card.",
        src: img("s1"),
      },
      {
        n: "2",
        tag: "STEP 02",
        title: "Checked",
        body: "One search verifies the permit number and opens the official record beside the ad — found or not found.",
        src: img("s2"),
      },
      {
        n: "3",
        tag: "STEP 03",
        title: "Filed",
        body: "The violation is filed in one form — advertiser, category and evidence together — and confirmed before it’s sent.",
        src: img("s3"),
      },
      {
        n: "4",
        tag: "STEP 04",
        title: "Routed",
        body: "Assignment rules send it to the right investigator automatically, using the conditions an admin sets — and show who’s available.",
        src: img("s4"),
      },
      {
        n: "5",
        tag: "STEP 05",
        title: "On record",
        body: "Every edit, status change and referral is stamped in the ad’s audit log.",
        src: img("s5"),
      },
    ],
    result: {
      number: "70%",
      label: "fewer fake listings",
      tag: "The result",
      body: "Checking every ad against its permit, in one place, is what the platform was built for.",
      source: "Figure as published by PROJECX.",
    },
  },

  arabic: {
    eyebrow: "04  ·  Bilingual",
    title: "Arabic first, English second",
    intro:
      "The people using this every day read Arabic, so every screen was designed right-to-left first and then mirrored — not translated as an afterthought. Both versions were drawn in full: about 80 screens each.",
    key: "Designed right-to-left first, then mirrored — two full sets, not one set and a translation.",
    shots: [
      { src: img("ar"), caption: "العربية · RTL", alt: "The violations table in Arabic, right-to-left" },
      { src: img("en"), caption: "English · LTR", alt: "The same table in English, left-to-right" },
    ],
    rules: [
      { title: "Mirrors", body: "Sidebar, reading order, tables, filters, arrows, progress and breadcrumbs" },
      { title: "Stays put", body: "Numbers, permit IDs, phone numbers, the country map and the logo" },
      { title: "Swaps", body: "Zain for both scripts, so Arabic and English share one rhythm" },
    ],
  },

  routing: {
    eyebrow: "05  ·  Assignment & permissions",
    title: "Who handles what",
    intro:
      "Cases shouldn’t wait for someone to hand them out. Admins write routing rules once; the platform distributes new violations by them, shows who’s available, and lets supervisors rebalance. Roles decide who can see and do what in each module.",
    key: "Rules route the work; roles decide who can touch it — both edited without a developer.",
    shots: [
      { src: img("rule"), caption: "Create a routing rule" },
      { src: img("team"), caption: "Team status & availability" },
    ],
    roles: { src: img("roles"), caption: "Create a role · module permissions" },
  },

  country: {
    eyebrow: "06  ·  Reports",
    title: "The whole country on one map",
    intro:
      "Supervisors don’t read cases one by one; they read patterns. Five report types answer their questions — where violations cluster, which advertisers repeat, which platforms carry them, and how the team is keeping up — starting from an interactive map of the Gulf.",
    key: "Click a region, see its violations — the map is the front door to every report.",
    map: { src: img("map"), alt: "The interactive map report (blurred)" },
    reports: [
      { src: img("regions"), caption: "Regions" },
      { src: img("team-perf"), caption: "Team performance" },
      { src: img("adv-rep"), caption: "Advertisers" },
    ],
  },

  help: {
    eyebrow: "07  ·  Help center & guide",
    title: "A manual people actually open",
    intro:
      "A government tool lives or dies on training. I designed a ten-page help center in both languages — platform overview, dashboard, advertisers, violations, reports, settings — and a user guide that walks through every module.",
    key: "Ten topics, two languages — and no one has to call support to learn a module.",
    shots: [
      { src: img("help-en"), caption: "Help center · English" },
      { src: img("help-ar"), caption: "مركز المساعدة · Arabic" },
    ],
    article: { src: img("help-viol"), alt: "A help-center article: the violations module" },
  },

  system: {
    eyebrow: "08  ·  Design system",
    title: "Built for two scripts and five years",
    intro:
      "A government platform outlives its first release. The system has five variable collections — primitives, semantic colours, components, controls and a typography set with desktop and mobile modes — and one typeface, Zain, that carries Arabic and English with the same weight.",
    key: "228 variables in five collections, 44 component sets, one bilingual typeface.",
    ramps: [
      {
        name: "Gold",
        swatches: ["#F1F0E5", "#D5D0B0", "#BAB27B", "#AAA261", "#938A4D", "#766E3E", "#3B371F", "#1D1C0F"],
      },
      { name: "Red", swatches: ["#EFD5D5", "#CE8080", "#9D3C3C", "#732C2C", "#4D1D1D", "#260F0F"] },
      { name: "Status", swatches: ["#CEF8D6", "#1CC03D", "#FCF1D4", "#F2BA2B", "#FAD1D1", "#DE1717"] },
      { name: "Greyscale", swatches: ["#FFFFFF", "#E8E8E8", "#BBBBBB", "#8F8F8F", "#424242", "#252525"] },
    ],
    type: [
      { tag: "Zain · Arabic", sample: "إدارة المخالفات", dark: true, rtl: true },
      { tag: "Zain · English", sample: "Violations management" },
    ],
    numbers: [
      { value: "228", label: "variables" },
      { value: "5", label: "collections" },
      { value: "44", label: "component sets" },
      { value: "404", label: "variants" },
    ],
  },

  handover: {
    eyebrow: "09  ·  Handover",
    title: "In the hands of the regulator",
    intro:
      "The platform is in use by the regulator’s teams. The screens stay blurred here; the structure, the decisions and the result are what I can share.",
    key: "~200 screens in two languages, one chain from ad to verdict, 70% fewer fake listings.",
    numbers: [
      { value: "~200", label: "dashboard screens", dark: true },
      { value: "2", label: "languages, drawn in full" },
      { value: "20", label: "help-center pages" },
    ],
    learned: {
      tag: "What I’d tell the next designer",
      items: [
        {
          title: "Design the chain, not the screens.",
          body: "Investigators don’t think in modules — they think in cases. The flow between screens mattered more than any one of them.",
        },
        {
          title: "Right-to-left is not a mirror image.",
          body: "Some things flip, some must not. Deciding which, early, kept the two versions in step.",
        },
        {
          title: "A record is a feature.",
          body: "In government work, “who did this and why” is as important as doing it.",
        },
      ],
    },
  },

  exit: { title: "You’re leaving the Government Platform", button: "BACK TO YARA’S STUDIO" },
  next: { label: "NEXT CASE STUDY", slug: "sharedrobe", back: "BACK TO ALL WORK" },
} as const;
