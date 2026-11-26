"use client";

import { useEffect, useRef } from "react";

/**
 * The hero size label as live dimensions, like Figma while you drag: every frame it reads the
 * selection marquee's actual width × height, so the numbers stay in step with the drag at any
 * screen size. From lg up it settles on Figma's 554 × 356. Without JavaScript (or before it runs)
 * the CSS counter in globals.css (.hero-size) shows the label.
 */
export function LiveSize() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const out = ref.current;
    const tag = out?.closest<HTMLElement>(".hero-size");
    const box = document.querySelector<HTMLElement>("[data-hero-selection]");
    const marquee = box?.querySelector<HTMLElement>(".hero-marquee");
    if (!out || !tag || !box || !marquee) return;
    const wide = () => window.matchMedia("(min-width: 1024px)").matches;
    // Figma's frame on desktop is 2px wider/taller than the box (its stroke sits outside).
    const show = (w: number, h: number) => {
      out.textContent = `${Math.round(w)} × ${Math.round(h)}`;
    };
    const final = () => (wide() ? show(554, 356) : show(box.offsetWidth, box.offsetHeight));
    tag.dataset.live = "";
    let raf = 0;
    const tick = () => {
      const running = marquee.getAnimations().some((a) => a.playState === "running" || a.pending);
      const scale = wide() ? 554 / Math.max(1, box.offsetWidth) : 1;
      show(marquee.offsetWidth * scale, marquee.offsetHeight * (wide() ? 356 / Math.max(1, box.offsetHeight) : 1));
      if (running || marquee.offsetWidth < box.offsetWidth - 1) raf = requestAnimationFrame(tick);
      else final();
    };
    tick();
    const ro = new ResizeObserver(() => !raf || marquee.getAnimations().length === 0 ? final() : undefined);
    ro.observe(box);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);
  return <span ref={ref} aria-hidden />;
}
