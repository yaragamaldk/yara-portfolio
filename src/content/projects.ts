/**
 * Every project on the site — one source for the homepage grid and /work.
 * Add a project here and it appears on /work under its first category.
 *
 * TODO(confirm): real years. Figma shows "20XX" on /work; the four homepage
 * projects carry the "2026" shown in the homepage design.
 */

export const categories = [
  {
    id: "dashboards-saas",
    label: "Dashboards & SaaS",
    title: "DASHBOARDS & SAAS",
    blurb: "Products people work in all day — data-heavy, role-based, bilingual.",
  },
  {
    id: "websites",
    label: "Websites",
    title: "WEBSITES",
    blurb: "Brand and corporate sites that tell the story and bring in leads.",
  },
  {
    id: "e-commerce",
    label: "E-commerce",
    title: "E-COMMERCE",
    blurb: "Stores built to sell — product pages, carts, checkout and drops.",
  },
  {
    id: "apps",
    label: "Apps",
    title: "APPS",
    blurb: "Web apps people use on the go.",
  },
] as const;

export type Category = (typeof categories)[number];
export type CategoryLabel = Category["label"];

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  image: string;
  /** Yellow hover bar on the card. */
  cta: string;
  /** First entry decides the /work section; the rest only affect filters. */
  categories: readonly CategoryLabel[];
};

const p = (
  slug: string,
  title: string,
  subtitle: string,
  cta: string,
  categories: readonly CategoryLabel[],
  year = "20XX",
): Project => ({ slug, title, subtitle, year, image: `/projects/${slug}-device.png`, cta, categories });

/** Order inside each category = order on /work (Figma desktop). */
export const projects: readonly Project[] = [
  // Dashboards & SaaS
  p(
    "subrate",
    "Subrate",
    "SaaS dashboard · AI social intelligence",
    "ENTER SUBRATE'S WORLD",
    ["Dashboards & SaaS"],
    "2026",
  ),
  // NDA — always "the government platform", never the product name.
  p(
    "government-platform",
    "Government Platform",
    "Real estate regulation dashboard · NDA",
    "ENTER THE PLATFORM'S WORLD",
    ["Dashboards & SaaS"],
    "2026",
  ),
  // Revenyu: hidden until Yara publishes it (Nov 2026). To bring it back, uncomment and see src/app/work/revenyu/page.tsx.
  // p("revenyu", "Revenyu", "SaaS dashboard · Real estate CRM", "ENTER REVENYU'S WORLD", ["Dashboards & SaaS"]),
  p("sharedrobe", "Sharedrobe", "SaaS dashboard · Fashion", "ENTER SHAREDROBE'S WORLD", ["Dashboards & SaaS"]),

  // Websites
  p("projecx", "PROJECX", "Website · Digital studio", "ENTER PROJECX'S WORLD", ["Websites"]),
  p(
    "miran-hills",
    "Miran Hills",
    "Website · Real estate · Hacienda, Ras El Hekma",
    "ENTER MIRAN HILLS' WORLD",
    ["Websites"],
    "2026",
  ),
  p("amlakone", "AmlakOne", "Website · Real estate · UAE", "ENTER AMLAKONE'S WORLD", ["Websites"]),
  p("hse-solar", "HSE Solar", "Website · Solar energy", "ENTER HSE SOLAR'S WORLD", ["Websites"]),
  p("nile-fresh", "Nile Fresh", "Website · Food export · GCC", "ENTER NILE FRESH'S WORLD", ["Websites"]),
  p("kidzonet", "Kidzonet", "Website · Parental control", "ENTER KIDZONET'S WORLD", ["Websites"]),
  p("mr-home", "Mr. Home", "Website · Furniture & woodwork", "ENTER MR. HOME'S WORLD", ["Websites"]),
  p("petzania", "Petzania", "Website · Pet services", "ENTER PETZANIA'S WORLD", ["Websites"]),
  p("jet", "Jet", "Website · Grocery delivery", "ENTER JET'S WORLD", ["Websites"]),

  // E-commerce
  p("layered", "Layered", "E-commerce · Desserts", "ENTER LAYERED'S WORLD", ["E-commerce", "Websites"], "2026"),
  p("esproses", "Esproses", "E-commerce · Café & floral", "ENTER ESPROSES' WORLD", ["E-commerce"]),
  p("polo-avenue", "Polo Avenue", "E-commerce · Luxury fashion · Dubai", "ENTER POLO AVENUE'S WORLD", ["E-commerce"]),
  p("dinova", "DiNova", "E-commerce · Lab-grown diamonds", "ENTER DINOVA'S WORLD", ["E-commerce"]),
  p("doro", "D'oro", "E-commerce · Coffee brand", "ENTER D'ORO'S WORLD", ["E-commerce"]),

  // Apps
  p("qaws", "Qaws", "Web app · Local directory", "ENTER QAWS' WORLD", ["Apps"]),
];

export const projectBySlug = (slug: string) => {
  const found = projects.find((x) => x.slug === slug);
  if (!found) throw new Error(`Unknown project "${slug}"`);
  return found;
};

/** Projects shown in a category's section on /work (by primary category). */
export const projectsIn = (label: CategoryLabel) => projects.filter((x) => x.categories[0] === label);

/** Projects whose case study page is built (/work/<slug>). Add each one as it ships. */
export const caseStudySlugs: readonly string[] = ["subrate", "government-platform", "sharedrobe", "projecx", "miran-hills", "mr-home", "layered", "polo-avenue", "dinova", "amlakone", "hse-solar", "nile-fresh", "petzania", "doro", "esproses", "jet", "kidzonet", "qaws"];

/**
 * Where a project card links: its case study when built, otherwise its clip on
 * the /work timeline (/work#<slug> selects it).
 */
export const projectHref = (slug: string) => (caseStudySlugs.includes(slug) ? `/work/${slug}` : `/work#${slug}`);
