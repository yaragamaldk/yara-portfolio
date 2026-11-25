/**
 * Mr. Home case study — copy and data. Minimal and compact (6 chapters).
 * Source of truth: Figma › Case Studies › "17 — Case study /work/mr-home" (2060:5964).
 * Freelance. All photography was provided by the client.
 */

const img = (name: string) => `/case-studies/mr-home/${name}.webp`;

export const mrHome = {
  slug: "mr-home",
  url: "https://www.mr-home.online",
  meta: {
    title: "Mr. Home — case study · Yara Gamal",
    description:
      "A quiet website for a custom woodwork studio — one room per screen, one yellow marker, and everything but the photos.",
  },

  crumb: "WORK  /  MR. HOME",
  logo: img("logo"),
  title: ["Your Vision in Wood,", "Meticulously Crafted."] as const,
  tags: [
    { text: "●  Freelance", soft: true },
    { text: "Custom woodwork" },
    { text: "Egypt + Gulf" },
  ],
  intro:
    "Mr. Home designs, builds and installs custom kitchens, dressing rooms and architectural woodwork for homes in Egypt and the Gulf. The website needed to feel as finished as their rooms: quiet, confident, and mostly photography.",
  visit: "Visit mr-home.online",
  roomsLink: { label: "See the rooms", href: "#rooms" },

  kpis: [
    { label: "MY ROLE", value: "UX/UI designer", detail: "+ system & art direction" },
    { label: "CLIENT", value: "Mr. Home", detail: "Freelance" },
    { label: "SCOPE", value: "5 pages × 2", detail: "Desktop + mobile" },
    { label: "YEAR", value: "2026", detail: "Live · mr-home.online" },
  ],

  cover: {
    desktop: { src: img("home"), alt: "The Mr. Home homepage" },
    mobile: { src: img("mhome"), alt: "The homepage on mobile" },
    sticker: "Since 2020",
  },

  cutList: {
    title: "CUT LIST",
    brand: "MR.HOME",
    cols: ["PART", "WOOD"],
    note: "↑ the rail is a carpenter’s cut list: six parts, one finished room.",
  },

  chapters: [
    { id: "brief", n: "01", label: "The brief", wood: "Oak" },
    { id: "rooms", n: "02", label: "Let the rooms speak", wood: "★", star: true },
    { id: "marker", n: "03", label: "One yellow marker", wood: "Ash" },
    { id: "projects", n: "04", label: "Projects", wood: "Teak" },
    { id: "mobile", n: "05", label: "On mobile", wood: "Maple" },
    { id: "system", n: "06", label: "System & live", wood: "Pine" },
  ],

  brief: {
    eyebrow: "01  ·  The brief",
    title: "Woodwork that sells itself",
    intro:
      "Mr. Home started in 2020 as a kitchen workshop and grew into a manufacturer and installer of kitchens, dressing rooms and architectural woodwork. Their clients are homeowners, interior designers and contractors, and the work is beautiful, so the site’s job was simply to get out of its way.",
    key: "A luxury craft site should be quiet. The rooms are the content.",
    cards: [
      { tag: "The client", title: "Mr. Home", body: "Custom woodwork for homes in Egypt and the Gulf." },
      { tag: "The visitor", title: "Owners, designers, contractors", body: "People choosing a partner by the quality of finished work." },
      {
        tag: "My part",
        title: "Everything but the photos",
        body: "UX, UI on desktop and mobile, the design system and art direction. Photos by the client.",
        dark: true,
      },
    ],
  },

  rooms: {
    eyebrow: "02  ·  Let the rooms speak  ★  signature",
    title: "One room per screen",
    intro:
      "Instead of a grid of thumbnails, the homepage gives every featured project a full screen of its own: one photo, a name, one line, and two buttons. You scroll through rooms the way you’d walk through a house.",
    key: "No thumbnails on the homepage. A kitchen this good deserves the whole screen.",
    shots: [
      { src: img("p1"), caption: "“The Royal Glaze” kitchen: a touch of royalty in the heart of the home" },
      { src: img("p2"), caption: "A modern TV wall: where design meets entertainment" },
      { src: img("p3"), caption: "A walk-in dressing room: your style, perfectly organized" },
    ],
    cards: [
      { tag: "Rhythm", title: "Scroll like a walk-through", body: "Each room arrives on its own, with a pause between them." },
      { tag: "Copy", title: "One line each", body: "A name and a feeling, not a spec sheet.", dark: true },
    ],
  },

  marker: {
    eyebrow: "03  ·  One yellow marker",
    title: ["Black, white and", "one highlight"] as const,
    intro:
      "The palette is almost nothing: white, charcoal and the warm tones of the wood in the photos. One yellow, used like a highlighter pen, picks out the words that matter: “a simple passion”, “Transforming”, “Into Reality”.",
    key: "If only one thing is yellow, everyone reads it.",
    shots: [
      { src: img("about"), caption: "Our journey: “we’ve been driven by a simple passion”" },
      { src: img("cta"), caption: "The closing call: “Transforming Visions Into Reality”" },
    ],
  },

  projects: {
    eyebrow: "04  ·  Projects",
    title: "A portfolio for a workshop",
    intro:
      "The projects page is a calm grid with a Load more button. Each project page leads with large photos, then the essentials a client compares: designer, date, location and service.",
    key: "Four facts per project: who, when, where and what.",
    shots: [
      { src: img("projects"), caption: "Projects" },
      { src: img("single"), caption: "Project page" },
    ],
  },

  mobile: {
    eyebrow: "05  ·  On mobile",
    title: "Rooms in your pocket",
    intro: "On mobile, every room still gets the full width, and the yellow marker survives at a smaller size.",
    key: "Same rooms, same pause, one thumb.",
    phones: [
      { src: img("m-home"), caption: "Home" },
      { src: img("m-about"), caption: "About" },
      { src: img("m-projects"), caption: "Projects" },
      { src: img("m-contact"), caption: "Contact" },
    ],
  },

  system: {
    eyebrow: "06  ·  System & live",
    title: "A small system, live",
    intro: "Helony for headings, Montserrat for text, an 11-step yellow and a 12-step grey. The site is live at mr-home.online.",
    key: "The fewer the tools, the more the wood shows.",
    ramps: [
      {
        name: "Yellow",
        swatches: ["#FBF6D9", "#F8EDB3", "#F4E48D", "#F0DB68", "#EDD242", "#E9C91C", "#C6AA13", "#9F880F", "#77660C", "#4F4408", "#282204"],
      },
      {
        name: "Greyscale",
        swatches: ["#FFFFFF", "#FAFAFA", "#E8E8E8", "#D2D2D2", "#BBBBBB", "#8F8F8F", "#626262", "#424242", "#353535", "#353535", "#262624", "#000000"],
      },
    ],
    type: [
      { tag: "Headings · Helony", sample: "Crafting wood legacies", heading: true },
      { tag: "Text · Montserrat", sample: "Kitchens, dressing rooms and architectural woodwork." },
    ],
    band: { tag: "Now live", title: "Walk through the rooms." },
  },

  exit: { title: "You’re leaving Mr. Home", button: "BACK TO YARA’S STUDIO" },
  next: { label: "NEXT CASE STUDY", slug: "petzania", back: "BACK TO ALL WORK" },
} as const;
