/**
 * Polo Avenue case study — copy and data.
 * Source of truth: Figma › Case Studies › "11 — Case study /work/polo-avenue" (2053:26751).
 * A PROJECX client.
 */

const img = (name: string) => `/case-studies/polo-avenue/${name}.webp`;

export const polo = {
  slug: "polo-avenue",
  url: "https://poloavenue.ae",
  meta: {
    title: "Polo Avenue — case study · Yara Gamal",
    description:
      "A luxury boutique in Jumeirah, online: curated by designer, quiet on the page, and always one step away from a real stylist.",
  },

  crumb: "WORK  /  POLO AVENUE",
  logo: img("logo"),
  title: ["Luxury, curated.", "Now one tap away."] as const,
  tags: [{ text: "●  PROJECX client", soft: true }, { text: "Luxury e-commerce" }, { text: "Dubai · Jumeirah" }],
  intro:
    "Polo Avenue brings three decades of African luxury retail to a flagship boutique in Dubai’s Jumeirah. My job was to make the website feel like that boutique: curated by designer, quiet on the page, and always one step away from a real stylist.",
  visit: "Visit poloavenue.ae",
  threadLink: { label: "The concierge thread", href: "#thread" },

  kpis: [
    { label: "MY ROLE", value: "UX/UI designer", detail: "+ art & content direction" },
    { label: "CLIENT", value: "Polo Avenue", detail: "Through PROJECX" },
    { label: "SCOPE", value: "75+ screens", detail: "Desktop + mobile" },
    { label: "YEAR", value: "2025", detail: "Live · poloavenue.ae" },
  ],

  cover: {
    desktop: { src: img("pa_home"), alt: "The Polo Avenue homepage" },
    mobile: { src: img("pa_mhome"), alt: "The homepage on mobile" },
    sticker: "Now open in Jumeirah ●",
  },

  tag: {
    house: "POLO AVENUE · JUMEIRAH",
    title: "The Edit",
    sub: "10 chapters · a 12-minute read",
    size: ["SIZE", "ONE OF ONE"],
    note: "↑ the rail is a boutique swing tag: every chapter is one piece of the same edit.",
  },

  chapters: [
    { id: "brief", n: "01", label: "The brief" },
    { id: "map", n: "02", label: "The map" },
    { id: "thread", n: "03", label: "The concierge thread", star: true },
    { id: "designers", n: "04", label: "Designers first" },
    { id: "shop", n: "05", label: "The shop" },
    { id: "art", n: "06", label: "Art direction" },
    { id: "portal", n: "07", label: "The private portal" },
    { id: "mobile", n: "08", label: "On mobile" },
    { id: "system", n: "09", label: "The system" },
    { id: "handover", n: "10", label: "Handover" },
  ],

  brief: {
    eyebrow: "01  ·  The brief",
    title: "A Jumeirah boutique, built for the screen",
    intro:
      "Polo has dressed Africa’s luxury clients for three decades, and its first Dubai flagship sits in Jumeirah, with global houses and African designers side by side. The site had to sell online without losing the hand-held service people visit the boutique for.",
    key: "Make it feel like walking into the boutique: curated, calm, and with a stylist close by.",
    cards: [
      { tag: "The client", title: "A 30-year luxury house", body: "Polo opened in Johannesburg in 1994 and grew across Africa before arriving in Dubai." },
      { tag: "The shopper", title: "Dubai’s luxury clients", body: "People who expect service, not just a cart: a fitting, a WhatsApp chat, a pick-up in store." },
      {
        tag: "My part",
        title: "End to end, through PROJECX",
        body: "IA and flows, UI for every page on desktop and mobile, the design system, and art and content direction.",
        dark: true,
      },
    ],
  },

  map: {
    eyebrow: "02  ·  The map",
    title: "Shop in the top bar, service one layer down",
    intro:
      "I started with the sitemap. Shopping lives in the top bar: New, Designers, Clothing, Bags, Accessories. The services that make Polo different (styling, gifting, the boutique, the story) sit in their own column, in the footer and inside the flows, so they are always near but never in the way.",
    key: "Designers sit right after New in the main nav. People here shop the house before the item.",
    columns: [
      { title: "Shop", items: ["New Arrivals", "Designers", "Clothing", "Bags", "Accessories", "The Edit · collections"] },
      { title: "Discover", items: ["Our Story", "Personal Styling", "Gift Services", "Boutique Locator", "Shipping & Returns"] },
      { title: "Client portal", items: ["Profile + style profile", "My Orders", "Saved Addresses", "Styling History", "Notifications"] },
    ],
    shots: [
      { src: img("pa_nav"), caption: "Designers mega-menu: houses listed by name" },
      { src: img("pa_search"), caption: "Search opens on suggestions, not an empty box" },
    ],
  },

  thread: {
    eyebrow: "03  ·  The concierge thread  ★  signature chapter",
    title: "Every page leads back to a person",
    intro:
      "Luxury clients don’t want to be left alone with a checkout. So instead of hiding service on a single contact page, I ran one thread through the whole site: wherever someone might hesitate, there is a quiet way to reach a stylist or the boutique.",
    key: "Service isn’t a page, it’s a thread. Four moments where a hesitant shopper meets a person.",
    stops: [
      {
        n: "01",
        where: "On the product",
        title: "Not sure of the fit? Book a stylist",
        body: "Right under size and care, every product carries a styling block. The moment of doubt turns into a conversation.",
        src: img("pa_pdp"),
      },
      {
        n: "02",
        where: "Personal styling",
        title: "A white-glove service in four steps",
        body: "Book, consult, curate, delivered. In store or virtual, at no charge, explained on one page before anyone commits.",
        src: img("pa_styling"),
      },
      {
        n: "03",
        where: "In the client portal",
        title: "A styling history that’s kept",
        body: "Every session is logged: date, stylist, type and outcome. The next one is booked on WhatsApp, where Dubai clients already talk.",
        src: img("pa_hist"),
      },
      {
        n: "04",
        where: "At checkout",
        title: "Ship it, or pick it up in Jumeirah",
        body: "Pick-up shows stock, hours and contact in the flow, so an order can end with a fitting in the boutique instead of a box.",
        src: img("pa_pickup"),
      },
    ],
    cards: [
      { tag: "Touchpoints", title: "4 ways to reach a person", body: "Product, styling page, client portal and checkout all lead to a stylist or the boutique." },
      { tag: "Channel", title: "WhatsApp, not a form", body: "Bookings go where clients already message, instead of an inbox nobody checks." },
      { tag: "The boutique", title: "Always one link away", body: "Address, hours and directions live in every footer and in the pick-up flow.", dark: true },
    ],
  },

  designers: {
    eyebrow: "04  ·  Designers first",
    title: "The house before the hanger",
    intro:
      "Polo’s value is who it carries: more than 60 global houses and independent African designers. So designers get their own index, and every brand page opens with the designer’s story and a full-bleed portrait before a single product shows up.",
    key: "A brand page is a story first and a product grid second.",
    shots: [
      { src: img("pa_designers"), caption: "The Houses We Carry: origin and founding year on every card" },
      { src: img("pa_brand"), caption: "Brand page: the founder’s story leads, products follow" },
    ],
    strip: { src: img("pa_houses"), caption: "On the homepage, the designer strip comes before any category" },
  },

  shop: {
    eyebrow: "05  ·  The shop",
    title: "A quiet shop floor",
    intro:
      "Listing, product, size chart, quick view, wishlist and cart share one calm template: product on ivory, the designer’s name in red above the product name, prices in AED with the dirham sign. No banners shouting over the clothes.",
    key: "The designer’s name sits above the product name, every single time.",
    hero: { src: img("pa_pdp_full"), caption: "Product page: gallery, size, colour, delivery and returns in one column" },
    grid: [
      { src: img("pa_list"), caption: "New arrivals" },
      { src: img("pa_quick"), caption: "Quick view" },
      { src: img("pa_size"), caption: "Size chart" },
      { src: img("pa_wish"), caption: "Wishlist" },
      { src: img("pa_cart"), caption: "Cart" },
      { src: img("pa_pop"), caption: "Welcome offer pop-up" },
    ],
  },

  art: {
    eyebrow: "06  ·  Art direction",
    title: "Editorial, not a catalogue",
    intro:
      "I directed the imagery and copy to read like a fashion magazine: portraits in lived-in rooms, warm light, deep reds against ivory. Seasonal edits (Ramadan, Resort, Lagos to Dubai) give the shop stories to tell all year.",
    key: "Let the photography carry the colour. The interface stays ivory and black.",
    long: { src: img("pa_home_full"), caption: "The homepage, scrolling" },
    side: [
      { src: img("pa_story"), caption: "Our Story: Johannesburg to Jumeirah" },
      { src: img("pa_gift"), caption: "Gift services" },
    ],
  },

  portal: {
    eyebrow: "07  ·  The private portal",
    title: "An account that works like a client book",
    intro:
      "The account area is built like a stylist’s client book: a style profile with preferred houses, size and notes, then orders, saved addresses, styling history and notifications, each one tab away.",
    key: "The style profile turns a login into a client book the stylists can use.",
    hero: { src: img("pa_profile"), caption: "Profile with the style profile: categories, houses, size, notes" },
    shots: [
      { src: img("pa_orders"), caption: "My orders" },
      { src: img("pa_notif"), caption: "Notifications" },
    ],
  },

  mobile: {
    eyebrow: "08  ·  On mobile",
    title: "The boutique in one hand",
    intro:
      "Every page has a mobile version at 390 wide. The menu opens full-screen with the same doors, the styling block stays under every product, and checkout keeps boutique pick-up one tap away.",
    key: "Mobile isn’t a shrunk desktop: same doors, same thread, thumb-first.",
    phones: [
      { src: img("pa_m_menu"), caption: "Menu" },
      { src: img("pa_m_pdp"), caption: "Product + styling block" },
      { src: img("pa_m_style"), caption: "Personal styling" },
      { src: img("pa_m_pickup"), caption: "Pick-up at checkout" },
    ],
  },

  system: {
    eyebrow: "09  ·  The system",
    title: "A system as quiet as the brand",
    intro:
      "One typeface, Montserrat, mostly Light and in capitals for headings. A warm greyscale and a single red ramp. Around 40 component sets on variables, from buttons and product cards to the concierge call-to-action.",
    key: "One typeface, one red, warm greys. The restraint is the luxury.",
    numbers: [
      { value: "38", label: "text styles" },
      { value: "18", label: "colour styles" },
      { value: "45", label: "variables" },
      { value: "40", label: "component sets" },
    ],
    ramps: [
      {
        name: "Greyscale",
        swatches: [
          ["100", "#FFFFFF"],
          ["200", "#FAF9F7"],
          ["300", "#F0EDE7"],
          ["400", "#E0DDD8"],
          ["500", "#B0ACA8"],
          ["600", "#4A4542"],
          ["700", "#1A1A1A"],
        ],
      },
      {
        name: "Orange",
        swatches: [
          ["100", "#FBE9E7"],
          ["200", "#FAC3BC"],
          ["300", "#F7A59B"],
          ["400", "#F4877A"],
          ["500", "#F26958"],
          ["600", "#EF4B37"],
          ["700", "#E32912"],
          ["800", "#B5210F"],
          ["900", "#88180B"],
          ["1000", "#5B1007"],
          ["1100", "#2D0804"],
        ],
      },
    ],
    type: { src: img("pa_type"), caption: "Typography: Montserrat Light headings in capitals" },
    side: [
      { src: img("pa_buttons"), caption: "Buttons: 36 variants" },
      { src: img("pa_cta"), caption: "The boutique call-to-action, built once and reused" },
    ],
  },

  handover: {
    eyebrow: "10  ·  Handover",
    title: "Live in Dubai",
    intro:
      "The site is live at poloavenue.ae. I handed over every page on desktop and mobile, with the component library and the style guide alongside, so development could build from the system, not from screenshots.",
    key: "Luxury online is mostly restraint, plus a person within reach.",
    numbers: [
      { value: "75+", label: "screens, desktop + mobile" },
      { value: "2", label: "breakpoints, 1440 and 390" },
      { value: "4", label: "ways to reach a person" },
      { value: "1", label: "boutique, linked from every page" },
    ],
    learned: {
      tag: "What I took away",
      items: [
        { n: "01", title: "Service is the product", body: "In luxury, people buy the relationship as much as the dress. The paths to a person mattered more than any grid." },
        { n: "02", title: "Brand-led IA", body: "Putting designers next to New shaped every page: the house name is always the first thing you read." },
        { n: "03", title: "Quiet takes discipline", body: "With one red and one typeface, every extra element shows. Most of my edits were removals.", dark: true },
      ],
    },
    band: { tag: "Now live", title: "See it on the real shop floor." },
  },

  exit: { title: "You’re leaving Polo Avenue", button: "BACK TO YARA’S STUDIO" },
  next: { label: "NEXT CASE STUDY", slug: "dinova", back: "BACK TO ALL WORK" },
} as const;
