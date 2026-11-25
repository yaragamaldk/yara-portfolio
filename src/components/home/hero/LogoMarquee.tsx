"use client";

import { useEffect, useRef } from "react";
import { clientLogos } from "@/content/home";
import { cn } from "@/lib/cn";

/** Seconds for one full loop of the logo list (Figma annotation: ~40s, linear). */
const LOOP_SECONDS = 40;

/**
 * "Trusted by" strip. Behaviour from the Figma annotation on 2085:10519:
 * auto-scrolls left in a seamless loop, pauses on hover, can be dragged/swiped,
 * and becomes a static horizontal scroller for reduced-motion users.
 */
export function LogoMarquee({ className }: { className?: string }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const group = groupRef.current;
    if (!viewport || !track || !group) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    viewport.dataset.animated = "true";
    let offset = 0;
    let last = performance.now();
    let hovering = false;
    let drag: { startX: number; startOffset: number } | null = null;
    let frame = 0;

    const wrap = (x: number, width: number) => {
      if (width <= 0) return x;
      while (x <= -width) x += width;
      while (x > 0) x -= width;
      return x;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      const width = group.offsetWidth; // one copy of the list, incl. its trailing gap
      if (!hovering && !drag) offset -= (width / LOOP_SECONDS) * dt;
      offset = wrap(offset, width);
      track.style.transform = `translate3d(${offset}px, 0, 0)`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const onEnter = (e: PointerEvent) => e.pointerType === "mouse" && (hovering = true);
    const onLeave = () => (hovering = false);
    const onDown = (e: PointerEvent) => {
      drag = { startX: e.clientX, startOffset: offset };
      viewport.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (drag) offset = drag.startOffset + (e.clientX - drag.startX);
    };
    const onUp = (e: PointerEvent) => {
      drag = null;
      if (viewport.hasPointerCapture(e.pointerId)) viewport.releasePointerCapture(e.pointerId);
    };

    viewport.addEventListener("pointerenter", onEnter);
    viewport.addEventListener("pointerleave", onLeave);
    viewport.addEventListener("pointerdown", onDown);
    viewport.addEventListener("pointermove", onMove);
    viewport.addEventListener("pointerup", onUp);
    viewport.addEventListener("pointercancel", onUp);

    return () => {
      cancelAnimationFrame(frame);
      viewport.removeEventListener("pointerenter", onEnter);
      viewport.removeEventListener("pointerleave", onLeave);
      viewport.removeEventListener("pointerdown", onDown);
      viewport.removeEventListener("pointermove", onMove);
      viewport.removeEventListener("pointerup", onUp);
      viewport.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <div className={cn("relative min-w-0 flex-1", className)}>
      <div
        ref={viewportRef}
        className={cn(
          "scroller-x h-9 select-none lg:h-11",
          // Animated: JS owns the position, so stop native scrolling and allow vertical page swipes.
          "data-[animated=true]:cursor-grab data-[animated=true]:touch-pan-y data-[animated=true]:overflow-hidden",
          "active:data-[animated=true]:cursor-grabbing",
        )}
      >
        <div ref={trackRef} className="flex h-full w-max items-center pl-6 will-change-transform lg:pl-8">
          <LogoList ref={groupRef} />
          <LogoList aria-hidden className="hidden [[data-animated=true]_&]:flex" />
        </div>
      </div>
      {/* Edge fades (Figma "Fade L" / "Fade R") */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-11 bg-gradient-to-r from-fade to-fade/0 lg:w-14" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-11 bg-gradient-to-l from-fade to-fade/0 lg:w-14" />
    </div>
  );
}

function LogoList({
  ref,
  className,
  ...rest
}: { ref?: React.Ref<HTMLUListElement>; className?: string } & React.AriaAttributes) {
  return (
    <ul ref={ref} className={cn("flex shrink-0 items-center gap-10 pr-10 lg:gap-12 lg:pr-12", className)} {...rest}>
      {clientLogos.map((logo) => (
        <li
          key={logo.name}
          className="relative shrink-0 [--logo-scale:0.8] lg:[--logo-scale:1]"
          style={{
            width: `calc(${logo.w}px * var(--logo-scale))`,
            height: `calc(${logo.h}px * var(--logo-scale))`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logo.src}
            alt={rest["aria-hidden"] ? "" : logo.name}
            draggable={false}
            className="absolute inset-0 size-full object-contain"
          />
        </li>
      ))}
    </ul>
  );
}
