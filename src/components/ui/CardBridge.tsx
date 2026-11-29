import { cn } from "@/lib/cn";

/** One curve and duration for every moving part of a card hover, so it reads as one motion. */
export const cardMotion =
  "transition-[transform,border-radius,opacity] duration-[800ms] ease-[cubic-bezier(0.45,0,0.2,1)]";

/** Hover/focus state helpers for the parts that move with the card. */
export const metaRise = "group-hover:-translate-y-2 group-focus-visible:-translate-y-2";
export const cardLift = "group-hover:-translate-y-1 group-focus-visible:-translate-y-1";

type CardBridgeProps = {
  /** Height (and radius) of the bottom meta block, e.g. "h-16 rounded-xl". */
  metaClassName: string;
};

/**
 * The surface behind a two-part card (shell above, meta bar below). On hover the meta bar
 * glides up into the shell and the corners where they meet square off, so the two pieces
 * merge into one card, which lifts a little on a soft shadow. Transforms only (GPU), one
 * slow ease-in-out (it starts and stops gently, both ways). The card's own blocks stay transparent; the meta content uses `metaRise`.
 */
export function CardBridge({ metaClassName }: CardBridgeProps) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 flex flex-col gap-2">
      {/* Soft shadow under the merged card. */}
      <div
        className={cn(
          "absolute inset-x-2 top-4 bottom-2 rounded-3xl opacity-0 shadow-[0_28px_56px_-18px_rgba(0,0,0,0.95)]",
          cardMotion,
          "group-hover:opacity-100 group-focus-visible:opacity-100",
        )}
      />
      <div
        className={cn(
          "relative flex-1 rounded-3xl bg-surface-2",
          cardMotion,
          "group-hover:rounded-b-none group-focus-visible:rounded-b-none",
        )}
      />
      <div
        className={cn(
          "relative shrink-0 bg-surface-2",
          metaClassName,
          cardMotion,
          // 9px, one more than the 8px gap, so the seam never shows a hairline.
          "group-hover:-translate-y-[9px] group-hover:rounded-t-none group-focus-visible:-translate-y-[9px] group-focus-visible:rounded-t-none",
        )}
      />
    </div>
  );
}
