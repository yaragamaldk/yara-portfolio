"use client";

import { useEffect, useRef, useState } from "react";
import { caseStudyAsset } from "@/lib/case-study-asset";
import { cn } from "@/lib/cn";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The program monitor's picture: a project's screens stacked like frames on a film strip,
 * panned slowly top to bottom and back (pan and scan). Viewfinder corners and a burned-in
 * REC timecode sit on top. Reduced motion shows the first screen.
 *
 * - "auto" (the Work page monitor, the mobile carousel): rolls by itself; hovering holds the frame.
 * - "hover" (project cards, several on screen at once): stands by on the first screen and rolls
 *   while its card (the nearest link) is hovered or focused.
 */
export function ProgramFeed({
  frames,
  title,
  startSeconds = 0,
  mode = "auto",
  timecodeTop = false,
}: {
  frames: readonly string[];
  title: string;
  startSeconds?: number;
  mode?: "auto" | "hover";
  timecodeTop?: boolean;
}) {
  const viewRef = useRef<HTMLDivElement>(null);
  const reelRef = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);
  const [hovered, setHovered] = useState(false);
  // "auto" rolls unless hovered (hold); "hover" rolls only while hovered.
  const held = mode === "auto" ? hovered : !hovered;
  const [tc, setTc] = useState(`00:${pad(Math.floor(startSeconds / 60))}:${pad(startSeconds % 60)}:00`);

  // How far the reel can move: its height minus the monitor's (re-measured as images load).
  useEffect(() => {
    const view = viewRef.current;
    const reel = reelRef.current;
    if (!view || !reel) return;
    const measure = () => setTravel(Math.max(0, reel.offsetHeight - view.offsetHeight));
    const ro = new ResizeObserver(measure);
    ro.observe(view);
    ro.observe(reel);
    measure();
    return () => ro.disconnect();
  }, [frames]);

  // Hover mode listens on the whole card (the nearest link), not just the picture.
  useEffect(() => {
    if (mode !== "hover") return;
    const host = viewRef.current?.closest("a") ?? viewRef.current;
    if (!host) return;
    const on = () => setHovered(true);
    const off = () => setHovered(false);
    host.addEventListener("mouseenter", on);
    host.addEventListener("mouseleave", off);
    host.addEventListener("focusin", on);
    host.addEventListener("focusout", off);
    return () => {
      host.removeEventListener("mouseenter", on);
      host.removeEventListener("mouseleave", off);
      host.removeEventListener("focusin", on);
      host.removeEventListener("focusout", off);
    };
  }, [mode]);

  // Burned-in timecode, 25 fps, running from this clip's place in the sequence.
  useEffect(() => {
    if (held) return;
    const start = performance.now();
    const id = window.setInterval(() => {
      const f = Math.floor(((performance.now() - start) / 1000) * 25);
      const total = startSeconds * 25 + f;
      const s = Math.floor(total / 25);
      setTc(`00:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(total % 25)}`);
    }, 80);
    return () => window.clearInterval(id);
  }, [held, startSeconds]);

  // Pan speed: about 70px a second, never quicker than 6s or slower than 24s each way.
  const duration = Math.min(24, Math.max(6, travel / 70));

  return (
    <div
      ref={viewRef}
      className="absolute inset-0 overflow-hidden bg-[#0d0d0d]"
      onMouseEnter={mode === "auto" ? () => setHovered(true) : undefined}
      onMouseLeave={mode === "auto" ? () => setHovered(false) : undefined}
    >
      <div
        ref={reelRef}
        className={cn("flex flex-col gap-1 will-change-transform", travel > 0 && "animate-program-pan motion-reduce:animate-none")}
        style={
          {
            "--pan": `${-travel}px`,
            animationDuration: `${duration}s`,
            animationPlayState: held ? "paused" : "running",
          } as React.CSSProperties
        }
      >
        {frames.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={caseStudyAsset(src)}
            alt={i === 0 ? `${title} — screens` : ""}
            loading={i === 0 ? "eager" : "lazy"}
            decoding="async"
            className="block h-auto w-full"
          />
        ))}
      </div>

      {/* Viewfinder: safe-frame corners and the burned-in timecode. */}
      <span aria-hidden className="pointer-events-none absolute top-3 left-3 size-4 border-t-2 border-l-2 border-accent lg:top-4 lg:left-4" />
      <span aria-hidden className="pointer-events-none absolute top-3 right-3 size-4 border-t-2 border-r-2 border-accent lg:top-4 lg:right-4" />
      <span aria-hidden className="pointer-events-none absolute bottom-3 left-3 size-4 border-b-2 border-l-2 border-accent lg:bottom-4 lg:left-4" />
      <span aria-hidden className="pointer-events-none absolute right-3 bottom-3 size-4 border-r-2 border-b-2 border-accent lg:right-4 lg:bottom-4" />
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute right-9 flex items-center gap-2 rounded-[4px] bg-[#0d0d0d]/80 px-2 py-1 type-mono text-accent tabular-nums lg:right-11",
          timecodeTop ? "top-3 lg:top-4" : "bottom-3 lg:bottom-4",
        )}
      >
        <span className={cn("size-2 rounded-full", held ? "bg-[#9a9a9a]" : "animate-pulse bg-[#ff4d4d]")} />
        {held ? (mode === "auto" ? "HOLD" : "STBY") : "REC"} {tc}
      </span>
    </div>
  );
}
