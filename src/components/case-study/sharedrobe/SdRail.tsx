"use client";

import { useEffect, useRef } from "react";
import { useScrollSpy } from "@/components/case-study/useScrollSpy";
import { sharedrobe } from "@/content/case-studies/sharedrobe";
import { cn } from "@/lib/cn";

const ids = sharedrobe.chapters.map((c) => c.id);

/**
 * Figma "On the rail (sticky)": chapters hang like garment tags; the one in
 * view is "taken off the rail" (pine tag, lime hole). Phones get a chip row.
 */
export function SdRail({ children }: { children: React.ReactNode }) {
  const active = useScrollSpy(ids);
  const chipsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = chipsRef.current;
    const chip = row?.querySelector<HTMLElement>(`[data-chip="${active}"]`);
    if (!row || !chip) return;
    row.scrollTo({ left: chip.offsetLeft - 20, behavior: "smooth" });
  }, [active]);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-16">
      <nav aria-label="Chapters" className="cs-chips sticky z-30 -mx-5 mb-6 bg-sd-page/95 py-2 lg:hidden">
        <div ref={chipsRef} className="scroller-x flex gap-2 px-5">
          {sharedrobe.chapters.map((c) => (
            <Tag key={c.id} chapter={c} on={active === c.id} chip />
          ))}
        </div>
      </nav>

      <div className="flex items-start gap-6">
        <aside className="cs-rail hidden w-60 shrink-0 flex-col gap-4 lg:flex">
          <p className="type-mono text-sd-sea">{sharedrobe.rail.title}</p>
          <nav aria-label="Chapters" className="flex flex-col gap-2">
            {sharedrobe.chapters.map((c) => (
              <Tag key={c.id} chapter={c} on={active === c.id} />
            ))}
          </nav>
          <p className="font-note text-[20px] leading-5 font-bold text-sd-purple">{sharedrobe.rail.note}</p>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-20 lg:gap-[120px] lg:px-10">{children}</div>
      </div>
    </div>
  );
}

function Tag({
  chapter: c,
  on,
  chip = false,
}: {
  chapter: (typeof sharedrobe.chapters)[number];
  on: boolean;
  chip?: boolean;
}) {
  return (
    <a
      href={`#${c.id}`}
      data-chip={chip ? c.id : undefined}
      aria-current={on ? "true" : undefined}
      className={cn(
        "flex items-center gap-2 rounded-[12px] px-4 py-3 transition-colors duration-500 ease-out-soft",
        chip && "shrink-0 whitespace-nowrap",
        on ? "bg-sd-pine" : "bg-sd-card ring-1 ring-sd-line ring-inset hover:bg-sd-lime-soft/40",
      )}
    >
      <span
        aria-hidden
        className={cn("size-3 shrink-0 rounded-[4px]", on ? "bg-sd-lime" : "bg-sd-page ring-1 ring-sd-line ring-inset")}
      />
      <span className={cn("type-mono", on ? "text-sd-lime" : "text-sd-sea")}>{c.n}</span>
      <span
        className={cn(
          on
            ? "font-cs-wide text-[13px] leading-4 text-white"
            : "font-sans text-[12px] leading-4 font-medium text-sd-pine",
        )}
      >
        {c.label}
        {"star" in c && c.star ? " ★" : ""}
      </span>
    </a>
  );
}
