import { cursors } from "@/lib/assets";
import { Icon } from "@/components/ui/Icon";

/**
 * Purple "You" multiplayer cursor resting in the hero, where Figma places it (2006:10514).
 * On mouse / trackpad devices the real pointer *is* the "You" cursor (see
 * layout/SiteCursor), so this resting copy hides to avoid showing two.
 */
export function YouCursor() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-[581px] left-[748px] z-10 hidden h-[52px] w-20 lg:block"
      data-hero-you
    >
      <Icon src={cursors.you} width={20} height={28} className="absolute -top-px -left-px" />
      <span className="absolute top-6 left-4 rounded-pill bg-accent-2 px-2 py-1 type-mono text-on-accent">You</span>
    </div>
  );
}
