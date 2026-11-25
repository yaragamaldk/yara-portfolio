/**
 * /contact page copy — two modes, switched by the "I have a project / I'm hiring"
 * toggle and shareable as /contact?for=hiring.
 * Source of truth: Figma › Website v2 › "06 — Contact" (desktop 2006:14647, mobile 2006:14785)
 * and "06b — Contact ?for=hiring" (desktop 2018:11666, mobile 2018:11911).
 * Anything marked TODO(confirm) is a placeholder waiting on a real value.
 */

import { icons } from "@/lib/assets";
import { routes, site } from "./site";

export type ContactMode = "project" | "hiring";

const linkedIn = site.socials.find((s) => s.label === "LinkedIn")?.href ?? "#";

export type ContactField = {
  name: string;
  label: string;
  placeholder: string;
  required?: boolean;
  type?: "text" | "email" | "url";
};
type SelectField = { name: string; label: string; placeholder: string; options: readonly string[] };
type Chips = { name: string; label: string; options: readonly string[]; multiple: boolean };

type ModeCopy = {
  title: string;
  intro: string;
  note: readonly string[];
  booking: { label: string; value: string; icon: string };
  form: {
    /** Rows of 1 or 2 fields, in Figma order. */
    fieldRows: readonly (readonly ContactField[])[];
    chips: Chips;
    selects: readonly [SelectField, SelectField];
    message: { name: string; label: string; placeholder: string };
    submit: { label: string; icon: string };
    subject: string;
  };
  strip: { title: string; body: string };
};

export const contactPage = {
  meta: {
    title: "Contact — Yara Gamal",
    description:
      "Tell me what you're building — a product, a dashboard, a store or a website. Or share a role: I'm open to full-time and contract work.",
  },
  eyebrow: "CONTACT",

  toggle: { project: "I HAVE A PROJECT", hiring: "I'M HIRING" },

  methods: {
    email: { label: "EMAIL", value: site.email, action: "Copy", copied: "Copied" },
    bookingAction: { label: "Book", href: site.bookingUrl },
    // TODO(confirm): real LinkedIn URL lives in site.socials.
    linkedIn: { label: "LINKEDIN", value: "linkedin.com/in/yaragamal", action: "Open", href: linkedIn },
    location: { label: "LOCATION", value: `${site.location} · GMT+2/+3 · Remote worldwide` },
    availability: "Open to projects & full-time roles",
  },

  privacy: "Your details are only used to reply to you. No newsletters, ever.",
  /** Shown after submit — the form opens the visitor's email app with everything filled in. */
  sent: "Your email app should open with the message ready — just hit send. Nothing opened?",
  sentFallback: "Email me directly",

  stripActions: [
    {
      label: "DOWNLOAD CV",
      href: site.cvUrl,
      icon: icons.cloudDownload20Accent,
      variant: "on-accent-solid",
      download: true,
    },
    {
      label: "VIEW EXPERIENCE",
      href: `${routes.about}#experience`,
      icon: icons.arrowSmallRight20Dark,
      variant: "on-accent-outline",
    },
  ],

  modes: {
    project: {
      title: "LET'S TALK ABOUT\nYOUR PROJECT.",
      intro:
        "Tell me what you're building — a product, a dashboard, a store or a website. I'll reply within two business days with next steps.",
      note: ["I reply faster than", "my cat comes when called."],
      booking: { label: "BOOK A CALL", value: "Free 20-minute intro call", icon: icons.calendar20Accent },
      form: {
        fieldRows: [
          [
            { name: "name", label: "NAME", placeholder: "Your name", required: true },
            { name: "email", label: "EMAIL", placeholder: "you@company.com", required: true, type: "email" },
          ],
          [{ name: "company", label: "COMPANY", placeholder: "Company or brand" }],
        ],
        chips: {
          name: "needs",
          label: "WHAT DO YOU NEED?",
          options: ["Dashboard / SaaS", "Website", "E-commerce", "Design system", "Not sure yet"],
          multiple: true,
        },
        selects: [
          // TODO(confirm): budget ranges.
          {
            name: "budget",
            label: "BUDGET",
            placeholder: "Select a range",
            options: ["Under $2,000", "$2,000 – $5,000", "$5,000 – $10,000", "$10,000+", "Not sure yet"],
          },
          {
            name: "timeline",
            label: "TIMELINE",
            placeholder: "When do you want to start?",
            options: ["As soon as possible", "Within a month", "In 1–3 months", "Just exploring"],
          },
        ],
        message: {
          name: "message",
          label: "MESSAGE",
          placeholder: "A few lines about your project, goals and audience…",
        },
        submit: { label: "SEND MESSAGE", icon: icons.commentHeart20Dark },
        subject: "New project enquiry",
      },
      strip: { title: "HIRING A PRODUCT DESIGNER?", body: "Open to full-time and contract roles." },
    },
    hiring: {
      title: "LET'S TALK ABOUT\nTHE ROLE.",
      intro:
        "Hiring a product designer? Share the role and I'll come back within 1–2 working days with my CV, the most relevant case studies and my availability.",
      note: ["recruiters, hi.", "I read every message."],
      booking: { label: "BOOK AN INTERVIEW", value: "20-minute screening call", icon: icons.briefcase20Accent },
      form: {
        fieldRows: [
          [
            { name: "name", label: "NAME", placeholder: "Your name", required: true },
            { name: "email", label: "WORK EMAIL", placeholder: "you@company.com", required: true, type: "email" },
          ],
          [{ name: "company", label: "COMPANY", placeholder: "Company name", required: true }],
          [
            { name: "role", label: "ROLE TITLE", placeholder: "e.g. Senior Product Designer", required: true },
            { name: "jobLink", label: "JOB POST LINK", placeholder: "Paste a link (optional)", type: "url" },
          ],
        ],
        chips: {
          name: "roleType",
          label: "ROLE TYPE",
          options: ["Full-time", "Contract", "Part-time", "Freelance-to-hire"],
          multiple: false,
        },
        selects: [
          {
            name: "workSetup",
            label: "WORK SETUP",
            placeholder: "Remote, hybrid or on-site",
            options: ["Remote", "Hybrid", "On-site"],
          },
          {
            name: "startDate",
            label: "IDEAL START DATE",
            placeholder: "When should they start?",
            options: ["Immediately", "Within a month", "In 1–3 months", "Flexible"],
          },
        ],
        message: {
          name: "about",
          label: "ABOUT THE ROLE",
          placeholder: "The team, the product, and what success looks like in the first 90 days…",
        },
        submit: { label: "SEND ROLE DETAILS", icon: icons.paperPlane20Dark },
        subject: "Role for Yara",
      },
      strip: { title: "PREFER TO SKIM FIRST?", body: "CV, experience and case studies — all in one place." },
    },
  } satisfies Record<ContactMode, ModeCopy>,
} as const;
