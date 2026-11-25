import { Shot } from "@/components/case-study/ui";
import { cn } from "@/lib/cn";

/**
 * PROJECX building blocks (Figma 2050:21229) — near-black panels with a
 * hairline, lime accents, eyebrows set in { braces }, Nebulica-style headings.
 */

/** "{ 00 · The brief }" — lime braces around a grey uppercase label. */
export function Braces({ children, className, tone = "dark" }: { children: React.ReactNode; className?: string; tone?: "dark" | "paper" }) {
  return (
    <p className={cn("type-px-eyebrow", tone === "paper" ? "text-px-paper-muted" : "text-px-muted", className)}>
      <span className={tone === "paper" ? "text-px-lime-ink" : "text-px-lime"}>{"{"}</span> {children}{" "}
      <span className={tone === "paper" ? "text-px-lime-ink" : "text-px-lime"}>{"}"}</span>
    </p>
  );
}

export function PxChapter({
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
        <Braces>{eyebrow}</Braces>
        <h2 id={`${id}-title`} className="type-px-h1 text-white">
          {title}
        </h2>
        <p className="type-px-lead text-px-body lg:max-w-[640px]">{intro}</p>
      </header>
      <aside className="flex max-w-[760px] gap-5 py-2 lg:gap-6">
        <span aria-hidden className="w-1 shrink-0 bg-px-lime" />
        <div className="flex flex-col gap-2">
          <p className="type-mono text-px-lime">KEY POINT</p>
          <p className="type-px-key text-white">{keyPoint}</p>
        </div>
      </aside>
      {children}
    </section>
  );
}

export function PxShot({
  src,
  alt = "",
  caption,
  sizes = "(min-width: 1024px) 472px, 100vw",
  rounded = "rounded-lg",
  className,
  frameClassName,
}: {
  src: string;
  alt?: string;
  caption?: string;
  sizes?: string;
  rounded?: string;
  className?: string;
  frameClassName?: string;
}) {
  return (
    <figure className={cn("flex flex-col gap-2", className)}>
      <div className={cn("overflow-hidden bg-px-card ring-1 ring-px-line", rounded, frameClassName)}>
        <Shot src={src} alt={alt || caption || ""} sizes={sizes} />
      </div>
      {caption && <figcaption className="font-sans text-[12px] leading-4 font-semibold text-px-body">{caption}</figcaption>}
    </figure>
  );
}

/** Note in Caveat, lime (or olive ink on white paper). */
export function PxNote({ children, paper = false }: { children: React.ReactNode; paper?: boolean }) {
  return (
    <p className={cn("font-note text-[19px] leading-6 font-bold lg:text-[20px]", paper ? "text-px-lime-ink" : "text-px-lime")}>
      {children}
    </p>
  );
}

export function PxStat({
  value,
  label,
  body,
  lime = false,
  size = "l",
}: {
  value: string;
  label?: string;
  body: string;
  lime?: boolean;
  size?: "l" | "m";
}) {
  return (
    <div
      className={cn(
        "flex flex-col rounded-lg p-6 lg:p-8",
        size === "l" ? "gap-4 rounded-2xl" : "gap-1",
        lime ? "bg-px-lime" : "bg-px-card ring-1 ring-px-line ring-inset",
      )}
    >
      <p
        className={cn(
          "font-px font-semibold",
          size === "l" ? "text-[52px] leading-[56px] lg:text-[64px] lg:leading-[68px]" : "text-[36px] leading-[44px] lg:text-[48px] lg:leading-[56px]",
          lime ? "text-black" : "text-px-lime",
        )}
      >
        {value}
      </p>
      <div className="flex flex-col gap-1">
        {label && (
          <p className={cn("font-px font-semibold", size === "l" ? "text-[18px] leading-6" : "text-[16px] leading-5", lime ? "text-black" : "text-white")}>
            {label}
          </p>
        )}
        <p className={cn("font-sans text-[12px] leading-[18px] font-medium", lime ? "text-px-lime-sub" : size === "l" ? "text-px-body" : "text-px-muted")}>
          {body}
        </p>
      </div>
    </div>
  );
}
