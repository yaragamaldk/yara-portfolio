"use client";

import { useEffect, useRef, useState } from "react";
import { aboutPage } from "@/content/about";
import { cn } from "@/lib/cn";

const { strip, mirror } = aboutPage.markets;

/** Runs `cb` once the element is on screen. */
function useOnScreen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, on] as const;
}

/* -------------------------------------------------------------------------- */
/* The overlap strip: my working day next to my clients', on Cairo time.       */
/* -------------------------------------------------------------------------- */

const span = strip.axis.to - strip.axis.from;
const pct = (h: number) => `${((h - strip.axis.from) / span) * 100}%`;
const ticks = [6, 9, 12, 15, 18, 21, 24];

/** Current hour in Cairo as a decimal (15.8 = 15:48), plus its "15:48" label. */
function cairoNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Cairo",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return { value: h + m / 60, label: `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}` };
}

export function OverlapStrip() {
  const [ref, on] = useOnScreen<HTMLDivElement>();
  const [now, setNow] = useState<{ value: number; label: string } | null>(null);
  useEffect(() => {
    const tick = () => setNow(cairoNow());
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  const showNow = now && now.value >= strip.axis.from && now.value <= strip.axis.to;

  return (
    <div
      ref={ref}
      data-motion="off"
      className="flex flex-col gap-3"
      aria-label={`My working hours overlap ${strip.overlap.label.toLowerCase()} with clients in the Gulf and Europe.`}
      role="img"
    >
      {/* Hour ruler (Cairo time). */}
      <div className="grid grid-cols-[88px_1fr] gap-3 lg:grid-cols-[120px_1fr] lg:gap-4">
        <span className="type-mono-s opacity-60">CAIRO TIME</span>
        <div className="relative h-4">
          {ticks.map((t) => (
            <span
              key={t}
              style={{ left: pct(t) }}
              className={cn(
                "absolute -translate-x-1/2 type-mono-s opacity-60",
                t === 6 && "translate-x-0",
                t === 24 && "-translate-x-full",
              )}
            >
              {String(t === 24 ? 0 : t).padStart(2, "0")}
            </span>
          ))}
        </div>
      </div>

      <div className="relative grid grid-cols-[88px_1fr] gap-x-3 gap-y-2.5 lg:grid-cols-[120px_1fr] lg:gap-x-4">
        {/* The shared hours: a band across every row. */}
        <div className="pointer-events-none relative z-10 col-start-2 row-span-3 row-start-1">
          <div
            style={{
              left: pct(strip.overlap.from),
              width: `calc(${pct(strip.overlap.to)} - ${pct(strip.overlap.from)})`,
            }}
            className={cn(
              "absolute -inset-y-1.5 rounded-md border border-dashed border-on-accent/60 bg-on-accent/[0.07]",
              "transition-opacity duration-700 ease-out-soft",
              on ? "opacity-100 delay-[1100ms]" : "opacity-0",
            )}
          />
          {showNow && (
            <div
              style={{ left: `${((now.value - strip.axis.from) / span) * 100}%` }}
              className="absolute -inset-y-3 w-px bg-on-accent"
            >
              <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-on-accent" />
            </div>
          )}
        </div>

        {strip.rows.map((row, i) => (
          <div key={row.label} className="contents">
            <span
              className={cn("col-start-1 self-center type-mono-s", !row.me && "opacity-70")}
              style={{ gridRowStart: i + 1 }}
            >
              {row.label}
            </span>
            <div className="relative col-start-2 h-7 rounded-md bg-on-accent/[0.08]" style={{ gridRowStart: i + 1 }}>
              <div
                style={{
                  left: pct(row.from),
                  width: `calc(${pct(row.to)} - ${pct(row.from)})`,
                  transitionDelay: `${i * 160}ms`,
                }}
                className={cn(
                  "absolute inset-y-0 flex origin-left items-center rounded-md px-2 transition-transform duration-1000 ease-out-soft",
                  row.me ? "bg-on-accent text-accent" : "border border-on-accent bg-on-accent/10 text-on-accent",
                  on ? "scale-x-100" : "scale-x-0",
                )}
              >
                <span
                  className={cn(
                    "type-mono-s whitespace-nowrap transition-opacity duration-500",
                    on ? "opacity-100 delay-700" : "opacity-0",
                  )}
                >
                  {row.local}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-[88px_1fr] gap-3 lg:grid-cols-[120px_1fr] lg:gap-4">
        <span />
        <div className="relative h-5">
          <span
            style={{ left: pct(strip.overlap.from) }}
            className={cn(
              "absolute type-mono-s whitespace-nowrap transition-opacity duration-700",
              on ? "opacity-100 delay-[1300ms]" : "opacity-0",
            )}
          >
            ● {strip.overlap.label}
          </span>
          {showNow && (
            <span
              style={{ left: `${((now.value - strip.axis.from) / span) * 100}%` }}
              className="absolute top-6 -translate-x-1/2 type-mono-s whitespace-nowrap opacity-60 max-lg:hidden"
            >
              NOW {now.label}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* The mirror card: one "book a call" screen, English ⇄ Arabic.                 */
/* -------------------------------------------------------------------------- */

type Lang = "en" | "ar";

export function MirrorCard() {
  const [lang, setLang] = useState<Lang>("en");
  const [auto, setAuto] = useState(true);
  const [hover, setHover] = useState(false);
  const [ref, on] = useOnScreen<HTMLDivElement>();

  // Flips by itself until someone picks a language (or hovers to read it).
  useEffect(() => {
    if (!auto || !on || hover) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setLang((l) => (l === "en" ? "ar" : "en")), 3600);
    return () => window.clearInterval(id);
  }, [auto, on, hover]);

  const c = mirror[lang];
  const rtl = lang === "ar";
  const pick = (l: Lang) => {
    setAuto(false);
    setLang(l);
  };

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="w-full rounded-3xl bg-on-accent p-2 text-fg shadow-[0_24px_48px_-24px_rgba(0,0,0,0.6)] lg:w-[420px]"
    >
      {/* Language switch. */}
      <div className="flex items-center justify-between px-3 pt-2 pb-3">
        <span className="type-mono-s text-fg-muted">{c.tag}</span>
        <div role="group" aria-label="Card language" className="flex rounded-full bg-surface-2 p-1">
          {(["en", "ar"] as const).map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={lang === l}
              onClick={() => pick(l)}
              className={cn(
                "h-7 min-w-11 rounded-full px-3 text-[13px] font-semibold transition-colors duration-500 ease-out-soft",
                lang === l ? "bg-accent text-on-accent" : "text-fg-muted hover:text-fg",
                l === "ar" && "font-arabic",
              )}
            >
              {l === "en" ? "EN" : "عربي"}
            </button>
          ))}
        </div>
      </div>

      {/* The screen. Remounts per language so it slides in from its own reading side. */}
      <div className="overflow-hidden rounded-2xl bg-surface-1">
        <div
          key={lang}
          dir={rtl ? "rtl" : "ltr"}
          lang={lang}
          className={cn("flex flex-col gap-4 p-5", rtl ? "mirror-in-rtl font-arabic" : "mirror-in-ltr")}
        >
          <div className="flex flex-col gap-1">
            <p className={cn("text-fg", rtl ? "text-[20px] leading-7 font-bold" : "type-h5")}>{c.title}</p>
            <p className={cn("text-fg-muted", rtl ? "text-[13px] font-semibold" : "type-ui-s")}>{c.sub}</p>
          </div>
          <div className="flex gap-2">
            {c.days.map((d, i) => (
              <span
                key={d}
                className={cn(
                  "flex-1 rounded-xl border px-2 py-2 text-center text-[12px] font-semibold",
                  i === 1 ? "border-accent text-accent" : "border-surface-3 text-fg-muted",
                )}
              >
                {d}
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            {c.slots.map((s, i) => (
              <span
                key={s}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[12px] font-semibold",
                  i === 1 ? "bg-fg text-on-accent" : "bg-surface-2 text-fg-muted",
                )}
              >
                {s}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-semibold text-fg-muted">{c.step}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-[13px] font-bold text-on-accent">
              {c.cta}
              {/* Same arrow; it points the reading direction. */}
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className={cn(rtl && "-scale-x-100")}>
                <path
                  d="M2 7h9.5M8 3.5 11.5 7 8 10.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
