/**
 * /work page copy. Project data lives in ./projects.ts.
 * Source of truth: Figma › Website v2 › "02 — Work" (desktop 2006:12046, mobile 2006:12313).
 */

import { categories, type Category } from "./projects";

export const workPage = {
  meta: {
    title: "Work — Yara Gamal",
    description:
      "UX/UI case studies in dashboards, SaaS, e-commerce, real estate and government — from first flows to launch, for teams in Egypt, the Gulf and beyond.",
  },

  eyebrow: "WORK — PORTFOLIO",
  title: "SELECTED WORK",
  intro:
    "UX/UI case studies in dashboards, SaaS, e-commerce, real estate and government — from first flows to launch, for teams in Egypt, the Gulf and beyond.",
  facts: [
    { value: "8", label: "SECTORS" },
    { value: "3", label: "MARKETS" },
    { value: "EN/AR", label: "RTL-READY" },
  ],
  note: ["click one —", "you're entering", "its world."],

  filters: ["All work", ...categories.map((c) => c.label)] as const,

  /**
   * "The Edit Suite" — projects laid out as clips on an editing timeline.
   * One track per category, in `categories` order; `code` is the small editor
   * tag shown beside each track name on desktop.
   */
  suite: {
    file: "YARA_WORK_FINAL_v3.prproj",
    program: "PROGRAM",
    timeline: "TIMELINE · SEQUENCE 01",
    hint: "PICK A CLIP — OR PRESS PLAY ALL",
    play: "PLAY ALL",
    pause: "PAUSE",
    playLabel: "Play all projects as a showreel",
    pauseLabel: "Pause the showreel",
    /** Showreel: how long each project stays on the monitor. */
    clipMs: 3500,
    note: "every clip is a case study — scrub away.",
    clipInfo: "CLIP INFO",
    labels: { track: "TRACK", category: "CATEGORY", clip: "CLIP" },
    prev: "PREV",
    next: "NEXT",
    open: "OPEN CASE STUDY",
    tracks: {
      "dashboards-saas": { code: "V1", tab: "Dashboards", noun: "dashboards" },
      websites: { code: "V2", tab: "Websites", noun: "websites" },
      "e-commerce": { code: "V3", tab: "E-commerce", noun: "stores" },
      apps: { code: "A1", tab: "Apps", noun: "apps" },
    } satisfies Record<Category["id"], { code: string; tab: string; noun: string }>,
    /** Mobile, "All" tab: clips shown per track before "+ N more". */
    mobileFirst: 3,
    more: (n: number, noun: string) => `+ ${n} MORE ${(n === 1 ? noun.replace(/s$/, "") : noun).toUpperCase()}`,
    less: "SHOW LESS",
  },
} as const;

export type WorkPageFilter = (typeof workPage.filters)[number];
