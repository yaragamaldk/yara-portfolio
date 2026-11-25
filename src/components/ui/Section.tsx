import { cn } from "@/lib/cn";

type SectionProps = {
  id?: string;
  labelledBy?: string;
  children: React.ReactNode;
  className?: string;
  /** Classes for the inner 1024px column (the positioning context for side-notes). */
  innerClassName?: string;
  /** Gap between blocks. Defaults to Figma's 40px (mobile) / 64px (desktop). */
  gap?: string;
  /** Fade the section up when it scrolls into view. */
  reveal?: boolean;
  /** Homepage spacing: 56px vertical padding below 1024px instead of 80px. */
  tight?: boolean;
};

/**
 * Standard content section: 80px (mobile) / 120px (desktop) vertical padding,
 * a 1024px column, and a 40px / 64px gap between blocks — matching Figma.
 */
export function Section({
  id,
  labelledBy,
  children,
  className,
  innerClassName,
  gap = "gap-10 lg:gap-16",
  reveal = true,
  tight = false,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("scroll-mt-24", tight ? "section-y-tight" : "section-y", className)}
    >
      <div className="container-page">
        <div data-reveal={reveal || undefined} className={cn("relative flex flex-col", gap, innerClassName)}>
          {children}
        </div>
      </div>
    </section>
  );
}
