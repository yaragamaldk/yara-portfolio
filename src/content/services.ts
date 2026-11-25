/**
 * /services page copy.
 * Source of truth: Figma › Website v2 › "05 — Services" (desktop 2006:14073, mobile 2006:14359).
 * Anything marked TODO(confirm) is a placeholder waiting on a real value.
 */

import { icons } from "@/lib/assets";
import { projectHref } from "./projects";
import { routes, site } from "./site";

export const servicesPage = {
  meta: {
    title: "Services — Yara Gamal",
    description:
      "UX/UI design services: product design, dashboards & design systems, websites & e-commerce — for teams in Egypt, the Gulf and worldwide.",
  },

  header: {
    eyebrow: "SERVICES",
    title: "UX/UI DESIGN SERVICES",
    intro:
      "Dashboards, design systems, websites and e-commerce — for teams in Egypt, the Gulf and worldwide. From first workshop to launch, with my development partner on hand to build.",
  },

  labels: { deliverables: "WHAT YOU GET", sectors: "SECTORS", seenIn: "SEEN IN", bestFor: "BEST FOR" },

  services: [
    {
      id: "product-design",
      jump: "01 Product & UX/UI",
      title: "PRODUCT & UX/UI DESIGN",
      summary:
        "Product design for web and mobile — so users understand your product on first try and keep coming back.",
      bestFor: "Startups and product teams launching, fixing or scaling a product.",
      deliverables: [
        "UX audit & heuristic review",
        "Competitor & market analysis",
        "User flows & information architecture",
        "Wireframes",
        "High-fidelity UI",
        "Clickable prototypes",
      ],
      sectors: ["SaaS", "AI", "Consumer apps"],
      seenIn: [
        { label: "Subrate", href: projectHref("subrate") },
        { label: "Petzania", href: projectHref("petzania") },
        { label: "Mr. Home", href: projectHref("mr-home") },
        { label: "Qaws", href: projectHref("qaws") },
      ],
    },
    {
      id: "dashboards-design-systems",
      jump: "02 Dashboards & systems",
      title: "DASHBOARDS & DESIGN SYSTEMS",
      summary:
        "Data-heavy interfaces made readable, and component libraries that let your team ship consistently — in English and Arabic.",
      bestFor: "SaaS, CRM, government and enterprise platforms.",
      deliverables: [
        "Dashboard & data-viz design",
        "Component library in Figma",
        "Design tokens & theming",
        "States & edge cases",
        "Arabic / RTL support",
        "Documentation & handoff",
      ],
      sectors: ["CRM", "Government", "Real estate", "AI"],
      seenIn: [
        { label: "Subrate", href: projectHref("subrate") },
        // NDA — never name the product.
        { label: "Gov platform (NDA)", href: projectHref("government-platform") },
        { label: "Sharedrobe", href: projectHref("sharedrobe") },
      ],
    },
    {
      id: "websites-e-commerce",
      jump: "03 Websites & e-commerce",
      /** "\n" breaks the title on desktop only, as in Figma. */
      title: "WEBSITES &\nE-COMMERCE",
      summary: `Marketing sites and online stores designed to convert — then built and launched with developer ${site.partner.shortName}.`,
      bestFor: "Brands, companies, retailers and real-estate developers.",
      deliverables: [
        "Sitemap & content structure",
        "Landing & product pages",
        "Cart & checkout UX",
        "Responsive design",
        "CMS-ready layouts",
        "Development & launch (with partner)",
      ],
      sectors: ["Luxury", "Retail", "F&B", "Real estate"],
      seenIn: [
        { label: "Layered", href: projectHref("layered") },
        // TODO(confirm): New Egypt Gold isn't on /work yet — points to the work index.
        { label: "New Egypt Gold", href: routes.work },
        { label: "Esproses", href: projectHref("esproses") },
        { label: "Miran Hills", href: projectHref("miran-hills") },
        { label: "PROJECX", href: projectHref("projecx") },
      ],
    },
  ],

  engagement: {
    eyebrow: "WAYS TO WORK TOGETHER — (05)",
    title: "PICK WHAT FITS",
    cards: [
      {
        eyebrow: "MOST POPULAR",
        title: "PROJECT",
        body: "A defined scope, timeline and outcome — ideal for a new product, website or redesign.",
        cta: "START A PROJECT",
        href: routes.contact,
        tone: "accent",
      },
      {
        eyebrow: "MONTHLY",
        title: "DESIGN PARTNER",
        body: "A monthly retainer for ongoing product design, design-system work and iterations.",
        cta: "BECOME A PARTNER",
        href: routes.contact,
        tone: "dark",
      },
    ],
    addOn: {
      label: "+ ADD-ON",
      body: "Need it built? Add development with my partner to any project — from Figma to live.",
    },
    notSure: {
      title: "NOT SURE WHAT YOU NEED?",
      body: "Book a free 20-minute call — we'll figure out the right scope together.",
      cta: { label: "BOOK A CALL", href: site.bookingUrl, icon: icons.phoneCall20Dark },
    },
  },
} as const;
