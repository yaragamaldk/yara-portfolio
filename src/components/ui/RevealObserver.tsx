"use client";

import { useEffect } from "react";

/**
 * Fades elements marked `data-reveal` up into view once, as they enter the
 * viewport. Mounted once in the page. Skipped entirely for reduced motion.
 */
export function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );

    // Anything already on screen is revealed immediately so nothing flickers.
    for (const el of targets) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) el.classList.add("is-revealed");
      else observer.observe(el);
    }
    root.classList.add("reveal-ready");

    return () => observer.disconnect();
  }, []);

  return null;
}
