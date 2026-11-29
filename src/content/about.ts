/**
 * /about page copy.
 * Source of truth: Figma › Website v2 › "04 — About" (desktop 2006:13467, mobile 2006:13635).
 * Anything marked TODO(confirm) is a placeholder waiting on a real value.
 */

import { icons } from "@/lib/assets";
import { site } from "./site";

const linkedIn = site.socials.find((s) => s.label === "LinkedIn")?.href ?? "#";

export const aboutPage = {
  meta: {
    title: "About — Yara Gamal",
    description:
      "Product & UX/UI designer in Egypt. Dashboards, design systems, e-commerce and websites for teams in Egypt, the Gulf and beyond.",
  },

  header: {
    eyebrow: "ABOUT YARA GAMAL",
    title: "HI, I'M YARA.",
    note: "a product & UX/UI designer in Egypt.",
    intro:
      "I design dashboards, design systems, e-commerce and websites for teams in Egypt, the Gulf and beyond. Before UX, I led a video-editing team serving clients across different markets and cultures — where I learned to tell stories, move fast and adapt to anyone's way of working.",
    actions: [
      { label: "DOWNLOAD CV", href: site.cvUrl, icon: icons.cloudDownload20Dark, variant: "primary", download: true },
      { label: "LINKEDIN", href: linkedIn, icon: icons.link20Accent, variant: "outline" },
    ],
    portrait: {
      left: { label: "WIREFRAME", caption: "the thinking" },
      right: { label: "SHIPPED", caption: "the thing" },
      note: "I live somewhere around the line.",
      sliderLabel: "Wireframe versus shipped design — drag to compare",
    },
    facts: [
      { label: "BASED IN", value: site.location },
      { label: "CLIENTS", value: "Egypt · GCC · international" },
      { label: "LANGUAGES", value: "Arabic · English" },
    ],
  },

  story: {
    eyebrow: "MY STORY — (01)",
    title: "THE STORY SO FAR",
    note: "— in four chapters",
    chapters: [
      {
        id: "ch01",
        meta: "CH.01 · 2021 — AUG 2024",
        title: "THE EDIT SUITE",
        body: "I started as a video editor and grew into leading the editing team, delivering for clients from different markets and cultures. I learned pacing, narrative and shipping on deadline — and to adapt fast to every client's way of working.",
        punchline: "Now pacing is spacing.",
        tags: ["Storytelling", "Team leadership", "Cross-cultural clients"],
      },
      {
        id: "ch02",
        meta: "CH.02 · 2023 — NOW",
        title: "THE SWITCH",
        body: "I moved into UX/UI to design stories people don't just watch — they use. Flows and wireframes first; pixels last.",
        tags: ["UX audits", "User flows", "UI design"],
      },
      {
        id: "ch03",
        meta: "CH.03 · 2023 — NOW",
        title: "THE SYSTEMS",
        body: "Today I design dashboards and design systems across sectors — CRM, AI social intelligence (Subrate), real estate and government platforms — plus e-commerce for brands from gold to coffee.",
        tags: ["Dashboards", "Design systems", "Arabic / RTL", "E-commerce"],
      },
      {
        id: "ch04",
        meta: "CH.04 · OCT 2026 — NOW",
        title: "PRODUCT MANAGEMENT",
        body: "I've started studying product management to frame problems, prioritise and measure outcomes — so my designs answer business questions as well as user ones.",
        tags: ["Discovery", "Prioritisation", "Metrics"],
        /** Still being written: the rail dot is a dashed outline in Figma. */
        current: true,
      },
    ],
  },

  experience: {
    eyebrow: "EXPERIENCE — (02)",
    title: "WHERE I'VE WORKED",
    cta: { label: "DOWNLOAD FULL CV", href: site.cvUrl, icon: icons.cloudDownload20Dark },
    note: ["the CV,", "but make it scroll."],
    roles: [
      {
        org: "PROJECX",
        role: "Product & UX/UI Designer",
        summary: "Dashboards, design systems and government & real-estate platforms for clients in the UAE and Egypt.",
        dates: "20XX — PRESENT", // TODO(confirm): start year
      },
      {
        org: "FREELANCE",
        role: "UX/UI & Web Designer",
        summary: "E-commerce stores and websites for businesses across Egypt, the Gulf and beyond.",
        dates: "20XX — PRESENT", // TODO(confirm): start year
      },
      {
        org: "VIDEO PRODUCTION",
        role: "Video Editor → Team Lead",
        summary:
          "Led an editing team delivering content for international clients from different markets and cultures.",
        dates: "2021 — AUG 2024",
      },
    ],
  },

  skills: {
    eyebrow: "SKILLS & TOOLS — (03)",
    title: "WHAT I BRING",
    note: ["Figma is basically", "my second home."],
    groups: [
      {
        label: "DESIGN",
        items: [
          "UX audits",
          "Information architecture",
          "User flows",
          "UI design",
          "Prototyping",
          "Design systems",
          "Design tokens",
          "Arabic / RTL",
        ],
      },
      {
        label: "TOOLS",
        items: [
          "Figma",
          "Adobe Photoshop",
          "Adobe Illustrator",
          "Adobe Premiere Pro",
          "Higgsfield",
          "Canva",
          "Claude",
          "Microsoft Clarity",
        ],
      },
      {
        label: "COLLABORATION",
        items: ["Stakeholder workshops", "Dev-ready handoff", "Design QA", "Remote & async", "Arabic & English"],
      },
    ],
  },

  markets: {
    eyebrow: "HOW I WORK ACROSS MARKETS — (04)",
    titleLines: ["BASED IN EGYPT.", "WORKING WORLDWIDE."],
    /** Short labels; the strip and the mirror card below do the explaining. */
    points: [
      { title: "ADAPT FAST", body: "Different markets taught me to read a brief — and a culture — quickly." },
      { title: "OVERLAP", body: "Shared hours, weekly check-ins and async-friendly files." },
      { title: "BILINGUAL", body: "Arabic and English, RTL designed first-class — flip the card." },
    ],
    /** Working days drawn on a Cairo-time axis (hours, 24h). */
    strip: {
      axis: { from: 6, to: 24 },
      rows: [
        { label: "EGYPT · ME", from: 9, to: 18, local: "9–6 Cairo", me: true },
        { label: "GULF", from: 8, to: 17, local: "9–6 Riyadh", me: false },
        { label: "EUROPE", from: 10, to: 19, local: "9–6 CET", me: false },
      ],
      overlap: { from: 10, to: 17, label: "7 SHARED HOURS, EVERY WORKDAY" },
    },
    /** The same "book a call" screen in both languages — the card flips between them. */
    mirror: {
      en: {
        tag: "EN · LTR",
        title: "Book a 20-min call",
        sub: "Pick a time that works for you",
        days: ["Sun 29", "Mon 30", "Tue 1"],
        slots: ["10:00 AM", "1:30 PM", "4:00 PM"],
        step: "Step 1 of 2",
        cta: "Confirm",
      },
      ar: {
        tag: "AR · RTL",
        title: "احجز مكالمة ٢٠ دقيقة",
        sub: "اختر الوقت المناسب لك",
        days: ["الأحد ٢٩", "الإثنين ٣٠", "الثلاثاء ١"],
        slots: ["١٠:٠٠ ص", "١:٣٠ م", "٤:٠٠ م"],
        step: "الخطوة ١ من ٢",
        cta: "تأكيد",
      },
    },
  },

  offScreen: {
    eyebrow: "OFF-SCREEN — (05)",
    title: "WHEN I'M NOT IN FIGMA",
    items: [
      {
        title: "My Persian cats",
        body: "Chilling with my furry co-designers — they supervise every file I open.",
      },
      {
        title: "In the kitchen",
        body: "Baking and testing recipes. Patience and precision pay off there too — just like design.",
      },
      {
        title: "Working out",
        body: "Moving keeps my head clear. The best ideas tend to show up mid-workout.",
      },
      {
        title: "Podcasts & reading",
        body: "Always learning — podcasts and books on business, UX, management and more.",
      },
      {
        title: "Coffee & a view",
        body: "My favourite reset: a good coffee and somewhere to look far away.",
      },
      {
        title: "Series nights",
        body: "Watching series — and quietly judging the editing.",
      },
    ],
  },
} as const;
