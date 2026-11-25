"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { timeline } from "@/content/home";
import { icons } from "@/lib/assets";
import { cn } from "@/lib/cn";

type Chapter = (typeof timeline.chapters)[number];

const chapterAt = (x: number): Chapter =>
  [...timeline.chapters].reverse().find((c) => x >= c.from) ?? timeline.chapters[0];

/** Extra scroll distance (px) the timeline stays pinned for while the playhead scrubs. */
const PIN_DISTANCE = 900;

/**
 * Story timeline v4 (Figma 2096:13190) — an editing-software timeline of Yara's
 * career, with a "Now playing" readout for the chapter under the playhead.
 *
 * Desktop: the timeline pins in place while the visitor scrolls PIN_DISTANCE px,
 * and that scroll scrubs the playhead from 2021 to the latest chapter.
 * Everywhere: drag the playhead's head, or press/drag on the tracks, to scrub by
 * hand; arrow keys jump between chapters.
 * Below 1024px a compact version (MobileTimeline) shows the whole timeline at
 * screen width: tap a chapter or drag the playhead, and the readout in the same frame follows.
 */
export function StoryTimeline() {
  const pinRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const playheadRef = useRef<HTMLDivElement>(null);
  const [chapter, setChapter] = useState<Chapter>(chapterAt(timeline.playheadDefault));
  const [dragging, setDragging] = useState(false);
  // Imperative handle so pointer/keyboard handlers can move the playhead.
  const moveTo = useRef<(x: number, fast?: boolean) => void>(() => {});

  useEffect(() => {
    const pin = pinRef.current;
    const sticky = stickyRef.current;
    const card = cardRef.current;
    const playhead = playheadRef.current;
    if (!pin || !sticky || !card || !playhead) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pinned = window.matchMedia("(min-width: 1064px)");
    const [min, max] = timeline.playheadRange;

    let current: number = timeline.playheadDefault;
    let target = current;
    let ease = 0.08;
    let frame = 0;
    let manual = false; // true after the visitor drags; scroll takes over again once the pin is left
    let shownId: string = chapterAt(current).id;

    // Scroll progress 0 → 1 through the pinned stretch (desktop) or the viewport (mobile).
    const scrollProgress = () => {
      if (pinned.matches) {
        const stickyTop = parseFloat(getComputedStyle(sticky).top) || 0;
        return (stickyTop - pin.getBoundingClientRect().top) / PIN_DISTANCE;
      }
      const { top } = card.getBoundingClientRect();
      const vh = window.innerHeight;
      return (vh * 0.6 - top) / (vh * 0.5);
    };

    const render = () => {
      playhead.style.transform = `translate3d(${current}px, 0, 0)`;
      const next = chapterAt(current);
      if (next.id !== shownId) {
        shownId = next.id;
        setChapter(next);
      }
    };
    const tick = () => {
      current += (target - current) * (reduced ? 1 : ease);
      if (Math.abs(target - current) < 0.1) current = target;
      render();
      frame = current === target ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    moveTo.current = (x, fast = false) => {
      manual = true;
      ease = fast ? 0.35 : 0.12;
      target = Math.min(max, Math.max(min, x));
      kick();
    };

    const onScroll = () => {
      const p = scrollProgress();
      if (manual && (p <= 0 || p >= 1)) manual = false; // left the pinned stretch → hand back to scroll
      if (manual) return;
      ease = 0.08;
      target = min + Math.min(1, Math.max(0, p)) * (max - min);
      kick();
    };

    onScroll();
    current = target;
    render();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* ----------------------------- manual scrubbing ---------------------------- */

  // x in track-row coordinates (the card has 20px padding).
  const xFromPointer = (clientX: number) => clientX - (cardRef.current?.getBoundingClientRect().left ?? 0) - 20;

  const onScrubStart = (e: React.PointerEvent<HTMLDivElement>) => {
    // On touch, only the playhead head scrubs — the rest of the timeline swipes sideways.
    const onHead = (e.target as HTMLElement).closest("[data-playhead-head]");
    if (e.pointerType === "touch" && !onHead) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    moveTo.current(xFromPointer(e.clientX), true);
  };
  const onScrubMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) moveTo.current(xFromPointer(e.clientX), true);
  };
  const onScrubEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    setDragging(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const i = timeline.chapters.findIndex((c) => c.id === chapter.id);
    const go = (j: number) => {
      const c = timeline.chapters[Math.min(timeline.chapters.length - 1, Math.max(0, j))];
      moveTo.current(c.from + 24);
      e.preventDefault();
    };
    if (e.key === "ArrowRight" || e.key === "ArrowUp") go(i + 1);
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") go(i - 1);
    if (e.key === "Home") go(0);
    if (e.key === "End") go(timeline.chapters.length - 1);
  };

  return (
    <>
      {/* Pin track: on desktop the card sticks while the spacer below scrolls past. */}
      <div ref={pinRef} className="hidden lg:block">
        <div
          ref={stickyRef}
          className="scroller-x rounded-lg min-[1064px]:sticky min-[1064px]:top-[max(144px,calc(50vh-256px))] min-[1064px]:overflow-visible lg:rounded-2xl"
        >
          <div ref={cardRef} className="relative flex w-[1024px] flex-col gap-3 rounded-2xl bg-surface-2 p-5">
            {/* Header */}
            <div className="flex items-center justify-between gap-2">
              <p className="type-mono text-fg-muted">{timeline.file}</p>
              <p className="flex items-center gap-2 type-mono text-fg">
                <Icon src={icons.play12Light} size={12} />
                {timeline.timecode}
              </p>
            </div>
            <div className="h-px w-full bg-surface-3" />

            <Ruler />

            <Track label="V3" height="h-10">
              {timeline.tracks.projects.map((clip) => (
                <span
                  key={clip.label}
                  className={cn(
                    "absolute top-0 flex h-10 items-center overflow-hidden rounded-[8px] border bg-line-subtle px-3 type-mono-s whitespace-nowrap text-fg",
                    "highlight" in clip && clip.highlight ? "border-accent" : "border-line",
                  )}
                  style={{ left: clip.x, width: "w" in clip ? clip.w : undefined }}
                >
                  {clip.label}
                </span>
              ))}
            </Track>

            <Track label="V2" height="h-12">
              <span
                className="absolute top-0 flex h-12 items-center overflow-hidden rounded-[8px] bg-accent px-3 type-mono whitespace-nowrap text-on-accent"
                style={{ left: timeline.tracks.focus.x, width: timeline.tracks.focus.w }}
              >
                {timeline.tracks.focus.label}
              </span>
            </Track>

            <Track label="V1" height="h-12">
              {timeline.tracks.career.map((clip) => (
                <span
                  key={clip.label}
                  className={cn(
                    "absolute top-0 flex h-12 items-center overflow-hidden rounded-[8px] px-3",
                    clip.kind === "clip" && "bg-surface-3 text-fg-muted",
                    clip.kind === "clip-active" && "bg-surface-3 text-fg",
                    clip.kind === "transition" &&
                      "border border-dashed border-fg-muted bg-gradient-to-r from-[#2b2b29] to-[#3b3b36] text-fg-muted",
                    clip.kind === "upcoming" && "border border-dashed border-accent text-accent",
                  )}
                  style={{ left: clip.x, width: clip.w }}
                >
                  <span className="min-w-0 flex-1 truncate type-mono">{clip.label}</span>
                </span>
              ))}
            </Track>

            <Track label="A1" height="h-10" laneClassName="flex items-center gap-1">
              {timeline.waveform.map((h, i) => (
                <span key={i} className="w-0.5 shrink-0 bg-accent" style={{ height: h }} />
              ))}
              {Array.from({ length: timeline.waveformDots }, (_, i) => (
                <span key={`dot-${i}`} className="size-0.5 shrink-0 bg-accent opacity-40" />
              ))}
            </Track>

            <Readout chapter={chapter} />

            {/* Footer */}
            <div className="flex items-center justify-between gap-2">
              <p className="flex items-center gap-2 type-mono text-fg-muted">
                {timeline.scrubHint}
                <Icon src={icons.arrowDown16Muted} size={16} />
              </p>
              <p className="type-mono text-accent">{timeline.chaptersLabel}</p>
            </div>

            {/* Scrub surface over the ruler + tracks: press or drag to move the playhead. */}
            <div
              className={cn(
                "group/scrub absolute inset-x-5 top-[61px] h-[256px] touch-pan-x",
                dragging ? "cursor-grabbing" : "cursor-col-resize",
              )}
              onPointerDown={onScrubStart}
              onPointerMove={onScrubMove}
              onPointerUp={onScrubEnd}
              onPointerCancel={onScrubEnd}
            >
              {/* Playhead — x in track-row coordinates */}
              <div
                ref={playheadRef}
                className="absolute top-[15px] left-0 h-[240px] w-0.5 will-change-transform"
                style={{ transform: `translate3d(${timeline.playheadDefault}px, 0, 0)` }}
              >
                <span className="absolute inset-0 bg-accent" />
                <button
                  type="button"
                  data-playhead-head
                  role="slider"
                  aria-label="Story timeline playhead"
                  aria-valuemin={1}
                  aria-valuemax={timeline.chapters.length}
                  aria-valuenow={timeline.chapters.findIndex((c) => c.id === chapter.id) + 1}
                  aria-valuetext={`${chapter.id} · ${chapter.title}`}
                  onKeyDown={onKeyDown}
                  className={cn(
                    "absolute -top-[14px] left-1/2 flex h-7 w-7 -translate-x-1/2 touch-none items-start justify-center",
                    dragging ? "cursor-grabbing" : "cursor-grab",
                  )}
                >
                  {/* Editor-style playhead head */}
                  <span
                    className={cn(
                      "mt-1 block h-3.5 w-3 bg-accent [clip-path:polygon(0_0,100%_0,100%_62%,50%_100%,0_62%)]",
                      "transition-transform duration-500 ease-out-soft",
                      dragging ? "scale-125" : "group-hover/scrub:scale-110",
                    )}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* Scroll room for the pin (a sticky element can't travel into its parent's padding). */}
        <div aria-hidden className="hidden min-[1064px]:block" style={{ height: PIN_DISTANCE }} />
      </div>

      <MobileTimeline />
    </>
  );
}

/* --------------------------------- pieces --------------------------------- */

function Ruler() {
  const { years, halfTicks, now } = timeline.ruler;
  return (
    <div className="relative h-8 w-full" aria-hidden>
      {years.map((y) => (
        <span key={y.tick}>
          <span className="absolute top-5 h-3 w-px bg-fg-muted" style={{ left: y.tick }} />
          {y.label && (
            <span className="absolute top-0 type-mono-s text-fg-muted" style={{ left: y.text }}>
              {y.label}
            </span>
          )}
        </span>
      ))}
      {halfTicks.map((left) => (
        <span key={left} className="absolute top-[26px] h-1.5 w-px bg-fg-muted" style={{ left }} />
      ))}
      <span className="absolute top-4 h-4 w-0.5 bg-accent" style={{ left: now.tick }} />
      <span className="absolute top-0 type-mono-s text-accent" style={{ left: now.label }}>
        NOW
      </span>
    </div>
  );
}

function Track({
  label,
  height,
  children,
  laneClassName,
}: {
  label: string;
  height: "h-10" | "h-12";
  children: React.ReactNode;
  laneClassName?: string;
}) {
  return (
    <div className="flex w-full items-center gap-1">
      <span
        className={cn("flex w-11 shrink-0 items-center justify-center rounded-[8px] type-mono text-fg-muted", height)}
      >
        {label}
      </span>
      <div className={cn("relative w-[936px] shrink-0", height, laneClassName)}>{children}</div>
    </div>
  );
}

function Readout({ chapter, className }: { chapter: Chapter; className?: string }) {
  return (
    <div
      aria-live="polite"
      className={cn(
        "flex flex-col gap-4 overflow-hidden rounded-lg border border-surface-3 bg-surface-1 p-5",
        "lg:flex-row lg:gap-8 lg:px-6 lg:py-5",
        className,
      )}
    >
      <div
        key={`meta-${chapter.id}`}
        className="flex animate-fade-swap flex-col gap-2 whitespace-nowrap lg:w-[176px] lg:shrink-0"
      >
        <p className="type-mono-s text-accent">▶ NOW PLAYING</p>
        <p className="type-h3 text-fg">{chapter.id}</p>
        <p className="type-mono text-fg-muted">{chapter.years}</p>
      </div>
      <div key={`story-${chapter.id}`} className="flex min-w-0 flex-1 animate-fade-swap flex-col gap-2">
        <p className="type-h5 text-fg lg:whitespace-nowrap">{chapter.title}</p>
        <p className="type-body-s text-fg-muted">{chapter.body}</p>
      </div>
      <div key={`carried-${chapter.id}`} className="flex animate-fade-swap flex-col gap-3 lg:w-[240px] lg:shrink-0">
        <p className="type-mono-s text-fg-muted">CARRIED OVER</p>
        <ul className="flex flex-wrap gap-2">
          {chapter.carried.map((chip) => (
            <li key={chip} className="rounded-[999px] border border-accent px-3 py-2 type-mono-s text-fg">
              {chip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ------------------------------ mobile version ----------------------------- */

/** Lane width in Figma pixels; the compact timeline maps it to 100% of the screen. */
const LANE = 936;
/** Lane x where the track row starts (44px label + 4px gap). */
const LANE_START = 48;
const pct = (laneX: number) => `${(laneX / LANE) * 100}%`;
/** Middle of each chapter's stretch — where a chapter tap parks the playhead. */
const chapterMid = timeline.chapters.map((c, i) => {
  const end = timeline.chapters[i + 1]?.from ?? timeline.playheadRange[1];
  return Math.round((c.from + end) / 2);
});
/** V3 clips without a width in Figma hug their label; here they run to the next clip. */
const projectClips = timeline.tracks.projects.map((clip, i, all) => ({
  ...clip,
  w: "w" in clip ? clip.w : (all[i + 1]?.x ?? clip.x + 100) - clip.x - 4,
}));

/**
 * Phones & tablets: the same four tracks squeezed to the screen width, so every
 * chapter is visible at once. Tap a chapter button (or anywhere on the tracks), or
 * drag the playhead; the "Now playing" readout at the bottom of the frame shows that chapter in full.
 * No scroll-scrubbing here, so the readout stays put while it's being read.
 */
function MobileTimeline() {
  const [x, setX] = useState<number>(timeline.playheadDefault);
  const [dragging, setDragging] = useState(false);
  const lanesRef = useRef<HTMLDivElement>(null);
  const chapter = chapterAt(x);
  const index = timeline.chapters.findIndex((c) => c.id === chapter.id);
  const [min, max] = timeline.playheadRange;

  const xFromPointer = (clientX: number) => {
    const r = lanesRef.current?.getBoundingClientRect();
    if (!r) return x;
    const p = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    return Math.min(max, Math.max(min, LANE_START + p * LANE));
  };
  const go = (i: number) => setX(chapterMid[Math.min(timeline.chapters.length - 1, Math.max(0, i))]);

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    setX(xFromPointer(e.clientX));
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) setX(xFromPointer(e.clientX));
  };
  const onUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    setDragging(false);
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowUp: index + 1,
      ArrowLeft: index - 1,
      ArrowDown: index - 1,
      Home: 0,
      End: timeline.chapters.length - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      go(keys[e.key]);
    }
  };

  const { years, halfTicks, now } = timeline.ruler;
  const row = "flex items-center gap-1.5";
  const label = "w-5 shrink-0 type-mono-s text-fg-subtle";

  return (
    // Like desktop, the "Now playing" readout sits inside the timeline frame (Figma: 20px padding, 20px gap).
    <div className="flex flex-col gap-5 rounded-lg bg-surface-2 p-5 lg:hidden">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <p className="truncate type-mono-s text-fg-muted">{timeline.file}</p>
          <p className="flex items-center gap-2 type-mono-s text-fg">
            <Icon src={icons.play12Light} size={12} />
            {timeline.timecode}
          </p>
        </div>
        <div className="h-px w-full bg-surface-3" />

        {/* Ruler + tracks. Press or drag anywhere here to move the playhead (vertical swipes still scroll). */}
        <div
          className={cn("relative flex touch-pan-y flex-col gap-2 select-none", dragging && "cursor-grabbing")}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          <div className={row} aria-hidden>
            <span className={label} />
            <div className="relative h-7 min-w-0 flex-1">
              {years.map((y) => (
                <span key={y.tick}>
                  <span className="absolute top-4 h-3 w-px bg-fg-muted" style={{ left: pct(y.tick - LANE_START) }} />
                  {y.label && (
                    <span
                      className="absolute top-0 type-mono-s text-fg-muted"
                      style={{ left: `calc(${pct(y.tick - LANE_START)} + 3px)` }}
                    >
                      {"\u2019" + y.label.slice(2)}
                    </span>
                  )}
                </span>
              ))}
              {halfTicks.map((t) => (
                <span
                  key={t}
                  className="absolute top-[22px] h-1.5 w-px bg-fg-muted"
                  style={{ left: pct(t - LANE_START) }}
                />
              ))}
              <span className="absolute top-3 h-4 w-0.5 bg-accent" style={{ left: pct(now.tick - LANE_START) }} />
            </div>
          </div>

          <div className={row} aria-hidden>
            <span className={label}>V3</span>
            <div className="relative h-4 min-w-0 flex-1">
              {projectClips.map((clip) => (
                <span
                  key={clip.label}
                  className={cn(
                    "absolute top-0 h-4 rounded-[4px] border bg-line-subtle",
                    "highlight" in clip && clip.highlight ? "border-accent" : "border-line",
                  )}
                  style={{ left: pct(clip.x), width: pct(clip.w) }}
                />
              ))}
            </div>
          </div>

          <div className={row} aria-hidden>
            <span className={label}>V2</span>
            <div className="relative h-6 min-w-0 flex-1">
              <span
                className="absolute top-0 flex h-6 items-center overflow-hidden rounded-[6px] bg-accent px-2 type-mono-s whitespace-nowrap text-on-accent"
                style={{ left: pct(timeline.tracks.focus.x), width: pct(timeline.tracks.focus.w) }}
              >
                <span className="truncate">{timeline.tracks.focus.label.split(" · ")[0]}</span>
              </span>
            </div>
          </div>

          <div className={row} aria-hidden>
            <span className={label}>V1</span>
            <div className="relative h-8 min-w-0 flex-1">
              {timeline.tracks.career.map((clip) => (
                <span
                  key={clip.label}
                  className={cn(
                    "absolute top-0 flex h-8 items-center overflow-hidden rounded-[6px] px-1",
                    clip.kind === "clip" && "bg-surface-3 text-fg-muted",
                    clip.kind === "clip-active" && "bg-surface-3 text-fg",
                    clip.kind === "transition" &&
                      "border border-dashed border-fg-muted bg-gradient-to-r from-[#2b2b29] to-[#3b3b36] text-fg-muted",
                    clip.kind === "upcoming" && "border border-dashed border-accent text-accent",
                  )}
                  style={{ left: pct(clip.x), width: pct(clip.w) }}
                >
                  <span className="truncate type-mono-s tracking-normal">
                    {clip.kind === "transition" ? "\u2a2f" : clip.label.split(" · ")[0]}
                  </span>
                </span>
              ))}
            </div>
          </div>

          <div className={row} aria-hidden>
            <span className={label}>A1</span>
            <div className="flex h-6 min-w-0 flex-1 items-center gap-[2px] overflow-hidden">
              {timeline.waveform
                .filter((_, i) => i % 2 === 0)
                .map((h, i) => (
                  <span key={i} className="w-[2px] shrink-0 bg-accent" style={{ height: Math.max(2, h * 0.65) }} />
                ))}
            </div>
          </div>

          {/* Playhead, positioned over the lanes (label column = 20px + 6px gap). */}
          <div ref={lanesRef} className="pointer-events-none absolute inset-y-0 right-0 left-[26px]">
            <div
              className={cn(
                "absolute top-2 bottom-0 w-0.5 -translate-x-1/2",
                !dragging && "transition-[left] duration-500 ease-out-soft",
              )}
              style={{ left: pct(x - LANE_START) }}
            >
              <span className="absolute inset-0 bg-accent" />
              <span className="absolute -top-2 left-1/2 block h-3.5 w-3 -translate-x-1/2 bg-accent [clip-path:polygon(0_0,100%_0,100%_62%,50%_100%,0_62%)]" />
            </div>
          </div>
        </div>

        {/* Chapter buttons — one per readout. */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Story chapter"
          aria-valuemin={1}
          aria-valuemax={timeline.chapters.length}
          aria-valuenow={index + 1}
          aria-valuetext={`${chapter.id} · ${chapter.title}`}
          onKeyDown={onKeyDown}
          className="grid grid-cols-4 gap-2 rounded-[8px] outline-offset-4"
        >
          {timeline.chapters.map((c, i) => (
            <button
              key={c.id}
              type="button"
              tabIndex={-1}
              onClick={() => go(i)}
              aria-label={`Show ${c.id} · ${c.title}`}
              className={cn(
                "flex h-10 items-center justify-center rounded-pill border type-mono-s transition-colors duration-300",
                i === index ? "border-accent bg-accent text-on-accent" : "border-line text-fg-muted",
              )}
            >
              {c.id}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2">
          <p className="type-mono-s text-fg-subtle">{timeline.tapHint}</p>
          <p className="shrink-0 type-mono-s text-accent">
            {String(index + 1).padStart(2, "0")} / {String(timeline.chapters.length).padStart(2, "0")}
          </p>
        </div>
      </div>

      <Readout chapter={chapter} />
    </div>
  );
}
