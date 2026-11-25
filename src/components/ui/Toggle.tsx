import { icons } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

/**
 * Figma "Toggle" (+ type) — a circle with a plus glyph.
 * Closed: white circle, plus. Open: grey circle, plus turned 45° into a close (×).
 * Hover (anywhere on the parent `group`): the circle turns yellow and a closed
 * toggle's plus rotates into the close icon.
 *
 * Purely visual — the accordion's header button owns the interaction.
 * The glyph is flex-centred in code, so it can never drift off-centre.
 */
export function Toggle({ open, size }: { open: boolean; size: 40 | 52 }) {
  // Figma: a 32px glyph box inside a 68px circle → keep that ratio at every size.
  const glyph = Math.round((size * 32) / 68);
  return (
    <span
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full transition-colors duration-500 ease-out-soft",
        "group-hover:bg-accent",
        open ? "bg-[#d9d9d9]" : "bg-white",
      )}
      style={{ width: size, height: size }}
    >
      <Icon
        src={icons.plus32Dark}
        size={glyph}
        className={cn(
          "transition-transform duration-500 ease-out-soft",
          open ? "rotate-45" : "rotate-0 group-hover:rotate-45",
        )}
      />
    </span>
  );
}
