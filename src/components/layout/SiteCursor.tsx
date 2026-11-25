"use client";

import { useEffect, useRef } from "react";
import { Icon } from "@/components/ui/Icon";
import { cursors } from "@/lib/assets";

/** Elements that read as "clickable": the cursor grows slightly over them. */
const INTERACTIVE =
  'a, button, select, label, summary, [role="slider"], [role="tab"], [role="option"], [data-cursor="pointer"]';
/** Text fields keep the system I-beam so typing feels normal. */
const TEXT_FIELD =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="button"]):not([type="submit"]), textarea, [contenteditable="true"]';

/**
 * Site-wide purple "You" cursor (Figma 2006:10514) — replaces the system pointer on
 * mouse / trackpad devices, as if every visitor were in the Figma file with Yara.
 * It tracks the pointer 1:1 (no easing lag), grows slightly over anything clickable, dips slightly on press, and hands back the normal I-beam in text fields.
 * Touch devices never see it. Styles live in globals.css (`.you-cursor`).
 */
export function SiteCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const root = document.documentElement;
    root.classList.add("has-you-cursor");

    let x = 0;
    let y = 0;
    let frame = 0;
    const render = () => {
      frame = 0;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      const target = e.target instanceof Element ? e.target : null;
      el.dataset.state = target?.closest(TEXT_FIELD) ? "text" : target?.closest(INTERACTIVE) ? "link" : "idle";
      el.dataset.visible = "true";
      if (!frame) frame = requestAnimationFrame(render);
    };
    // Hide when the pointer leaves the window.
    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget) el.dataset.visible = "false";
    };
    const onDown = () => (el.dataset.pressed = "true");
    const onUp = () => (el.dataset.pressed = "false");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseout", onOut);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(frame);
      root.classList.remove("has-you-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseout", onOut);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden data-visible="false" data-state="idle" className="you-cursor">
      <div className="you-cursor__body">
        {/* The arrow's tip sits on the pointer (same offsets as the hero cursor). */}
        <Icon src={cursors.you} width={20} height={28} className="absolute -top-px -left-px" />
        <span className="you-cursor__label absolute top-6 left-4 rounded-pill px-2 py-1 type-mono whitespace-nowrap text-on-accent">
          You
        </span>
      </div>
    </div>
  );
}
