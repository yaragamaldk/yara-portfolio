/**
 * "Entering the world of the project": each case study page flips into its
 * project's brand. Following a link into (or out of) a world plays a short
 * curtain in the destination's colours so the palette never just snaps.
 *
 * Add a world here when its case study page ships; the link matcher covers
 * both the real route (/work/<slug>) and the static preview file (work-<slug>.html).
 */

export type WorldId = keyof typeof worlds;

export const worlds = {
  subrate: {
    label: "ENTERING SUBRATE’S WORLD",
    bg: "#ecf884",
    fg: "#0a0a0a",
    bar: "#0a0a0a",
    mark: "/case-studies/subrate/mark.svg",
    markSize: [72, 72],
    match: /\/work\/subrate(?:$|[/?#])|work-subrate\.html/,
  },
  /** NDA: no client mark — a neutral "case file" glyph instead. */
  gov: {
    label: "ENTERING THE GOVERNMENT PLATFORM",
    bg: "#938a4d",
    fg: "#ffffff",
    bar: "#ffffff",
    mark: "/case-studies/government-platform/mark.svg",
    markSize: [72, 72],
    match: /\/work\/government-platform(?:$|[/?#])|work-government-platform\.html/,
  },
  sharedrobe: {
    label: "ENTERING SHAREDROBE’S WORLD",
    bg: "#d8fd7a",
    fg: "#003329",
    bar: "#003329",
    mark: "/case-studies/sharedrobe/logo.webp",
    markSize: [220, 30],
    match: /\/work\/sharedrobe(?:$|[/?#])|work-sharedrobe\.html/,
  },
  projecx: {
    label: "{ ENTERING PROJECX }",
    bg: "#c8f31b",
    fg: "#0a0a0a",
    bar: "#0a0a0a",
    mark: "/case-studies/projecx/logo-dark.svg",
    markSize: [190, 48],
    match: /\/work\/projecx(?:$|[/?#])|work-projecx\.html/,
  },
  "miran-hills": {
    label: "ENTERING RAS EL HEKMA",
    bg: "#17222f",
    fg: "#fff8f0",
    bar: "#fff8f0",
    mark: "/case-studies/miran-hills/logo-hacienda.webp",
    markSize: [200, 68],
    match: /\/work\/miran-hills(?:$|[/?#])|work-miran-hills\.html/,
  },
  "mr-home": {
    label: "ENTERING MR. HOME",
    bg: "#e9c91c",
    fg: "#262624",
    bar: "#262624",
    mark: "/case-studies/mr-home/logo.webp",
    markSize: [176, 45],
    match: /\/work\/mr-home(?:$|[/?#])|work-mr-home\.html/,
  },
  layered: {
    label: "ENTERING LAYERED",
    bg: "#6e142a",
    fg: "#fbd2d3",
    bar: "#f7d175",
    mark: "/case-studies/layered/logo.webp",
    markSize: [229, 48],
    match: /\/work\/layered(?:$|[/?#])|work-layered\.html/,
  },
  "polo-avenue": {
    label: "ENTERING POLO AVENUE",
    bg: "#faf9f7",
    fg: "#1c1c1b",
    bar: "#ef4b37",
    mark: "/case-studies/polo-avenue/logo.webp",
    markSize: [240, 40],
    match: /\/work\/polo-avenue(?:$|[/?#])|work-polo-avenue\.html/,
  },
  dinova: {
    label: "ENTERING DINOVA",
    bg: "#ffffff",
    fg: "#060505",
    bar: "#060505",
    mark: "/case-studies/dinova/logo.webp",
    markSize: [104, 72],
    match: /\/work\/dinova(?:$|[/?#])|work-dinova\.html/,
  },
  "amlakone": {
    label: "ENTERING AMLAKONE",
    bg: "#f7f7f7",
    fg: "#13345b",
    bar: "#2769b8",
    mark: "/case-studies/amlakone/logo_2050_20262.webp",
    markSize: [190, 70],
    match: /\/work\/amlakone(?:$|[/?#])|work-amlakone\.html/,
  },
  "hse-solar": {
    label: "ENTERING HSE SOLAR",
    bg: "#020907",
    fg: "#eaebda",
    bar: "#f47021",
    mark: "/case-studies/hse-solar/logo_2056_2582.webp",
    markSize: [201, 56],
    match: /\/work\/hse-solar(?:$|[/?#])|work-hse-solar\.html/,
  },
  "nile-fresh": {
    label: "ENTERING NILE FRESH",
    bg: "#fdfbfb",
    fg: "#00412f",
    bar: "#006147",
    mark: "/case-studies/nile-fresh/logo_2057_3706.webp",
    markSize: [124, 72],
    match: /\/work\/nile-fresh(?:$|[/?#])|work-nile-fresh\.html/,
  },
  "petzania": {
    label: "ENTERING PETZANIA",
    bg: "#fdfaf7",
    fg: "#8d3500",
    bar: "#f65d00",
    mark: "/case-studies/petzania/logo_2129_20945.webp",
    markSize: [144, 80],
    match: /\/work\/petzania(?:$|[/?#])|work-petzania\.html/,
  },
  "doro": {
    label: "ENTERING D’ORO",
    bg: "#ecdece",
    fg: "#1e2f25",
    bar: "#3a5b48",
    mark: "/case-studies/doro/logo_2129_22240.webp",
    markSize: [152, 72],
    match: /\/work\/doro(?:$|[/?#])|work-doro\.html/,
  },
  "revenyu": {
    label: "ENTERING REVENYU",
    bg: "#f7fdfb",
    fg: "#00291f",
    bar: "#00cc99",
    mark: "/case-studies/revenyu/logo_2117_14278.webp",
    markSize: [224, 56],
    match: /\/work\/revenyu(?:$|[/?#])|work-revenyu\.html/,
  },
  "esproses": {
    label: "ENTERING ESPROSES",
    bg: "#ede2d6",
    fg: "#3c312a",
    bar: "#b68857",
    mark: "/case-studies/esproses/logo_2129_19296.webp",
    markSize: [220, 52],
    match: /\/work\/esproses(?:$|[/?#])|work-esproses\.html/,
  },
  "jet": {
    label: "ENTERING JET",
    bg: "#ffffff",
    fg: "#013d58",
    bar: "#fd7135",
    mark: "/case-studies/jet/logo_2129_23420.webp",
    markSize: [92, 80],
    match: /\/work\/jet(?:$|[/?#])|work-jet\.html/,
  },
  "kidzonet": {
    label: "ENTERING KIDZONET",
    bg: "#ffffff",
    fg: "#002049",
    bar: "#0c75ff",
    mark: "/case-studies/kidzonet/logo_2129_27383.webp",
    markSize: [220, 56],
    match: /\/work\/kidzonet(?:$|[/?#])|work-kidzonet\.html/,
  },
  "qaws": {
    label: "ENTERING QAWS",
    bg: "#f4f6f7",
    fg: "#12252a",
    bar: "#35707d",
    mark: "/case-studies/qaws/logo_2129_23689.webp",
    markSize: [125, 60],
    match: /\/work\/qaws(?:$|[/?#])|work-qaws\.html/,
  },
  /** Leaving any world: back to Yara's dark studio. */
  studio: {
    label: "BACK TO YARA’S STUDIO",
    bg: "#0a0a0a",
    fg: "#f5f5f0",
    bar: "#fff642",
    mark: "/brand/yara-wordmark-nav.svg",
    markSize: [100, 64],
    match: null,
  },
} as const;

/** The world a link leads into — null when it stays in Yara's studio. */
export function worldForUrl(url: URL): Exclude<WorldId, "studio"> | null {
  const path = url.pathname + url.search;
  if (worlds.subrate.match.test(path)) return "subrate";
  if (worlds.gov.match.test(path)) return "gov";
  if (worlds.sharedrobe.match.test(path)) return "sharedrobe";
  if (worlds.projecx.match.test(path)) return "projecx";
  if (worlds["miran-hills"].match.test(path)) return "miran-hills";
  if (worlds["mr-home"].match.test(path)) return "mr-home";
  if (worlds.layered.match.test(path)) return "layered";
  if (worlds["polo-avenue"].match.test(path)) return "polo-avenue";
  if (worlds.dinova.match.test(path)) return "dinova";
  if (worlds["amlakone"].match.test(path)) return "amlakone";
  if (worlds["hse-solar"].match.test(path)) return "hse-solar";
  if (worlds["nile-fresh"].match.test(path)) return "nile-fresh";
  if (worlds["petzania"].match.test(path)) return "petzania";
  if (worlds["doro"].match.test(path)) return "doro";
  if (worlds["revenyu"].match.test(path)) return "revenyu";
  if (worlds["esproses"].match.test(path)) return "esproses";
  if (worlds["jet"].match.test(path)) return "jet";
  if (worlds["kidzonet"].match.test(path)) return "kidzonet";
  if (worlds["qaws"].match.test(path)) return "qaws";
  return null;
}

export const WORLD_KEY = "yg-world-transition";

/**
 * Inline <head> script: if we're arriving under a curtain, paint its colour
 * before first paint (html[data-wt] in globals.css), so the new page never flashes.
 */
export const worldTransitionBootScript = `try{var w=sessionStorage.getItem(${JSON.stringify(WORLD_KEY)});if(w)document.documentElement.dataset.wt=w}catch(e){}`;
