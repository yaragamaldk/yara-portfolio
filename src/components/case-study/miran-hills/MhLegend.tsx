"use client";

import { useEffect, useRef } from "react";
import { useScrollSpy } from "@/components/case-study/useScrollSpy";
import { miran } from "@/content/case-studies/miran-hills";
import { cn } from "@/lib/cn";

const ids = miran.chapters.map((c) => c.id);

/** Figma "Site plan legend (sticky)": chapters are plots; the one you're on is filled. Phones get chips. */
export function MhLegend({ children }: { children: React.ReactNode }) {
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
      <nav aria-label="Site plan" className="cs-chips sticky z-30 -mx-5 mb-6 bg-mh-page/95 py-2 lg:hidden">
        <div ref={chipsRef} className="scroller-x flex gap-2 px-5">
          {miran.chapters.map((c) => {
            const on = active === c.id;
            return (
              <a
                key={c.id}
                href={`#${c.id}`}
                data-chip={c.id}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-[4px] px-3 py-2 font-sans text-[12px] leading-4 whitespace-nowrap ring-1 ring-inset",
                  on ? "bg-mh-blue-light font-semibold text-mh-navy ring-mh-blue-mid" : "bg-mh-card text-mh-navy ring-mh-line",
                )}
              >
                <Swatch on={on} />
                <span className="text-[10px] font-semibold text-mh-blue">{c.n}</span>
                {c.label}
                {"star" in c && c.star ? " ★" : ""}
              </a>
            );
          })}
        </div>
      </nav>

      <div className="flex items-start gap-6">
        <aside className="cs-rail hidden w-60 shrink-0 flex-col gap-4 lg:flex">
          <nav aria-label="Site plan" className="flex flex-col overflow-hidden rounded-[4px] bg-mh-card ring-1 ring-mh-line ring-inset">
            <div className="flex flex-col gap-1 bg-mh-navy px-5 py-4">
              <span className="font-nord text-[18px] leading-6 text-mh-page">{miran.legend.title}</span>
              <span className="font-sans text-[10px] leading-3 text-mh-blue-mid">{miran.legend.sub}</span>
            </div>
            {miran.chapters.map((c) => {
              const on = active === c.id;
              return (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  aria-current={on ? "true" : undefined}
                  className={cn(
                    "flex items-center gap-2 px-5 py-3 transition-colors duration-500 ease-out-soft",
                    on ? "bg-mh-blue-light" : "hover:bg-mh-page",
                  )}
                >
                  <Swatch on={on} />
                  <span className="font-sans text-[10px] leading-4 font-semibold text-mh-blue">{c.n}</span>
                  <span className={cn("font-sans text-[12px] leading-4 text-mh-navy", on && "font-semibold")}>
                    {c.label}
                    {"star" in c && c.star ? " ★" : ""}
                  </span>
                </a>
              );
            })}
            <div className="flex items-center gap-0 border-t border-mh-line px-5 py-3">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={cn("h-1.5 w-6 ring-1 ring-mh-navy ring-inset", i % 2 ? "bg-white" : "bg-mh-navy")} />
              ))}
              <span className="ml-3 font-sans text-[10px] font-semibold text-mh-navy">N ↑</span>
            </div>
          </nav>
          <p className="font-note text-[20px] leading-5 font-bold text-mh-blue">{miran.legend.note}</p>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-20 lg:gap-[120px] lg:px-10">{children}</div>
      </div>
    </div>
  );
}

function Swatch({ on }: { on: boolean }) {
  return <span aria-hidden className={cn("size-4 shrink-0", on ? "bg-mh-navy" : "bg-white ring-1 ring-mh-blue ring-inset")} />;
}
