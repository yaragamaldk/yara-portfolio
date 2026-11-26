import { cn } from "@/lib/cn";

type CardBridgeProps = {
  /** Height (and radius) of the bottom meta block, e.g. "h-16 rounded-xl". */
  metaClassName: string;
  /** Where the neck sits: straddling the 8px gap above the meta block. */
  neckClassName: string;
};

/**
 * The surface behind a two-part card (shell above, meta bar below). On hover the two parts
 * reach for each other at one point in the middle of the gap, then the join spreads out to
 * the edges with an ease, like two drops meeting. The "goo" filter (#card-goo in the root
 * layout) blurs and re-sharpens the shapes, which is what grows the soft fillets at the join.
 * The parent link needs `group` and `relative`; the card's own blocks stay transparent.
 */
export function CardBridge({ metaClassName, neckClassName }: CardBridgeProps) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 flex flex-col gap-2 [filter:url(#card-goo)]">
      <div className="flex-1 rounded-3xl bg-surface-2" />
      <div className={cn("shrink-0 bg-surface-2", metaClassName)} />
      <div
        className={cn(
          "absolute inset-x-6 h-6 rounded-full bg-surface-2",
          "scale-x-0 scale-y-50 transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.2,1)]",
          "group-hover:scale-100 group-focus-visible:scale-100 motion-reduce:transition-none",
          neckClassName,
        )}
      />
    </div>
  );
}

/** The SVG filter the bridge uses. Rendered once, in the root layout. */
export function CardGooFilter() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <defs>
        <filter id="card-goo" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
          <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -11" result="goo" />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </defs>
    </svg>
  );
}
