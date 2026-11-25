import { cn } from "@/lib/cn";
import { Icon } from "./Icon";
import { SmartLink } from "./SmartLink";

/**
 * Figma component "Button" (2063:19497) — pill, Anton 16 / 2% tracking,
 * padding 16×24, gap 8. On-accent styles are only for the yellow Contact CTA.
 * Hover: the colour eases in and the icon lifts and gently floats.
 */
export type ButtonVariant = "primary" | "outline" | "secondary" | "on-accent-solid" | "on-accent-outline";

// Borders are drawn as an inset ring so every variant stays 56px tall (Figma strokes inside).
const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent-hover",
  outline: "text-accent ring-1 ring-inset ring-accent hover:bg-accent/10",
  secondary: "bg-surface-2 text-fg ring-1 ring-inset ring-line hover:bg-surface-3",
  "on-accent-solid": "bg-page text-accent hover:bg-surface-2",
  "on-accent-outline": "text-on-accent ring-1 ring-inset ring-page hover:bg-page/10",
};

type ButtonProps = {
  /** Renders a link when set, otherwise a <button> (use `onClick`). */
  href?: string;
  onClick?: () => void;
  /** For a <button>: "submit" inside forms. */
  type?: "button" | "submit";
  children: React.ReactNode;
  variant?: ButtonVariant;
  /** 20px icon after the label. */
  icon?: string;
  /** Stretch to the parent width (mobile CTAs, "View all" buttons). */
  block?: boolean;
  /** Push label and icon to opposite ends (mobile menu "Let's talk"). */
  spread?: boolean;
  download?: boolean;
  className?: string;
};

export function Button({
  href,
  onClick,
  type = "button",
  children,
  variant = "primary",
  icon,
  block,
  spread,
  download,
  className,
}: ButtonProps) {
  const classes = cn(
    "group inline-flex items-center gap-2 rounded-pill px-6 py-4 type-label whitespace-nowrap",
    "transition-colors duration-500 ease-out-soft",
    spread ? "justify-between" : "justify-center",
    block && "w-full",
    variants[variant],
    className,
  );
  const content = (
    <>
      <span>{children}</span>
      {icon && (
        // Outer span lifts the icon; inner span keeps it bobbing softly while hovered.
        <span className="transition-transform duration-500 ease-out-soft group-hover:-translate-y-[3px] group-focus-visible:-translate-y-[3px]">
          <span className="block group-hover:animate-icon-float group-focus-visible:animate-icon-float">
            <Icon src={icon} size={20} />
          </span>
        </span>
      )}
    </>
  );

  if (href === undefined) {
    return (
      <button type={type} onClick={onClick} className={classes}>
        {content}
      </button>
    );
  }
  return (
    <SmartLink href={href} download={download || undefined} className={classes}>
      {content}
    </SmartLink>
  );
}
