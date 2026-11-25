import { Shot } from "@/components/case-study/ui";
import { cn } from "@/lib/cn";

/**
 * Government platform building blocks (Figma 2052:25829) — paper page,
 * white cards with a warm hairline, olive eyebrows, espresso headings, Zain.
 * Every dashboard image is exported from Figma already blurred (NDA).
 */

export function GovChapter({
  id,
  eyebrow,
  title,
  intro,
  keyPoint,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  keyPoint: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-40 flex-col gap-8 lg:scroll-mt-36 lg:gap-12">
      <header className="flex flex-col gap-4">
        <p className="type-gv-eyebrow text-gv-gold">{eyebrow}</p>
        <h2 id={`${id}-title`} className="type-gv-h1 text-gv-ink">
          {title}
        </h2>
        <p className="type-gv-lead text-gv-body lg:max-w-[720px]">{intro}</p>
      </header>
      <GovKeyPoint>{keyPoint}</GovKeyPoint>
      {children}
    </section>
  );
}

/** Figma "Key point" — a gold bar beside the chapter's one-line takeaway. */
export function GovKeyPoint({ children }: { children: React.ReactNode }) {
  return (
    <aside className="flex max-w-[760px] gap-5 py-2 lg:gap-6">
      <span aria-hidden className="w-1 shrink-0 rounded-full bg-gv-gold-400" />
      <div className="flex flex-col gap-1">
        <p className="type-gv-eyebrow text-gv-gold">Key point</p>
        <p className="type-gv-key text-gv-ink">{children}</p>
      </div>
    </aside>
  );
}

/** White card (or espresso when `dark`), r16, 32px padding. */
export function GovCard({
  tag,
  title,
  body,
  dark = false,
  className,
}: {
  tag?: string;
  title: string;
  body: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-lg p-6 lg:gap-4 lg:p-8",
        dark ? "bg-gv-ink" : "bg-gv-card ring-1 ring-gv-line ring-inset",
        className,
      )}
    >
      {tag && <p className={cn("type-gv-eyebrow", dark ? "text-gv-gold-200" : "text-gv-gold")}>{tag}</p>}
      <h3 className={cn("type-gv-h3", dark ? "text-white" : "text-gv-ink")}>{title}</h3>
      <p className={cn("type-gv-body", dark ? "text-gv-gold-200" : "text-gv-body")}>{body}</p>
    </div>
  );
}

/** A blurred screen in a rounded frame, with an optional caption below. */
export function GovShot({
  src,
  alt = "",
  caption,
  sizes = "(min-width: 1024px) 472px, 100vw",
  small = false,
  priority,
  className,
}: {
  src: string;
  alt?: string;
  caption?: string;
  sizes?: string;
  small?: boolean;
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      <div className="overflow-hidden rounded-[12px] bg-gv-gold-50 ring-1 ring-gv-line">
        <Shot src={src} alt={alt || caption || ""} sizes={sizes} priority={priority} />
      </div>
      {caption && (
        <figcaption className={cn(small ? "type-gv-label font-extrabold" : "type-gv-caption", "text-gv-ink")}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/** Big number + label stat card. */
export function GovStat({
  value,
  label,
  dark = false,
  big = false,
}: {
  value: string;
  label: string;
  dark?: boolean;
  big?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 rounded-lg p-6 lg:p-8",
        dark ? "bg-gv-ink" : "bg-gv-card ring-1 ring-gv-line ring-inset",
      )}
    >
      <p
        className={cn(
          "font-zain font-extrabold",
          big ? "text-[48px] leading-[52px] lg:text-[64px] lg:leading-[60px]" : "text-[40px] leading-[44px] lg:text-[48px] lg:leading-[52px]",
          dark ? "text-white" : "text-gv-ink",
        )}
      >
        {value}
      </p>
      <p className={cn("type-gv-body", dark ? "text-gv-gold-200" : "text-gv-body")}>{label}</p>
    </div>
  );
}
