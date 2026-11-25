import { icons } from "@/lib/assets";
import { Icon } from "./Icon";

/** Mobile-only "SWIPE …  →" hint under horizontal scrollers. */
export function SwipeHint({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 type-mono-s text-fg-muted lg:hidden">
      <span>{children}</span>
      <Icon src={icons.arrowRight16Muted} size={16} />
    </p>
  );
}
