"use client";

import { useEffect, useRef } from "react";
import { useScrollSpy } from "@/components/case-study/useScrollSpy";
import { cn } from "@/lib/cn";

/**
 * The sticky rail of a Flow page. The rail itself is server-rendered from Figma (children);
 * this marks the entry for the chapter in view with data-active, and on small screens shows
 * the chapters as a row of chips.
 */
export function FlowRail({
  ids,
  labels,
  chip,
  rail,
  children,
}: {
  ids: string[];
  labels: [string, string][];
  chip: { bg: string; fg: string; on: string; onFg: string; bar: string };
  rail: React.ReactNode;
  children: React.ReactNode;
}) {
  const active = useScrollSpy(ids);
  const railRef = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const idx = ids.indexOf(active);
    railRef.current?.querySelectorAll<HTMLElement>("[data-rail-item]").forEach((el) => {
      if (Number(el.dataset.railItem) === idx) el.dataset.active = "true";
      else delete el.dataset.active;
    });
    const row = chipsRef.current;
    const c = row?.querySelector<HTMLElement>(`[data-chip="${active}"]`);
    if (row && c) row.scrollTo({ left: c.offsetLeft - 20, behavior: "smooth" });
  }, [active, ids]);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-16">
      <nav aria-label="Chapters" className="cs-chips sticky z-30 -mx-5 mb-6 py-2 lg:hidden" style={{ background: chip.bar }}>
        <div ref={chipsRef} className="scroller-x flex gap-2 px-5">
          {ids.map((id, i) => {
            const on = active === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                data-chip={id}
                className={cn("flex shrink-0 items-center gap-2 rounded-pill px-3 py-2 font-sans text-[12px] leading-4 whitespace-nowrap", on ? "font-bold" : "font-medium")}
                style={{ background: on ? chip.on : chip.bg, color: on ? chip.onFg : chip.fg }}
              >
                <span className="opacity-70">{labels[i]?.[0]}</span>
                {labels[i]?.[1]}
              </a>
            );
          })}
        </div>
      </nav>
      <div className="flex items-start gap-6">
        <aside ref={railRef} className="fl-rail cs-rail hidden w-60 shrink-0 lg:block" onClickCapture={(e) => {
          const item = (e.target as HTMLElement).closest<HTMLElement>("[data-rail-item]");
          if (!item) return;
          const id = ids[Number(item.dataset.railItem)];
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
        }}>
          {rail}
        </aside>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
