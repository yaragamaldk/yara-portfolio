import { cn } from "@/lib/cn";

type CardBridgeProps = {
  /** Height (and radius) of the bottom meta block, e.g. "h-16 rounded-xl". */
  metaClassName: string;
};

/**
 * The surface behind a two-part card (shell above, meta bar below). On hover the gap between
 * them fills in so the two read as one surface. The fill is its own layer fading on the GPU
 * (opacity only, long in-out ease), so it glides in instead of snapping like a colour change.
 * The parent link needs `group`, `relative` and `isolate`; the card's own blocks stay transparent.
 */
export function CardBridge({ metaClassName }: CardBridgeProps) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 flex flex-col gap-2">
        <div className="flex-1 rounded-3xl bg-surface-2" />
        <div className={cn("shrink-0 bg-surface-2", metaClassName)} />
      </div>
      <div
        className={cn(
          "absolute inset-0 rounded-3xl bg-surface-2 opacity-0 will-change-[opacity]",
          "transition-opacity duration-[900ms] ease-[cubic-bezier(0.45,0,0.15,1)]",
          "group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none",
        )}
      />
    </div>
  );
}
