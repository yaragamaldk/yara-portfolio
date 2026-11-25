"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Two site-wide helpers for case-study pages (any page with a .cs-rail). Mounted once in the root layout.
 *
 * 1. Card alignment: in a row of matching cards (same width, same inner structure), each slot
 *    (eyebrow, title, body, button…) starts at the same height in every card: a shorter slot gets the
 *    difference as space under it, so a title that wraps to two lines doesn't push one card's body text
 *    lower than its neighbours'. This works on
 *    every case study (hand-built and Figma "Flow" pages) without per-component changes, and does
 *    nothing on phones where cards stack one per row.
 * 2. Rail follow: when a chapter rail is taller than the screen (it scrolls on its own), the chapter in
 *    view is kept visible inside it as the reader moves down the page.
 */

const MARK = "data-cs-aligned";
const SKIP = ".cs-rail, nav, header, footer, [data-no-align]";
const MEDIA = new Set(["IMG", "SVG", "VIDEO", "PICTURE", "CANVAS", "IFRAME"]);

const TEXT = /^(P|H[1-6]|SPAN|A|LABEL|STRONG|EM|SMALL|BLOCKQUOTE)$/;
/** A card's outline: text vs. block per slot (an image and a framed picture count as the same slot). */
function shape(el: Element) {
  return Array.from(el.children, (c) => (TEXT.test(c.tagName) ? "t" : "b")).join("");
}

/** A card wrapped in one link or list item: look through single-child wrappers to its contents. */
function unwrap(el: Element): Element {
  let e = el;
  while (e.children.length === 1 && !MEDIA.has(e.children[0].tagName)) e = e.children[0];
  return e;
}

function alignSlots(items: HTMLElement[], depth: number, touched: HTMLElement[]) {
  const first = shape(items[0]);
  if (depth < 4 && items[0].children.length >= 2 && items.every((i) => shape(i) === first)) {
    const n = items[0].children.length;
    // The last slot needs no space under it: nothing follows it to line up.
    for (let k = 0; k < n - 1; k++) alignSlots(items.map((i) => i.children[k] as HTMLElement), depth + 1, touched);
    if (items[0].children[n - 1].children.length >= 2) alignSlots(items.map((i) => i.children[n - 1] as HTMLElement), depth + 1, touched);
  }
  if (depth === 0 || items.some((i) => !i.nextElementSibling)) return;
  // Line up what follows each slot: the shorter slots get the difference as space under them (never
  // inside them), so boxes, images and swatch lists keep their own size. Measured twice in case a
  // flexible box gives some of that space back.
  for (let pass = 0; pass < 2; pass++) {
    const tops = items.map((i) => i.nextElementSibling!.getBoundingClientRect().top);
    const max = Math.max(...tops);
    // Big jumps mean screenshots of different lengths (a gallery or masonry), not misaligned card text.
    if (max - Math.min(...tops) > 200) return;
    items.forEach((i, k) => {
      const extra = Math.round(max - tops[k]);
      if (extra < 2) return;
      if (!i.hasAttribute(NARROW) && wrapToFit(i, i.getBoundingClientRect().height + extra)) {
        touched.push(i);
        return;
      }
      if (!i.hasAttribute(MARK)) {
        i.setAttribute(MARK, i.style.marginBottom);
        touched.push(i);
      }
      i.style.marginBottom = `${parseFloat(getComputedStyle(i).marginBottom) + extra}px`;
    });
  }
}

const NARROW = "data-cs-narrowed";
const SHORT_TEXT = /^(P|H[1-6]|STRONG|SPAN)$/;

/**
 * A short title that needs to be taller to line up wraps onto more lines instead ("MIRAN LEADS" →
 * "MIRAN / LEADS", balanced), so there's no unexplained gap under it. Finds the widest width that gives
 * exactly the target height; gives up (and the caller adds space instead) when no width does, e.g. one word.
 */
function wrapToFit(el: HTMLElement, target: number) {
  if (!SHORT_TEXT.test(el.tagName) || el.querySelector("img, svg, div") || (el.textContent ?? "").trim().length > 60) return false;
  if (!/\s/.test((el.textContent ?? "").trim())) return false;
  const full = el.getBoundingClientRect().width;
  const before = { maxWidth: el.style.maxWidth, textWrap: el.style.getPropertyValue("text-wrap") };
  el.style.setProperty("text-wrap", "balance");
  const h = (w: number) => {
    el.style.maxWidth = `${w}px`;
    return el.getBoundingClientRect().height;
  };
  let lo = full * 0.35;
  let hi = full;
  if (h(lo) < target - 2) {
    el.style.maxWidth = before.maxWidth;
    el.style.setProperty("text-wrap", before.textWrap);
    return false;
  }
  // Widest width that still reaches the target height.
  for (let n = 0; n < 12; n++) {
    const mid = (lo + hi) / 2;
    if (h(mid) >= target - 2) lo = mid;
    else hi = mid;
  }
  const got = h(lo);
  if (Math.abs(got - target) > 2) {
    el.style.maxWidth = before.maxWidth;
    el.style.setProperty("text-wrap", before.textWrap);
    return false;
  }
  el.setAttribute(NARROW, JSON.stringify(before));
  return true;
}

/** Undo what the aligner did to one element (space under it, or a narrower wrap). */
function restore(e: HTMLElement) {
  if (e.hasAttribute(MARK)) {
    e.style.marginBottom = e.getAttribute(MARK) ?? "";
    e.removeAttribute(MARK);
  }
  if (e.hasAttribute(NARROW)) {
    const before = JSON.parse(e.getAttribute(NARROW) ?? "{}") as { maxWidth?: string; textWrap?: string };
    e.style.maxWidth = before.maxWidth ?? "";
    e.style.setProperty("text-wrap", before.textWrap ?? "");
    e.removeAttribute(NARROW);
  }
}

function alignCards(root: Element) {
  root.querySelectorAll<HTMLElement>(`[${MARK}], [${NARROW}]`).forEach(restore);
  root.querySelectorAll("*").forEach((box) => {
    if (box.children.length < 2 || box.closest(SKIP)) return;
    const kids = Array.from(box.children).filter((k): k is HTMLElement => {
      const r = k.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && getComputedStyle(k).position !== "absolute";
    });
    // Cards side by side: group by row.
    const rows = new Map<number, HTMLElement[]>();
    for (const k of kids) {
      const top = Math.round(k.getBoundingClientRect().top / 4);
      rows.set(top, [...(rows.get(top) ?? []), k]);
    }
    for (const row of rows.values()) {
      if (row.length < 2) continue;
      const ws = row.map((k) => k.getBoundingClientRect().width);
      if (Math.max(...ws) / Math.min(...ws) > 1.15) continue;
      const inner = row.map((k) => unwrap(k) as HTMLElement);
      if (inner[0].children.length < 2 || inner.some((i) => shape(i) !== shape(inner[0]))) continue;
      // Columns of stacked screenshots are a gallery (masonry), not cards.
      // (Icons and avatars don't count: only pictures taller than 80px.)
      const big = (e: Element) => e.getBoundingClientRect().height > 80;
      const pictures = (c: Element) =>
        Array.from(c.children).filter((s) => (MEDIA.has(s.tagName) && big(s)) || Array.from(s.querySelectorAll("img, video, picture")).some(big)).length;
      if (inner.some((c) => pictures(c) >= 2)) continue;
      // Snapshot every box in the cards; if lining up changes any box's own size (a stretchy image or a
      // spread-out text group soaking up the space), leave this row exactly as designed.
      const boxes = inner.flatMap((c) => Array.from(c.querySelectorAll<HTMLElement>("*")));
      const before = boxes.map((e) => e.getBoundingClientRect().height);
      const touched: HTMLElement[] = [];
      alignSlots(inner, 0, touched);
      if (!touched.length) continue;
      const changed = boxes.some((e, k) => !touched.some((t) => e.contains(t)) && Math.abs(e.getBoundingClientRect().height - before[k]) > 2);
      if (changed) for (const t of touched) restore(t);
    }
  });
}

function railFollow(last: WeakMap<Element, Element>) {
  document.querySelectorAll<HTMLElement>(".cs-rail").forEach((rail) => {
    if (rail.scrollHeight <= rail.clientHeight + 1) return;
    const on = rail.querySelector<HTMLElement>('[aria-current="true"], [data-active="true"]');
    if (!on || last.get(rail) === on) return;
    last.set(rail, on);
    const r = rail.getBoundingClientRect();
    const b = on.getBoundingClientRect();
    if (b.top >= r.top + 8 && b.bottom <= r.bottom - 8) return;
    rail.scrollTo({ top: rail.scrollTop + (b.top - r.top) - (r.height - b.height) / 2, behavior: "smooth" });
  });
}

export function CaseStudyAssist() {
  const pathname = usePathname();

  useEffect(() => {
    if (!document.querySelector(".cs-rail")) return;
    const root = document.querySelector("main") ?? document.body;
    let raf = 0;
    let timer = 0;
    const align = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => alignCards(root));
    };
    align();
    document.fonts?.ready.then(align);
    window.addEventListener("load", align);
    const onResize = () => {
      clearTimeout(timer);
      timer = window.setTimeout(align, 150);
    };
    window.addEventListener("resize", onResize);
    // Lazy images settle their size as they load: line the cards up again once they do.
    root.addEventListener("load", onResize, true);

    const last = new WeakMap<Element, Element>();
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        railFollow(last);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      window.removeEventListener("load", align);
      window.removeEventListener("resize", onResize);
      root.removeEventListener("load", onResize, true);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return null;
}
