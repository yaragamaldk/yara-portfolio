/**
 * Subrate case study — copy and data for both stories (dashboard + website).
 * Source of truth: Figma › Case Studies › "03 — Case study /work/subrate"
 * (dashboard 2032:13359, website 2032:14472).
 *
 * TODO(confirm) items are flagged in Figma too (✎ confirm).
 */

const img = (name: string) => `/case-studies/subrate/${name}.webp`;

export type SubrateView = "dashboard" | "website";

export type NavGroup = {
  label: string;
  items: readonly { id: string; n: string; label: string; badge?: string; star?: boolean }[];
};

export const subrate = {
  slug: "subrate",
  name: "Subrate",
  meta: {
    title: "Subrate — case study · Yara Gamal",
    description:
      "One AI social-listening platform, redesigned end to end — the 324-screen dashboard, the design system underneath it, and the website that sells it.",
  },
  logo: "/case-studies/subrate/logo.svg",
  mark: "/case-studies/subrate/mark.svg",

  crumb: "WORK  /  SUBRATE",
  tags: ["AI · Social intelligence", "SaaS dashboard", "Marketing website"],
  live: "●  Live product",

  views: {
    dashboard: {
      tab: "Dashboard  ·  324 screens",
      intro:
        "One AI social-listening platform, redesigned end to end — the 324-screen dashboard, the design system underneath it, and the website that sells it.",
      privateNote: "Dashboard is private (NDA)",
      kpis: [
        { label: "MY ROLE", value: "Product designer", detail: "UX · UI · design system" },
        { label: "CLIENT", value: "Subrate", detail: "PROJECX in-house" },
        { label: "SCOPE", value: "Dashboard + website", detail: "324 screens · 11 flows" },
        { label: "YEAR", value: "2026", detail: "Private dashboard" },
      ],
      cover: { src: img("listen-all-mentions-real-frame"), alt: "Subrate dashboard — Listen, All Mentions" },
    },
    website: {
      tab: "Website  ·  25 pages",
      intro:
        "The marketing website for Subrate — I designed the sitemap, every page and the interactions, on the same system as the dashboard. It had to make buyers feel the product before the demo.",
      privateNote: null,
      kpis: [
        { label: "MY ROLE", value: "Web designer", detail: "Sitemap · UI · interactions" },
        { label: "CLIENT", value: "Subrate", detail: "PROJECX in-house" },
        { label: "SCOPE", value: "15 pages + demo flow", detail: "Built by PROJECX engineers" },
        { label: "YEAR", value: "2026", detail: "Mobile in progress" },
      ],
      cover: { src: img("website-homepage-real-frame"), alt: "Subrate website — homepage" },
    },
  },
  /** TODO(confirm): live URL once the site launches — the button stays disabled until then. */
  websiteUrl: null as string | null,
  websiteLabel: "Website launching soon",

  sidebar: {
    title: "Case study",
    dashboard: [
      {
        label: "STORY",
        items: [
          { id: "brief", n: "01", label: "Brief" },
          { id: "before-after", n: "02", label: "Before → after" },
          { id: "navigation", n: "03", label: "Navigation", star: true },
          { id: "journey", n: "04", label: "A mention’s journey", badge: "5" },
          { id: "edit-project", n: "05", label: "Edit is not Create", badge: "7/8" },
          { id: "integrations", n: "06", label: "Live connections" },
        ],
      },
      {
        label: "SYSTEM",
        items: [
          { id: "tokens", n: "07", label: "Tokens", badge: "150" },
          { id: "components", n: "08", label: "Components", badge: "834" },
          { id: "grid", n: "09", label: "Grid & spacing" },
        ],
      },
      {
        label: "PRODUCT",
        items: [
          { id: "canvas", n: "10", label: "The canvas", badge: "324" },
          { id: "edge-cases", n: "11", label: "Edge cases", badge: "86" },
          { id: "website", n: "12", label: "The website", badge: "25" },
        ],
      },
      { label: "CRAFT", items: [{ id: "reflection", n: "13", label: "Reflection" }] },
    ] satisfies NavGroup[],
    website: [
      {
        label: "STORY",
        items: [
          { id: "w-brief", n: "01", label: "Brief" },
          { id: "w-sitemap", n: "02", label: "Sitemap", badge: "15" },
        ],
      },
      { label: "AUDIENCES", items: [{ id: "w-solutions", n: "03", label: "Four solutions", badge: "4" }] },
      {
        label: "CRAFT",
        items: [
          { id: "w-interactions", n: "04", label: "Interactions", badge: "4" },
          { id: "w-demo", n: "05", label: "Demo flow", badge: "8" },
        ],
      },
      { label: "SYSTEM", items: [{ id: "w-system", n: "06", label: "Shared system", badge: "151" }] },
      { label: "NEXT", items: [{ id: "w-build", n: "07", label: "Build & mobile" }] },
    ] satisfies NavGroup[],
    owner: { initials: "YG", name: "Yara Gamal", role: "Designer · Egypt" },
  },

  exit: { title: "YOU’RE LEAVING SUBRATE", button: "BACK TO YARA’S STUDIO" },
  next: { label: "NEXT CASE STUDY", slug: "government-platform", back: "BACK TO ALL WORK" },

  /* ---------------------------------------------------------------- Dashboard */
  dashboard: {
    brief: {
      crumb: "Brief",
      title: "01  The brief",
      pill: { text: "●  Live", tone: "green" },
      cards: [
        {
          tag: "PROBLEM",
          title: "Nine modules that\nfelt like nine products",
          body: "Listening, AI agents, campaigns, community and leads were bolted on one by one — each with its own layout, patterns and words.",
        },
        {
          tag: "APPROACH",
          title: "One hub, one IA,\none system",
          body: "I mapped every flow with the owner and engineers, rebuilt the IA around a workspace hub, then designed a system every module speaks.",
        },
        {
          tag: "OUTCOME",
          title: "Shipped as one product",
          body: "324 screens across 11 flows, 834 component variants and 150 tokens — plus a website built on the same system.",
        },
      ],
      note: "There was no PM on this one. I worked straight with the owner to turn ideas into flows, then with the engineers to make every state buildable — which is why the file holds 25 empty states and 30 confirmations, not just happy paths.",
    },

    beforeAfter: {
      crumb: "Before → after",
      title: "02  Before → after",
      intro:
        "Same product, same data. The old dashboard was a generic light admin template; the redesign gives Subrate its own language and puts the mention — not the table — at the centre.",
      before: {
        label: "v1 · Before",
        src: img("old-social-listening-projects"),
        alt: "v1 — Social Listening projects table",
      },
      after: {
        label: "v2 · After — my redesign",
        src: img("new-listen-projects"),
        alt: "v2 — Listen projects, redesigned",
      },
      table: {
        cols: ["AREA", "BEFORE", "AFTER"],
        rows: [
          [
            "Navigation",
            "Icon rail + nested tree, two levels deep",
            "One labelled sidebar grouped by intent — the biggest change, see chapter 03",
          ],
          [
            "Visual language",
            "Generic light admin template",
            "Black-and-lime Subrate brand, Normalidad Wide + Montserrat",
          ],
          ["Core object", "Rows in a table", "Mention cards with reach, sentiment and the rule that caught them"],
          ["AI", "Hidden behind menus", "AI insight inline under every chart, Subi chat one tap away"],
          ["States", "Mostly happy paths", "25 empty, 30 confirmation and 10 failure states, designed"],
        ],
      },
    },

    navigation: {
      crumb: "Navigation",
      title: "03  One sidebar for the whole product",
      pill: { text: "★  Most critical decision", tone: "ink" },
      intro:
        "The sidebar is how people find everything in Subrate — and in v1 it was the most confusing part: unlabelled icons, a second panel that changed with every module, and trees up to three levels deep. It was hard to tell where anything lived, and the owner had already flagged it as a key problem. I rebuilt it around what people come to do.",
      v1: {
        label: "v1 · Before",
        caption: "Same rail, two different second panels",
        shots: [
          { src: img("old-side-home"), caption: "Home module" },
          { src: img("old-side-projects"), caption: "Social Listening module" },
        ],
        issues: [
          "✕  6 unlabelled icons",
          "✕  2nd panel swaps per module",
          "✕  Up to 3 levels deep",
          "✕  No sense of where you are",
        ],
      },
      v2: {
        label: "v2 · After — my redesign",
        caption: "Expanded  ·  collapsed",
        src: img("nav-full"),
        notes: [
          ["✓  Every item labelled", "Icons support the word, never replace it."],
          ["✓  3 groups by intent", "Intelligence · Operations · Admin — by what people come to do."],
          ["✓  One level, no trees", "Sub-pages moved into in-page tabs."],
          ["✓  Badges = what needs you", "Counts on Listen, AI Agents, Insights."],
          ["✓  Account lives here too", "Plan usage + Upgrade on top, workspace switcher at the bottom."],
        ],
      },
      grouping: {
        title: "How I got there: grouping by intent",
        pill: "10 modules → 3 groups",
        unsorted: [
          "Leads",
          "Team",
          "Listen",
          "Billing",
          "Templates",
          "AI Agents",
          "Settings",
          "Campaigns",
          "Insights",
          "Community",
        ],
        groups: [
          {
            label: "INTELLIGENCE",
            hint: "Hear & understand",
            tone: "lime",
            items: ["Listen", "AI Agents", "Insights"],
          },
          {
            label: "OPERATIONS",
            hint: "Act on it",
            tone: "purple",
            items: ["Leads", "Campaigns", "Community", "Templates"],
          },
          { label: "ADMIN", hint: "Run the account", tone: "grey", items: ["Team", "Billing", "Settings"] },
        ],
      },
      path: {
        title: "Getting to a project’s mentions",
        v1: ["Globe icon (unlabelled)", "Social Listening", "Project Details", "Goffrey Build", "Mentions"],
        v2: ["Listen", "TeleCo Egypt — Brand Monitor", "All Mentions tab"],
      },
      closeups: [
        { src: img("nav-item"), title: "Nav item", caption: "10 variants · active × hover × disabled × collapsed" },
        { src: img("nav-ws"), title: "Workspace switcher", caption: "default · hover · open" },
      ],
    },

    journey: {
      crumb: "A mention’s journey",
      title: "04  One angry post, five screens",
      pill: { text: "●  Story mode", tone: "purple" },
      intro:
        "Instead of a module tour, follow a single mention through both products. Every frame below is from the real file — this is how the website’s promise turns into a dashboard workflow.",
      mention: {
        handle: "@khalid_r99",
        tier: "Mega",
        source: "Instagram · 2 mins ago",
        quote:
          "“I’ve been waiting 3 days for @TeleCo to respond — terrible support experience. No one picks up the phone. This is unacceptable.”",
        chips: [
          { text: "48.2K Reach", tone: "dark" },
          { text: "●  Negative", tone: "red" },
          { text: "Support escalation rule", tone: "lime" },
        ],
      },
      steps: [
        {
          where: "WEBSITE",
          title: "The promise",
          status: { text: "Mention status:  Not seen yet", tone: "grey" },
          body: "The homepage sells one idea: your current tool waits to be mentioned — Subrate doesn’t. It names the pain before the demo.",
          src: img("website-homepage-hero"),
        },
        {
          where: "LISTEN",
          title: "Caught in seconds",
          status: { text: "Mention status:  Negative · 48.2K reach", tone: "red" },
          body: "The post lands in All Mentions as a card, not a row: author tier, reach, sentiment and the rule that matched — readable in one glance.",
          src: img("listen-all-mentions"),
        },
        {
          where: "AI AGENTS",
          title: "A rule fires",
          status: { text: "Mention status:  Rule matched", tone: "lime" },
          body: "Negative + Mega tier triggers the “Support escalation” agent rule. I designed the rule builder as Trigger → Action → Save so it reads like a sentence.",
          src: img("ai-agents-create-rule"),
        },
        {
          where: "CAMPAIGNS",
          title: "It becomes work",
          status: { text: "Mention status:  Task · Needs review", tone: "amber" },
          body: "The agent opens a task with an owner. AI-written replies wait behind an approval gate, so nothing goes out unchecked.",
          src: img("campaigns-task-overview"),
        },
        {
          where: "INSIGHTS",
          title: "The loop closes",
          status: { text: "Mention status:  Explained in Insights", tone: "purple" },
          body: "Brand Health shows the −4 pt sentiment dip, and the inline AI insight explains it: “billing complaint” and “network outage”.",
          src: img("insights-brand-health"),
        },
      ],
    },

    editProject: {
      crumb: "Edit project",
      title: "05  A live project isn’t a draft",
      pill: { text: "Pushback  ·  7 of 8 accepted", tone: "ink" },
      intro:
        "The product lead shared a prototype for editing a project. It reused the Create wizard — “Step 1 of 5”, “Continue to…”, a readiness checklist, a “Start paused” option. But a live project is already complete. Wizard language on an edit screen tells people they’re unfinished when they aren’t.",
      prototypeLabel: "His prototype · redrawn as a wireframe",
      final: {
        label: "Final — my redesign",
        src: img("edit-project-overview-final"),
        alt: "Edit project — Overview, final design",
      },
      markersNote: "Markers 1 – 4 match the rows below.",
      table: {
        cols: ["#", "PROBLEM IN THE PROTOTYPE", "MY ALTERNATIVE", "OUTCOME"],
        rows: [
          {
            n: "1",
            problem: "Wizard language on a live project — “Step 1 of 5”, “Continue to…”, a readiness checklist",
            fix: "No steps when editing. Every section opens directly, already complete",
            outcome: "✓  Accepted",
          },
          {
            n: "2",
            problem: "Four different ways to move between five sections",
            fix: "One navigation",
            outcome: "✓  Accepted",
          },
          { n: "3", problem: "Three competing ways to save", fix: "One Save button", outcome: "✓  Accepted" },
          {
            n: "4",
            problem: "A “Start paused” option on a project that’s already running",
            fix: "A clear Active / Paused status, with its own confirmation",
            outcome: "✓  Accepted",
          },
          {
            n: "5",
            problem: "Reports set up inside project settings",
            fix: "Move Reports out of project settings",
            outcome: "↺  Kept his way",
            outcomeNote: "Designed his way, with the overlap documented.",
          },
        ],
        more: { n: "+3", text: "Three more specific problems, each with an alternative — all accepted." },
      },
      next: [
        {
          tag: "CARRIED INTO CREATE",
          title: "The good parts went where\nthey belong",
          body: "He asked me to bring the strongest parts of his prototype into the Create flow — where steps, a readiness check and “Start paused” make sense.",
        },
        {
          tag: "THE ONE HE KEPT",
          title: "Disagree, then\ndesign it well",
          body: "Reports stayed inside project settings. I designed it his way and noted where it overlaps with Insights, so the call can be revisited with the facts in one place.",
        },
      ],
      keyPoint: "Point by point, with an alternative for each, works better than arguing against a whole design.",
    },

    integrations: {
      crumb: "Integrations",
      title: "06  Friction only where it protects something",
      pill: { text: "Hardest call", tone: "ink" },
      intro:
        "Subrate sends captured leads to each client’s CRM through a connection called an endpoint. The easy option for editing one was a normal form: change anything, press Save. But a wrong URL would quietly stop leads arriving — and nobody would notice until the data was already missing.",
      gate: {
        label: "THE TEST GATE — SCOPED TO RISK",
        start: "Someone edits a live endpoint",
        question: { title: "Did the URL change?", body: "The only field that can silently break delivery" },
        no: { label: "NO — FIELDS, NOTIFICATIONS", title: "Saves normally", body: "No test, no extra step" },
        yes: {
          label: "YES",
          test: { title: "Send a real test event", body: "Before anything is saved" },
          pass: "Passes → saved",
          fail: {
            title: "Fails → Save stays locked",
            body: "Fix the URL and try again, or cancel and keep the old one",
          },
        },
        costs: "A test send when the URL changes — a little friction for advanced users.",
        protects: "A live connection can never break without someone knowing.",
      },
      shot: {
        label: "The blocked save — real screen",
        src: img("edit-endpoint-test-failed-save-locked"),
        alt: "Edit endpoint — test failed, Save locked",
      },
      subTitle: "Designing inside what was already built",
      subBody:
        "Engineering had built the integrations area before design caught up, so the content had to match the build exactly. I changed the presentation, not the content — and made the gaps visible.",
      moves: [
        {
          tag: "READABLE",
          title: "A reply people can read",
          body: "The server’s raw reply sits in its own labelled panel, with a plain-words line: useful for debugging, safe to ignore.",
        },
        {
          tag: "ROTATE, NOT EDIT",
          title: "You can’t edit a secret",
          body: "You can only replace it. Signing secrets get Rotate, with a confirmation that warns the old one stops working.",
          src: img("rotate-secret-confirmation"),
        },
        {
          tag: "FLAGGED, NOT HIDDEN",
          title: "Questions for product",
          body: "Never formally decided — so I labelled every assumption in the file:",
        },
      ],
      flags: [
        { kind: "ASSUMED", text: "Auto-pause after 5 failed deliveries in a row" },
        { kind: "ASSUMED", text: "No queueing while paused — events are lost" },
        { kind: "MISSING", text: "No way to choose a login method" },
      ],
      keyPoint:
        "Separate what design can fix from what the product needs to decide — and make that split visible to everyone.",
    },

    tokens: {
      crumb: "Tokens",
      title: "07  Tokens, not hex codes",
      pill: { text: "150 variables", tone: "lime" },
      intro:
        "Two layers. 76 primitives hold the raw ramps; 74 semantic tokens say what a colour is for. Components only ever touch the semantic layer — so a rebrand is a remap, not a redraw.",
      steps: ["100", "200", "300", "400", "500", "600", "700", "800", "900", "1000", "1100"],
      ramps: [
        {
          name: "Yellow",
          base: 6,
          values: [
            "#f7f7f7",
            "#f9fdd6",
            "#f5fcc2",
            "#f2faad",
            "#eff998",
            "#ecf884",
            "#ecf884",
            "#d8f00e",
            "#a2b40a",
            "#6c7807",
            "#363c03",
          ],
        },
        {
          name: "Purple",
          values: [
            "#edebfe",
            "#dad6fd",
            "#c7c2fc",
            "#b5adfa",
            "#a298f9",
            "#9084f8",
            "#5a48f5",
            "#250ef0",
            "#1c0ab4",
            "#130778",
            "#09033c",
          ],
        },
        {
          name: "Pink",
          values: [
            "#feebfc",
            "#fdd6f9",
            "#fcc2f6",
            "#faadf2",
            "#f998ef",
            "#f884ec",
            "#f548e3",
            "#f00ed8",
            "#b40aa2",
            "#78076c",
            "#3c0336",
          ],
        },
        {
          name: "Green",
          values: [
            "#e4fbe9",
            "#d6fdda",
            "#c2fcc8",
            "#adfab5",
            "#98f9a2",
            "#84f890",
            "#48f55a",
            "#0ef025",
            "#0ab41c",
            "#077813",
            "#033c09",
          ],
        },
        {
          name: "Grey",
          values: [
            "#f7f7f7",
            "#ededed",
            "#d2d2d2",
            "#bbbbbb",
            "#8f8f8f",
            "#626262",
            "#424242",
            "#2e2e2e",
            "#2e2e2e",
            "#262624",
            "#151515",
          ],
        },
      ],
      chain: [
        ["PRIMITIVE", "Yellow / 700"],
        ["SEMANTIC", "Yellow / Surface / Default"],
        ["COMPONENT", "Badge → count"],
        ["SCREEN", "Sidebar · Listen  12"],
      ],
      type: [
        { sample: "Aa", font: "wide", name: "Normalidad Wide", use: "Headings · H1 24 → H4 14" },
        { sample: "Aa", font: "sans", name: "Montserrat", use: "Body & UI · 16 / 14 / 12 / 10" },
        { sample: "أب", font: "arabic", name: "Almarai", use: "Arabic · H1 44 · body 16" },
      ],
    },

    components: {
      crumb: "Components",
      title: "08  834 variants, sorted like a board",
      pill: { text: "47 sets", tone: "lime" },
      intro:
        "I built the library with the same Kanban pattern the product uses for tasks — because that is how I actually worked through it: foundations first, then inputs, navigation, and the data-heavy pieces last.",
      columns: [
        {
          name: "Foundations",
          dot: "#d2d2d2",
          cards: ["Colors", "Icons", "Logos", "Avatars", "Badges", "Separator", "Sources / Platforms"],
        },
        {
          name: "Inputs",
          dot: "#f2faad",
          cards: ["Buttons", "Input Fields", "Checkbox · Radio · Toggle", "Search bar", "Upload Files", "Keywords"],
        },
        {
          name: "Navigation",
          dot: "#c7c2fc",
          cards: ["Side Bar Navigation", "Top Navigation", "Tabs", "Menu", "Pills", "Scroll Bar", "Layout Options"],
        },
        {
          name: "Data & AI",
          dot: "#adfab5",
          cards: [
            "Cards · KPI · Mentions",
            "Agents Card",
            "Table",
            "Progress Bars",
            "Timeline",
            "Kanban Cards",
            "Subi (AI chat)",
            "Chart Library",
          ],
        },
      ],
      /** TODO(confirm): "100 paint styles" is flagged ✎ confirm in Figma. */
      stats: [
        ["47", "component sets"],
        ["834", "variants"],
        ["30", "text styles"],
        ["150", "colour variables"],
        ["100", "paint styles"],
      ],
      closeups: [
        { src: img("mentions-card"), title: "Mentions Card", caption: "default · hover · click" },
        { src: img("agents-card"), title: "Agents Card", caption: "default · hover · clicked" },
        { src: img("selection-cards"), title: "Selection Cards", caption: "default · hover · checked" },
      ],
    },

    grid: {
      crumb: "Grid & spacing",
      title: "09  Everything snaps to 4",
      pill: { text: "4-pt grid", tone: "lime" },
      intro:
        "A fluid 12-column grid that respects the sidebar, a tablet and a mobile grid, and one spacing scale. Every gap and padding in the file is a step on this ruler — including this page.",
      scale: [4, 8, 12, 16, 20, 24, 32, 40, 48, 64],
      accentSteps: [16, 24],
      desktop: { src: img("desktop-fluid-grid-sidebar"), alt: "Desktop fluid grid with the sidebar" },
      devices: [
        { name: "Tablet", spec: "fluid grid · 768 × 1133", cols: 8, w: 96, colW: 6 },
        { name: "Mobile", spec: "fixed grid · 375 × 812", cols: 4, w: 64, colW: 8 },
      ],
    },

    canvas: {
      crumb: "The canvas",
      title: "10  324 screens, zoomed out",
      pill: { text: "11 flows", tone: "lime" },
      intro:
        "This is the actual shape of the file — each tile is a flow’s section in Figma, zoomed all the way out. The biggest ones are where the product is most complex: Leads alone is 93 screens.",
      flows: [
        { name: "CXM / Leads", count: "93 screens", src: img("f-leads"), size: "xl" },
        { name: "Community", count: "46 screens", src: img("f-community"), size: "l" },
        { name: "Campaigns", count: "44 screens", src: img("f-campaigns") },
        { name: "Social Listening", count: "38 screens", src: img("f-listening") },
        { name: "Project (new structure)", count: "36 screens", src: img("f-project") },
        { name: "AI Agents", count: "25 screens", src: img("f-agents") },
        { name: "Workspaces", count: "13 screens", src: img("f-workspaces") },
        { name: "Authentication", count: "10 screens", src: img("f-auth") },
        { name: "Chart library", count: "9 screens", src: img("f-charts") },
        { name: "AI chat (Subi)", count: "8 screens", src: img("f-subi") },
        { name: "Insights", count: "2 screens", src: img("f-insights") },
      ],
    },

    edgeCases: {
      crumb: "Edge cases",
      title: "11  86 screens for when things go wrong",
      pill: { text: "Designed", tone: "lime" },
      intro:
        "Empty, failed, paused, deleted. These are the screens engineers ask about at 6 pm — so I designed them up front, in the same activity-log pattern the product uses.",
      cols: ["STATE", "COUNT", "WHERE IT SHOWS UP", "STATUS"],
      rows: [
        ["Empty states", "25", "Projects, Agents, Activity log, Trending, Comment banks"],
        ["Confirmations", "30", "Create workspace, new rule, new task, duplicate, publish"],
        ["Failure states", "10", "Out of credits, wrong platform, timed out, action not supported"],
        ["Destructive actions", "10", "Delete workspace, task, bank, comment — with consequences spelled out"],
        ["Paused & inactive", "8", "Agent paused, project paused, platform disabled with active rules"],
        ["Skipped by agent", "3", "Duplicate user, action cap reached, excluded keyword detected"],
      ],
      status: "●  Designed",
      frames: [
        { src: img("activity-log-failed-out-of-credits"), alt: "Activity log — failed: out of credits", w: 269 },
        { src: img("workspace-card-expired"), alt: "Workspace — card expired", w: 326 },
        { src: img("trending-empty-state"), alt: "Trending — empty state", w: 316 },
      ],
    },

    website: {
      crumb: "The website",
      title: "12  The website that sells it",
      pill: { text: "25 pages", tone: "lime" },
      intro:
        "Same tokens, same type, louder voice. The site had one job: make a GCC brand manager feel the gap in their current tool before they ever see the dashboard — in English and in Arabic.",
      /** TODO(confirm): Figma flags this URL “✎ confirm”. */
      url: "subrate.ai",
      homepage: { src: img("website-homepage-full-original"), alt: "Subrate website — full homepage" },
      demo: {
        title: "Request a demo — every state",
        pill: "8 states",
        states: [
          { label: "01  Default", src: img("demo-default") },
          { label: "02  Prefilled from pricing", src: img("demo-prefilled-from-pricing") },
          { label: "03  Validation errors", src: img("demo-validation-errors") },
          { label: "04  Existing customer", src: img("demo-existing-customer") },
          { label: "05  Submitting", src: img("demo-submitting") },
          { label: "06  Submission failed", src: img("demo-submission-failed") },
          { label: "07  Success", src: img("demo-success") },
          { label: "08  Confirmation email", src: img("demo-confirmation-email") },
        ],
      },
      arabic: {
        tag: "ARABIC-FIRST",
        sample: "عربي أولاً",
        body: "The website carries its own Arabic type styles (Almarai, H1 44 → body 16) alongside the English scale.",
      },
      mobile: { label: "Mobile website", status: "●  In progress" },
      switchCta: "Switch to the Website story  ⇄",
    },

    reflection: {
      crumb: "Reflection",
      title: "13  What I’d tell the next designer",
      entries: [
        {
          tag: "LESSON 01",
          title: "Argue point by point",
          body: "Eight specific problems, each with an alternative, moved the Edit Project decision — 7 of 8 landed. One big objection wouldn’t have.",
        },
        {
          tag: "LESSON 02",
          title: "Put friction where the risk is",
          body: "The test gate guards the one field that can silently break a connection. Everything else still saves instantly.",
        },
        {
          tag: "LESSON 03",
          title: "Make assumptions visible",
          body: "When the product hasn’t decided something, design shouldn’t quietly decide it. I labelled every assumption so the product team could make the call.",
        },
        {
          tag: "NEXT",
          title: "The mobile website",
          body: "Same system, smaller canvas — in progress now.",
          next: true,
        },
      ],
      note: "If you only remember one thing: I didn’t redesign nine screens, I designed the system that makes the 325th screen easy.",
    },
  },

  /* ---------------------------------------------------------------- Website */
  website: {
    brief: {
      crumb: "Website  ›  Brief",
      title: "01  A blank page, not a redesign",
      pill: { text: "From zero", tone: "lime" },
      cards: [
        {
          tag: "PROBLEM",
          title: "A product you can’t picture",
          body: "Subrate’s value lives inside a dashboard. Government teams, brands and agencies had to feel it before they ever booked a demo.",
        },
        {
          tag: "APPROACH",
          title: "Sell the gap, then\nshow it",
          body: "Pages open on what the buyer’s current tool misses, then show the same mention moving through Subrate — the dashboard’s story, told for buyers.",
        },
        {
          tag: "OUTCOME",
          title: "One site,\none system",
          body: "15 pages, 3 mega-menus and an 8-state demo flow on the dashboard’s tokens — built by PROJECX engineers.",
        },
      ],
      note: "There was no old site to fix, so I started from the sitemap. The goal was a marketing site that feels like the product — so when a buyer reaches the demo, it doesn’t feel like a different company.",
    },
    sitemap: {
      crumb: "Website  ›  Sitemap",
      title: "02  Fifteen pages, one path to a demo",
      pill: { text: "15 pages", tone: "lime" },
      intro:
        "I owned the structure: one home, product pages per capability, solution pages per buyer, and every road ending at the same demo request.",
      home: {
        src: img("w-home-top"),
        tag: "HOME",
        title: "Your current tool waits to be mentioned.",
        body: "Routes every visitor to Product, Solutions or a demo",
      },
      branches: [
        {
          label: "PRODUCT",
          pages: [
            ["Social Listening", img("w-p-listening")],
            ["Reports & Alerts", img("w-p-reports")],
            ["SUPI — AI Analyst", img("w-p-supi")],
            ["Social CXM", img("w-p-cxm")],
            ["Response & Community Ops", img("w-p-ops")],
            ["Subrate Agents", img("w-p-agents")],
          ],
        },
        {
          label: "SOLUTIONS",
          pages: [
            ["Government & Public", img("w-s-gov")],
            ["Enterprise & Brands", img("w-s-ent")],
            ["Agencies", img("w-s-agency")],
            ["Crisis & Issue Response", img("w-s-crisis")],
          ],
        },
        {
          label: "WHY · PRICING",
          pages: [
            ["Why Subrate", img("w-why")],
            ["Pricing", img("w-pricing")],
          ],
        },
        {
          label: "COMPANY",
          pages: [
            ["About", img("w-about")],
            ["Contact", img("w-contact")],
          ],
        },
      ],
      demo: { text: "Every branch ends here →  Request a demo", pill: "8 states · chapter 05" },
    },
    solutions: {
      crumb: "Website  ›  Four solutions",
      title: "03  Same product, four buyers",
      pill: { text: "4 audiences", tone: "lime" },
      intro:
        "Each solution page re-orders the same product around one buyer’s fear. Same components, different first screen.",
      pages: [
        { title: "Government & Public Sector", body: "For ministries & public bodies", src: img("w-s-gov2") },
        { title: "Enterprise & Brands", body: "For brand & comms teams", src: img("w-s-ent2") },
        { title: "Agencies", body: "For agencies", src: img("w-s-agency2") },
        { title: "Crisis & Issue Response", body: "For crisis & issue teams", src: img("w-s-crisis2") },
      ],
    },
    interactions: {
      crumb: "Website  ›  Interactions",
      title: "04  Motion that explains the product",
      pill: { text: "4 patterns", tone: "lime" },
      intro:
        "I designed every interactive pattern as a component with real states, so engineers could build motion from the file instead of guessing.",
      patterns: [
        {
          title: "How it works",
          trigger: "Trigger: scroll",
          body: "The same @khalid_r99 post from the dashboard story. As you scroll, it gains sentiment, then a task, then “Action completed” — Listen → Understand → Engage → Act.",
          states: [
            ["01  Listen", img("w-how-1")],
            ["02  Understand", img("w-how-2")],
            ["03  Engage", img("w-how-3")],
            ["04  Act", img("w-how-4")],
          ],
        },
        {
          title: "Without / With Subrate",
          trigger: "Trigger: toggle",
          body: "Four buyer scenarios, each a two-state card: the cost of missing it, then the outcome with Subrate.",
          states: [
            ["01  Complaint", img("w-ba-1")],
            ["02  Competitor", img("w-ba-2")],
            ["03  Launch", img("w-ba-3")],
            ["04  Service failure", img("w-ba-4")],
          ],
        },
        {
          title: "Scope builder",
          trigger: "Trigger: answer a question",
          body: "Three steps instead of a pricing table. Every answer updates the live preview on the right, and the scope goes to sales before the call.",
          states: [
            ["01  What you monitor", img("w-scope-1")],
            ["02  Who uses it", img("w-scope-2")],
            ["03  Where it runs", img("w-scope-3")],
          ],
        },
      ],
      megaMenu: {
        title: "Mega-menu",
        trigger: "Trigger: hover",
        body: "Three menus — Product, Solutions, Company — so the 15 pages stay two clicks from anywhere.",
        src: img("w-navdrop"),
      },
    },
    demo: {
      crumb: "Website  ›  Demo flow",
      title: "05  One form, every state",
      pill: { text: "8 states", tone: "lime" },
      intro:
        "The demo request is the only conversion on the site, so every state is designed: prefilled from pricing, inline errors, existing customer, failure, success and the email that follows.",
      states: [
        { label: "01  Default", tag: "Default", tone: "lime", src: img("w-demo-1") },
        { label: "02  Prefilled from pricing", tag: "Context", tone: "purple", src: img("w-demo-2") },
        { label: "03  Validation errors", tag: "Error", tone: "red", src: img("w-demo-3") },
        { label: "04  Existing customer", tag: "Edge case", tone: "amber", src: img("w-demo-4") },
        { label: "05  Submitting", tag: "Loading", tone: "grey", src: img("w-demo-5") },
        { label: "06  Submission failed", tag: "Error", tone: "red", src: img("w-demo-6") },
        { label: "07  Success", tag: "Success", tone: "green", src: img("w-demo-7") },
        { label: "08  Confirmation email", tag: "Follow-up", tone: "purple", src: img("w-demo-8") },
      ],
    },
    system: {
      crumb: "Website  ›  Shared system",
      title: "06  Two products, one source of truth",
      pill: { text: "151 variables", tone: "lime" },
      intro:
        "The website runs on the dashboard’s tokens. It adds a louder type scale and its own marketing components — nothing else is reinvented.",
      cols: ["", "DASHBOARD", "WEBSITE"],
      rows: [
        ["Color tokens", "77 primitive · 74 semantic", "77 primitive · 74 semantic — same ramps"],
        ["Headings", "Normalidad Wide · H1 24", "Normalidad Wide Bold · H1 40 · Display 120"],
        ["Body", "Montserrat 16 / 14 / 12 / 10", "Montserrat 16 / 14 / 12 / 10"],
        ["Arabic", "Almarai · H1 44 · body 16", "Almarai · H1 44 · body 16"],
        ["Components", "47 sets · 834 variants", "10 sets · 48 variants (nav, forms, scope builder, how-it-works…)"],
        ["Surface", "Light panel on black", "Dark, lime accent"],
      ],
    },
    build: {
      crumb: "Website  ›  Build & mobile",
      title: "07  Built, and growing",
      cards: [
        {
          status: "●  Built",
          tone: "green",
          title: "Desktop, by PROJECX engineers",
          body: "Same team that built the dashboard — the shared tokens made handoff a mapping exercise, not a translation.",
        },
        {
          status: "●  In progress",
          tone: "amber",
          title: "Mobile website",
          body: "Same system, smaller canvas. I’ll add it to this page when it’s done.",
        },
      ],
      switchCta: "Switch to the Dashboard story  ⇄",
    },
  },
} as const;
