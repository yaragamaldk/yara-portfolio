"use client";

import { useEffect, useRef } from "react";
import { useScrollSpy } from "@/components/case-study/useScrollSpy";
import { polo } from "@/content/case-studies/polo-avenue";
import { cn } from "@/lib/cn";

const ids = polo.chapters.map((c) => c.id);

/** Figma "The Edit — swing tag (sticky)": a boutique swing tag; the piece in view is blushed. */
export function PoSwingTag({ children }: { children: React.ReactNode }) {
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
      <nav aria-label="The Edit" className="cs-chips sticky z-30 -mx-5 mb-6 bg-po-page/95 py-2 lg:hidden">
        <div ref={chipsRef} className="scroller-x flex gap-2 px-5">
          {polo.chapters.map((c) => {
            const on = active === c.id;
            return (
              <a
                key={c.id}
                href={`#${c.id}`}
                data-chip={c.id}
                className={cn(
                  "flex shrink-0 items-center gap-2 px-3 py-2 font-sans text-[12px] leading-4 whitespace-nowrap ring-1 ring-inset",
                  on ? "bg-po-blush font-medium text-po-ink ring-po-red/40" : "bg-po-card text-po-ink ring-po-line",
                )}
              >
                <span className="font-semibold text-po-red">{c.n}</span>
                {c.label}
              </a>
            );
          })}
        </div>
      </nav>

      <div className="flex items-start gap-6">
        <aside className="cs-rail hidden w-60 shrink-0 flex-col gap-6 lg:flex">
          <nav aria-label="The Edit" className="flex flex-col bg-po-card px-6 pb-4 ring-1 ring-po-line ring-inset">
            <div className="flex h-8 items-center justify-center">
              <span aria-hidden className="size-3 rounded-full bg-po-page ring-1 ring-po-line" />
            </div>
            <div className="flex flex-col gap-2 pb-4">
              <p className="font-sans text-[10px] leading-3 font-semibold tracking-[0.12em] text-po-red">{polo.tag.house}</p>
              <p className="font-sans text-[32px] leading-10 font-light text-po-ink">{polo.tag.title}</p>
              <p className="font-sans text-[12px] leading-4 text-po-muted">{polo.tag.sub}</p>
            </div>
            {polo.chapters.map((c) => {
              const on = active === c.id;
              return (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  aria-current={on ? "true" : undefined}
                  className={cn(
                    "-mx-2 flex min-h-12 items-center gap-3 px-2 py-2 transition-colors duration-500 ease-out-soft",
                    on ? "bg-po-blush" : "hover:bg-po-page",
                  )}
                >
                  <span className="w-4 font-sans text-[12px] leading-4 font-semibold text-po-red">{c.n}</span>
                  <span className={cn("flex-1 font-sans text-[14px] leading-4 text-po-ink", on && "font-medium")}>{c.label}</span>
                  {"star" in c && <span className="font-sans text-[12px] text-po-red">★</span>}
                </a>
              );
            })}
            <div className="flex items-center justify-between border-t border-po-line pt-4 font-sans text-[10px] leading-3 font-semibold tracking-[0.12em]">
              <span className="text-po-muted">{polo.tag.size[0]}</span>
              <span className="text-po-ink">{polo.tag.size[1]}</span>
            </div>
          </nav>
          <p className="font-note text-[20px] leading-5 font-bold text-po-muted">{polo.tag.note}</p>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-24 lg:gap-[240px] lg:px-10">{children}</div>
      </div>
    </div>
  );
}
