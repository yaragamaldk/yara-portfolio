import { cn } from "@/lib/cn";

type IconProps = {
  /** Path from `icons` / `brand` / `cursors` in src/lib/assets.ts */
  src: string;
  /** Square size in px. Use `width` + `height` for non-square assets. */
  size?: number;
  width?: number;
  height?: number;
  className?: string;
  /** Leave empty for decorative icons (the default). */
  alt?: string;
};

/**
 * Static SVG/PNG asset exported from Figma. Plain <img> on purpose: the files
 * are tiny vectors, so next/image optimisation would add nothing.
 */
export function Icon({ src, size = 20, width, height, className, alt = "" }: IconProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      width={width ?? size}
      height={height ?? size}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      draggable={false}
      className={cn("block shrink-0 select-none", className)}
    />
  );
}
