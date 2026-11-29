"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * "From brief to live" told by one product screen getting more finished at each step:
 * sticky notes → a grey wireframe → the designed screen (selected, like in Figma) → the
 * same screen live in a browser. Readers get the process from the pictures alone.
 * Each step builds itself in turn once the row scrolls into view (CSS in globals.css, "pa-").
 */
export function ProcessArtRow({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-on");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -18% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <ol ref={ref} className="pa grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      {children}
    </ol>
  );
}

/** Animation delay for one piece of a step's art: the step's own slot plus the piece's offset. */
const at = (step: number, ms: number) => ({ "--d": `${step * 520 + ms}ms` }) as CSSProperties;

const Frame = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div aria-hidden className={cn("relative h-[184px] overflow-hidden rounded-xl bg-surface-1", className)}>
    {children}
  </div>
);

/* 01 · Discover — real sticky notes from the kickoff. */
function Sticky({
  text,
  tone,
  className,
  rotate,
  delay,
  tape,
}: {
  text: string[];
  tone: "yellow" | "paper" | "lilac";
  className: string;
  rotate: number;
  delay: CSSProperties;
  tape?: boolean;
}) {
  const bg = { yellow: "bg-[#fff36b]", paper: "bg-[#f1ede2]", lilac: "bg-[#cdc5ff]" }[tone];
  return (
    <div
      data-a="drop"
      style={{ ...delay, "--r": `${rotate}deg` } as CSSProperties}
      className={cn("absolute", className)}
    >
      <div
        className={cn(
          "relative flex h-[78px] w-[86px] flex-col justify-center px-2 pt-1 text-[#1c1b18]",
          "shadow-[0_10px_14px_-8px_rgba(0,0,0,0.75),0_2px_3px_rgba(0,0,0,0.35)]",
          // A faint curl: the bottom edge catches less light.
          "after:absolute after:inset-x-0 after:bottom-0 after:h-4 after:bg-gradient-to-t after:from-black/10 after:to-transparent",
          bg,
        )}
      >
        {tape && (
          <span className="absolute -top-2 left-1/2 h-4 w-10 -translate-x-1/2 rotate-[-4deg] bg-white/35 backdrop-blur-[1px]" />
        )}
        {text.map((t) => (
          <span key={t} className="font-note text-[17px] leading-[17px] font-bold">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function DiscoverArt({ step }: { step: number }) {
  return (
    <Frame className="bg-[#161615]">
      <div className="absolute inset-y-0 left-1/2 w-[230px] -translate-x-1/2">
        <Sticky
          text={["who is", "it for?"]}
          tone="paper"
          rotate={-7}
          className="top-5 left-3"
          delay={at(step, 0)}
          tape
        />
        <Sticky
          text={["must work", "in Arabic"]}
          tone="yellow"
          rotate={5}
          className="top-9 left-[38%]"
          delay={at(step, 160)}
        />
        <Sticky
          text={["goal: more", "bookings"]}
          tone="lilac"
          rotate={-3}
          className="top-[92px] left-[18%]"
          delay={at(step, 320)}
        />
        <span
          data-a="fade"
          style={at(step, 520)}
          className="absolute right-4 bottom-4 font-note text-[22px] font-bold text-fg-subtle"
        >
          ?
        </span>
      </div>
    </Frame>
  );
}

/* 02–04 share one screen layout so the eye sees the same thing getting finished. */
function WireScreen({ step }: { step: number }) {
  const line = "border border-dashed border-[#6d6d69]";
  return (
    <div className="absolute inset-3 flex flex-col gap-2 rounded-lg p-3">
      <div data-a="draw" style={at(step, 0)} className="flex items-center justify-between">
        <span className={cn("size-3 rounded-full", line)} />
        <span className="flex gap-1.5">
          <span className="h-1.5 w-5 rounded-sm bg-[#4a4a47]" />
          <span className="h-1.5 w-5 rounded-sm bg-[#4a4a47]" />
          <span className="h-1.5 w-5 rounded-sm bg-[#4a4a47]" />
        </span>
      </div>
      <div data-a="draw" style={at(step, 140)} className={cn("relative h-[58px] rounded-md", line)}>
        {/* The classic "image goes here" cross. */}
        <svg className="absolute inset-0 size-full text-[#4a4a47]" preserveAspectRatio="none" viewBox="0 0 100 100">
          <line
            x1="0"
            y1="0"
            x2="100"
            y2="100"
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1="100"
            y1="0"
            x2="0"
            y2="100"
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
      <div data-a="draw" style={at(step, 280)} className="flex flex-col gap-1">
        <span className="h-2 w-2/3 rounded-sm bg-[#5a5a56]" />
        <span className="h-1.5 w-1/2 rounded-sm bg-[#3e3e3b]" />
      </div>
      <div data-a="draw" style={at(step, 420)} className="mt-auto flex items-center justify-between">
        <span className={cn("h-5 w-[52px] rounded-full", line)} />
        <span className="font-mono text-[9px] tracking-wider text-[#77776f]">CTA</span>
      </div>
    </div>
  );
}

function HiFiScreen({ step, live = false }: { step: number; live?: boolean }) {
  const base = live ? 0 : 0;
  return (
    <div className="flex h-full flex-col gap-2 bg-[#f4f3ec] p-3 text-[#141414]">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1">
          <span className="size-2.5 rounded-full bg-[#141414]" />
          <span className="text-[8px] font-bold tracking-wide">SAHEL</span>
        </span>
        <span className="flex gap-2 text-[7px] font-semibold text-[#6b6b66]">
          <span>Stays</span>
          <span>Offers</span>
          <span>Help</span>
        </span>
      </div>
      {/* Hero photo, drawn: sea, sun and dunes. */}
      <div
        data-a={live ? undefined : "fill"}
        style={at(step, base + 120)}
        className="relative h-[52px] overflow-hidden rounded-md bg-[#9e8cff]"
      >
        <span className="absolute top-2 right-4 size-4 rounded-full bg-[#fff36b]" />
        <span className="absolute -bottom-5 -left-3 h-10 w-24 rounded-[50%] bg-[#7a68e6]" />
        <span className="absolute -right-6 -bottom-6 h-11 w-28 rounded-[50%] bg-[#5b49c9]" />
      </div>
      <div data-a={live ? undefined : "fill"} style={at(step, base + 260)} className="flex flex-col leading-none">
        <span className="text-[11px] font-extrabold">Stay by the sea</span>
        <span className="mt-1 text-[7px] text-[#6b6b66]">From EGP 2,400 / night · 4.8 ★</span>
      </div>
      <div className="mt-auto flex items-center justify-between">
        <span className="relative">
          <span
            data-a={live ? undefined : "fill"}
            style={at(step, base + 400)}
            className="pa-btn block rounded-full bg-[#fff642] px-3 py-1 text-[8px] font-extrabold"
          >
            Book now
          </span>
          {!live && (
            // Selected in the design tool: outline, corner handles and the component's name.
            <span data-a="select" style={at(step, 640)} className="absolute -inset-1 border border-[#9e8cff]">
              {[
                "-top-[3px] -left-[3px]",
                "-top-[3px] -right-[3px]",
                "-bottom-[3px] -left-[3px]",
                "-right-[3px] -bottom-[3px]",
              ].map((p) => (
                <span key={p} className={cn("absolute size-[5px] border border-[#9e8cff] bg-white", p)} />
              ))}
              <span className="absolute top-1/2 left-[calc(100%+6px)] -translate-y-1/2 rounded-[3px] bg-[#9e8cff] px-1 py-px font-mono text-[7px] whitespace-nowrap text-white">
                Button / Primary
              </span>
            </span>
          )}
        </span>
      </div>
    </div>
  );
}

function DefineArt({ step }: { step: number }) {
  return (
    <Frame className="bg-[#141413] bg-[radial-gradient(#2b2b29_1px,transparent_1px)] [background-size:10px_10px]">
      <WireScreen step={step} />
    </Frame>
  );
}

function DesignArt({ step }: { step: number }) {
  return (
    <Frame className="bg-[#1e1e1c] p-3">
      <div className="h-full overflow-visible rounded-md shadow-[0_8px_20px_-10px_rgba(0,0,0,0.8)]">
        <HiFiScreen step={step} />
      </div>
    </Frame>
  );
}

function DeliverArt({ step }: { step: number }) {
  return (
    <Frame className="bg-[#1e1e1c] p-3">
      <div
        data-a="rise"
        style={at(step, 0)}
        className="flex h-full flex-col overflow-hidden rounded-md shadow-[0_10px_24px_-10px_rgba(0,0,0,0.9)] ring-1 ring-white/10"
      >
        {/* Browser chrome. */}
        <div className="flex h-5 shrink-0 items-center gap-1 bg-[#2a2a27] px-2">
          <span className="size-[5px] rounded-full bg-[#ff5f57]" />
          <span className="size-[5px] rounded-full bg-[#febc2e]" />
          <span className="size-[5px] rounded-full bg-[#28c840]" />
          <span className="mx-auto rounded-full bg-[#1a1a18] px-3 py-px font-mono text-[7px] text-[#a3a39c]">
            sahel.com
          </span>
          <span
            data-a="fade"
            style={at(step, 380)}
            className="flex items-center gap-1 font-mono text-[7px] text-accent"
          >
            <span className="pa-live size-[5px] rounded-full bg-accent" />
            LIVE
          </span>
        </div>
        <div className="relative min-h-0 flex-1">
          <HiFiScreen step={step} live />
          {/* A visitor clicks through: the purple "You" cursor from the hero. */}
          <span data-a="cursor" style={at(step, 560)} className="absolute bottom-[12px] left-[74px]">
            <svg width="11" height="13" viewBox="0 0 11 13" className="drop-shadow">
              <path d="M1 1l9 5.2-4 1.1-1.6 4.1z" fill="#9e8cff" stroke="#fff" strokeWidth="1" strokeLinejoin="round" />
            </svg>
            <span className="absolute top-[8px] left-[11px] rounded-full bg-[#9e8cff] px-1.5 py-px text-[7px] font-semibold text-white">
              You
            </span>
          </span>
        </div>
      </div>
    </Frame>
  );
}

const arts = [DiscoverArt, DefineArt, DesignArt, DeliverArt];

/** The picture for step `step` (0–3). */
export function ProcessArt({ step }: { step: number }) {
  const Art = arts[step];
  return Art ? <Art step={step} /> : null;
}
