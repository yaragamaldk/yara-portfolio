"use client";

import { useEffect, useState } from "react";
import { WORLD_KEY as KEY, worldForUrl, worlds, type WorldId } from "@/content/worlds";
const COVER_MS = 650;
const REVEAL_MS = 750;

type Phase = { world: WorldId; step: "cover" | "hold" | "reveal" } | null;

/**
 * The curtain between Yara's studio and a project's world.
 *
 * 1. A click on a link that crosses a world boundary is held back while a panel
 *    in the destination's brand colour wipes up over the page (with its mark
 *    and a loading bar).
 * 2. The next page loads under the curtain (a tiny inline script in <head>
 *    paints the same colour before React starts, so there's no flash).
 * 3. The curtain lifts upward off the new page, already in its new colours.
 *
 * Inside a world, any link that leads elsewhere plays the studio curtain.
 * Respects prefers-reduced-motion (links just navigate).
 */
export function WorldTransition() {
  const [phase, setPhase] = useState<Phase>(null);

  // Arriving under a curtain → lift it.
  useEffect(() => {
    let world: WorldId | null = null;
    try {
      world = sessionStorage.getItem(KEY) as WorldId | null;
      sessionStorage.removeItem(KEY);
    } catch {}
    delete document.documentElement.dataset.wt;
    if (!world || !(world in worlds)) return;
    setPhase({ world, step: "hold" });
    const t1 = window.setTimeout(() => setPhase({ world: world!, step: "reveal" }), 120);
    const t2 = window.setTimeout(() => setPhase(null), 120 + REVEAL_MS);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  // Back/forward cache restores the old page with the curtain still down.
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => e.persisted && setPhase(null);
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  // Intercept links that cross a world boundary.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      // Same page (only the hash or query changes) — no curtain.
      if (url.pathname === window.location.pathname) return;

      const into = worldForUrl(url);
      const inWorld = document.querySelector("[data-world]")?.getAttribute("data-world") ?? null;
      const target: WorldId | null = into ?? (inWorld ? "studio" : null);
      if (!target || target === inWorld) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      e.preventDefault();
      setPhase({ world: target, step: "cover" });
      window.setTimeout(() => {
        try {
          sessionStorage.setItem(KEY, target);
        } catch {}
        window.location.assign(url.href);
      }, COVER_MS);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  if (!phase) return null;
  const w = worlds[phase.world];
  const anim =
    phase.step === "cover"
      ? `world-cover ${COVER_MS}ms var(--ease-out-soft) both`
      : phase.step === "reveal"
        ? `world-reveal ${REVEAL_MS}ms var(--ease-out-soft) both`
        : undefined;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6"
      style={{ background: w.bg, color: w.fg, animation: anim }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={w.mark}
        alt=""
        width={w.markSize[0]}
        height={w.markSize[1]}
        style={{ animation: phase.step === "cover" ? "world-mark 500ms 150ms var(--ease-out-soft) both" : undefined }}
      />
      <p
        className="type-mono"
        style={{ animation: phase.step === "cover" ? "world-mark 500ms 220ms var(--ease-out-soft) both" : undefined }}
      >
        {w.label}
      </p>
      <span aria-hidden className="h-0.5 w-40 overflow-hidden rounded-pill" style={{ background: `${w.fg}22` }}>
        <span
          className="block h-full origin-left"
          style={{
            background: w.bar,
            animation: phase.step === "cover" ? `world-bar ${COVER_MS + 200}ms 120ms linear both` : undefined,
            transform: phase.step === "cover" ? undefined : "scaleX(1)",
          }}
        />
      </span>
    </div>
  );
}
