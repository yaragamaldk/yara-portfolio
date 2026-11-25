"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FilterBar } from "@/components/ui/FilterBar";
import { Icon } from "@/components/ui/Icon";
import { categories, projectHref, projects, projectsIn, type Category, type Project } from "@/content/projects";
import { workPage, type WorkPageFilter } from "@/content/work";
import { workReels } from "@/content/work-reels";
import { caseStudyAsset } from "@/lib/case-study-asset";
import { ProgramFeed } from "./ProgramFeed";
import { icons } from "@/lib/assets";
import { cn } from "@/lib/cn";

const { suite } = workPage;
const total = projects.length;
const pad = (n: number) => String(n).padStart(2, "0");

/** Fake timecode — each clip is "4 seconds" further along the sequence. */
const timecode = (i: number) => `00:${pad(Math.floor((i * 4) / 60))}:${pad((i * 4) % 60)}:00`;
const categoryOf = (p: Project) => categories.find((c) => c.label === p.categories[0])!;
const trackNo = (c: Category) => pad(categories.indexOf(c) + 1);

/**
 * /work — "The Edit Suite". Every project is a clip on a four-track timeline
 * (one track per category). Picking a clip plays it in the program monitor.
 * Desktop: monitor + clip info, full timeline below.
 * Mobile: monitor, a track filter, then each track's clips (first few, then "+ N more").
 */
export function WorkSuite() {
  const [index, setIndex] = useState(0);
  const [filter, setFilter] = useState<WorkPageFilter>("All work");
  const [expanded, setExpanded] = useState<Partial<Record<Category["id"], boolean>>>({});
  const [playing, setPlaying] = useState(false);
  const monitorRef = useRef<HTMLDivElement>(null);

  const project = projects[index];
  const category = categoryOf(project);

  // Showreel: step through every project, looping, until paused.
  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => {
      const next = (index + 1) % total;
      setIndex(next);
      setExpanded((x) => ({ ...x, [categoryOf(projects[next]).id]: true }));
    }, suite.clipMs);
    return () => window.clearTimeout(t);
  }, [playing, index]);

  // Pause when the tab is hidden, so it doesn't race ahead in the background.
  useEffect(() => {
    const onVis = () => document.hidden && setPlaying(false);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  /** Select a clip and make sure its track is open on mobile. Picking by hand stops the showreel. */
  const select = (i: number, scroll = false) => {
    setPlaying(false);
    const next = (i + total) % total;
    const c = categoryOf(projects[next]);
    setIndex(next);
    setExpanded((x) => ({ ...x, [c.id]: true }));
    if (filter !== "All work" && filter !== c.label) setFilter(c.label);
    if (scroll) monitorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Homepage / footer links land on "/work#<project>" or "/work#<category>".
  useEffect(() => {
    const onHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const p = projects.findIndex((x) => x.slug === id);
      if (p >= 0) return select(p, true);
      const c = categories.find((x) => x.id === id);
      if (c) {
        setFilter(c.label);
        select(
          projects.findIndex((x) => x.categories[0] === c.label),
          true,
        );
      }
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section aria-label="Projects" className="container-page pb-20 lg:pb-[120px]">
      <div className="flex flex-col gap-6 lg:gap-4">
        <div ref={monitorRef} className="scroll-mt-28 lg:scroll-mt-40">
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
            <Monitor
              project={project}
              index={index}
              playing={playing}
              onPlay={() => setPlaying((p) => !p)}
              onPrev={() => select(index - 1)}
              onNext={() => select(index + 1)}
            />
            <ClipInfo
              category={category}
              index={index}
              onPrev={() => select(index - 1)}
              onNext={() => select(index + 1)}
            />
          </div>
        </div>

        <DesktopTimeline index={index} onPick={(i) => select(i)} />

        <MobileBin
          index={index}
          filter={filter}
          onFilter={setFilter}
          expanded={expanded}
          onToggle={(id) => setExpanded((x) => ({ ...x, [id]: !x[id] }))}
          onPick={(i) => select(i, true)}
        />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------ */

function Monitor({
  project,
  index,
  playing,
  onPlay,
  onPrev,
  onNext,
}: {
  project: Project;
  index: number;
  playing: boolean;
  onPlay: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-surface-2 p-4 lg:gap-4 lg:p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="min-w-0 truncate type-mono text-fg-muted">
          {suite.program} · <span className="text-fg">{project.title.toUpperCase()}</span>
        </p>
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onPlay}
            aria-pressed={playing}
            aria-label={playing ? suite.pauseLabel : suite.playLabel}
            className={cn(
              "flex items-center gap-2 rounded-pill px-3 py-2 type-mono ring-1 transition-colors duration-500 ease-out-soft ring-inset",
              playing ? "text-accent ring-accent" : "text-fg ring-line hover:bg-surface-3",
            )}
          >
            <Icon src={playing ? icons.pause12Light : icons.play12Light} size={12} />
            {playing ? suite.pause : suite.play}
          </button>
          <p className="type-mono text-accent max-lg:hidden">{timecode(index)}</p>
        </div>
      </div>
      <div className="h-px w-full bg-surface-3" />

      {/* Screen */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-surface-1 lg:aspect-video">
        {workReels[project.slug] ? (
          <div key={project.slug} className="absolute inset-0 animate-fade-swap">
            <ProgramFeed frames={workReels[project.slug]!} title={project.title} startSeconds={index * 4} />
          </div>
        ) : (
          <Image
            key={project.slug}
            src={project.image}
            alt={`${project.title} on a laptop`}
            width={2016}
            height={1270}
            sizes="(min-width: 1024px) 860px, 100vw"
            priority={index === 0}
            className="absolute inset-0 m-auto h-auto w-[90%] animate-fade-swap lg:w-[84%]"
          />
        )}
        {/* Showreel progress — one fill per clip. */}
        {playing && (
          <span
            key={index}
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-1 origin-left animate-clip-progress bg-accent motion-reduce:hidden"
            style={{ "--clip-duration": `${suite.clipMs}ms` } as React.CSSProperties}
          />
        )}
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 flex-col gap-1" aria-live="polite">
          <h2 className="type-h4 text-fg lg:type-h2">{project.title.toUpperCase()}</h2>
          <p className="type-ui-s text-fg-muted">{project.subtitle}</p>
        </div>

        {/* Desktop: the clip's own CTA. Mobile: prev · open · next. */}
        <Button href={projectHref(project.slug)} icon={icons.arrowRight20Dark} className="max-lg:hidden">
          {project.cta}
        </Button>
        <div className="flex items-center gap-2 lg:hidden">
          <StepButton direction="prev" onClick={onPrev} />
          <Button href={projectHref(project.slug)} icon={icons.arrowRight20Dark} className="flex-1">
            {suite.open}
          </Button>
          <StepButton direction="next" onClick={onNext} />
        </div>
      </div>
    </div>
  );
}

function StepButton({ direction, onClick }: { direction: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous project" : "Next project"}
      className="flex size-12 shrink-0 items-center justify-center rounded-pill ring-1 ring-line transition-colors duration-500 ease-out-soft ring-inset hover:bg-surface-3"
    >
      <Icon src={icons.arrowRight20Light} className={cn(direction === "prev" && "rotate-180")} />
    </button>
  );
}

function ClipInfo({
  category,
  index,
  onPrev,
  onNext,
}: {
  category: Category;
  index: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  const rows = [
    [suite.labels.track, `${trackNo(category)} / ${pad(categories.length)}`],
    [suite.labels.category, category.label],
    [suite.labels.clip, `${pad(index + 1)} / ${pad(total)}`],
  ];
  return (
    <aside aria-label={suite.clipInfo} className="hidden flex-col gap-5 rounded-2xl bg-surface-2 p-6 lg:flex">
      <p className="type-mono text-fg-muted">{suite.clipInfo}</p>
      <dl className="flex flex-col gap-4">
        {rows.map(([label, value], i) => (
          <div key={label} className={cn("flex flex-col gap-2", i < rows.length - 1 && "border-b border-line pb-4")}>
            <dt className="type-mono-s text-fg-muted">{label}</dt>
            <dd className="type-ui-strong-m text-fg">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="type-body-s text-fg-muted">{category.blurb}</p>
      <div className="mt-auto flex gap-2">
        <Button variant="secondary" onClick={onPrev} block className="flex-1">
          {suite.prev}
        </Button>
        <Button variant="secondary" onClick={onNext} icon={icons.arrowRight20Light} block className="flex-1">
          {suite.next}
        </Button>
      </div>
    </aside>
  );
}

/* ------------------------------------------------------------------------ */

function DesktopTimeline({ index, onPick }: { index: number; onPick: (i: number) => void }) {
  return (
    <div className="hidden flex-col gap-3 rounded-2xl bg-surface-2 p-5 lg:flex">
      <div className="flex items-center justify-between gap-2">
        <p className="type-mono text-fg-muted">{suite.timeline}</p>
        <p className="type-mono text-fg-muted">{suite.hint}</p>
      </div>
      <div className="h-px w-full bg-surface-3" />

      {categories.map((c) => (
        <div key={c.id} className="grid grid-cols-[200px_minmax(0,1fr)] items-center gap-3">
          <div className="flex flex-col gap-1">
            <span className="type-mono text-accent">{trackNo(c)}</span>
            <span className="flex items-baseline gap-2">
              <span className="type-ui-strong-s text-fg">{c.label}</span>
              <span className="type-mono-s text-fg-muted">{suite.tracks[c.id].code}</span>
            </span>
          </div>
          <div role="group" aria-label={c.label} className="scroller-x flex gap-1.5 rounded-lg bg-surface-1 p-1.5">
            {projectsIn(c.label).map((p) => {
              const i = projects.indexOf(p);
              const on = i === index;
              return (
                <button
                  key={p.slug}
                  type="button"
                  aria-pressed={on}
                  onClick={() => onPick(i)}
                  className={cn(
                    "flex h-12 flex-auto items-center rounded-[8px] px-3 text-left type-mono transition-colors duration-500 ease-out-soft",
                    on ? "bg-accent text-on-accent" : "bg-surface-3 text-fg hover:text-accent",
                  )}
                >
                  {/* Long names wrap to a second line instead of being cut off. */}
                  <span className="line-clamp-2">{p.title.toUpperCase()}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <p className="self-end pt-1 type-note text-accent">{suite.note}</p>
    </div>
  );
}

/* ------------------------------------------------------------------------ */

function MobileBin({
  index,
  filter,
  onFilter,
  expanded,
  onToggle,
  onPick,
}: {
  index: number;
  filter: WorkPageFilter;
  onFilter: (f: WorkPageFilter) => void;
  expanded: Partial<Record<Category["id"], boolean>>;
  onToggle: (id: Category["id"]) => void;
  onPick: (i: number) => void;
}) {
  const counts = Object.fromEntries(
    workPage.filters.map((f) => [f, f === "All work" ? total : projectsIn(f).length]),
  ) as Record<WorkPageFilter, number>;
  const shown = filter === "All work" ? categories : categories.filter((c) => c.label === filter);

  return (
    <div className="flex flex-col gap-8 lg:hidden">
      <FilterBar options={workPage.filters} value={filter} onChange={onFilter} label="Show track" counts={counts} />

      <div key={filter} className="flex animate-fade-swap flex-col gap-8">
        {shown.map((c) => {
          const items = projectsIn(c.label);
          const canToggle = filter === "All work" && items.length > suite.mobileFirst;
          const open = !canToggle || !!expanded[c.id];
          const visible = open ? items : items.slice(0, suite.mobileFirst);
          const titleId = `${c.id}-track`;
          return (
            <section key={c.id} id={c.id} aria-labelledby={titleId} className="flex scroll-mt-28 flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2 border-b border-line pb-3">
                <h3 id={titleId} className="type-ui-strong-m text-fg">
                  <span className="mr-2 type-mono text-accent">{trackNo(c)}</span>
                  {c.label}
                </h3>
                <span className="type-mono text-fg-muted">{items.length}</span>
              </div>

              <ul className="flex flex-col gap-2">
                {visible.map((p) => {
                  const i = projects.indexOf(p);
                  const on = i === index;
                  return (
                    <li key={p.slug}>
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => onPick(i)}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-xl p-2 pr-3 text-left transition-colors duration-500 ease-out-soft",
                          on ? "bg-accent text-on-accent" : "bg-surface-2 text-fg",
                        )}
                      >
                        <span className="relative h-12 w-[76px] shrink-0 overflow-hidden rounded-[8px] bg-surface-1">
                          {workReels[p.slug] ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={caseStudyAsset(workReels[p.slug]![0])}
                              alt=""
                              loading="lazy"
                              decoding="async"
                              className="absolute inset-0 size-full object-cover object-top"
                            />
                          ) : (
                            <Image
                              src={p.image}
                              alt=""
                              width={2016}
                              height={1270}
                              sizes="76px"
                              className="absolute inset-0 m-auto h-auto w-[92%]"
                            />
                          )}
                        </span>
                        <span className="flex min-w-0 flex-1 flex-col gap-1">
                          <span className="type-ui-strong-s">{p.title}</span>
                          <span className={cn("truncate type-ui-xs", on ? "text-on-accent" : "text-fg-muted")}>
                            {p.subtitle}
                          </span>
                        </span>
                        <span className="type-mono">{pad(i + 1)}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {canToggle && (
                <Button
                  variant="secondary"
                  onClick={() => onToggle(c.id)}
                  icon={icons.arrowDown20Light}
                  block
                  className={cn("mt-2", open && "[&_img]:rotate-180")}
                >
                  {open ? suite.less : suite.more(items.length - suite.mobileFirst, suite.tracks[c.id].noun)}
                </Button>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
