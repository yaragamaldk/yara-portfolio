import { cn } from "@/lib/cn";

/**
 * Figma component "Tag" (2063:20259) — pill, Montserrat SemiBold 12/16.
 * S = 4px vertical padding, M = 8px, XL = 12 × 16px (Services jump links).
 * Default = filled surface, Outline = border only, Active = yellow.
 */
type TagProps = {
  children: React.ReactNode;
  size?: "s" | "m" | "xl";
  tone?: "default" | "outline" | "active";
  /** Text style — UI Strong/XS by default (the Arabic tag swaps in Cairo). */
  typeClassName?: string;
  className?: string;
};

const tones = {
  default: "border border-line bg-surface-2 text-fg",
  outline: "border border-line text-fg",
  active: "border border-transparent bg-accent text-on-accent",
} as const;

export function Tag({
  children,
  size = "s",
  tone = "default",
  typeClassName = "type-ui-strong-xs",
  className,
}: TagProps) {
  return (
    <span
      className={cn(
        typeClassName,
        "inline-flex shrink-0 items-center gap-2 rounded-pill whitespace-pre",
        size === "s" ? "px-3 py-1" : size === "m" ? "px-3 py-2" : "px-4 py-3",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
