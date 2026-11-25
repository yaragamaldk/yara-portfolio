"use client";

import { Crumb } from "@/components/case-study/Crumb";
import { useEffect, useRef, useState } from "react";
import { Shot } from "@/components/case-study/ui";
import { CaseStudyShell } from "@/components/case-study/CaseStudyShell";
import { Icon } from "@/components/ui/Icon";
import { subrate, type SubrateView } from "@/content/case-studies/subrate";
import { icons } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { DashboardStory } from "./DashboardStory";
import { WebsiteStory } from "./WebsiteStory";

/**
 * /work/subrate — Figma "03 — Case study /work/subrate" (dashboard 2032:13359,
 * website 2032:14472). One page, two stories: the hero's switcher (and the CTA
 * at the end of each story) flips between them and keeps ?view= in the URL.
 */
export function SubrateCaseStudy() {
  const [view, setView] = useState<SubrateView>("dashboard");
  const shellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get("view");
    if (v === "website") setView("website");
  }, []);

  const switchTo = (v: SubrateView, scrollToStory = false) => {
    setView(v);
    const url = new URL(window.location.href);
    if (v === "website") url.searchParams.set("view", "website");
    else url.searchParams.delete("view");
    window.history.replaceState(null, "", url);
    if (scrollToStory)
      requestAnimationFrame(() => shellRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const v = subrate.views[view];

  return (
    <>
      {/* Hero */}
      <section
        aria-labelledby="cs-title"
        className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 pt-8 pb-12 lg:gap-[92px] lg:px-16 lg:pt-16 lg:pb-16"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <Crumb className="type-mono text-cs-muted" text={subrate.crumb} />
          <ul className="flex flex-wrap gap-2">
            <li className="rounded-pill bg-cs-accent-deep px-3 py-2 type-ui-strong-xs text-cs-accent">
              {subrate.live}
            </li>
            {subrate.tags.map((t) => (
              <li key={t} className="rounded-pill bg-cs-surface-2 px-3 py-2 type-ui-xs text-white">
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-[108px]">
          <h1 id="cs-title">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={subrate.logo} alt={subrate.name} width={614} height={160} className="h-16 w-auto lg:h-40" />
          </h1>
          <div key={view} className="flex animate-fade-swap flex-col gap-6 lg:max-w-[591px]">
            <p className="type-body text-white lg:type-body-l">{v.intro}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              {v.privateNote && (
                <span className="flex items-center justify-center rounded-[8px] px-6 py-4 type-ui-strong-m text-cs-muted ring-1 ring-[#424242] ring-inset">
                  {v.privateNote}
                </span>
              )}
              {subrate.websiteUrl ? (
                <a
                  href={subrate.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-[8px] bg-cs-accent px-6 py-4 type-ui-strong-m text-cs-ink"
                >
                  Visit the website <Icon src={icons.diagonalArrow16Dark} size={16} />
                </a>
              ) : (
                <span
                  aria-disabled
                  className="flex items-center justify-center gap-2 rounded-[8px] bg-cs-accent px-6 py-4 type-ui-strong-m text-cs-ink"
                >
                  {subrate.websiteLabel} <Icon src={icons.diagonalArrow16Dark} size={16} />
                </span>
              )}
            </div>
          </div>
        </div>

        {/* KPI cards — MY ROLE · CLIENT · SCOPE · YEAR (same four on every case study) */}
        <dl key={`kpi-${view}`} className="grid animate-fade-swap grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {v.kpis.map((k) => (
            <div
              key={k.label}
              className="flex flex-col gap-2 rounded-2xl bg-cs-surface p-5 ring-1 ring-cs-line ring-inset lg:p-6"
            >
              <dt className="type-mono text-cs-muted">{k.label}</dt>
              <dd className="flex flex-col gap-2">
                <span className="type-ui-strong-m text-white lg:type-ui-strong-l">{k.value}</span>
                <span className="type-ui-xs text-cs-muted lg:type-ui-s">{k.detail}</span>
              </dd>
            </div>
          ))}
        </dl>

        {/* Cover — product switcher */}
        <div className="flex flex-col items-center gap-4 rounded-2xl bg-cs-surface p-3 ring-1 ring-cs-line ring-inset lg:gap-6 lg:rounded-[40px] lg:p-6">
          <Switcher view={view} onChange={(nv) => switchTo(nv)} />
          <div className="w-full overflow-hidden rounded-lg">
            <Shot
              key={view}
              src={v.cover.src}
              alt={v.cover.alt}
              sizes="(min-width: 1440px) 1262px, 100vw"
              priority
              className="animate-fade-swap"
            />
          </div>
        </div>
      </section>

      <div ref={shellRef} className="scroll-mt-28 pb-16 lg:scroll-mt-32 lg:pb-[120px]">
        <CaseStudyShell
          key={view}
          groups={subrate.sidebar[view]}
          title={subrate.sidebar.title}
          mark={subrate.mark}
          owner={subrate.sidebar.owner}
        >
          {view === "dashboard" ? (
            <DashboardStory onSwitch={() => switchTo("website", true)} />
          ) : (
            <WebsiteStory onSwitch={() => switchTo("dashboard", true)} />
          )}
        </CaseStudyShell>
      </div>
    </>
  );
}

function Switcher({ view, onChange }: { view: SubrateView; onChange: (v: SubrateView) => void }) {
  return (
    <div
      role="tablist"
      aria-label="Story"
      className="flex w-full rounded-pill bg-cs-surface p-1 ring-1 ring-cs-line-2 ring-inset sm:w-auto"
    >
      {(["dashboard", "website"] as const).map((k) => (
        <button
          key={k}
          type="button"
          role="tab"
          aria-selected={view === k}
          onClick={() => onChange(k)}
          className={cn(
            "flex-1 rounded-pill px-3 py-3 type-ui-strong-xs transition-colors duration-500 ease-out-soft sm:px-5 sm:type-ui-strong-s sm:whitespace-nowrap",
            view === k ? "bg-cs-accent text-cs-ink" : "text-cs-muted hover:text-white",
          )}
        >
          {subrate.views[k].tab}
        </button>
      ))}
    </div>
  );
}
