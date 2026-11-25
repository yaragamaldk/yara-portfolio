"use client";

import { useEffect, useRef } from "react";
import { useScrollSpy } from "@/components/case-study/useScrollSpy";
import { layered } from "@/content/case-studies/layered";
import { cn } from "@/lib/cn";

const ids = layered.chapters.map((c) => c.id);

/** Figma "Layer index (sticky)": a cake cross-section — each chapter is a layer, the one in view fills burgundy. */
export function LyRail({ children }: { children: React.ReactNode }) {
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
      <nav aria-label="Layers" className="cs-chips sticky z-30 -mx-5 mb-6 bg-ly-page/95 py-2 lg:hidden">
        <div ref={chipsRef} className="scroller-x flex gap-2 px-5">
          {layered.chapters.map((c) => {
            const on = active === c.id;
            return (
              <a
                key={c.id}
                href={`#${c.id}`}
                data-chip={c.id}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-pill px-3 py-2 font-sans text-[12px] leading-4 font-semibold whitespace-nowrap",
                  on ? "bg-ly-burgundy text-ly-pink" : "bg-ly-card text-ly-burgundy ring-1 ring-ly-line ring-inset",
                )}
              >
                <span className="font-mono font-medium">{c.n}</span>
                {c.label}
              </a>
            );
          })}
        </div>
      </nav>

      <div className="flex items-start gap-6">
        <aside className="cs-rail hidden w-60 shrink-0 flex-col gap-4 lg:flex">
          <p className="font-mono text-[12px] leading-4 font-medium text-ly-red">{layered.rail.title}</p>
          <nav aria-label="Layers" className="flex flex-col overflow-hidden rounded-3xl bg-ly-card ring-1 ring-ly-burgundy ring-inset">
            {layered.chapters.map((c, i) => {
              const on = active === c.id;
              return (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  aria-current={on ? "true" : undefined}
                  className={cn(
                    "flex items-center gap-3 px-4 transition-all duration-500 ease-out-soft",
                    on ? "h-24 bg-ly-burgundy text-ly-pink" : "h-12 text-ly-burgundy hover:bg-ly-page",
                  )}
                >
                  <span className="font-mono text-[12px] leading-4 font-medium">{c.n}</span>
                  <span className="font-sans text-[14px] leading-5 font-semibold">{c.label}</span>
                </a>
              );
            })}
          </nav>
          <p className="font-note text-[20px] leading-5 font-bold text-ly-burgundy">{layered.rail.note}</p>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-24 rounded-[40px] lg:gap-[208px] lg:px-10 lg:py-8">{children}</div>
      </div>
    </div>
  );
}
