"use client";

import { useEffect, useRef, useState } from "react";
import type { NavGroup } from "@/content/case-studies/subrate";
import { cn } from "@/lib/cn";

/**
 * Figma "Mission control shell": a sticky chapter sidebar (desktop) beside the
 * light content panel. Phones get a sticky row of chapter chips instead.
 * The active item follows the chapter in view.
 */
export function CaseStudyShell({
  groups,
  title,
  mark,
  owner,
  children,
}: {
  groups: readonly NavGroup[];
  title: string;
  mark: string;
  owner: { initials: string; name: string; role: string };
  children: React.ReactNode;
}) {
  const items = groups.flatMap((g) => g.items);
  const [active, setActive] = useState(items[0]?.id);
  const chipsRef = useRef<HTMLDivElement>(null);

  // Scroll-spy: the chapter crossing the upper-middle of the viewport is active.
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groups]);

  // Keep the active chip visible in the phone chip row.
  useEffect(() => {
    const row = chipsRef.current;
    const chip = row?.querySelector<HTMLElement>(`[data-chip="${active}"]`);
    if (!row || !chip) return;
    row.scrollTo({ left: chip.offsetLeft - 20, behavior: "smooth" });
  }, [active]);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-16">
      {/* Phones / tablets: sticky chapter chips under the nav. */}
      <nav
        aria-label="Chapters"
        className="cs-chips sticky z-30 -mx-5 mb-4 bg-cs-page/90 py-2 backdrop-blur-md lg:hidden"
      >
        <div ref={chipsRef} className="scroller-x flex gap-2 px-5">
          {items.map((it) => (
            <a
              key={it.id}
              href={`#${it.id}`}
              data-chip={it.id}
              aria-current={active === it.id ? "true" : undefined}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-pill px-4 py-3 type-ui-s whitespace-nowrap transition-colors duration-500 ease-out-soft",
                active === it.id ? "bg-cs-card text-cs-ink" : "bg-cs-surface-2 text-white",
              )}
            >
              <span className="type-mono text-cs-muted">{it.n}</span>
              {it.label}
            </a>
          ))}
        </div>
      </nav>

      <div className="flex items-start gap-4">
        {/* Desktop sidebar */}
        <aside className="cs-rail hidden w-60 shrink-0 flex-col gap-6 lg:flex">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mark} alt="" width={40} height={40} className="size-10" />
            <p className="font-cs-wide text-[20px] leading-7 text-white">{title}</p>
          </div>
          <nav aria-label="Chapters" className="flex flex-col gap-6">
            {groups.map((g) => (
              <div key={g.label} className="flex flex-col gap-1">
                <p className="type-mono text-cs-muted">{g.label}</p>
                {g.items.map((it) => {
                  const on = active === it.id;
                  return (
                    <a
                      key={it.id}
                      href={`#${it.id}`}
                      aria-current={on ? "true" : undefined}
                      className={cn(
                        "flex min-h-10 items-center justify-between gap-2 rounded-[12px] px-4 py-2 transition-colors duration-500 ease-out-soft",
                        on ? "bg-cs-card" : "hover:bg-cs-surface-2",
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span className="type-mono text-cs-muted">{it.n}</span>
                        <span className={cn("type-ui-s", on ? "text-cs-ink" : "text-white")}>{it.label}</span>
                      </span>
                      {(it.star || it.badge) && (
                        <span
                          className={cn(
                            "rounded-[8px] px-2 py-1 type-ui-strong-xs text-cs-ink",
                            it.star ? "bg-cs-accent" : "bg-cs-accent-soft",
                          )}
                        >
                          {it.star ? "★" : it.badge}
                        </span>
                      )}
                    </a>
                  );
                })}
              </div>
            ))}
          </nav>
          <div className="flex items-center gap-3 rounded-lg bg-cs-card p-3">
            <span className="flex size-8 items-center justify-center rounded-full bg-cs-accent text-[12px] leading-4 font-bold text-cs-ink">
              {owner.initials}
            </span>
            <span className="flex flex-col">
              <span className="type-ui-strong-s text-cs-ink">{owner.name}</span>
              <span className="type-ui-xs text-cs-muted">{owner.role}</span>
            </span>
          </div>
        </aside>

        {/* Content panel */}
        <div className="flex min-w-0 flex-1 flex-col gap-16 rounded-2xl bg-cs-panel p-4 md:p-6 lg:gap-[120px] lg:rounded-[40px] lg:p-10">
          {children}
        </div>
      </div>
    </div>
  );
}
