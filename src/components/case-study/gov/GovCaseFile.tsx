"use client";

import { useEffect, useRef } from "react";
import { useScrollSpy } from "@/components/case-study/useScrollSpy";
import { gov } from "@/content/case-studies/government-platform";
import { cn } from "@/lib/cn";

const ids = gov.chapters.map((c) => c.id);

/**
 * Figma "Case file (sticky)": the chapters are exhibits in one case file, and
 * the one in view is "Under review". Phones get a sticky row of exhibit chips.
 */
export function GovCaseFile({ children }: { children: React.ReactNode }) {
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
      {/* Phones / tablets: sticky exhibit chips under the nav. */}
      <nav
        aria-label="Exhibits"
        className="cs-chips sticky z-30 -mx-5 mb-6 bg-gv-page/95 py-2 lg:hidden"
      >
        <div ref={chipsRef} className="scroller-x flex gap-2 px-5">
          {gov.chapters.map((c) => {
            const on = active === c.id;
            return (
              <a
                key={c.id}
                href={`#${c.id}`}
                data-chip={c.id}
                aria-current={on ? "true" : undefined}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-pill px-4 py-2 font-zain text-[15px] leading-6 font-bold whitespace-nowrap transition-colors duration-500 ease-out-soft",
                  on ? "bg-gv-ink text-white" : "bg-gv-card text-gv-ink ring-1 ring-gv-line ring-inset",
                )}
              >
                <span className={cn("text-[11px] tracking-[0.1em]", on ? "text-gv-gold-200" : "text-gv-gold")}>
                  {c.n}
                </span>
                {c.label}
                {"star" in c && c.star ? " ★" : ""}
              </a>
            );
          })}
        </div>
      </nav>

      <div className="flex items-start gap-6">
        <aside className="cs-rail hidden w-60 shrink-0 flex-col gap-4 lg:flex">
          <nav
            aria-label="Exhibits"
            className="flex flex-col overflow-hidden rounded-[12px] bg-gv-card ring-1 ring-gv-line ring-inset"
          >
            <div className="flex items-center justify-between gap-2 bg-gv-ink px-5 py-4">
              <span className="font-zain text-[18px] leading-8 font-extrabold text-white">{gov.file.title}</span>
              <span className="font-zain text-[13px] leading-6 font-bold text-gv-gold-200">{gov.file.code}</span>
            </div>
            {gov.chapters.map((c, i) => {
              const on = active === c.id;
              return (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  aria-current={on ? "true" : undefined}
                  className={cn(
                    "flex flex-col gap-1 px-5 py-3 transition-colors duration-500 ease-out-soft",
                    on ? "bg-gv-gold-50 shadow-[inset_3px_0_0_var(--color-gv-gold)]" : "hover:bg-gv-page",
                  )}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-zain text-[11px] leading-5 font-bold tracking-[0.1em] text-gv-gold">
                      EXHIBIT {c.n}
                    </span>
                    <span
                      className={cn(
                        "rounded-[8px] px-2 py-1 font-zain text-[10px] leading-4 font-bold",
                        on ? "bg-gv-gold text-white" : "bg-gv-gold-50 text-gv-gold-ink",
                      )}
                    >
                      {on ? gov.file.open : gov.file.closed}
                    </span>
                  </span>
                  <span className={cn("font-zain text-[16px] leading-7 text-gv-ink", on ? "font-extrabold" : "font-bold")}>
                    {c.label}
                    {"star" in c && c.star ? " ★" : ""}
                  </span>
                </a>
              );
            })}
          </nav>
          <p className="font-note text-[20px] leading-5 font-bold text-gv-gold-ink">{gov.file.note}</p>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-20 lg:gap-[120px] lg:px-10">{children}</div>
      </div>
    </div>
  );
}
