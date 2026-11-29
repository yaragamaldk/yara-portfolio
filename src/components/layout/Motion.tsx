"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide entrances, tuned to the site's two moods.
 *
 * - Yara's studio (home, work, services, about, contact) is a design/editing suite: the nav slides
 *   down into place, headings wipe in left to right like a clip laid on a timeline, tags, buttons
 *   and cards pop in softly like layers dropped onto a canvas, text rises.
 * - A case study is "entering the project's world": after the curtain lifts the hero assembles
 *   piece by piece; chapters unfold as you read: frames develop like prints, key points draw
 *   their bar, big numbers count up, and a playhead in the project's ink tracks your progress.
 * - Everywhere, the handwritten punchlines type themselves out like someone's at the keyboard.
 *
 * What's on screen at load plays as an intro sequence; the rest plays as it scrolls into view.
 * Everything plays once. prefers-reduced-motion turns all of it off. Sticky rails, fixed UI and
 * anything marked data-motion="off" are left alone.
 */

type Kind = "rise" | "pop" | "frame" | "bar" | "wipe" | "type";

const SKIP = ".cs-rail, [data-motion='off'], [aria-hidden='true'], script, style, svg, template, dialog";
const LEAF_TAGS = new Set(["H1", "H2", "H3", "H4", "H5", "P", "FIGURE", "IMG", "VIDEO", "PICTURE", "BLOCKQUOTE", "TABLE", "LI", "DT", "DD", "LABEL", "INPUT", "TEXTAREA", "SELECT"]);
const MEDIA_TAGS = new Set(["IMG", "VIDEO", "PICTURE", "FIGURE"]);
const STAGGER = 60;
const MAX_STAGGER = 8;
const TYPE_MS = 46;

function boxed(cs: CSSStyleDeclaration) {
  const bg = cs.backgroundColor;
  const hasBg = !!bg && bg !== "transparent" && !/rgba\(.*,\s*0\)$/.test(bg);
  const hasBorder = ["top", "right", "bottom", "left"].some((s) => parseFloat(cs.getPropertyValue(`border-${s}-width`)) > 0);
  const hasRing = !!cs.boxShadow && cs.boxShadow !== "none";
  return hasBg || hasBorder || hasRing || cs.backgroundImage !== "none";
}

/** Handwritten punchlines: the note classes, or anything set in the handwriting face. */
function isNote(el: HTMLElement, cs?: CSSStyleDeclaration) {
  // Plain text, or lines wrapped in spans (multi-line notes type as one piece, line by line).
  if (!(el.textContent ?? "").trim()) return false;
  if ([...el.querySelectorAll("*")].some((c) => !/^(SPAN|BR|EM|STRONG|B|I)$/.test(c.tagName))) return false;
  if (/\btype-note/.test(el.className.toString())) return true;
  return /caveat/i.test((cs ?? getComputedStyle(el)).fontFamily);
}

function kindOf(el: HTMLElement, cs: CSSStyleDeclaration, world: boolean, r: DOMRect): Kind {
  if (MEDIA_TAGS.has(el.tagName)) return "frame";
  const text = (el.textContent ?? "").trim();
  // Buttons and pills (an icon + a short label) pop like tags, not develop like pictures.
  if ((el.tagName === "A" || el.tagName === "BUTTON") && r.height < 96 && text.length < 48) return "pop";
  // A box that is mostly picture (a framed screen, a cover) develops like a print.
  if (el.querySelector("img, video") && text.length < 60) return "frame";
  // Key points / callouts: a thick bar on the left draws down with its text.
  if (parseFloat(cs.borderLeftWidth) >= 3 && parseFloat(cs.borderRightWidth) === 0) return "bar";
  // Tags, chips, buttons and cards: a soft pop.
  if (boxed(cs) && r.height <= 900) return "pop";
  if (!world && (el.tagName === "H1" || el.tagName === "H2")) return "wipe";
  return "rise";
}

/** Walk a region and mark the blocks that should animate (a card as a whole, else its parts). */
function collect(root: HTMLElement, world: boolean, out: { el: HTMLElement; kind: Kind }[]) {
  const rootW = root.getBoundingClientRect().width || window.innerWidth;
  const walk = (el: HTMLElement) => {
    for (const child of Array.from(el.children) as HTMLElement[]) {
      if (child.matches(SKIP)) continue;
      const cs = getComputedStyle(child);
      if (cs.display === "none" || cs.visibility === "hidden" || cs.position === "fixed" || cs.position === "sticky") continue;
      // Never transform something that holds a sticky/fixed piece (it would come loose).
      if (child.querySelector(".cs-rail, .sticky, [class*='sticky'], [data-motion='off']")) {
        walk(child);
        continue;
      }
      const r = child.getBoundingClientRect();
      if (r.width < 6 || r.height < 6) continue;
      // Sideways scrollers (carousels, the logo marquee): their items sit off-screen to the side and
      // would never be "seen", so the strip enters as one piece.
      if (/(auto|scroll|hidden|clip)/.test(cs.overflowX) && child.scrollWidth > child.clientWidth + 4) {
        out.push({ el: child, kind: "rise" });
        continue;
      }
      if (isNote(child, cs)) {
        out.push({ el: child, kind: "type" });
        continue;
      }
      const card = (child.hasAttribute("data-motion-unit") || boxed(cs)) && r.width < rootW * 0.94 && r.height < 1400;
      const leaf = LEAF_TAGS.has(child.tagName) || (child.childElementCount === 0 && (child.textContent ?? "").trim().length > 0);
      if (card || (leaf && !child.querySelector("li, [class*='rounded']"))) {
        out.push({ el: child, kind: kindOf(child, cs, world, r) });
        // A card's handwritten notes still type (after the card lands).
        child.querySelectorAll<HTMLElement>("*").forEach((n) => n.getClientRects().length > 0 && !n.closest("[aria-hidden='true']") && isNote(n) && out.push({ el: n, kind: "type" }));
        continue;
      }
      walk(child);
    }
  };
  walk(root);
}

const NUMBER = /^(\D{0,2})(\d{1,4})([%+×x]?)$/;

/** Big standalone numbers ("22", "93%", "+44") count up from zero the first time they're seen. */
function countUp(scope: HTMLElement) {
  const els = [scope, ...Array.from(scope.querySelectorAll<HTMLElement>("*"))].filter(
    // Leading-zero labels ("01", "02") are step / service numbers, not counts: they just enter with their row.
    (n) => {
      const t = (n.textContent ?? "").trim();
      return n.childElementCount === 0 && NUMBER.test(t) && !/^\D{0,2}0\d/.test(t) && parseFloat(getComputedStyle(n).fontSize) >= 36;
    },
  );
  for (const n of els) {
    const [, pre, num, post] = (n.textContent ?? "").trim().match(NUMBER)!;
    const to = parseInt(num, 10);
    if (to < 3) continue;
    n.style.minWidth = `${n.getBoundingClientRect().width}px`;
    n.style.fontVariantNumeric = "tabular-nums";
    const start = performance.now();
    const dur = Math.min(1400, 700 + to * 4);
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      n.textContent = `${pre}${Math.round(to * (1 - Math.pow(1 - p, 3)))}${post}`;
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

/**
 * Keyboard typing for a punchline. The untyped rest stays in the layout (invisible), so the line
 * never reflows while it types; a caret blinks at the end and leaves once it's done.
 */
function typeOut(el: HTMLElement, delay: number) {
  // A note can be reached twice (on its own and inside a card); it only ever writes once.
  if (el.dataset.typing) return;
  el.dataset.typing = "1";
  const text = el.textContent ?? "";
  const original = Array.from(el.childNodes).map((n) => n.cloneNode(true));
  // Wrap every character in its own span, keeping the line structure (each line is its own block),
  // so lines type one after another and nothing reflows while it writes.
  const lines: HTMLSpanElement[][] = [];
  const blockOf = (n: Node) => {
    let p = n.parentElement;
    while (p && p !== el && getComputedStyle(p).display !== "block") p = p.parentElement;
    return p ?? el;
  };
  let lastBlock: Element | null = null;
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  for (const node of nodes) {
    const block = blockOf(node);
    if (block !== lastBlock) {
      lines.push([]);
      lastBlock = block;
    }
    const frag = document.createDocumentFragment();
    for (const ch of node.data) {
      const c = document.createElement("span");
      c.className = "m-ch";
      c.textContent = ch;
      lines[lines.length - 1].push(c);
      frag.append(c);
    }
    node.replaceWith(frag);
  }
  const caret = document.createElement("span");
  caret.className = "m-caret";
  caret.setAttribute("aria-hidden", "true");
  el.setAttribute("aria-label", text);
  el.classList.add("m-in", "m-type-settle");
  el.style.setProperty("--m-delay", `${delay}ms`);

  let li = 0;
  let ci = 0;
  const step = () => {
    const line = lines[li];
    if (!line) return finish();
    const c = line[ci];
    if (!c) {
      // End of a line: a breath, then the caret drops to the next one.
      li++;
      ci = 0;
      return window.setTimeout(step, lines[li] ? 380 : 0);
    }
    c.classList.add("is-on");
    c.after(caret);
    ci++;
    const ch = c.textContent ?? "";
    window.setTimeout(step, TYPE_MS + (/[,.—–!?:]/.test(ch) ? 220 : ch === " " ? 30 : Math.random() * 14));
  };
  const finish = () =>
    window.setTimeout(() => {
      caret.classList.add("is-out");
      window.setTimeout(() => {
        el.replaceChildren(...original);
        el.removeAttribute("aria-label");
        el.removeAttribute("data-m");
        el.classList.remove("m-in", "m-type-settle");
        el.style.removeProperty("--m-delay");
      }, 400);
    }, 1200);
  window.setTimeout(step, delay + 180);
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
    // The older section reveal is superseded: show those sections and animate their contents instead.
    document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-revealed"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      release();
      return;
    }
    const world = document.querySelector<HTMLElement>("[data-world]:not(#mobile-menu)");
    const regions = Array.from(document.querySelectorAll<HTMLElement>("main, #contact, body > footer, footer[class]")).filter(
      (r, i, all) => !all.some((o) => o !== r && o.contains(r)),
    );
    if (!regions.length) {
      release();
      return;
    }

    const items: { el: HTMLElement; kind: Kind }[] = [];
    regions.forEach((r) => collect(r, !!world, items));
    const seen = new Set<HTMLElement>();
    const typed = items.filter((i) => i.kind === "type").map((i) => i.el);
    // A note inside another note (a styled full stop) writes as part of its parent.
    const list = items.filter(({ el, kind }) =>
      seen.has(el) || (kind === "type" && typed.some((t) => t !== el && t.contains(el))) ? false : (seen.add(el), true),
    );

    const fold = window.innerHeight * 0.95;
    const base = world ? (html.dataset.wt ? 520 : 160) : 260; // after the nav has slid down
    const timers: number[] = [];

    const play = (el: HTMLElement, delay: number) => {
      if (el.dataset.m === "type") {
        const extra = Number(el.dataset.typeDelay ?? 0);
        typeOut(el, delay + extra);
        return;
      }
      el.style.setProperty("--m-delay", `${delay}ms`);
      el.classList.add("m-in");
      timers.push(window.setTimeout(() => countUp(el), delay + 200));
      // Once it has landed, drop the motion styles so nothing lingers (transforms, clips).
      timers.push(
        window.setTimeout(() => {
          el.removeAttribute("data-m");
          el.classList.remove("m-in");
          el.style.removeProperty("--m-delay");
        }, delay + 1700),
      );
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
          .forEach((e, i) => {
            play(e.target as HTMLElement, Math.min(i, MAX_STAGGER) * STAGGER);
            observer.unobserve(e.target);
          });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    );

    // Intro: what's on screen now plays in reading order (top to bottom, left to right).
    const intro = list
      .map((it) => ({ ...it, r: it.el.getBoundingClientRect() }))
      .filter((it) => it.r.top < fold && it.r.bottom > 0)
      .sort((a, b) => Math.round(a.r.top / 24) - Math.round(b.r.top / 24) || a.r.left - b.r.left);
    const introSet = new Set(intro.map((it) => it.el));

    for (const { el, kind } of list) {
      el.dataset.m = kind;
      if (!introSet.has(el)) observer.observe(el);
    }
    intro.forEach(({ el }, i) => {
      const delay = base + Math.min(i, 14) * 70;
      requestAnimationFrame(() => requestAnimationFrame(() => play(el, delay)));
    });

    html.classList.add("m-ready");
    release();
    const cleanups: (() => void)[] = [() => observer.disconnect(), () => timers.forEach(clearTimeout)];
    if (world) cleanups.push(playhead(world));
    return () => cleanups.forEach((c) => c());
  }, [pathname]);

  return null;
}
