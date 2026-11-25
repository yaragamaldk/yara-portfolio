"use client";

import { useEffect, useRef } from "react";
import { useScrollSpy } from "@/components/case-study/useScrollSpy";
import { projecx } from "@/content/case-studies/projecx";
import { cn } from "@/lib/cn";
import { Braces } from "./ui";

const ids = projecx.chapters.map((c) => c.id);

/** Figma "{ Index } (sticky)": every chapter in braces; the open one turns lime. Phones get a chip row. */
export function PxIndex({ children }: { children: React.ReactNode }) {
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
      <nav aria-label="Index" className="cs-chips sticky z-30 -mx-5 mb-6 bg-px-page/95 py-2 lg:hidden">
        <div ref={chipsRef} className="scroller-x flex gap-2 px-5">
          {projecx.chapters.map((c) => (
            <Item key={c.id} chapter={c} on={active === c.id} chip />
          ))}
        </div>
      </nav>

      <div className="flex items-start gap-6">
        <aside className="cs-rail hidden w-60 shrink-0 flex-col gap-4 lg:flex">
          <Braces>{projecx.index.title}</Braces>
          <nav aria-label="Index" className="flex flex-col gap-1 rounded-2xl bg-px-card p-2 ring-1 ring-px-line ring-inset">
            {projecx.chapters.map((c) => (
              <Item key={c.id} chapter={c} on={active === c.id} />
            ))}
          </nav>
          <p className="font-note text-[20px] leading-5 font-bold text-px-lime">{projecx.index.note}</p>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-20 lg:gap-[120px] lg:px-10">{children}</div>
      </div>
    </div>
  );
}

function Item({ chapter: c, on, chip = false }: { chapter: (typeof projecx.chapters)[number]; on: boolean; chip?: boolean }) {
  return (
    <a
      href={`#${c.id}`}
      data-chip={chip ? c.id : undefined}
      aria-current={on ? "true" : undefined}
      className={cn(
        "flex items-center gap-2 rounded-lg p-3 transition-colors duration-500 ease-out-soft",
        chip && "shrink-0 whitespace-nowrap ring-1 ring-px-line ring-inset",
        on ? "bg-px-lime ring-px-lime" : cn("hover:bg-px-line", chip && "bg-px-card"),
      )}
    >
      <span className={cn("shrink-0 font-px text-[14px] leading-5 font-light", on ? "text-black" : "text-px-muted")}>
        <span className={on ? "text-black" : "text-px-lime"}>{"{"}</span> {c.n}{" "}
        <span className={on ? "text-black" : "text-px-lime"}>{"}"}</span>
      </span>
      <span className={cn("text-[14px] leading-5", on ? "font-px font-semibold text-black" : "font-sans font-medium text-white")}>
        {c.label}
        {"star" in c && c.star ? " ★" : ""}
      </span>
    </a>
  );
}
