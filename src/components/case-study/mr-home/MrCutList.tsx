"use client";

import { useEffect, useRef } from "react";
import { useScrollSpy } from "@/components/case-study/useScrollSpy";
import { mrHome } from "@/content/case-studies/mr-home";
import { cn } from "@/lib/cn";

const ids = mrHome.chapters.map((c) => c.id);

/** Figma "Cut list (sticky)": a carpenter's cut list; the part in view is highlighted with the yellow marker. */
export function MrCutList({ children }: { children: React.ReactNode }) {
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
      <nav aria-label="Cut list" className="cs-chips sticky z-30 -mx-5 mb-6 bg-white/95 py-2 lg:hidden">
        <div ref={chipsRef} className="scroller-x flex gap-2 px-5">
          {mrHome.chapters.map((c) => {
            const on = active === c.id;
            return (
              <a
                key={c.id}
                href={`#${c.id}`}
                data-chip={c.id}
                className={cn(
                  "flex shrink-0 items-center gap-2 px-3 py-2 font-sans text-[12px] leading-4 whitespace-nowrap",
                  on ? "bg-mr-marker font-bold text-mr-ink" : "bg-mr-card font-medium text-mr-ink",
                )}
              >
                <span className="font-bold">{c.n}</span>
                {c.label}
              </a>
            );
          })}
        </div>
      </nav>

      <div className="flex items-start gap-6">
        <aside className="cs-rail hidden w-60 shrink-0 flex-col gap-6 lg:flex">
          <nav aria-label="Cut list" className="flex flex-col ring-1 ring-mr-ink ring-inset">
            <div className="flex items-center justify-between bg-mr-ink px-5 py-4 font-sans text-[12px] leading-4 font-bold">
              <span className="text-white">{mrHome.cutList.title}</span>
              <span className="text-mr-yellow">{mrHome.cutList.brand}</span>
            </div>
            <div className="flex justify-between border-b border-mr-ink px-5 py-3 font-sans text-[10px] leading-3 font-bold text-mr-muted">
              {mrHome.cutList.cols.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
            <div className="flex flex-col px-5 pt-1 pb-2">
              {mrHome.chapters.map((c, i) => {
                const on = active === c.id;
                return (
                  <a
                    key={c.id}
                    href={`#${c.id}`}
                    aria-current={on ? "true" : undefined}
                    className={cn(
                      "flex items-center gap-3 py-3 font-sans text-[12px] leading-4 text-mr-ink transition-colors duration-500 ease-out-soft",
                      on ? "-mx-0 bg-mr-marker px-2 font-bold" : "font-medium",
                    )}
                  >
                    <span className="font-bold">{c.n}</span>
                    <span className="flex-1">{c.label}</span>
                    <span className={cn("text-[10px] font-semibold", on ? "text-mr-ink" : "text-mr-muted")}>{on ? "★" : c.wood}</span>
                  </a>
                );
              })}
            </div>
          </nav>
          <p className="font-note text-[20px] leading-5 font-bold text-mr-muted">{mrHome.cutList.note}</p>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-24 lg:gap-[240px] lg:px-10">{children}</div>
      </div>
    </div>
  );
}
