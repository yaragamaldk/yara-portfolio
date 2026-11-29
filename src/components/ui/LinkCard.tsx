import { icons } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { CardBridge, cardLift, cardMotion, metaRise } from "./CardBridge";
import { Icon } from "./Icon";
import { SmartLink } from "./SmartLink";

/**
 * Figma component "Link Card" (2006:15300) — Default/Hover × Dark/Accent.
 * Default: a padded shell + a separate meta bar. Hover: the meta bar glides up and merges
 * with the shell into one lifted card (CardBridge), the CTA turns yellow and the arrow
 * drifts up-right. Only colours and transforms animate, so nothing jumps.
 */
type LinkCardProps = {
  href: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  tone?: "dark" | "accent";
  className?: string;
  /** Where "\n" in the title breaks: always (sector cards) or desktop only (audience cards). */
  titleBreaks?: "always" | "desktop";
  /** Extra classes for the text block, e.g. a min-height so sibling cards line up. */
  textClassName?: string;
  /** Extra classes for the inner panel (padding) and title (size), e.g. tighter on phones. */
  panelClassName?: string;
  titleClassName?: string;
  download?: boolean;
};

export function LinkCard({
  href,
  eyebrow,
  title,
  body,
  cta,
  tone = "dark",
  className,
  titleBreaks = "always",
  textClassName,
  panelClassName,
  titleClassName,
  download,
}: LinkCardProps) {
  const accent = tone === "accent";
  return (
    <SmartLink
      href={href}
      download={download || undefined}
      data-motion-unit
      className={cn("group flex flex-col rounded-3xl", className)}
    >
      {/* The whole card lifts a touch on hover; the link itself stays put so the hover never flickers. */}
      <div className={cn("relative isolate flex min-h-0 flex-1 flex-col gap-2", cardMotion, cardLift)}>
        {/* Surface: on hover the meta bar glides up and merges with the shell. */}
        <CardBridge metaClassName="h-16 rounded-xl" />

        {/* Shell */}
        <div className="flex min-h-0 flex-1 flex-col rounded-3xl p-2">
          {/* Panel */}
          <div
            className={cn(
              // min-h-0: like Figma, tall copy overflows the fixed card height centred instead of growing it.
              "flex min-h-0 flex-1 flex-col justify-center gap-3 rounded-2xl p-6",
              accent ? "bg-accent text-on-accent" : "bg-surface-1",
              panelClassName,
            )}
          >
            <div className={cn("flex flex-col gap-3", textClassName)}>
              <p className={cn("type-mono", !accent && "text-accent")}>{eyebrow}</p>
              <div className="flex flex-col gap-1">
                <h3
                  className={cn(
                    "type-h4",
                    titleBreaks === "always" ? "whitespace-pre-line" : "lg:whitespace-pre-line",
                    !accent && "text-fg",
                    titleClassName,
                  )}
                >
                  {title}
                </h3>
                <p className={cn("type-body-s", !accent && "text-fg-muted")}>{body}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Meta */}
        <div className={cn("flex h-16 shrink-0 items-center justify-between rounded-xl px-6", cardMotion, metaRise)}>
          <span className="type-label-s text-fg transition-colors duration-[800ms] ease-[cubic-bezier(0.45,0,0.2,1)] group-hover:text-accent group-focus-visible:text-accent">
            {cta}
          </span>
          <span className="relative size-5 transition-transform duration-[800ms] ease-[cubic-bezier(0.45,0,0.2,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5">
            <Icon
              src={icons.diagonalArrow20Light}
              className="absolute inset-0 transition-opacity duration-[800ms] ease-[cubic-bezier(0.45,0,0.2,1)] group-hover:opacity-0 group-focus-visible:opacity-0"
            />
            <Icon
              src={icons.diagonalArrow20Accent}
              className="absolute inset-0 opacity-0 transition-opacity duration-[800ms] ease-[cubic-bezier(0.45,0,0.2,1)] group-hover:opacity-100 group-focus-visible:opacity-100"
            />
          </span>
        </div>
      </div>
    </SmartLink>
  );
}
