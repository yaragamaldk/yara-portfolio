import type { CSSProperties, ReactNode } from "react";
import { SmartLink } from "@/components/ui/SmartLink";
import { routes } from "@/content/site";
import { caseStudyAsset } from "@/lib/case-study-asset";
import { Crumb, isCrumb } from "../Crumb";
import type { FlowNode as Node, FrameNode, ImgNode, Stroke, TextNode } from "./types";

/** Figma families → the web faces that stand in for them (see layout.tsx). */
const FAMILIES: Record<string, { css: string; upper?: boolean; fixedWeight?: number; maxWeight?: number }> = {
  Montserrat: { css: "var(--font-sans)" },
  "JetBrains Mono": { css: "var(--font-mono)" },
  Caveat: { css: "var(--font-note)" },
  Anton: { css: "var(--font-display)", fixedWeight: 400 },
  "Bebas Neue": { css: '"Bebas Neue", var(--font-display)', fixedWeight: 400 },
  Futura: { css: '"Jost", var(--font-sans)' },
  "Futura-Light": { css: '"Jost", var(--font-sans)' },
  Nebulica: { css: '"Space Grotesk", var(--font-sans)', maxWeight: 700 },
  Ninetea: { css: '"Outfit", var(--font-sans)' },
  Ezra: { css: '"Outfit", var(--font-sans)' },
  "Grupi Sans": { css: '"Lilita One", var(--font-sans)', upper: true, fixedWeight: 400 },
  "Black Han Sans": { css: '"Black Han Sans", var(--font-sans)', fixedWeight: 400 },
  Lato: { css: '"Lato", var(--font-sans)' },
  "Cormorant Garamond": { css: '"Cormorant Garamond", Georgia, serif' },
  // FatFrank (Jet) is a licensed face: Lilita One stands in.
  FatFrank: { css: '"Lilita One", var(--font-sans)', fixedWeight: 400 },
  "Plus Jakarta Sans": { css: '"Plus Jakarta Sans", var(--font-sans)' },
  Cairo: { css: '"Cairo", var(--font-sans)' },
  // DG Tebian (Qaws, Arabic headings) is a licensed face: Cairo Bold stands in.
  "DG Tebian": { css: '"Cairo", var(--font-sans)', fixedWeight: 700 },
};

const WEIGHTS: Record<string, number> = {
  Thin: 100,
  ExtraLight: 200,
  Light: 300,
  Regular: 400,
  Medium: 500,
  SemiBold: 600,
  Bold: 700,
  ExtraBold: 800,
  Black: 900,
};

function fontStyle(ff: string, fs: string): CSSProperties {
  const fam = FAMILIES[ff] ?? { css: "var(--font-sans)" };
  const base = fs.replace(" Italic", "").replace("Italic", "Regular");
  let weight = WEIGHTS[base] ?? 400;
  if (fam.fixedWeight) weight = fam.fixedWeight;
  if (fam.maxWeight) weight = Math.min(weight, fam.maxWeight);
  return {
    fontFamily: fam.css,
    fontWeight: weight,
    fontStyle: /Italic/.test(fs) ? "italic" : undefined,
    textTransform: fam.upper ? "uppercase" : undefined,
  };
}

/** Large sizes shrink on small screens; body sizes stay put. */
function fsz(px: number) {
  if (px <= 17) return `${px}px`;
  const min = px >= 40 ? Math.max(26, px * 0.6) : Math.max(15, px * 0.8);
  return `clamp(${min.toFixed(1)}px, ${(px / 14.4).toFixed(2)}vw, ${px}px)`;
}

/** Spacing ≥ 24px eases down on small screens. */
function sp(px: number) {
  if (px < 24) return `${px}px`;
  const min = Math.max(12, px * 0.4);
  return `clamp(${min.toFixed(0)}px, ${(px / 14.4).toFixed(2)}vw, ${px}px)`;
}

const justify = { CENTER: "center", MAX: "flex-end", SPACE_BETWEEN: "space-between" } as const;
const align = { CENTER: "center", MAX: "flex-end", BASELINE: "baseline" } as const;

function paint(bg?: string) {
  if (!bg) return undefined;
  if (bg.startsWith("GRAD:")) return `linear-gradient(180deg, ${bg.slice(5)})`;
  return bg;
}

export function border(st?: Stroke | null): CSSProperties {
  if (!st) return {};
  const [c, w, dash] = st;
  const style = dash ? "dashed" : "solid";
  if (typeof w === "number") return { border: `${w}px ${style} ${c}` };
  return { borderStyle: style, borderColor: c, borderWidth: w.map((x) => `${x}px`).join(" ") };
}

type Ctx = { slug: string; pd: "H" | "V" | "N"; pw: number; ph: number; wrap?: boolean; inLink?: boolean; outlined?: boolean };

/** How a child sits inside its parent's flex box (Figma "fill / fixed / hug"). */
function placement(n: { w: number; h: number; sz?: string[]; abs?: 1; x?: number; y?: number }, ctx: Ctx): CSSProperties {
  const [sx, sy] = (n.sz ?? ["X", "X"]) as string[];
  if (n.abs || ctx.pd === "N") {
    return {
      position: "absolute",
      left: `${((n.x ?? 0) / ctx.pw) * 100}%`,
      top: `${((n.y ?? 0) / ctx.ph) * 100}%`,
      // Hugging pieces (tags, stickers) keep their own width instead of squeezing into a percentage.
      width: n.sz?.[0] === "H" ? "max-content" : `${(n.w / ctx.pw) * 100}%`,
    };
  }
  const s: CSSProperties = {};
  if (ctx.pd === "H" && ctx.wrap) {
    // Wrapping rows (Figma "wrap"): keep each item at its own width so rows break where Figma breaks them.
    // Hug items (chips) take their content width; fixed ones start from Figma's width.
    s.flex = sx === "L" ? `1 1 ${n.w}px` : sx === "H" ? "0 0 auto" : `0 1 ${n.w}px`;
    s.minWidth = 0;
    s.maxWidth = "100%";
    if (sy === "L") s.alignSelf = "stretch";
    return s;
  }
  if (ctx.pd === "H") {
    if (sx === "L") s.flex = `${Math.max(1, n.w)} 1 0%`;
    else if (sx === "X") {
      if (n.w >= 160) s.flex = `${n.w} 1 0%`;
      else {
        s.flex = "none";
        s.width = n.w;
      }
    } else {
      // Hug: size to the content. Figma's measured width is too tight when the web font runs wider.
      s.flex = "none";
      s.width = "fit-content";
      s.maxWidth = "100%";
    }
    s.minWidth = 0;
    if (sy === "L") s.alignSelf = "stretch";
  } else {
    if (sx === "L") s.alignSelf = "stretch";
    else if (sx === "X") {
      if (n.w >= 160) {
        s.width = "100%";
        s.maxWidth = n.w;
      } else s.width = n.w;
    } else if ("kids" in n) {
      s.width = "fit-content";
      s.maxWidth = "100%";
    } else {
      s.width = n.w;
      s.maxWidth = "100%";
    }
    if (sy === "L") s.flex = "1 1 auto";
  }
  return s;
}

const GLYPHS: [RegExp, string][] = [
  [/diagonal/i, "↗"],
  [/down/i, "↓"],
  [/up/i, "↑"],
  [/left/i, "←"],
  [/right/i, "→"],
  [/check/i, "✓"],
];

/**
 * Reading text (intros, body, key points: 18–32px in Figma, a sentence or longer) is set a step
 * smaller than the Figma frame so long passages read calmly. Titles, numbers, labels and the
 * UI inside screen mock-ups keep their Figma size.
 */
function readingSize(n: TextNode) {
  if (n.h1 || n.h2 || n.sz < 18 || n.sz > 32 || n.t.length < 40) return n.sz;
  return n.sz <= 20 ? n.sz - 2 : Math.round(n.sz * 0.85);
}

function Text({ n, ctx }: { n: TextNode; ctx: Ctx }) {
  const Tag = n.h1 ? "h1" : n.h2 ? "h2" : "p";
  const size = readingSize(n);
  const style: CSSProperties = {
    ...fontStyle(n.ff, n.fs),
    fontSize: fsz(size),
    lineHeight: n.lh ? Math.max(n.lh / n.sz, n.sz >= 40 ? 0.95 : 1.15).toFixed(3) : 1.25,
    // Big lines split into even lines (no lone word on the last one); reading text avoids orphans.
    textWrap: n.sz >= 28 || n.h1 || n.h2 ? "balance" : "pretty",
    letterSpacing: n.ls ? `${n.ls}em` : undefined,
    color: n.c ?? undefined,
    textAlign: n.al === "CENTER" ? "center" : n.al === "RIGHT" ? "right" : n.al === "JUSTIFIED" ? "justify" : undefined,
    // Short one-line labels (tags, chips) never break mid-word when the web font runs a little wider than Figma's.
    // Small hug texts are one-line labels in Figma (chips, tags, buttons): keep them on one line here too.
    whiteSpace: ((n.hug && n.sz <= 16) || n.t.length <= 16) && !n.t.includes("\n") ? "nowrap" : "pre-line",
    margin: 0,
    overflowWrap: "anywhere",
  };
  if (n.tc === "UPPER") style.textTransform = "uppercase";
  else if (n.tc === "LOWER") style.textTransform = "lowercase";
  else if (n.tc === "TITLE") style.textTransform = "capitalize";
  if (n.abs || ctx.pd === "N") Object.assign(style, placement({ w: n.w, h: 0, abs: n.abs, x: n.x, y: n.y }, ctx));
  else if (n.hug) {
    style.flex = "none";
    style.maxWidth = "100%";
  } else {
    if (ctx.pd === "H") style.flex = ctx.wrap ? `0 1 ${n.w}px` : `${n.w} 1 0%`;
    style.minWidth = 0;
    style.width = ctx.pd === "H" ? undefined : "100%";
    if (n.w < ctx.pw - 24) style.maxWidth = n.w;
  }
  if (isCrumb(n.t)) return <Crumb text={n.t} style={style} />;
  return (
    <Tag style={style} data-rk={n.rk}>
      {n.segs
        ? n.segs.map(([t, c, fs], i) => (
            <span key={i} style={{ color: c ?? undefined, ...(fs !== n.fs ? { fontWeight: fontStyle(n.ff, fs).fontWeight, fontStyle: fontStyle(n.ff, fs).fontStyle } : {}) }}>
              {t}
            </span>
          ))
        : n.t}
    </Tag>
  );
}

function Img({ n, ctx }: { n: ImgNode; ctx: Ctx }) {
  const style: CSSProperties = {
    ...placement({ ...n, sz: n.sz ?? ["X", "X"] }, ctx),
    display: "block",
    height: "auto",
    borderRadius: n.r ? sp(n.r) : undefined,
    aspectRatio: `${n.w} / ${n.h}`,
    objectFit: "cover",
  };
  if (!style.width && ctx.pd !== "H") style.width = "100%";
  if (ctx.pd === "V" && n.w < 160) style.width = n.w;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={caseStudyAsset(`${ctx.slug}/${n.src}.webp`)} alt={n.src.startsWith("logo") ? `${ctx.slug.replace(/-/g, " ")} logo` : humanize(n.src)} width={n.w} height={n.h} loading="lazy" decoding="async" style={style} data-rk={n.rk} />
  );
}

function humanize(src: string) {
  return src.replace(/^[a-z]{2,3}_/, "").replace(/_/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
}

function firstColor(n: Node): string | undefined {
  if (n.k === "t") return n.c ?? undefined;
  if (n.k === "f") for (const k of n.kids) {
    const c = firstColor(k);
    if (c) return c;
  }
  return undefined;
}

function hasLink(n: Node): boolean {
  return n.k === "f" && (!!n.link || n.kids.some(hasLink));
}
function ownLink(n: FrameNode) {
  return n.link && !n.kids.some(hasLink) ? n.link : undefined;
}

/** Two or more boxed frames (fill or outline, rounded) side by side. */
function isCardRow(n: FrameNode) {
  const kids = n.kids.filter((k) => !("abs" in k && k.abs));
  return kids.length >= 2 && kids.every((k) => k.k === "f" && (!!k.bg || !!k.st) && !!k.r && k.h > 64);
}

function Frame({ n, ctx, as }: { n: FrameNode; ctx: Ctx; as?: "section" | "div" }) {
  const leaf = n.kids.length === 0;
  const pad = n.pad ?? [0, 0, 0, 0];
  const style: CSSProperties = {
    ...placement(n, ctx),
    background: paint(n.bg),
    borderRadius: n.r ? (n.r >= 999 ? 9999 : sp(n.r)) : undefined,
    ...(n.st ? border(n.st) : ctx.outlined && n.bg && !n.bg.startsWith("GRAD:") ? { border: `1px solid ${n.bg}` } : {}),
    padding: pad.some(Boolean) ? pad.map(sp).join(" ") : undefined,
    overflow: n.clip ? "hidden" : undefined,
    color: firstColor(n),
    scrollMarginTop: n.cid ? 140 : undefined,
  };
  let cls = "";
  if (n.d === "N" && !leaf) {
    style.position = style.position ?? "relative";
    // Free-positioned boards (floating tags, stickers): keep their pieces inside on small screens.
    style.overflow = "hidden";
    style.aspectRatio = `${n.w} / ${n.h}`;
    if (!style.width) style.width = "100%";
  } else if (!leaf) {
    style.display = "flex";
    // Figma "fixed height" boxes (swatches, chips, bars) keep at least that height.
    if (n.sz[1] === "X" && n.h <= 160) style.minHeight = n.h;
    style.flexDirection = n.d === "H" ? "row" : "column";
    if (n.gap) style.gap = sp(n.gap);
    // A label + icon with no gap in Figma (buttons, links) still gets breathing room.
    else if (n.kids.some((k) => k.k === "ico") && n.kids.some((k) => k.k === "t")) style.gap = 8;
    if (n.pa) style.justifyContent = justify[n.pa];
    style.alignItems = n.ca ? align[n.ca] : "flex-start";
    // A row of cards: every card in the row gets the same height.
    if (n.d === "H" && !n.ca && isCardRow(n)) style.alignItems = "stretch";
    if (n.wrap) style.flexWrap = "wrap";
    if (n.d === "H") {
      const kids = n.kids.filter((k) => !("abs" in k && k.abs));
      const small = kids.length >= 4 && kids.every((k) => k.k !== "t" && k.w <= 330);
      const hugs = kids.every((k) => k.k === "ico" || (k.k === "t" ? !!k.hug : k.k === "f" && k.sz[0] === "H"));
      if (n.w >= 560 && kids.length >= 2 && !n.wrap && !hugs) cls = small ? "fl-grid2" : "fl-stack";
      else style.flexWrap = "wrap";
    }
  } else {
    // A decoration: bars, dots, swatches, dividers.
    const [sx, sy] = n.sz;
    if (sy !== "L") style.height = n.h;
    if (ctx.pd === "H" && sx !== "L") style.width = n.w;
    if (ctx.pd !== "H" && sx === "X" && n.w < 160) style.width = n.w;
    style.flexShrink = 0;
  }
  // Absolutely placed children (floating tags) sit inside this box and never widen the page.
  if (n.kids.some((k) => "abs" in k && k.abs)) {
    style.position = style.position ?? "relative";
    style.overflow = "hidden";
  }
  const inner = {
    slug: ctx.slug,
    pd: n.d,
    pw: Math.max(1, n.w - pad[1] - pad[3]),
    ph: Math.max(1, n.h - pad[0] - pad[2]),
    wrap: !!n.wrap,
    inLink: ctx.inLink || !!ownLink(n),
    // Some siblings have a 1px outline: filled ones without it get one in their own colour, so edges line up.
    outlined: n.kids.some((k) => k.k === "f" && !!k.st) && n.kids.some((k) => k.k === "f" && !k.st && !!k.bg),
  };
  const children: ReactNode = n.kids.map((k, i) => <FlowNode key={i} n={k} ctx={inner} />);
  const data = { "data-rail-item": n.rail, "data-rk": n.rk };

  // A link inside a link is invalid HTML (and breaks hydration): a wrapper whose buttons carry their own
  // links stays a plain box, and nothing inside a link becomes another <a>.
  const link = ctx.inLink ? undefined : ownLink(n);
  if (link === "studio")
    return (
      <SmartLink href={routes.work} style={style} className={cls} {...data}>
        {children}
      </SmartLink>
    );
  if (link)
    return (
      <a
        href={link}
        style={style}
        className={`${cls} transition-opacity duration-300 hover:opacity-85`}
        {...(link.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...data}
      >
        {children}
      </a>
    );
  const Tag = as ?? "div";
  return (
    <Tag style={style} className={cls} id={n.cid} {...data}>
      {children}
    </Tag>
  );
}

export function FlowNode({ n, ctx }: { n: Node; ctx: Ctx }) {
  if (n.k === "t") return <Text n={n} ctx={ctx} />;
  if (n.k === "img") return <Img n={n} ctx={ctx} />;
  if (n.k === "ico") {
    const g = GLYPHS.find(([re]) => re.test(n.name))?.[1];
    if (!g) return null;
    return (
      <span aria-hidden style={{ fontSize: n.w * 0.85, lineHeight: 1, flex: "none" }} data-rk={n.rk}>
        {g}
      </span>
    );
  }
  return <Frame n={n} ctx={ctx} />;
}

/** A root frame (hero, chapter, exit) rendered at full container width. */
export function FlowRoot({ n, slug, as, strip = false }: { n: FrameNode; slug: string; as?: "section" | "div"; strip?: boolean }) {
  const root: FrameNode = { ...n, sz: ["L", "H"], ...(strip ? { bg: undefined } : {}) };
  return <Frame n={root} ctx={{ slug, pd: "V", pw: n.w, ph: n.h }} as={as} />;
}
