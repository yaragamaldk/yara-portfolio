import Image from "next/image";
import { imageSizes } from "@/content/case-studies/image-sizes";
import { cn } from "@/lib/cn";

/**
 * Case-study building blocks (Figma "Mission control shell" chapters).
 * Colours come from the cs-* world tokens in globals.css.
 */

export type Tone =
  | "green"
  | "lime"
  | "ink"
  | "purple"
  | "red"
  | "grey"
  | "amber"
  | "dark"
  | "white"
  | "soft"
  | "accent"
  | "pink"
  | "limeInk";

const tones: Record<Tone, string> = {
  green: "bg-cs-green-soft text-cs-green",
  lime: "bg-cs-accent-soft text-cs-accent-ink",
  ink: "bg-cs-ink text-cs-accent",
  purple: "bg-cs-purple-soft text-cs-purple",
  red: "bg-cs-red-soft text-cs-red",
  grey: "bg-cs-grey-3 text-cs-ink",
  amber: "bg-cs-tint text-cs-amber",
  dark: "bg-cs-dark text-white",
  white: "bg-cs-card text-cs-ink",
  soft: "bg-cs-panel text-cs-ink",
  accent: "bg-cs-accent text-cs-ink",
  pink: "bg-cs-pink-soft text-cs-pink",
  /** Lime-soft background with ink text (“✓ Accepted”, captions over shots). */
  limeInk: "bg-cs-accent-soft text-cs-ink",
};

/** Figma "Pill" — round (r48) for status, square-ish (r8) for tags and counts. */
export function Pill({
  tone = "lime",
  square = false,
  mono = false,
  className,
  children,
}: {
  tone?: Tone;
  square?: boolean;
  mono?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex w-fit shrink-0 items-center gap-1 whitespace-nowrap",
        square ? "rounded-[8px] px-2 py-1" : "rounded-pill px-3 py-1",
        mono ? "type-mono" : "type-ui-strong-xs",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** One chapter: breadcrumb · numbered title (+ pill) · intro, then its blocks. */
export function Chapter({
  id,
  crumb,
  title,
  pill,
  intro,
  children,
}: {
  id: string;
  crumb: string;
  title: string;
  pill?: { text: string; tone: string };
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-40 flex-col gap-6 lg:scroll-mt-36">
      <header className="flex flex-col gap-2">
        <p className="type-ui-xs text-cs-muted">Case study › {crumb}</p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h2 id={`${id}-title`} className="type-cs-h1 whitespace-pre-wrap text-cs-ink">
            {title}
          </h2>
          {pill && <Pill tone={pill.tone as Tone}>{pill.text}</Pill>}
        </div>
        {intro && <p className="type-body text-cs-body lg:max-w-[976px]">{intro}</p>}
      </header>
      {children}
    </section>
  );
}

export function Card({
  dark = false,
  className,
  children,
}: {
  dark?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn("flex flex-col rounded-2xl", dark ? "bg-cs-ink text-white" : "bg-cs-card text-cs-ink", className)}
    >
      {children}
    </div>
  );
}

/** Figma "AI-insight note" — Yara's purple aside. */
export function Note({ children }: { children: React.ReactNode }) {
  return (
    <aside className="flex flex-col gap-2 rounded-lg bg-cs-purple-soft p-5">
      <p className="type-ui-strong-s text-cs-purple">✦ Yara’s note</p>
      <p className="type-body-s text-cs-ink">{children}</p>
    </aside>
  );
}

export function KeyPoint({ children }: { children: React.ReactNode }) {
  return (
    <aside className="flex flex-col gap-2 rounded-lg bg-cs-ink px-6 py-5">
      <p className="type-mono text-cs-accent">KEY POINT</p>
      <p className="type-body text-white">{children}</p>
    </aside>
  );
}

/** A real frame from the Figma file (exported at 2×). */
export function Shot({
  src,
  alt = "",
  className,
  sizes = "(min-width: 1024px) 480px, 100vw",
  priority,
}: {
  src: string;
  alt?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const [w, h] = imageSizes[src] ?? [1600, 1000];
  return (
    <Image
      src={src}
      alt={alt}
      width={w}
      height={h}
      sizes={sizes}
      priority={priority}
      // A width class passed in (e.g. "w-[176px]", "sm:w-[200px]") replaces the default full width.
      className={cn("h-auto", !/(^|\s)([a-z0-9-]+:)*w-/.test(className ?? "") && "w-full", className)}
    />
  );
}

/** Snapshot cards — Problem / Approach / Outcome (the outcome card is lime). */
export function SnapshotCards({ cards }: { cards: readonly { tag: string; title: string; body: string }[] }) {
  const tagTone: Record<string, Tone> = { PROBLEM: "red", APPROACH: "lime", OUTCOME: "white" };
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {cards.map((c) => {
        const outcome = c.tag === "OUTCOME";
        return (
          <div
            key={c.tag}
            className={cn("flex flex-col gap-3 rounded-2xl p-6", outcome ? "bg-cs-accent" : "bg-cs-card")}
          >
            <Pill tone={tagTone[c.tag]} square mono>
              {c.tag}
            </Pill>
            <h3 className="type-cs-h3 whitespace-pre-line text-cs-ink">{c.title}</h3>
            <p className="type-body-s text-cs-body">{c.body}</p>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Figma table pattern (grey header row + hairline rows). On phones each row
 * becomes a small card with the column labels inline, so nothing scrolls sideways.
 */
export function DataTable({
  cols,
  rows,
  template,
  footer,
  className,
}: {
  cols: readonly string[];
  rows: readonly (readonly React.ReactNode[])[];
  /** CSS grid-template-columns from md up. */
  template: string;
  /** Optional last row (e.g. "+3 more"). */
  footer?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-2xl bg-cs-card", className)} role="table">
      <div role="row" className="hidden gap-4 bg-cs-tint px-6 py-3 md:grid" style={{ gridTemplateColumns: template }}>
        {cols.map((c, i) => (
          <span key={i} role="columnheader" className="type-mono text-cs-muted">
            {c}
          </span>
        ))}
      </div>
      {rows.map((row, r) => (
        <div
          key={r}
          role="row"
          className="flex flex-col gap-2 border-t border-cs-panel px-5 py-4 first:border-t-0 md:grid md:gap-4 md:px-6 md:first:border-t"
          style={{ gridTemplateColumns: template }}
        >
          {row.map((cell, i) => (
            <div key={i} role="cell" className="flex min-w-0 flex-col gap-1">
              {cols[i] && i > 0 && <span className="type-mono-s text-cs-muted md:hidden">{cols[i]}</span>}
              {cell}
            </div>
          ))}
        </div>
      ))}
      {footer}
    </div>
  );
}
