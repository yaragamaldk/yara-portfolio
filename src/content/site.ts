/**
 * Site-wide settings: links, contact details and navigation.
 * Anything marked TODO(confirm) is a placeholder waiting on a real value.
 */

export const site = {
  name: "Yara Gamal",
  title: "Yara Gamal — Product & UX/UI Designer",
  description:
    "Product & UX/UI designer crafting dashboards, design systems and e-commerce experiences for teams in Egypt, the Gulf and beyond.",
  email: "yaragamaldk@gmail.com",
  location: "Egypt",
  timezone: "Egypt (GMT+2/+3)",

  /** TODO(confirm): drop the PDF into /public/cv/ with this exact name. */
  cvUrl: "/cv/yara-gamal-cv.pdf",
  /** TODO(confirm): Calendly / Cal.com link for the 20-min call. */
  bookingUrl: "mailto:yaragamaldk@gmail.com?subject=Booking%20a%2020-min%20call",

  partner: {
    name: "Mohammad Alakel",
    shortName: "Alakel",
    url: "https://mohammad-alakel.com",
  },

  /** TODO(confirm): real profile URLs. */
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/yaragamal/" },
    { label: "Behance", href: "#" },
    { label: "Dribbble", href: "#" },
    { label: "Instagram", href: "#" },
  ],
} as const;

/**
 * Primary routes. Pages not built yet point at the matching homepage section —
 * swap to "/services", "/about", … as each page lands and every link follows.
 */
export const routes = {
  home: "/",
  work: "/work",
  services: "/services",
  about: "/about",
  contact: "/contact",
} as const;

/** Contact is reached through the "Let's talk" button (and the footer), not a nav link. */
export const mainNav = [
  { label: "WORK", href: routes.work },
  { label: "SERVICES", href: routes.services },
  { label: "ABOUT", href: routes.about },
] as const;

export const mailto = (subject?: string) =>
  `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
