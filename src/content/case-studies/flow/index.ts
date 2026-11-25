import type { FlowPage } from "@/components/case-study/flow/types";
import amlakone from "./amlakone.json";
import doro from "./doro.json";
import revenyu from "./revenyu.json";
import esproses from "./esproses.json";
import jet from "./jet.json";
import kidzonet from "./kidzonet.json";
import qaws from "./qaws.json";
import hseSolar from "./hse-solar.json";
import nileFresh from "./nile-fresh.json";
import petzania from "./petzania.json";

/**
 * Case studies drawn straight from their Figma frames (see components/case-study/flow).
 * Each JSON is exported from Figma › Case Studies; re-export it when the frame changes.
 */
export type FlowCase = {
  slug: string;
  name: string;
  meta: { title: string; description: string };
  next: { label: string; slug: string; back: string };
  /** Mobile chapter chips: chip, chip text, active chip, active text, bar behind them. */
  chip: { bg: string; fg: string; on: string; onFg: string; bar: string };
  data: FlowPage;
};

const next = (slug: string) => ({ label: "NEXT CASE STUDY", slug, back: "BACK TO ALL WORK" });

export const flowCases: Record<string, FlowCase> = {
  amlakone: {
    slug: "amlakone",
    name: "AmlakOne",
    meta: {
      title: "AmlakOne — case study · Yara Gamal",
      description: "A UAE brokerage site rebuilt around three front doors — buy, rent and new projects — with one search and a lead at the end of every card.",
    },
    next: next("hse-solar"),
    chip: { bg: "#ffffff", fg: "#184172", on: "#2769b8", onFg: "#ffffff", bar: "rgba(247,247,247,0.95)" },
    data: amlakone as unknown as FlowPage,
  },
  "hse-solar": {
    slug: "hse-solar",
    name: "HSE Solar",
    meta: {
      title: "HSE Solar — case study · Yara Gamal",
      description: "A solar company’s first website, designed from a blank page around one idea: show the sun, not the panel.",
    },
    next: next("nile-fresh"),
    chip: { bg: "#0b1411", fg: "#eaebda", on: "#f47021", onFg: "#020907", bar: "rgba(2,9,7,0.95)" },
    data: hseSolar as unknown as FlowPage,
  },
  "nile-fresh": {
    slug: "nile-fresh",
    name: "Nile Fresh",
    meta: {
      title: "Nile Fresh — case study · Yara Gamal",
      description: "A B2B landing page that sells certified Brazilian meat to Gulf hotel kitchens — one scroll from trust to a quote.",
    },
    next: next("kidzonet"),
    chip: { bg: "#ffffff", fg: "#1c1c1b", on: "#00412f", onFg: "#caff08", bar: "rgba(253,251,251,0.95)" },
    data: nileFresh as unknown as FlowPage,
  },
  petzania: {
    slug: "petzania",
    name: "Petzania",
    meta: {
      title: "Petzania — case study · Yara Gamal",
      description: "Dubai pet care, redesigned so a pet parent can go from “is my dog allowed?” to a confirmed booking.",
    },
    next: next("jet"),
    chip: { bg: "#ffffff", fg: "#8d3500", on: "#f65d00", onFg: "#ffffff", bar: "rgba(253,250,247,0.95)" },
    data: petzania as unknown as FlowPage,
  },
  doro: {
    slug: "doro",
    name: "D’Oro",
    meta: {
      title: "D’Oro — case study · Yara Gamal",
      description: "An Italian-rooted coffee roaster’s online shop, where every blend is a character and the checkout stays quiet.",
    },
    next: next("qaws"),
    chip: { bg: "#f6efe7", fg: "#1e2f25", on: "#3a5b48", onFg: "#f6efe7", bar: "rgba(236,222,206,0.95)" },
    data: doro as unknown as FlowPage,
  },
  revenyu: {
    slug: "revenyu",
    name: "Revenyu",
    meta: {
      title: "Revenyu — case study · Yara Gamal",
      description: "A real-estate CRM for agents, call-centre staff and property managers: one “Add Task” that rebuilds itself six ways, a design system from zero, and the site that sells it.",
    },
    next: next("sharedrobe"),
    chip: { bg: "#ffffff", fg: "#00291f", on: "#00291f", onFg: "#eefcf8", bar: "rgba(247,253,251,0.95)" },
    data: revenyu as unknown as FlowPage,
  },
  esproses: {
    slug: "esproses",
    name: "Esproses",
    meta: {
      title: "Esproses — case study · Yara Gamal",
      description: "A café and a flower boutique under one roof in Al Ain: two shelves, one cart, and a checkout that slides in over the shop.",
    },
    next: next("polo-avenue"),
    chip: { bg: "#fbf8f4", fg: "#3c312a", on: "#3c312a", onFg: "#f3ece4", bar: "rgba(237,226,214,0.95)" },
    data: esproses as unknown as FlowPage,
  },
  jet: {
    slug: "jet",
    name: "Jet",
    meta: {
      title: "Jet — case study · Yara Gamal",
      description: "A grocery app’s website redesigned around one job, the download: it opens with a tap, like the app does.",
    },
    next: next("layered"),
    chip: { bg: "#f0faff", fg: "#013d58", on: "#fd7135", onFg: "#ffffff", bar: "rgba(255,255,255,0.95)" },
    data: jet as unknown as FlowPage,
  },
  kidzonet: {
    slug: "kidzonet",
    name: "Kidzonet",
    meta: {
      title: "Kidzonet — case study · Yara Gamal",
      description: "A landing page for network-level child protection in Egypt, in English, Arabic and mobile: switch it on in three steps, no app needed.",
    },
    next: next("mr-home"),
    chip: { bg: "#f3f5f8", fg: "#002049", on: "#0c75ff", onFg: "#ffffff", bar: "rgba(255,255,255,0.95)" },
    data: kidzonet as unknown as FlowPage,
  },
  qaws: {
    slug: "qaws",
    name: "Qaws",
    meta: {
      title: "Qaws — case study · Yara Gamal",
      description: "A neighbourhood app for Mashroo Dummar: every shop and service across 27 districts, plus official alerts, designed for four roles in English and Arabic.",
    },
    next: next("subrate"),
    chip: { bg: "#ffffff", fg: "#12252a", on: "#35707d", onFg: "#ffffff", bar: "rgba(244,246,247,0.95)" },
    data: qaws as unknown as FlowPage,
  },
};
