/**
 * "Flow" pages: case studies rendered straight from their Figma auto-layout.
 * The data (src/content/case-studies/flow/<slug>.json) is exported from Figma: every
 * frame keeps its direction, gap, padding, radius, fill and sizing; every text keeps
 * its font, size, colour and line height. The renderer turns that into flex boxes.
 */

/** Sizing on one axis: L = fill container, X = fixed, H = hug contents. */
export type Sizing = "L" | "X" | "H";

export type TextNode = {
  k: "t";
  t: string;
  ff: string;
  fs: string;
  sz: number;
  c: string | null;
  w: number;
  al?: "CENTER" | "RIGHT" | "JUSTIFIED";
  lh?: number;
  ls?: number;
  tc?: "UPPER" | "LOWER" | "TITLE";
  hug?: 1;
  segs?: [string, string | null, string][];
  rk?: number;
  h1?: 1;
  h2?: 1;
  x?: number;
  y?: number;
  abs?: 1;
};

export type ImgNode = { k: "img"; src: string; w: number; h: number; r?: number; sz?: Sizing[]; rk?: number; x?: number; y?: number; abs?: 1 };

export type IconNode = { k: "ico"; w: number; name: string; rk?: number; x?: number; y?: number; abs?: 1 };

export type FrameNode = {
  k: "f";
  name: string;
  d: "H" | "V" | "N";
  w: number;
  h: number;
  sz: Sizing[];
  gap?: number;
  pad?: [number, number, number, number];
  r?: number;
  bg?: string;
  st?: Stroke;
  pa?: "CENTER" | "MAX" | "SPACE_BETWEEN";
  ca?: "CENTER" | "MAX" | "BASELINE";
  wrap?: 1;
  clip?: 1;
  kids: FlowNode[];
  link?: string;
  rail?: number;
  rk?: number;
  x?: number;
  y?: number;
  abs?: 1;
  cid?: string;
};

/** Colour, weight (one, or top/right/bottom/left), dashed. */
export type Stroke = [string, number | [number, number, number, number], number];

export type FlowNode = TextNode | ImgNode | IconNode | FrameNode;

export type FlowPage = {
  bg: string;
  panel: { gap: number; pad: [number, number, number, number]; bg: string | null };
  hero: FrameNode;
  rail: FrameNode;
  railMeta: {
    active: { k: number; bg?: string | null; st?: Stroke | null; c?: string | null; fs?: string }[];
    labels: [string, string][];
  } | null;
  chapters: FrameNode[];
  exit: FrameNode;
};
