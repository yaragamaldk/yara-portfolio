"use client";

import { useEffect, useRef } from "react";
import { useScrollSpy } from "@/components/case-study/useScrollSpy";
import { dinova } from "@/content/case-studies/dinova";
import { cn } from "@/lib/cn";

const ids = dinova.chapters.map((c) => c.id);

/** Figma "Grading report (sticky)": six chapters graded like a stone; the one in view is inked black. */
export function DnReport({ children }: { children: React.ReactNode }) {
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
      <nav aria-label="Grading report" className="cs-chips sticky z-30 -mx-5 mb-6 bg-white/95 py-2 lg:hidden">
        <div ref={chipsRef} className="scroller-x flex gap-2 px-5">
          {dinova.chapters.map((c) => {
            const on = active === c.id;
            return (
              <a
                key={c.id}
                href={`#${c.id}`}
                data-chip={c.id}
                className={cn(
                  "flex shrink-0 items-center gap-2 px-3 py-2 font-isidora text-[12px] leading-4 font-semibold whitespace-nowrap",
                  on ? "bg-dn-black text-white" : "bg-dn-beige text-dn-black",
                )}
              >
                <span className={on ? "text-dn-silver" : "text-dn-muted"}>{c.n}</span>
                {c.label}
              </a>
            );
          })}
        </div>
      </nav>

      <div className="flex items-start gap-6">
        <aside className="cs-rail hidden w-60 shrink-0 flex-col gap-6 lg:flex">
          <nav aria-label="Grading report" className="flex flex-col p-5 ring-1 ring-dn-black ring-inset">
            <p className="font-isidora text-[10px] leading-3 font-bold tracking-[0.14em] text-dn-black">{dinova.report.title}</p>
            <p className="mt-1 mb-4 font-isidora text-[11px] leading-3 font-medium text-dn-muted">{dinova.report.no}</p>
            {dinova.chapters.map((c) => {
              const on = active === c.id;
              return (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  aria-current={on ? "true" : undefined}
                  className={cn(
                    "-mx-3 flex flex-col gap-1 px-3 py-2.5 transition-colors duration-500 ease-out-soft",
                    on ? "bg-dn-black" : "hover:bg-dn-beige",
                  )}
                >
                  <span className="flex justify-between font-isidora text-[9px] leading-3 font-bold tracking-[0.14em]">
                    <span className={on ? "text-dn-silver" : "text-dn-muted"}>{c.grade}</span>
                    <span className={on ? "text-white" : "text-dn-muted"}>{"star" in c ? `★ ${c.n}` : c.n}</span>
                  </span>
                  <span className={cn("font-isidora text-[14px] leading-4 font-semibold", on ? "text-white" : "text-dn-black")}>{c.label}</span>
                </a>
              );
            })}
            <div className="mt-4 flex items-center justify-between border-t border-dn-black pt-3">
              <span aria-hidden className="font-isidora text-[24px] leading-7 font-bold text-dn-black">
                ◇
              </span>
              <span className="font-isidora text-[9px] leading-3 font-bold tracking-[0.14em] text-dn-black">{dinova.report.stamp}</span>
            </div>
          </nav>
          <p className="font-note text-[20px] leading-5 font-bold text-dn-muted">{dinova.report.note}</p>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-24 lg:gap-[280px] lg:px-10">{children}</div>
      </div>
    </div>
  );
}
