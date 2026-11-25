"use client";

import { useCallback, useRef, useState } from "react";
import { aboutPage } from "@/content/about";
import { cn } from "@/lib/cn";

/**
 * Figma "Portrait — sketch / ship" (desktop 2006:13481 › Stack, mobile 2006:13635).
 * The same mock screen drawn twice — dashed wireframe on the left of the seam,
 * the solid "shipped" version on the right. The seam is a slider: it follows
 * the mouse, can be dragged (touch too) and moved with the arrow keys, and
 * eases back to the middle when you leave — "I live somewhere around the line."
 *
 * Shape coordinates are copied from Figma, in the card's own pixel space
 * (desktop card 400×500, mobile card 350×400). Wireframe strokes are 1px,
 * dashed 4/3, drawn inside the shape like Figma's "inside" stroke.
 */

type Rect = { x: number; y: number; w: number; h: number; r?: number; fill?: string };
type Circle = { cx: number; cy: number; r: number; fill?: string };
type Line = { x1: number; y1: number; x2: number; y2: number };
type Mock = { rects: Rect[]; circles: Circle[]; lines?: Line[] };

const C = {
  fg: "var(--color-fg)",
  subtle: "var(--color-fg-subtle)",
  accent: "var(--color-accent)",
  s1: "var(--color-surface-1)",
  s3: "var(--color-surface-3)",
  lineSubtle: "var(--color-line-subtle)",
};

const desktop = {
  w: 400,
  h: 500,
  ship: {
    rects: [
      { x: 24, y: 136, w: 352, h: 232, r: 16, fill: C.s1 },
      { x: 339, y: 152, w: 22, h: 4, r: 4, fill: C.subtle },
      { x: 309, y: 152, w: 22, h: 4, r: 4, fill: C.subtle },
      { x: 279, y: 152, w: 22, h: 4, r: 4, fill: C.subtle },
      { x: 36, y: 180, w: 184, h: 12, r: 4, fill: C.fg },
      { x: 36, y: 196, w: 132, h: 12, r: 4, fill: C.fg },
      { x: 37, y: 221, w: 169, h: 4, r: 4, fill: C.subtle },
      { x: 37, y: 231, w: 141, h: 4, r: 4, fill: C.subtle },
      { x: 36, y: 248, w: 64, h: 20, r: 12, fill: C.accent },
      { x: 240, y: 176, w: 120, h: 92, r: 8, fill: C.s3 },
      { x: 36, y: 284, w: 104, h: 68, r: 8, fill: C.lineSubtle },
      { x: 47, y: 295, w: 51, h: 4, r: 4, fill: C.accent },
      { x: 148, y: 284, w: 104, h: 68, r: 8, fill: C.lineSubtle },
      { x: 158, y: 295, w: 51, h: 4, r: 4, fill: C.subtle },
      { x: 260, y: 284, w: 104, h: 68, r: 8, fill: C.lineSubtle },
      { x: 268, y: 295, w: 51, h: 4, r: 4, fill: C.subtle },
    ],
    circles: [
      { cx: 42, cy: 154, r: 5, fill: C.accent },
      { cx: 301, cy: 221, r: 23, fill: C.accent },
    ],
  },
  sketch: {
    rects: [
      { x: 24, y: 136, w: 352, h: 232, r: 16 },
      { x: 340, y: 152, w: 22, h: 4, r: 4 },
      { x: 310, y: 152, w: 22, h: 4, r: 4 },
      { x: 280, y: 152, w: 22, h: 4, r: 4 },
      { x: 40, y: 180, w: 184, h: 12, r: 4 },
      { x: 40, y: 196, w: 132, h: 12, r: 4 },
      { x: 38, y: 221, w: 169, h: 4, r: 4 },
      { x: 38, y: 231, w: 141, h: 4, r: 4 },
      { x: 40, y: 248, w: 64, h: 20, r: 12 },
      { x: 244, y: 176, w: 120, h: 92, r: 8 },
      { x: 40, y: 284, w: 104, h: 68, r: 8 },
      { x: 48, y: 295, w: 51, h: 4, r: 4 },
      { x: 148, y: 284, w: 104, h: 68, r: 8 },
      { x: 159, y: 295, w: 51, h: 4, r: 4 },
      { x: 260, y: 284, w: 104, h: 68, r: 8 },
      { x: 269, y: 295, w: 51, h: 4, r: 4 },
    ],
    circles: [{ cx: 43, cy: 154, r: 5 }],
    lines: [
      { x1: 244, y1: 176, x2: 364, y2: 268 },
      { x1: 244, y1: 268, x2: 364, y2: 176 },
    ],
  },
} satisfies { w: number; h: number; ship: Mock; sketch: Mock };

/** Mobile mock — Figma's two layers line up exactly here. */
const mobileShapes: Rect[] = [
  { x: 24, y: 84, w: 304, h: 232, r: 16 },
  { x: 290, y: 102, w: 22, h: 4, r: 4 },
  { x: 260, y: 102, w: 22, h: 4, r: 4 },
  { x: 230, y: 102, w: 22, h: 4, r: 4 },
  { x: 40, y: 128, w: 156, h: 12, r: 4 },
  { x: 40, y: 148, w: 116, h: 12, r: 4 },
  { x: 38, y: 171, w: 145, h: 4, r: 4 },
  { x: 38, y: 181, w: 121, h: 4, r: 4 },
  { x: 40, y: 196, w: 64, h: 20, r: 12 },
  { x: 212, y: 124, w: 100, h: 92, r: 8 },
  { x: 40, y: 236, w: 88, h: 68, r: 8 },
  { x: 48, y: 245, w: 43, h: 4, r: 4 },
  { x: 132, y: 236, w: 88, h: 68, r: 8 },
  { x: 142, y: 245, w: 43, h: 4, r: 4 },
  { x: 228, y: 236, w: 88, h: 68, r: 8 },
  { x: 236, y: 245, w: 43, h: 4, r: 4 },
];
const mobileFills = [
  C.s1,
  C.subtle,
  C.subtle,
  C.subtle,
  C.fg,
  C.fg,
  C.subtle,
  C.subtle,
  C.accent,
  C.s3,
  C.lineSubtle,
  C.accent,
  C.lineSubtle,
  C.subtle,
  C.lineSubtle,
  C.subtle,
];
const mobile = {
  w: 350,
  h: 400,
  ship: {
    rects: mobileShapes.map((s, i) => ({ ...s, fill: mobileFills[i] })),
    circles: [
      { cx: 43, cy: 104, r: 5, fill: C.accent },
      { cx: 262, cy: 171, r: 23, fill: C.accent },
    ],
  },
  sketch: {
    rects: mobileShapes,
    circles: [{ cx: 43, cy: 104, r: 5 }],
    lines: [
      { x1: 212, y1: 124, x2: 312, y2: 216 },
      { x1: 212, y1: 216, x2: 312, y2: 124 },
    ],
  },
} satisfies { w: number; h: number; ship: Mock; sketch: Mock };

/** Figma clamps corner radius to half the shorter side. */
const radius = (r: Rect) => Math.min(r.r ?? 0, r.w / 2, r.h / 2);

function MockSvg({
  w,
  h,
  mock,
  variant,
  className,
}: {
  w: number;
  h: number;
  mock: Mock;
  variant: "ship" | "sketch";
  className?: string;
}) {
  const dashed = { fill: "none", stroke: C.fg, strokeWidth: 1, strokeDasharray: "4 3" } as const;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden className={className}>
      {mock.rects.map((r, i) =>
        variant === "ship" ? (
          i === 0 ? (
            // The outer frame has a 1px inside stroke (surface/3).
            <rect
              key={i}
              x={r.x + 0.5}
              y={r.y + 0.5}
              width={r.w - 1}
              height={r.h - 1}
              rx={radius(r) - 0.5}
              fill={r.fill}
              stroke={C.s3}
              strokeWidth={1}
            />
          ) : (
            <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} rx={radius(r)} fill={r.fill} />
          )
        ) : (
          <rect
            key={i}
            x={r.x + 0.5}
            y={r.y + 0.5}
            width={r.w - 1}
            height={r.h - 1}
            rx={Math.max(radius(r) - 0.5, 0)}
            {...dashed}
          />
        ),
      )}
      {mock.circles.map((c, i) =>
        variant === "ship" ? (
          <circle key={i} cx={c.cx} cy={c.cy} r={c.r} fill={c.fill} />
        ) : (
          <circle key={i} cx={c.cx} cy={c.cy} r={c.r - 0.5} {...dashed} />
        ),
      )}
      {mock.lines?.map((l, i) => (
        <line key={i} {...l} {...dashed} />
      ))}
    </svg>
  );
}

const MIN = 4;
const MAX = 96;
const clamp = (v: number) => Math.min(MAX, Math.max(MIN, v));

export function SketchShipPortrait() {
  const { portrait } = aboutPage.header;
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);

  const fromPointer = useCallback((clientX: number) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos(clamp(((clientX - rect.left) / rect.width) * 100));
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 20 : 5;
    const next =
      e.key === "ArrowLeft" || e.key === "ArrowDown"
        ? pos - step
        : e.key === "ArrowRight" || e.key === "ArrowUp"
          ? pos + step
          : e.key === "Home"
            ? MIN
            : e.key === "End"
              ? MAX
              : null;
    if (next === null) return;
    e.preventDefault();
    setPos(clamp(next));
  };

  // While dragging the seam sticks to the finger; otherwise it eases (hover, keys, reset).
  const ease = dragging ? "" : "transition-[clip-path,left] duration-500 ease-out-soft";
  const layers = (variant: "ship" | "sketch") => (
    <>
      <MockSvg
        {...desktop}
        mock={desktop[variant]}
        variant={variant}
        className="absolute top-0 left-0 hidden lg:block"
      />
      <MockSvg
        {...mobile}
        mock={mobile[variant]}
        variant={variant}
        className="absolute top-0 left-1/2 -translate-x-1/2 lg:hidden"
      />
    </>
  );

  return (
    <div
      ref={cardRef}
      className="relative h-[400px] w-full cursor-col-resize touch-pan-y overflow-hidden rounded-3xl bg-surface-2 select-none lg:h-[500px] lg:w-[400px]"
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragging(true);
        fromPointer(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging || e.pointerType === "mouse") fromPointer(e.clientX);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse" && !dragging) setPos(50);
      }}
    >
      {/* Corner labels (Figma: 20px padding, space-between). */}
      <div className="pointer-events-none absolute inset-5 flex justify-between">
        <div className="flex flex-col justify-between">
          <span className="type-mono text-fg-muted">{portrait.left.label}</span>
          <span className="type-ui-s text-fg-muted">{portrait.left.caption}</span>
        </div>
        <div className="flex flex-col items-end justify-between">
          <span className="type-mono text-fg-muted">{portrait.right.label}</span>
          <span className="type-ui-s text-fg-muted">{portrait.right.caption}</span>
        </div>
      </div>

      <div
        className={cn("pointer-events-none absolute inset-0", ease)}
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        {layers("sketch")}
      </div>
      <div className={cn("pointer-events-none absolute inset-0", ease)} style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        {layers("ship")}
      </div>

      {/* The seam — a 2px yellow line with a wider invisible hit area. */}
      <div
        role="slider"
        tabIndex={0}
        aria-label={portrait.sliderLabel}
        aria-valuemin={MIN}
        aria-valuemax={MAX}
        aria-valuenow={Math.round(pos)}
        aria-valuetext={`${Math.round(pos)}% wireframe`}
        onKeyDown={onKeyDown}
        className={cn("absolute inset-y-0 w-6 -translate-x-1/2 outline-none focus-visible:[&>span]:w-1", ease)}
        style={{ left: `${pos}%` }}
      >
        <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-accent transition-[width] duration-300" />
      </div>
    </div>
  );
}
