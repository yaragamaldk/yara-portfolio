"use client";

import { Children, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type SwipeCarouselProps = {
  /** Accessible name for the list. */
  label: string;
  /** One child per slide. */
  children: React.ReactNode;
  /** Short name per slide for the dot buttons ("Show Subrate"). */
  slideNames?: readonly string[];
  /** Extra classes for each slide (e.g. `md:w-auto` when the list becomes a grid). */
  itemClassName?: string;
  /** Extra classes for the list (e.g. turn it into a grid from a breakpoint). */
  listClassName?: string;
  /** Where the counter + dots show. Default: phones only. */
  indicatorClassName?: string;
};

/**
 * The site's mobile swipe pattern (Selected work, Sectors): one card per swipe with the
 * next one peeking in, snapping to the 20px page gutter, plus a "01 / 04" counter and
 * dots underneath. Dots jump to a card. Bleeds to the screen edges like the Figma rows.
 */
export function SwipeCarousel({
  label,
  children,
  slideNames,
  itemClassName,
  listClassName,
  indicatorClassName = "md:hidden",
}: SwipeCarouselProps) {
  const slides = Children.toArray(children);
  const trackRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  const onScroll = () => {
    const track = trackRef.current;
    const first = track?.children[0] as HTMLElement | undefined;
    if (!track || !first) return;
    const step = first.offsetWidth + 12; // slide + gap-3
    setIndex(Math.min(slides.length - 1, Math.max(0, Math.round(track.scrollLeft / step))));
  };

  const goTo = (i: number) => {
    const track = trackRef.current;
    const slide = track?.children[i] as HTMLElement | undefined;
    if (!track || !slide) return;
    track.scrollTo({ left: slide.offsetLeft - track.offsetLeft - 20, behavior: "smooth" });
  };

  return (
    <div className="flex flex-col gap-4">
      <ul
        ref={trackRef}
        onScroll={onScroll}
        aria-label={label}
        className={cn("-mx-5 scroller-x flex snap-x snap-mandatory scroll-px-5 gap-3 px-5", listClassName)}
      >
        {slides.map((slide, i) => (
          <li key={i} className={cn("w-[88%] shrink-0 snap-start", itemClassName)}>
            {slide}
          </li>
        ))}
      </ul>

      {slides.length > 1 && (
        <div className={cn("flex items-center justify-between", indicatorClassName)}>
          <p className="type-mono text-fg" aria-live="polite">
            {String(index + 1).padStart(2, "0")}
            <span className="text-fg-subtle"> / {String(slides.length).padStart(2, "0")}</span>
          </p>
          <div className="flex items-center gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show ${slideNames?.[i] ?? `item ${i + 1}`}`}
                aria-current={i === index || undefined}
                className="flex h-6 items-center"
              >
                <span
                  className={cn(
                    "block h-1 rounded-pill transition-all duration-500 ease-out-soft",
                    i === index ? "w-6 bg-accent" : "w-2 bg-surface-3",
                  )}
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
