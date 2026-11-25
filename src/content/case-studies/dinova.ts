/**
 * DiNova case study — copy and data.
 * Source of truth: Figma › Case Studies › "18 — Case study /work/dinova" (2060:6488).
 * Freelance. Not public yet: no live link.
 */

const img = (name: string) => `/case-studies/dinova/${name}.webp`;

export const dinova = {
  slug: "dinova",
  meta: {
    title: "DiNova — case study · Yara Gamal",
    description:
      "A fine-jewellery site for lab-grown diamonds — almost all white space, with cut-out images that carry you from one section into the next.",
  },

  crumb: "WORK  /  DINOVA",
  logo: img("logo"),
  title: ["Forever brilliance.", "Thoughtfully made."] as const,
  tags: ["●  Freelance", "Lab-grown diamonds", "Egypt"],
  intro:
    "DiNova brings IGI-certified lab-grown diamonds to Egypt as a modern, conscious kind of luxury. The site is almost all white space: a few cut-out images, placed so they flow from one section into the next, carry the whole page.",
  status: "Launching soon",

  kpis: [
    { label: "MY ROLE", value: "UX/UI designer", detail: "UX · UI · design system" },
    { label: "CLIENT", value: "DiNova", detail: "Freelance" },
    { label: "SCOPE", value: "Shop, learn, podcast", detail: "15 pages × 2" },
    { label: "YEAR", value: "2026", detail: "Launching soon" },
  ],

  cover: {
    desktop: { src: img("dn_home"), alt: "The DiNova homepage" },
    mobile: { src: img("dn_mhome"), alt: "The homepage on mobile" },
    sticker: "IGI certified",
  },

  report: {
    title: "DIAMOND GRADING REPORT",
    no: "No. DN-17 · Laboratory-grown",
    stamp: "GRADED BY YARA",
    note: "↑ the rail is a grading report: six chapters, graded like a stone.",
  },

  chapters: [
    { id: "brief", n: "01", grade: "ORIGIN", label: "The brief" },
    { id: "space", n: "02", grade: "CLARITY", label: "Space is the luxury" },
    { id: "objects", n: "03", grade: "CUT", label: "Connected by objects", star: true },
    { id: "shop", n: "04", grade: "CARAT", label: "Shop to checkout" },
    { id: "learn", n: "05", grade: "COLOUR", label: "Learn & mobile" },
    { id: "system", n: "06", grade: "CERTIFIED", label: "System & status" },
  ],

  brief: {
    eyebrow: "01  ·  The brief",
    title: "The new brilliant",
    intro:
      "DiNova sells lab-grown diamonds in Egypt: real diamonds, IGI-certified, made more consciously. The site had to sell that idea, teach it, and still feel like fine jewellery.",
    key: "Luxury here means calm: fewer elements, more air, and the stone always in focus.",
    cards: [
      { tag: "The client", title: "DiNova", body: "Lab-grown, IGI-certified diamonds, from Egypt." },
      { tag: "The shopper", title: "Curious, careful", body: "Buying something precious, often for the first time as a lab-grown stone." },
      { tag: "My part", title: "UX · UI · system", body: "Every page on desktop and mobile, and the design system. Freelance.", dark: true },
    ],
  },

  space: {
    eyebrow: "02  ·  Space is the luxury",
    title: "Let the white do the work",
    intro:
      "Most sections hold one idea: a row of shapes, a single product, one certificate, one invitation. Generous white space between them slows the visitor down, the way a jeweller’s counter does.",
    key: "In fine jewellery, empty space reads as confidence.",
    shots: [
      { src: img("dn_shapes"), caption: "Shop by shape: five cuts, nothing else" },
      { src: img("dn_curations"), caption: "Explore our curations: one product at a time" },
    ],
  },

  objects: {
    eyebrow: "03  ·  Connected by objects  ★  signature",
    title: "Images that cross the line",
    intro:
      "Instead of boxing each section with backgrounds and dividers, the page leans on cut-out PNGs on white: the model striding through the hero, the diamond shapes, the ring, the portraits. With no boxes around them, the objects themselves lead you from one section into the next, and the page reads as one continuous piece.",
    key: "No dividers needed when the objects themselves carry you from one section to the next.",
    shots: [
      { src: img("dn_c1"), caption: "The hero: a cut-out stride across open white" },
      { src: img("dn_c2"), caption: "IGI certified: the ring as the only colour on the page" },
      { src: img("dn_c3"), caption: "Experience DiNova in person: cut-out portraits, no backdrop" },
    ],
    cards: [
      { tag: "Flow", title: "One continuous page", body: "Sections hand over to each other instead of stopping." },
      { tag: "Restraint", title: "No extra decoration", body: "Only the products and people, never ornaments.", dark: true },
    ],
  },

  shop: {
    eyebrow: "04  ·  Shop to checkout",
    title: "Quiet commerce",
    intro: "Shop, product, cart and checkout keep the same calm: large product photos, short labels and one clear action per screen.",
    key: "One decision per screen, with the stone always the biggest thing on it.",
    tall: [
      { src: img("dn_shop"), caption: "Shop" },
      { src: img("dn_detail"), caption: "Product" },
    ],
    short: [
      { src: img("dn_cart"), caption: "Cart" },
      { src: img("dn_checkout"), caption: "Checkout" },
    ],
  },

  learn: {
    eyebrow: "05  ·  Learn & mobile",
    title: "Teach before you sell",
    intro:
      "Lab-grown is new to many buyers, so the site has a learning side: Diamonds 101 and the DiNova Podcast. Every page also has a 375-wide mobile version.",
    key: "An informed buyer is a confident buyer.",
    shots: [
      { src: img("dn_101"), caption: "Diamonds 101" },
      { src: img("dn_podcast"), caption: "The DiNova Podcast" },
    ],
    phones: [
      { src: img("dn_m_home"), caption: "Home" },
      { src: img("dn_m_shop"), caption: "Shop" },
      { src: img("dn_m_detail"), caption: "Product" },
      { src: img("dn_m_podcast"), caption: "Podcast" },
    ],
  },

  system: {
    eyebrow: "06  ·  System & status",
    title: "Black, white, and a little beige",
    intro:
      "Isidora Sans Alt for headings, Isidora Sans for text, and three 11-step ramps: black, a soft blue and a warm beige, kept mostly in reserve. The site is built and waiting to go public.",
    key: "The quieter the system, the more the diamond shines.",
    ramps: [
      { name: "Black", swatches: ["#ffffff", "#b9b1b3", "#97898d", "#716568", "#4a4244", "#231f20", "#1c1c1b", "#171515", "#121212", "#0a0a0a", "#060505"] },
      { name: "Blue", swatches: ["#f3f1ef", "#d6e1e9", "#c1d2de", "#acc3d3", "#98b4c8", "#83a5bd", "#608caa", "#4a708b", "#385468", "#253846", "#131c23"] },
      { name: "Beige", swatches: ["#f3f1ef", "#e6e3e0", "#dad5d0", "#cec6c0", "#b9b1b3", "#b5aaa1", "#97898d", "#807164"] },
    ],
    band: { tag: "Status", title: "Built. Waiting to shine in public.", pill: "Launching soon" },
  },

  exit: { title: "You’re leaving DiNova", button: "BACK TO YARA’S STUDIO" },
  next: { label: "NEXT CASE STUDY", slug: "doro", back: "BACK TO ALL WORK" },
} as const;
