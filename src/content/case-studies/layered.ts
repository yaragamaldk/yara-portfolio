/**
 * Layered case study — copy and data.
 * Source of truth: Figma › Case Studies › "04 — Case study /work/layered" (2032:7302).
 * Client: Layered. The brand identity (logo, Brodaers, palette) was provided by Layered.
 */

const img = (name: string) => `/case-studies/layered/${name}.webp`;

export const layered = {
  slug: "layered",
  url: "https://layered-eg.com",
  meta: {
    title: "Layered — case study · Yara Gamal",
    description:
      "A pre-order dessert shop and its kitchen, admin and driver apps — one tray followed from the menu at 5:40 PM to the review the day after.",
  },

  crumb: "WORK  /  LAYERED",
  logo: img("logo"),
  tags: [{ text: "●  Live", live: true }, { text: "Pre-order e-commerce" }, { text: "Admin, kitchen & driver apps" }],
  intro:
    "Everything is baked to order, the next day, in limited trays — and nothing is made until a 50% deposit lands. I designed the whole lifecycle of that pre-order: the menu, the cart countdown, the deposit, the kitchen board, the driver’s route and the review the day after.",
  visit: "Visit website",
  flowLink: { label: "Follow one tray", href: "#flow" },

  kpis: [
    { label: "MY ROLE", value: "Product designer", detail: "+ content & photo direction" },
    { label: "CLIENT", value: "Layered", detail: "E-commerce · Egypt" },
    { label: "SCOPE", value: "Store + 3 ops apps", detail: "UX · UI · design system" },
    { label: "YEAR", value: "2026", detail: "Live · developed by Mohammad Alakel" },
  ],

  cover: {
    desktop: { src: img("menu"), alt: "The Layered menu on desktop" },
    mobile: { src: img("m_menu"), alt: "The menu on mobile" },
    sticker: "Orders close 6:00 PM",
  },

  rail: {
    title: "CUT A SLICE",
    note: "↑ each chapter is a layer — the active one fills as you scroll",
  },

  chapters: [
    { id: "rules", n: "01", label: "The rules" },
    { id: "flow", n: "02", label: "24 hours of one tray ★" },
    { id: "storefront", n: "03", label: "The storefront" },
    { id: "counter", n: "04", label: "Behind the counter" },
    { id: "roles", n: "05", label: "Three roles, one pocket" },
    { id: "system", n: "06", label: "The system" },
    { id: "content", n: "07", label: "Content & photo" },
    { id: "numbers", n: "08", label: "By the numbers" },
  ],

  rules: {
    eyebrow: "LAYER 01  ·  THE RULES",
    title: "The rules of the kitchen",
    intro:
      "Layered isn’t a bakery with stock on a shelf. Every tray is made for one order, so the shop has rules — and the website’s first job is to make those rules feel like care, not friction.",
    tickets: [
      { tag: "RULE 01", title: ["Made fresh,", "per order"], body: "Nothing sits on a shelf." },
      { tag: "RULE 02", title: ["1 day", "in advance"], body: "Order today, delivered tomorrow." },
      { tag: "RULE 03", title: ["Last order", "6:00 PM"], body: "After that, the kitchen is closed for tomorrow." },
      { tag: "RULE 04", title: ["50%", "deposit"], body: "Your tray is made only once it lands." },
      { tag: "RULE 05", title: ["Limited trays", "a day"], body: "Some days fill up. Some are closed." },
    ],
    challenge: {
      tag: "THE CHALLENGE",
      text: "Design a shop that says “not today” a lot — closed days, full days, a daily cutoff, money up front — and still feels generous.",
    },
  },

  flow: {
    eyebrow: "LAYER 02  ·  THE ORDER FLOW",
    pill: "★  The hardest part",
    title: "24 hours of one tray",
    intro:
      "A pre-order with a cutoff, a deposit and a delivery slot touches five screens and three people. Here is one real order, minute by minute, through every screen I designed for it.",
    statuses: [
      { label: "Awaiting deposit", tone: "wait" },
      { label: "Confirmed", tone: "violet" },
      { label: "Preparing", tone: "butter" },
      { label: "Ready", tone: "cream" },
      { label: "Out for delivery", tone: "pink" },
      { label: "Delivered", tone: "green" },
    ],
    cancelled: "or  Cancelled",
    steps: [
      {
        day: "TODAY",
        time: "5:40 PM",
        screen: "MENU",
        title: "The rules live on every card",
        notes: [
          "Every tray card carries the same three chips: 1 day in advance · Last order 6:00 PM · 6–8 servings.",
          "The deposit rule sits under the page title — before anything goes in the cart.",
        ],
        frames: [{ src: img("menu_cards"), alt: "Menu cards with the rule chips", w: 704 }],
      },
      {
        day: "TODAY",
        time: "5:44 PM",
        screen: "CART",
        title: "A countdown, not a warning",
        notes: [
          "The cart opens as a drawer over the menu, so nobody loses their place.",
          "A countdown to the cutoff creates urgency without a single pop-up.",
        ],
        frames: [{ src: img("cart"), alt: "Cart drawer with the cutoff countdown", w: 704 }],
      },
      {
        day: "TODAY",
        time: "5:47 PM",
        screen: "CHECKOUT",
        title: "Only offer days the kitchen can make",
        notes: [
          "The calendar shows every day’s real state: Open, 2 Left, Full, Closed.",
          "Delivery by neighbourhood with a time slot.",
          "InstaPay deposit: “A 50% deposit is collected now to lock in your order.”",
        ],
        frames: [
          { src: img("checkout"), alt: "Checkout", w: 388 },
          { src: img("calendar"), alt: "Calendar day states", w: 304 },
        ],
      },
      {
        day: "TODAY",
        time: "5:49 PM",
        screen: "ALMOST THERE",
        title: "The deposit is the confirmation",
        status: ["Awaiting deposit", "Confirmed"],
        notes: [
          "Order #LYR-1042 · amount due now EGP 450 of 900.",
          "“Send receipt on WhatsApp” — where customers already are.",
          "The same summary lands by email.",
        ],
        frames: [
          { src: img("confirm"), alt: "Almost there: the deposit screen", w: 492 },
          { src: img("email"), alt: "Confirmation email", w: 200 },
        ],
      },
      {
        day: "TOMORROW",
        time: "9:00 AM",
        screen: "KITCHEN BOARD",
        title: "Trays, not tickets",
        status: ["Preparing", "Ready"],
        notes: [
          "18 / 24 trays booked for Saturday — capacity is visible before it sells out.",
          "Per flavour: how many trays are set in the fridge.",
          "A mise en place checklist for the kitchen.",
        ],
        frames: [
          { src: img("k_board"), alt: "Kitchen board", w: 544 },
          { src: img("k_board_m"), alt: "Kitchen board on mobile", w: 148, phone: true },
        ],
      },
      {
        day: "TOMORROW",
        time: "1–3 PM",
        screen: "DRIVER",
        title: "Route, stop, deliver, hand over",
        status: ["Out for delivery", "Delivered"],
        notes: [
          "Stops come in route order with each delivery slot.",
          "“Collect & deliver” confirms the drop-off; cash is handed over at the end of the route.",
        ],
        frames: [
          { src: img("d_route"), alt: "Driver: route", w: 156, phone: true },
          { src: img("d_stop"), alt: "Driver: stop", w: 156, phone: true },
          { src: img("d_collect"), alt: "Driver: collect & deliver", w: 156, phone: true },
          { src: img("d_cash"), alt: "Driver: cash handover", w: 156, phone: true },
        ],
      },
      {
        day: "DAY AFTER",
        time: "12:00 PM",
        screen: "REVIEW",
        title: "Ask once, on WhatsApp",
        status: ["Pending", "Published · Private"],
        notes: [
          "A WhatsApp message the day after delivery opens a short review.",
          "Rate each tray — tags appear after a star.",
          "3★ or less goes privately to the team instead of the website.",
        ],
        frames: [
          { src: img("r_wa"), alt: "Review: the WhatsApp message", w: 156, phone: true },
          { src: img("r_rate"), alt: "Review: rate each tray", w: 156, phone: true },
          { src: img("r_low"), alt: "Review: a low rating goes to the team", w: 156, phone: true },
        ],
        last: true,
      },
    ],
  },

  storefront: {
    eyebrow: "LAYER 03  ·  THE STOREFRONT",
    pill: "19 frames",
    title: "A menu, not a catalogue",
    intro:
      "Four trays don’t need filters and categories. The store is one long, warm menu — each tray gets a story, its rules, and a single + button. The other pages answer the questions people DM about.",
    desktop: [
      { src: img("single"), caption: "Single product" },
      { src: img("story"), caption: "Our story" },
      { src: img("faqs"), caption: "FAQs" },
      { src: img("profile"), caption: "Profile" },
    ],
    mobile: [
      { src: img("m_menu"), caption: "Menu" },
      { src: img("m_single"), caption: "Product" },
      { src: img("m_cart"), caption: "Cart" },
      { src: img("m_checkout"), caption: "Checkout" },
      { src: img("m_confirm"), caption: "Almost there" },
    ],
  },

  counter: {
    eyebrow: "LAYER 04  ·  BEHIND THE COUNTER",
    pill: "21 screens",
    title: "The other half of the shop",
    intro:
      "The website takes the order; the admin runs the day. Orders, deposits, the kitchen board, deliveries, customers, the VIP waitlist, menu, payments, insights and reviews — 21 screens, including the unhappy ones.",
    overview: { src: img("a_overview"), caption: "Overview" },
    note: { tag: "DESIGNED FOR", text: "One person running the shop from a laptop between kitchen shifts." },
    detail: { src: img("a_detail"), caption: "Order details" },
    grid: [
      { src: img("a_orders"), caption: "Orders" },
      { src: img("a_deliv"), caption: "Deliveries" },
      { src: img("a_customers"), caption: "Customers" },
      { src: img("a_vip"), caption: "VIP waitlist" },
      { src: img("a_menu"), caption: "Menu" },
      { src: img("a_payments"), caption: "Payments" },
      { src: img("a_insights"), caption: "Insights" },
      { src: img("a_reviews"), caption: "Reviews" },
    ],
    edges: [
      { src: img("a_cancel"), caption: "Edge · Cancel order" },
      { src: img("a_empty"), caption: "Edge · Empty kitchen day" },
    ],
  },

  roles: {
    eyebrow: "LAYER 05  ·  THREE ROLES, ONE POCKET",
    pill: "16 screens",
    title: "The same order, three different phones",
    intro:
      "Nobody in a kitchen opens a dashboard. I split the ops side into role-based mobile views — the kitchen sees trays and a checklist, the admin sees today, the driver sees a route.",
    cards: [
      {
        role: "KITCHEN",
        sub: "Tickets · checklist · handover",
        tone: "butter",
        phones: [
          { src: img("k_ticket"), caption: "Ticket" },
          { src: img("k_check"), caption: "Checklist" },
          { src: img("k_hand"), caption: "Handover" },
        ],
      },
      {
        role: "ADMIN",
        sub: "Today · orders",
        tone: "pink",
        phones: [
          { src: img("m_today"), caption: "Today" },
          { src: img("m_orders"), caption: "Orders" },
        ],
      },
      {
        role: "DRIVER",
        sub: "Route · cash handover",
        tone: "burgundy",
        phones: [{ src: img("d_cash"), caption: "Cash handover" }],
      },
    ],
  },

  system: {
    eyebrow: "LAYER 06  ·  THE SYSTEM",
    pill: "245 variants",
    title: "A brand, turned into a system",
    intro:
      "The identity came from Layered — the logo, Brodaers and the pink-and-burgundy palette. My job was to turn it into tokens and components that could carry a store, an admin and three mobile apps without looking like four products.",
    stats: [
      { value: "43", label: "component sets" },
      { value: "245", label: "variants" },
      { value: "62", label: "colour variables" },
      { value: "15", label: "type variables" },
      { value: "35", label: "text styles" },
    ],
    ramps: [
      {
        name: "Dark Red",
        swatches: ["#fbd2d3", "#ec94a9", "#e25e7e", "#d82954", "#a41e3e", "#6e142a", "#5c1123", "#490d1c", "#370a15", "#25070e", "#120307"],
      },
      {
        name: "Pink",
        swatches: ["#fef6f6", "#fef7e8", "#fde4e4", "#fbd2d3", "#fbd2d3", "#fbd2d3", "#f48486", "#ed3f43", "#ce1317", "#8a0d0f", "#450608"],
      },
      {
        name: "Butter",
        swatches: ["#fef6f6", "#fef7e8", "#fef7e8", "#fcecc5", "#fcecc5", "#fcecc5", "#f7d175", "#f3ba30", "#cf960c", "#8a6408", "#453204"],
      },
    ],
    type: {
      brand: { sample: "LAYERED", note: "Brodaers Round — headings · H1 50 → H6 16" },
      text: { sample: "Fluffy, impossibly creamy.", note: "Montserrat — body & UI · 20 / 16 / 14 / 12" },
    },
    components: [
      { src: img("c_product"), caption: "Product card" },
      { src: img("c_review"), caption: "Review card" },
      { src: img("c_status"), caption: "Status badge · 7 states" },
      { src: img("c_buttons"), caption: "Buttons", wide: true },
      { src: img("c_stat"), caption: "Admin stat cards", wide: true },
    ],
  },

  content: {
    eyebrow: "LAYER 07  ·  CONTENT & PHOTO DIRECTION",
    pill: "63 frames",
    title: "The feed and the shop are the same table",
    intro:
      "I directed the menu photography and the social content so a post and a product card feel like they came from the same kitchen. 63 social frames live in the same file as the site.",
    posts: Array.from({ length: 12 }, (_, i) => img(`sm_${i + 1}`)),
  },

  numbers: {
    eyebrow: "LAYER 08  ·  BY THE NUMBERS",
    title: "One tray, sixty-nine screens",
    tiles: [
      { value: "69", label: "screens in total", tone: "burgundy" },
      { value: "19", label: "storefront frames", tone: "pink" },
      { value: "21", label: "admin screens", tone: "butter" },
      { value: "16", label: "kitchen · admin · driver", tone: "rose" },
      { value: "13", label: "review flow", tone: "plain" },
    ],
    states: [
      { value: "7", label: "order states — awaiting deposit to delivered" },
      { value: "5", label: "review states — pending to hidden" },
      { value: "4", label: "calendar day states — open · 2 left · full · closed" },
    ],
    band: { tag: "Now live", title: "Order a tray.", button: "Order at layered-eg.com" },
  },

  exit: { title: "You’re leaving Layered", button: "BACK TO YARA’S STUDIO" },
  next: { label: "NEXT CASE STUDY", slug: "esproses", back: "BACK TO ALL WORK" },
} as const;
