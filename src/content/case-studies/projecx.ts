/**
 * PROJECX case study — copy and data.
 * Source of truth: Figma › Case Studies › "06 — Case study /work/projecx" (2050:21229).
 * Everything except the copy. Live at projecx.io.
 * NDA: the government platform is never named — its case-study screens are blurred.
 */

const img = (name: string) => `/case-studies/projecx/${name}.webp`;

export const projecx = {
  slug: "projecx",
  url: "https://projecx.io",
  meta: {
    title: "PROJECX — case study · Yara Gamal",
    description:
      "PROJECX’s website, redesigned from a template into a venture platform that asks who you are first — four audiences, four doors, two themes and a docs hub.",
  },

  crumb: "WORK  /  PROJECX",
  logo: "/case-studies/projecx/logo.svg",
  tags: [
    { text: "●  Live at projecx.io", live: true },
    { text: "Business development studio" },
    { text: "Abu Dhabi · Cairo" },
  ],
  intro:
    "PROJECX builds AI platforms and government software out of Abu Dhabi — but its website was a template that described a service shop. I redesigned it into a venture platform that asks who you are first: a government office, a business, an investor or a founder, and sends each one through its own door.",
  visit: "Visit projecx.io",
  quiz: { label: "Take the 30-second quiz", href: "#four-doors" },

  kpis: [
    { label: "MY ROLE", value: "Lead product designer", detail: "Everything except the copy" },
    { label: "CLIENT", value: "PROJECX", detail: "In-house" },
    { label: "SCOPE", value: "Website + docs hub", detail: "Dark + Light · desktop + mobile" },
    { label: "YEAR", value: "2026", detail: "Live · projecx.io" },
  ],

  cover: {
    desktop: { src: img("home"), alt: "The PROJECX homepage — the glassy hero" },
    mobile: { src: img("mhome"), alt: "The homepage on mobile" },
    sticker: "{ 4 audiences · 4 doors }",
  },

  index: {
    title: "Index",
    note: "↑ every chapter sits in braces — the open one turns lime",
  },

  chapters: [
    { id: "brief", n: "00", label: "The brief" },
    { id: "the-map", n: "01", label: "The map" },
    { id: "four-doors", n: "02", label: "Four doors", star: true },
    { id: "platforms", n: "03", label: "Platforms with a pulse" },
    { id: "proof", n: "04", label: "Proof, not promises" },
    { id: "two-lights", n: "05", label: "One system, two lights" },
    { id: "glassy-x", n: "06", label: "The glassy X" },
    { id: "mobile", n: "07", label: "390 px" },
    { id: "hub", n: "08", label: "The Hub" },
    { id: "shipped", n: "09", label: "Shipped" },
  ],

  brief: {
    eyebrow: "00  ·  The brief",
    title: "From a template to a venture platform",
    intro:
      "PROJECX had outgrown its website. The studio was shipping AI platforms to UAE government and enterprise teams, while the site still read like a generic agency template: services up top, contact form at the bottom, and nothing that told a ministry from a startup.",
    key: "A template site was hiding a studio with live products.",
    cards: [
      {
        tag: "BEFORE",
        title: "A template",
        body: "A template layout with generic sections. It described what PROJECX does, but not who it’s for or what it had already built.",
      },
      {
        tag: "THE SHIFT",
        title: "Service shop → venture platform",
        body: "A business development studio with live products — Subrate, Revenyu and a government platform — and four very different kinds of visitor.",
      },
      {
        tag: "MY PART",
        title: "Everything but the words",
        body: "IA, navigation, UX wireframes, UI, the Light/Dark design system, mobile, the 3D visual direction and the docs hub. Copy came from the team.",
      },
    ],
    challenge: {
      tag: "THE CHALLENGE",
      text: "{ Speak to a ministry, a CFO, an investor and a first-time founder — without any of them reading a page meant for someone else. }",
    },
  },

  map: {
    eyebrow: "01  ·  Information architecture",
    title: "Menus that open, not links that guess",
    intro:
      "The old nav was a row of labels you had to click to understand. Now Solutions, Platforms and Case Studies each open a menu that shows exactly what’s inside — with a status on every product and a quiz for anyone who isn’t sure.",
    key: "Menus show what’s inside before you click — and say what’s live.",
    menus: { src: img("menus"), alt: "The three mega-menus and their mobile accordions" },
    columns: [
      {
        title: "SOLUTIONS",
        pill: "by audience",
        items: [
          "Solutions overview (quiz)",
          "Government & Regulators",
          "Enterprise Automation",
          "Investing or Partnering",
          "Building a Startup",
        ],
      },
      {
        title: "PLATFORMS",
        pill: "by product",
        items: [
          "Platforms overview",
          "Subrate · live",
          "Revenyu · live",
          "Government platform (NDA) · in use",
          "360Hub · in use",
          "BandoraCMS · soon",
          "Custom AI Agents · to order",
        ],
      },
      {
        title: "COMPANY & KNOWLEDGE",
        pill: "by trust",
        items: [
          "About",
          "Case studies × 4",
          "Insights + article",
          "Careers + apply",
          "Security & Governance",
          "Contact",
          "Docs hub",
        ],
      },
    ],
    flow: ["Claim", "Context", "Capability", "Proof", "Action"],
    note: "↑ every page tells the same story in the same order — claim, context, capability, proof, then one clear next step",
  },

  doors: {
    eyebrow: "02 ★  ·  The biggest decision",
    title: "Four audiences, four doors",
    intro:
      "A ministry buying a governed AI tool and a founder who needs an MVP next month should never land on the same paragraph. So the site stopped organising itself by what PROJECX sells, and started organising itself by who’s asking.",
    key: "The site asks who you are first, then sends you through your own door.",
    items: [
      {
        n: "DOOR 01",
        title: "Government & Regulators",
        belief: "“This is safe, trackable, and a person always has the final say.”",
        cta: "Book a governance chat",
        disc: img("disc-gov"),
        land: img("land-gov"),
      },
      {
        n: "DOOR 02",
        title: "Business & enterprise buyers",
        belief: "“This will actually save time and work reliably.”",
        cta: "Tell us your problem",
        disc: img("disc-biz"),
        land: img("land-biz"),
      },
      {
        n: "DOOR 03",
        title: "Investors & partners",
        belief: "“This is a real, growing portfolio — not a pitch deck.”",
        cta: "Start a partnership talk",
        disc: img("disc-inv"),
        land: img("land-inv"),
      },
      {
        n: "DOOR 04",
        title: "Founders & startups",
        belief: "“My idea can become something real, fast.”",
        cta: "Build with us",
        disc: img("disc-fnd"),
        land: img("land-fnd"),
      },
    ],
    believe: "THEY NEED TO BELIEVE",
    own: "THEIR OWN LANDING PAGE",
    mainButton: "Main button",
    quiz: {
      eyebrow: "For anyone who isn’t sure",
      title: "The 30-second quiz",
      meta: "3 steps · 4 × 6 answers · 1 recommendation",
      steps: [
        { n: "01", title: "Let’s start with you.", body: "Pick who you are", src: img("q1") },
        { n: "02", title: "Tell us what you need.", body: "“I need …” + six answers", src: img("q2") },
        { n: "03", title: "Here’s where to start.", body: "One door, two buttons", src: img("q3") },
      ],
      note: "↑ the quiz never sells — it routes. The answer is always a door, plus a way to just talk.",
    },
    tabs: {
      eyebrow: "Same block, four answers — the homepage “Who we help” tabs",
      items: [
        { src: img("tab-biz"), caption: "Business" },
        { src: img("tab-inv"), caption: "Investors" },
        { src: img("tab-fnd"), caption: "Startups" },
        { src: img("rec-biz"), caption: "Quiz result · Business" },
      ],
    },
    stats: [
      { value: "4", label: "doors", body: "one landing page per audience, each with its own proof and CTA", lime: true },
      { value: "3", label: "questions max", body: "between a stranger and the right page" },
      { value: "1", label: "next step", body: "every door ends in a call that names the audience" },
    ],
  },

  platforms: {
    eyebrow: "03  ·  Platforms",
    title: "Every product wears its status",
    intro:
      "A studio’s products are its proof — but only if visitors can tell what’s real today. Every platform carries one of four statuses, everywhere it appears: the menu, the overview, the solution pages.",
    key: "Every product says whether it’s live, in use, coming soon or made to order.",
    statuses: [
      { label: "LIVE", items: "Subrate · Revenyu", tone: "live" as const },
      { label: "IN USE", items: "Government platform · 360Hub", tone: "use" as const },
      { label: "COMING SOON", items: "BandoraCMS", tone: "soon" as const },
      { label: "TO ORDER", items: "Custom AI Agents", tone: "order" as const },
    ],
    shots: [
      { src: img("platforms"), caption: "Platforms overview" },
      { src: img("subrate"), caption: "Subrate · product page" },
    ],
    who: [
      { src: img("who-mkt"), caption: "Subrate · Marketing" },
      { src: img("who-crisis"), caption: "Subrate · Crisis response" },
    ],
    note: "↑ product pages reuse the door idea: a “Who uses it” switcher per team",
  },

  proof: {
    eyebrow: "04  ·  Case studies",
    title: "Lead with the result, not the process",
    intro:
      "Case study cards open on a number. Each page then follows the site’s own story: the problem in plain words, what was built, how the AI helps, and the result — with a person signing off.",
    key: "Case studies open on the result, not the process.",
    page: { src: img("cases"), alt: "The case studies page" },
    cases: [
      { src: img("cs-gov"), title: "Government platform (NDA)", result: "70% fewer fake listings" },
      { src: img("cs-sub"), title: "Subrate", result: "Faster policy response" },
      { src: img("cs-rev"), title: "Revenyu", result: "+30% lead conversion" },
      { src: img("cs-inb"), title: "Autonomous Inbox", result: "Emails triaged instantly" },
    ],
  },

  lights: {
    eyebrow: "05  ·  Design system",
    title: "One system, two lights",
    intro:
      "Government buyers read on bright office screens; founders browse at midnight. Every colour in the file is a semantic token with a Light and a Dark value, so the entire site — all 23 pages — flips with one switch.",
    key: "Every colour is a token with a Light and a Dark value — one switch flips all 23 pages.",
    dark: img("split-dark"),
    light: img("split-light"),
    caption: "same homepage, same components, two modes",
    cols: ["TOKEN", "LIGHT", "DARK"],
    tokens: [
      ["bg/canvas", ["#FFFFFF", "Grey/100"], ["#0A0A0A", "Grey/1100"]],
      ["bg/surface-raised", ["#F2F2F2", "Grey/200"], ["#1C1C1B", "Grey/800"]],
      ["text/primary", ["#0A0A0A", "Grey/1100"], ["#FFFFFF", "Grey/100"]],
      ["text/secondary", ["#444444", "Grey/600"], ["#B4B4B4", "Grey/300"]],
      ["border/default", ["#B4B4B4", "Grey/300"], ["#1F1F1F", "Grey/700"]],
      ["accent/default", ["#C8F31B", "Yellow/600"], ["#C8F31B", "Yellow/600"]],
      ["text/accent", ["#455604", "Yellow/1000"], ["#C8F31B", "Yellow/600"]],
    ] as const,
    highlight: "text/accent",
    note: "↑ the one exception: lime text fails contrast on white, so text/accent swaps to Yellow/1000 in Light mode",
    numbers: [
      { value: "23", label: "primitive colours" },
      { value: "21", label: "semantic tokens × 2 modes" },
      { value: "41", label: "paint styles" },
      { value: "18", label: "text styles · Nebulica + Montserrat" },
    ],
  },

  glassy: {
    eyebrow: "06  ·  Visual direction",
    title: "One glassy X, everywhere",
    intro:
      "Instead of stock photos of handshakes, PROJECX got one object: a lime glass X built from the logo mark. I directed it on Higgsfield and spun it into a family — the hero, a disc for each audience, and a turnaround for the logo.",
    key: "One glassy object replaces stock imagery across the whole site.",
    big: { src: img("x"), caption: "The X — hero and footer object" },
    small: [
      { src: img("icon"), caption: "Glassy icon concept" },
      { src: img("turn"), caption: "Logo · 3D turnaround" },
    ],
    discs: [
      { src: img("disc2-gov"), caption: "Government" },
      { src: img("disc2-biz"), caption: "Automation" },
      { src: img("disc2-inv"), caption: "Investing" },
      { src: img("disc2-fnd"), caption: "Startup" },
    ],
    note: "↑ one object per audience — the disc on each solution page is the same glass, a different symbol",
  },

  mobile: {
    eyebrow: "07  ·  Mobile",
    title: "The whole studio in one thumb",
    intro:
      "All 18 mobile pages are redrawn, not shrunk: menus become accordions with the same status pills, the quiz becomes a full-screen stepper, and every door keeps its own call to action.",
    key: "18 mobile pages, redrawn for one thumb.",
    phones: [
      { src: img("mb-home"), caption: "Home" },
      { src: img("mb-quiz"), caption: "Quiz · step 1" },
      { src: img("mb-gov"), caption: "Government" },
      { src: img("mb-platforms"), caption: "Platforms" },
      { src: img("mb-subrate"), caption: "Subrate" },
      { src: img("mb-case"), caption: "Case study (NDA, blurred)" },
      { src: img("mb-about"), caption: "About" },
      { src: img("mb-insights"), caption: "Insights" },
      { src: img("mb-careers"), caption: "Careers" },
      { src: img("mb-contact"), caption: "Contact" },
    ],
  },

  hub: {
    eyebrow: "08  ·  Documentation",
    title: "The docs hub, audited and rebuilt",
    intro:
      "Clients use hub.projecx.io/docs to learn the products — 14 sections and 99 articles. I kept every word and rebuilt everything around them: the shell, the search, the reading experience and the Arabic layout.",
    key: "I kept every word of the docs and rebuilt everything around them.",
    docs: { src: img("docs"), caption: "Docs home · role entry points + section map" },
    cmdk: { src: img("cmdk"), caption: "⌘K search with scopes + preview" },
    portal: { src: img("portal"), caption: "Signed in · client portal" },
    audit: {
      title: "{ READ ME — UX AUDIT & WHAT CHANGED }",
      pill: "11 fixes",
      fixes: [
        ["Unified shell", "docs now live inside the website nav + a Hub sub-bar"],
        ["A way in besides search", "role entry points, recently updated, a 14-section map"],
        ["Search that finds headings", "⌘K with scope chips, previews and h2-level matches"],
        ["Dense blocks → readable patterns", "fact strips, steppers, symptom → cause → fix rows"],
        ["Legends on the figures", "numbered chips that match the screenshot markers"],
        ["Wayfinding", "anchors, on-this-page, reading progress, “page 6 of 9”"],
        ["Feedback & escalation", "“Was this helpful?” + open a support ticket"],
        ["Arabic, right to left", "article language toggle + full RTL mobile layout"],
        ["Lime on white", "text/accent token so accents pass contrast in Light"],
        ["Missing states", "skeleton, no results, empty section, error + retry"],
        ["CMS bugs flagged", "16 articles losing text to unescaped placeholders"],
      ] as const,
    },
    rtl: {
      src: img("rtl"),
      eyebrow: "العربية · RTL",
      title: "Same article, mirrored",
      body: "Article bodies already shipped in English and Arabic, but the interface around them didn’t. The RTL mobile layout mirrors navigation, steppers and fact strips; Arabic interface labels are proposals pending translator sign-off.",
    },
  },

  shipped: {
    eyebrow: "09  ·  Shipped",
    title: "Live at projecx.io",
    intro: "Built by the PROJECX engineering team straight from this file, in both themes.",
    key: "Live at projecx.io, built straight from this file.",
    numbers: [
      { value: "23", label: "desktop pages", body: "each in Dark and Light", lime: true },
      { value: "18", label: "mobile pages", body: "redrawn at 390" },
      { value: "18", label: "interaction states", body: "tabs, quiz results, channel pickers" },
      { value: "14", label: "docs hub frames", body: "incl. Arabic RTL and portal" },
      { value: "97%", label: "on the 4-pt grid", body: "of 43,650 gaps and paddings" },
      { value: "94%", label: "auto layout", body: "of 9,319 frames" },
    ],
    live: "LIVE  ·  PROJECX.IO  ·  BUILT BY PROJECX ENGINEERS",
    learned: {
      tag: "What I’d tell the next designer",
      items: [
        {
          title: "Route before you persuade.",
          body: "The quiz and the four doors did more for clarity than any headline rewrite could.",
        },
        {
          title: "Tokens make the second theme cheap.",
          body: "Because every colour is a semantic token, all 23 pages got a Light theme without being redrawn.",
        },
        {
          title: "Give the brand one object.",
          body: "A single glassy X carried the hero, the footer and every audience page.",
        },
      ],
    },
  },

  exit: { title: "{ You’re leaving PROJECX }", button: "BACK TO YARA’S STUDIO" },
  next: { label: "NEXT CASE STUDY", slug: "miran-hills", back: "BACK TO ALL WORK" },
} as const;
