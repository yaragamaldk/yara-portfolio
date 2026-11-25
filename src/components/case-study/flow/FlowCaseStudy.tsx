import type { FlowCase } from "@/content/case-studies/flow";
import type { FlowNode, FrameNode } from "./types";
import { border, FlowRoot } from "./FlowNode";
import { FlowRail } from "./FlowRail";

function sp(px: number) {
  if (px < 24) return `${px}px`;
  return `clamp(${Math.max(12, px * 0.4).toFixed(0)}px, ${(px / 14.4).toFixed(2)}vw, ${px}px)`;
}

/** The rail's "you are here" look, taken from the entry Figma draws as active. */
function railCss(fc: FlowCase) {
  const meta = fc.data.railMeta;
  if (!meta) return "";
  const radius = railRadius(fc.data.rail);
  const sel = `[data-world="${fc.slug}"] .fl-rail [data-rail-item][data-active="true"]`;
  return meta.active
    .map((a) => {
      const target = a.k === -1 ? sel : `${sel} [data-rk="${a.k}"]`;
      const rules: string[] = [];
      if ("c" in a && a.c) rules.push(`color:${a.c}`);
      if (a.fs) rules.push(`font-weight:${{ Regular: 400, Medium: 500, SemiBold: 600, Bold: 700, Black: 900 }[a.fs.replace(/\s*Italic$/, "") || "Regular"] ?? 600}`);
      if ("bg" in a && a.bg) rules.push(`background:${a.bg}`);
      // A filled active entry hides its divider so the rounded fill reads cleanly.
      if (a.k === -1 && "bg" in a && a.bg && !("st" in a && a.st)) rules.push("border-color:transparent");
      if (a.k === -1 && radius) rules.push(`border-radius:${radius}px`);
      if ("st" in a && a.st) {
        const b = border(a.st);
        if (b.border) rules.push(`border:${b.border}`);
        else rules.push(`border-style:${b.borderStyle};border-color:${b.borderColor};border-width:${b.borderWidth}`);
      }
      // !important: the Figma colours are inline styles on each node, which would otherwise win.
      return rules.length ? `${target}{${rules.map((r) => `${r} !important`).join(";")}}` : "";
    })
    .join("\n") + `\n[data-world="${fc.slug}"] .fl-rail [data-rail-item]{cursor:pointer;transition:background-color .4s,color .4s}`;
}

/**
 * Figma rails often have one entry drawn in its "active" look (its own padding and radius). Give
 * every entry the same padding and radius, with no dividers between entries, so the list is even
 * and nothing shifts when an entry becomes active.
 */
function evenRail(rail: FrameNode): FrameNode {
  const items: FrameNode[] = [];
  const collect = (n: FlowNode) => {
    if (n.k !== "f") return;
    if (n.rail !== undefined) items.push(n);
    else n.kids.forEach(collect);
  };
  collect(rail);
  if (items.length < 2) return rail;
  const template = railTemplate(items);
  const pad = template.pad ?? [0, 0, 0, 0];
  // Entries drawn flush (no side padding) next to a padded active one: pad them all, and pull the
  // list's own side padding in by the same amount so the text stays where Figma put it.
  const mixed = items.some((i) => (i.pad?.[1] ?? 0) !== pad[1] || (i.pad?.[3] ?? 0) !== pad[3]);
  const fix = (n: FlowNode): FlowNode => {
    if (n.k !== "f") return n;
    // No dividers between entries: the active fill marks the current chapter.
    if (n.rail !== undefined) return { ...n, pad, r: undefined, st: undefined };
    const kids = n.kids.map(fix);
    const holdsItems = n.kids.some((k) => k.k === "f" && k.rail !== undefined);
    if (holdsItems && mixed && n.pad) {
      const p = n.pad;
      return { ...n, kids, pad: [p[0], Math.max(0, p[1] - pad[1]), p[2], Math.max(0, p[3] - pad[3])] };
    }
    return { ...n, kids };
  };
  return fix(rail) as FrameNode;
}

/** The entry Figma drew in its active look (it carries its own radius), else the first. */
function railTemplate(items: FrameNode[]) {
  return items.find((i) => i.r) ?? items[0];
}

function railRadius(rail: FrameNode) {
  const items: FrameNode[] = [];
  const collect = (n: FlowNode) => {
    if (n.k !== "f") return;
    if (n.rail !== undefined) items.push(n);
    else n.kids.forEach(collect);
  };
  collect(rail);
  return items.length ? railTemplate(items).r : undefined;
}

/** Hero → sticky rail + chapters, all drawn from the Figma frame. */
export function FlowCaseStudy({ fc }: { fc: FlowCase }) {
  const d = fc.data;
  const ids = d.chapters.map((c) => c.cid!);
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: railCss(fc) }} />
      <div className="mx-auto w-full max-w-[1440px]">
        <FlowRoot n={d.hero} slug={fc.slug} as="section" />
      </div>
      <div style={{ paddingBottom: sp(160) }}>
        <FlowRail ids={ids} labels={d.railMeta?.labels ?? []} chip={fc.chip} rail={<FlowRoot n={evenRail(d.rail)} slug={fc.slug} />}>
          <div
            className="flex flex-col"
            style={{ gap: sp(d.panel.gap), paddingLeft: sp(d.panel.pad[3]), paddingRight: sp(d.panel.pad[1]) }}
          >
            {d.chapters.map((c) => (
              <FlowRoot key={c.cid} n={c} slug={fc.slug} as="section" />
            ))}
          </div>
        </FlowRail>
      </div>
    </>
  );
}

/** The exit strip from Figma, full-bleed, its button back to All work. */
export function FlowExitBar({ fc }: { fc: FlowCase }) {
  return (
    <div style={{ background: fc.data.exit.bg }}>
      <div className="mx-auto w-full max-w-[1440px]">
        <FlowRoot n={fc.data.exit} slug={fc.slug} strip />
      </div>
    </div>
  );
}
