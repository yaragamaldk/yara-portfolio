"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide motion, tuned to the site's two moods:
 *
 * - Yara's studio (home, work, services, about, contact) is an editing suite: headings wipe in
 *   left to right like a clip dropped on a track, content cuts in on the beat.
 * - A case study is "entering the project's world": after the curtain lifts the hero assembles
 *   piece by piece; then every chapter unfolds as you read — frames develop like prints, key
 *   points draw their bar, handwritten notes write themselves in, big numbers count up — and a
 *   thin playhead in the project's colour tracks how far through the story you are.
 *
 * Nothing is hidden without JavaScript, everything plays once, and prefers-reduced-motion turns
 * all of it off. Elements already handled elsewhere (data-reveal, sticky rails, fixed UI,
 * anything marked data-motion="off") are left alone.
 */

type Kind = "rise" | "frame" | "bar" | "write" | "wipe";

const SKIP = "nav, header, footer, .cs-rail, [data-reveal], [data-motion='off'], [aria-hidden='true'], script, style, svg";
const BLOCK_TAGS = new Set(["H1", "H2", "H3", "H4", "P", "FIGURE", "IMG", "VIDEO", "PICTURE", "BLOCKQUOTE", "UL", "OL", "DL", "TABLE", "ASIDE", "FORM"]);
const MEDIA_TAGS = new Set(["IMG", "VIDEO", "PICTURE", "FIGURE"]);
const STAGGER = 70;
const MAX_STAGGER = 6;

function visibleBox(cs: CSSStyleDeclaration) {
  const bg = cs.backgroundColor;
  const hasBg = bg && bg !== "transparent" && !/rgba\(.*,\s*0\)$/.test(bg);
  const hasBorder = ["Top", "Right", "Bottom", "Left"].some((s) => parseFloat(cs.getPropertyValue(`border-${s.toLowerCase()}-width`)) > 0);
  const hasRing = cs.boxShadow && cs.boxShadow !== "none";
  return hasBg || hasBorder || hasRing || cs.backgroundImage !== "none";
}

function kindOf(el: HTMLElement, cs: CSSStyleDeclaration, world: boolean): Kind {
  if (MEDIA_TAGS.has(el.tagName)) return "frame";
  // A box that is mostly picture (a framed screen, a cover) develops like a print.
  if (el.querySelector("img, video") && (el.textContent ?? "").trim().length < 60) return "frame";
  // Key points / callouts: a thick bar on the left draws down with its text.
  if (parseFloat(cs.borderLeftWidth) >= 3 && parseFloat(cs.borderRightWidth) === 0) return "bar";
  // Handwritten notes write themselves in.
  if (/caveat|note/i.test(cs.fontFamily) && (el.textContent ?? "").trim().length > 0) return "write";
  if (!world && (el.tagName === "H1" || el.tagName === "H2")) return "wipe";
  return "rise";
}

/** Walk the page and mark the blocks that should animate (cards as a whole, else their text/media). */
function collect(root: HTMLElement, world: boolean) {
  const out: { el: HTMLElement; kind: Kind }[] = [];
  const rootW = root.getBoundingClientRect().width || window.innerWidth;
  const walk = (el: HTMLElement) => {
    for (const child of Array.from(el.children) as HTMLElement[]) {
      if (child.matches(SKIP)) continue;
      const cs = getComputedStyle(child);
      if (cs.display === "none" || cs.position === "fixed" || cs.position === "sticky") continue;
      // Never transform something that holds a sticky/fixed piece (it would come loose).
      if (child.querySelector(".cs-rail, .sticky, [class*='sticky'], [data-reveal], [data-motion='off']")) {
        walk(child);
        continue;
      }
      const r = child.getBoundingClientRect();
      if (r.width < 8 || r.height < 8) continue;
      const leaf = BLOCK_TAGS.has(child.tagName);
      const card = !leaf && visibleBox(cs) && r.width < rootW * 0.92 && r.height < 1400 && r.height > 32;
      if (leaf || card) {
        out.push({ el: child, kind: kindOf(child, cs, world) });
        continue;
      }
      walk(child);
    }
  };
  walk(root);
  return out;
}

const NUMBER = /^(\D{0,2})(\d{1,4})([%+×x]?)$/;

/** Big standalone numbers ("22", "93%", "+44") count up from zero the first time they're seen. */
function countUp(scope: HTMLElement) {
  const els = [scope, ...Array.from(scope.querySelectorAll<HTMLElement>("*"))].filter(
    (n) => n.childElementCount === 0 && NUMBER.test((n.textContent ?? "").trim()) && parseFloat(getComputedStyle(n).fontSize) >= 36,
  );
  for (const n of els) {
    const [, pre, num, post] = (n.textContent ?? "").trim().match(NUMBER)!;
    const to = parseInt(num, 10);
    if (to < 3) continue;
    const width = n.getBoundingClientRect().width;
    n.style.minWidth = `${width}px`;
    n.style.fontVariantNumeric = "tabular-nums";
    const start = performance.now();
    const dur = Math.min(1400, 700 + to * 4);
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      n.textContent = `${pre}${Math.round(to * eased)}${post}`;
      if (p < 1) requestAnimationFrame(tick);
      else {
        n.textContent = `${pre}${num}${post}`;
        n.style.minWidth = "";
        n.style.fontVariantNumeric = "";
      }
    };
    n.textContent = `${pre}0${post}`;
    requestAnimationFrame(tick);
  }
}

/** The world's playhead: a hairline at the top of the screen that fills as you read. */
function playhead(world: HTMLElement) {
  const bar = document.createElement("div");
  bar.className = "m-playhead";
  bar.setAttribute("aria-hidden", "true");
  const h1 = world.querySelector("h1");
  bar.style.setProperty("--m-ink", h1 ? getComputedStyle(h1).color : "currentColor");
  document.body.appendChild(bar);
  let raf = 0;
  const update = () => {
    raf = 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.setProperty("--m-p", String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
  };
  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    if (raf) cancelAnimationFrame(raf);
    bar.remove();
  };
}

export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const html = document.documentElement;
    const release = () => html.classList.remove("m-pending");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      release();
      return;
    }
    const world = document.querySelector<HTMLElement>("[data-world]");
    const main = document.querySelector<HTMLElement>("main");
    if (!main) {
      release();
      return;
    }

    const cleanups: (() => void)[] = [];
    const items = collect(main, !!world);

    // The case-study hero: everything above the fold assembles in order once the curtain lifts.
    const hero = world ? main.querySelector<HTMLElement>("section, div") : null;
    const fold = window.innerHeight * 0.92;
    let introIndex = 0;
    const base = html.dataset.wt ? 520 : 140;

    const observer = new IntersectionObserver(
      (entries) => {
        const shown = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
        shown.forEach((e, i) => {
          const el = e.target as HTMLElement;
          el.style.setProperty("--m-delay", `${Math.min(i, MAX_STAGGER) * STAGGER}ms`);
          play(el);
          observer.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const play = (el: HTMLElement) => {
      el.classList.add("m-in");
      const delay = parseFloat(el.style.getPropertyValue("--m-delay")) || 0;
      window.setTimeout(() => countUp(el), delay + 200);
      // Once it has landed, drop the motion styles so nothing lingers (transforms, clips).
      const done = () => {
        el.removeAttribute("data-m");
        el.classList.remove("m-in");
        el.style.removeProperty("--m-delay");
      };
      window.setTimeout(done, delay + 1700);
    };

    for (const { el, kind } of items) {
      const top = el.getBoundingClientRect().top;
      const inFold = top < fold;
      // Studio pages: what's on screen at load stays put (no flash); only what's below unfolds.
      if (inFold && !world) continue;
      el.dataset.m = kind;
      if (inFold && world && hero) {
        el.style.setProperty("--m-delay", `${base + Math.min(introIndex++, 12) * 80}ms`);
        requestAnimationFrame(() => requestAnimationFrame(() => play(el)));
      } else observer.observe(el);
    }

    html.classList.add("m-ready");
    release();
    cleanups.push(() => observer.disconnect());
    if (world) cleanups.push(playhead(world));
    return () => cleanups.forEach((c) => c());
  }, [pathname]);

  return null;
}
