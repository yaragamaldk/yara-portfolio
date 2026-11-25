import { cn } from "@/lib/cn";

type CheekyNoteProps = {
  lines: readonly string[];
  /** CSS rotation in degrees (clockwise). Figma shows the inverse sign. */
  rotate: number;
  /** Rotation from 1024px up, when the desktop frame tilts the note differently. */
  rotateLg?: number;
  align?: "left" | "right";
  /** Positioning + bounding-box size classes (copied from the Figma frame). */
  className?: string;
  /** Text size classes — defaults to Note/S on mobile, Note/L from 1024px. */
  textClassName?: string;
};

/**
 * The handwritten Caveat side-notes. Figma places each note by its rotated
 * bounding box, so the wrapper takes that exact box and the text rotates
 * around its centre inside it — same maths as Figma, so positions match.
 * Desktop only (1024px+): on smaller screens there is no room for them.
 */
export function CheekyNote({ lines, rotate, rotateLg, align = "right", className, textClassName }: CheekyNoteProps) {
  return (
    <div className={cn("pointer-events-none absolute hidden items-center justify-center lg:flex", className)}>
      <p
        className={cn(
          "whitespace-nowrap text-accent",
          textClassName ?? "type-note-s lg:type-note",
          align === "right" ? "text-right" : "text-left",
          "[transform:rotate(var(--note-r))] lg:[transform:rotate(var(--note-r-lg))]",
        )}
        style={{ "--note-r": `${rotate}deg`, "--note-r-lg": `${rotateLg ?? rotate}deg` } as React.CSSProperties}
      >
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </p>
    </div>
  );
}
