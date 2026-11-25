import { cn } from "@/lib/cn";

type SectionHeadProps = {
  /** id for the <h2> so the <section> can reference it via aria-labelledby. */
  id?: string;
  eyebrow: string;
  title: React.ReactNode;
  /**
   * "l" (default): Heading/H1 48/72 on mobile → Display/L 88/88 from 1024px.
   * "m": Heading/H2 40/60 on mobile → Display/M 72/72 from 768px (About page).
   */
  size?: "l" | "m";
  /** "on-accent" for sections on the yellow band. */
  tone?: "default" | "on-accent";
  /** Override the responsive title size where a section differs from the default. */
  titleClassName?: string;
  className?: string;
  children?: React.ReactNode;
};

const sizes = {
  l: "type-h1 whitespace-pre-line md:text-[72px] md:leading-[76px] lg:type-display-l lg:whitespace-normal",
  m: "type-h2 md:type-display-m",
} as const;

/** Mono eyebrow + Anton display title. */
export function SectionHead({
  id,
  eyebrow,
  title,
  size = "l",
  tone = "default",
  titleClassName,
  className,
  children,
}: SectionHeadProps) {
  return (
    <div className={cn("relative flex flex-col gap-3", className)}>
      <p className={cn("type-mono", tone === "on-accent" ? "text-on-accent" : "text-fg-muted")}>{eyebrow}</p>
      {/* Size "l": "\n" in a title is a mobile-only line break; desktop titles run on one line. */}
      <h2 id={id} className={cn(sizes[size], tone === "on-accent" ? "text-on-accent" : "text-fg", titleClassName)}>
        {title}
      </h2>
      {children}
    </div>
  );
}
