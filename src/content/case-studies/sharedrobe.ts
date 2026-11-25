/**
 * Sharedrobe case study — copy and data.
 * Source of truth: Figma › Case Studies › "07 — Case study /work/sharedrobe" (2051:22092).
 * Admin panel only (the storefront was designed by the team). Private — no link.
 */

const img = (name: string) => `/case-studies/sharedrobe/${name}.webp`;

export type SdTone = "lime" | "amber" | "red" | "purple";

export const sharedrobe = {
  slug: "sharedrobe",
  meta: {
    title: "Sharedrobe — case study · Yara Gamal",
    description:
      "The admin panel behind a peer-to-peer fashion rental marketplace — designed from a PM’s user stories, around the life of one rental.",
  },

  crumb: "WORK  /  SHAREDROBE",
  logo: img("logo"),
  tags: [
    { text: "●  Private admin panel", tone: "purple" as const },
    { text: "Peer-to-peer fashion marketplace", tone: "white" as const },
    { text: "UAE", tone: "white" as const },
  ],
  intro:
    "Sharedrobe lets people rent pieces from each other’s closets. Every rental is a small act of trust between strangers — so behind the storefront sits an admin panel that has to see everything: who listed what, who rented it, what it cost, and what happened when it came back stained. Working from a PM’s user stories, I designed that panel, end to end.",
  privateButton: "Private admin · no public link",
  follow: { label: "Follow one rental", href: "#one-rental" },

  kpis: [
    { label: "MY ROLE", value: "Product designer", detail: "Admin panel · states · system" },
    { label: "CLIENT", value: "Sharedrobe", detail: "Through PROJECX" },
    { label: "SCOPE", value: "300 screens · 52 flows", detail: "PM + engineering" },
    { label: "YEAR", value: "2025", detail: "Private admin panel" },
  ],

  cover: {
    desktop: { src: img("dash"), alt: "The Sharedrobe admin dashboard" },
    side: { src: img("cover-side"), alt: "The dashboard with its empty states" },
    sticker: "Every rental leaves a trail",
  },

  rail: {
    title: "ON THE RAIL",
    note: "↑ chapters hang like garment tags — the one you’re reading is taken off the rail",
  },

  chapters: [
    { id: "brief", n: "01", label: "The brief" },
    { id: "story-to-screen", n: "02", label: "From story to screen" },
    { id: "one-rental", n: "03", label: "The life of one rental", star: true },
    { id: "listings", n: "04", label: "Three shapes of listing" },
    { id: "back-office", n: "05", label: "The back office" },
    { id: "permissions", n: "06", label: "Who can do what" },
    { id: "bad-days", n: "07", label: "When things break" },
    { id: "system", n: "08", label: "The system" },
    { id: "handover", n: "09", label: "Handover" },
  ],

  brief: {
    eyebrow: "01  ·  THE BRIEF",
    title: "A marketplace runs on trust. The admin panel is where trust gets checked.",
    intro:
      "Sharedrobe is a peer-to-peer fashion marketplace: people list single items, full outfits or whole closets, and others rent them. The storefront is the part users see. The admin panel is the part that keeps it honest.",
    key: "The storefront makes renting easy. My job was to make running it safe.",
    cards: [
      {
        tag: "THE PRODUCT",
        title: "Closets you can rent",
        body: "Items, outfits and entire closets, listed by owners and rented by strangers — with money, shipping and returns in between.",
      },
      {
        tag: "THE PROBLEM",
        title: "Too many things to watch",
        body: "Users, listings, reports, orders, disputes, refunds, payouts, site content, a waitlist and a team — with no single place to see them.",
      },
      {
        tag: "MY PART",
        title: "The whole admin panel",
        body: "Flows, screens, states and the component system for every module — designed from the PM’s user stories. The storefront was designed by the team.",
      },
    ],
  },

  stories: {
    eyebrow: "02  ·  WORKING WITH A PM",
    title: "From story to screen",
    intro:
      "The PM owned the “what” and the “why” as user stories with acceptance criteria. I owned the “how”: turning each story into a flow, every state the flow could land in, and the components to build it with.",
    key: "Each user story became a flow — and every flow shipped with its empty, error and confirmation states.",
    pipeline: [
      { title: "STORY", owner: "PM", body: "As a role, I want…, so that…", tone: "purple" as const },
      { title: "FLOW", owner: "Me", body: "Screens in order, with the decisions between them", tone: "lime" as const },
      { title: "STATES", owner: "Me", body: "Empty · error · loading · confirmation · bulk", tone: "lime" as const },
      { title: "BUILD", owner: "Engineering", body: "Components + tokens straight from the file", tone: "purple" as const },
    ],
    label: "THREE STORIES, RECONSTRUCTED FROM THE SHIPPED FLOWS",
    items: [
      {
        tag: "USER STORY 01",
        quote:
          "“As a moderator, I want to see why a listing was flagged and what changed since, so I can decide in one look.”",
        src: img("story-history"),
        caption: "Listing history — every edit, flag and approval with who and why",
      },
      {
        tag: "USER STORY 02",
        quote:
          "“As a super admin, I want to give each teammate only the modules they need, so nobody can refund by accident.”",
        src: img("story-role"),
        caption: "Create role — view / edit / delete per module, with validation",
      },
      {
        tag: "USER STORY 03",
        quote: "“As an ops lead, I want the waitlist exported on a schedule, so I don’t have to remember to do it.”",
        src: img("story-waitlist"),
        caption: "Waitlist — scheduled export, custom range and a failed-export state",
      },
    ],
  },

  rental: {
    eyebrow: "03 ★  ·  THE BIGGEST DECISION",
    title: "The life of one rental",
    intro:
      "Admin panels are often organised module by module — a users page, a listings page, an orders page — which makes it hard to follow one thing from start to finish. I designed Sharedrobe’s around the path a rental actually takes, so an admin can pick up any order and see its whole story.",
    key: "One designer bag, six stops, one timeline. Every screen links to the next, and every action is written to the record.",
    stops: [
      {
        tag: "STOP 01",
        title: "Listed",
        body: "The owner posts the bag. The admin sees media, metadata and the closet it belongs to.",
        chips: ["Media & description", "Owner + closet", "Under review badge"],
        tone: "lime" as const,
        src: img("s1"),
      },
      {
        tag: "STOP 02",
        title: "Checked",
        body: "Someone reports it. Reports and flags sit on the listing itself, with the reason and who raised them.",
        chips: ["Reports & flags tab", "Reason + reporter", "Approve · edit · remove"],
        tone: "amber" as const,
        src: img("s2"),
      },
      {
        tag: "STOP 03",
        title: "Rented",
        body: "A renter books it. The order opens on both people and the item — renter, owner, rental period, condition.",
        chips: ["Buyer / renter + owner", "Item details", "View buyer · view seller"],
        tone: "lime" as const,
        src: img("s3"),
      },
      {
        tag: "STOP 04",
        title: "Paid & shipped",
        body: "Money and logistics on one tab: subtotal, discount, delivery, platform commission, tracking and both addresses.",
        chips: ["Payment summary", "Commission", "Tracking + addresses"],
        tone: "lime" as const,
        src: img("s4"),
      },
      {
        tag: "STOP 05",
        title: "Disputed",
        body: "It comes back stained. The owner files a dispute; the admin reads it, sees the photos and leaves internal notes.",
        chips: ["Filed by + role", "Attachments", "Internal notes"],
        tone: "red" as const,
        src: img("s5"),
      },
      {
        tag: "STOP 06",
        title: "Resolved",
        body: "The refund is issued and recorded against the same order, so finance and support see the same truth.",
        chips: ["Refund record", "Same order ID", "Exportable"],
        tone: "purple" as const,
        src: img("s6"),
      },
    ],
    record: {
      tag: "THE RECORD",
      title: "Every stop writes to one timeline",
      body: "Order placed, payment processed, shipped, delivered — each with a time and who did it. Support never has to ask “what happened?”.",
      src: img("timeline"),
    },
  },

  listings: {
    eyebrow: "04  ·  LISTINGS",
    title: "Item, outfit, closet",
    intro:
      "Sharedrobe has three shapes of listing that nest inside each other: an item sits in an outfit, an outfit sits in a closet. One detail-page template handles all three — same tabs, same flags, same history — with only the media block changing.",
    key: "One template, three listing types: moderators learn the page once.",
    types: [
      { src: img("item"), title: "Item", body: "A single piece" },
      { src: img("outfit"), title: "Outfit", body: "A look built from items" },
      { src: img("closet"), title: "Closet", body: "Everything one owner shares" },
    ],
  },

  backOffice: {
    eyebrow: "05  ·  SETTINGS",
    title: "The back office behind every dropdown",
    intro:
      "Every dropdown in the storefront — category, colour, condition, brand, closet type, “available for” — is a list someone has to manage. I gave all six the same seven-state pattern, so managing a colour feels exactly like managing a brand.",
    key: "Six lists, one pattern of seven states — learn it once.",
    lists: ["Item categories", "Colours", "Condition", "Available for", "Approved brands", "Closet types"],
    pattern: ["List", "Add", "Bulk import", "Preview", "Export", "Edit / disable", "Empty"],
    patternActive: 2,
    shots: [
      { src: img("cat"), caption: "The list" },
      { src: img("bulk"), caption: "Bulk import · preview before it’s saved" },
      { src: img("empty"), caption: "Empty — with a way to add the first one" },
    ],
  },

  permissions: {
    eyebrow: "06  ·  ROLES & PERMISSIONS",
    title: "Who can do what",
    intro:
      "A moderator shouldn’t be able to issue refunds, and finance shouldn’t be able to delete listings. Roles are built from a simple grid: nine modules, three verbs.",
    key: "Nine modules × view / edit / delete — every teammate gets exactly the access they need.",
    cols: ["MODULE", "VIEW", "EDIT", "DELETE"],
    rows: [
      ["Dashboard", true, false, false],
      ["User management", true, true, false],
      ["Moderation", true, true, true],
      ["Listings & inventory", true, true, false],
      ["Transactions", true, false, false],
      ["Analytics", true, false, false],
      ["Website management", false, false, false],
      ["Admins & roles", false, false, false],
      ["Settings", true, false, false],
    ] as const,
    legend: "Example role: “Content moderator”",
    shots: [
      { src: img("role"), caption: "Create role — with required-field errors" },
      { src: img("team"), caption: "Team members — invite, edit, filter" },
    ],
  },

  badDays: {
    eyebrow: "07  ·  EDGE CASES",
    title: "Designed for the bad days",
    intro:
      "An admin panel is opened when something is already wrong. So the failures got designed too: the whole system down, one module down, a save that didn’t go through, a table that can’t load — and every list when it’s empty.",
    key: "Every failure says what broke and what to do next — nothing just spins.",
    shots: [
      { src: img("error-500"), caption: "System-wide 500" },
      { src: img("module"), caption: "One module down" },
      { src: img("saving"), caption: "Saving error" },
      { src: img("conn"), caption: "Table connection lost" },
    ],
    empty:
      "+ empty states for the dashboard, orders, disputes, refunds, categories, brands, closet types, roles, delivery options and the waitlist",
  },

  system: {
    eyebrow: "08  ·  DESIGN SYSTEM",
    title: "Built to be extended",
    intro:
      "The panel will keep growing, so it’s built from tokens all the way down: colour, radius, control heights, icon sizes — every button size and every corner has a name the engineers can use.",
    key: "192 variables: 74 primitives, 80 semantic colours and 38 control tokens for radius, buttons and icons.",
    ramps: [
      { name: "Seagreen", swatches: ["#DBFFF8", "#008066", "#003329", "#001A14", "#000807"] },
      { name: "Light lime", swatches: ["#FAFCF5", "#ECF9BF", "#D8FD7A", "#9ACB0E", "#334405"] },
      { name: "Neon lime", swatches: ["#F7FEE5", "#D8FD7A", "#BFFB27", "#7CAB03", "#293901"] },
      { name: "Purple", swatches: ["#FAFCF5", "#C8CBF2", "#848BE1", "#2A34AC", "#0E1139"] },
      { name: "Greyscale", swatches: ["#FAFCF5", "#8C95AB", "#5C6375", "#2D323E", "#141925"] },
      { name: "Status", swatches: ["#1CC03D", "#F2BA2B", "#DE1717", "#CEF8D6", "#FAD1D1"] },
    ],
    numbers: [
      { value: "192", label: "variables" },
      { value: "42", label: "text styles · Normalidad Wide" },
      { value: "43", label: "component sets" },
      { value: "992", label: "variants" },
    ],
  },

  handover: {
    eyebrow: "09  ·  HANDOVER",
    title: "300 screens, handed to engineering",
    intro:
      "The panel is private, so there’s no link — but every flow, state and token went to the engineers from this file.",
    key: "52 flows, 300 screens — and not one module without its empty and error states.",
    numbers: [
      { value: "300", label: "admin screens", dark: true },
      { value: "52", label: "flows" },
      { value: "9", label: "modules" },
    ],
    learned: {
      tag: "WHAT I’D TELL THE NEXT DESIGNER",
      items: [
        {
          title: "Design the path, not the pages.",
          body: "Following one rental end to end found the gaps that page-by-page reviews missed.",
        },
        {
          title: "A good story leaves room for states.",
          body: "The PM’s stories said what should happen. The empty, error and bulk states said what happens next.",
        },
        {
          title: "Same pattern, every list.",
          body: "Six settings lists with one pattern turned the boring half of the panel into the fastest half to build.",
        },
      ],
    },
  },

  exit: { title: "You’re leaving Sharedrobe", button: "BACK TO YARA’S STUDIO" },
  next: { label: "NEXT CASE STUDY", slug: "projecx", back: "BACK TO ALL WORK" },
} as const;
