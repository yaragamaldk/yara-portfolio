import { Shot } from "@/components/case-study/ui";
import type { SdTone } from "@/content/case-studies/sharedrobe";
import { cn } from "@/lib/cn";

/**
 * Sharedrobe building blocks (Figma 2051:22092) — mint paper, white cards with
 * a lime hairline, sea-green mono labels, pine wide headings, Montserrat body.
 */

export const sdTones: Record<SdTone, string> = {
  lime: "bg-sd-lime-soft text-sd-lime-ink",
  amber: "bg-sd-amber-soft text-sd-amber-ink",
  red: "bg-sd-red-soft text-sd-red-ink",
  purple: "bg-sd-purple-soft text-sd-purple-ink",
};

export function SdChapter({
  id,
  eyebrow,
  title,
  intro,
  keyPoint,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  keyPoint: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="flex scroll-mt-40 flex-col gap-8 lg:scroll-mt-36 lg:gap-12"
    >
      <header className="flex flex-col gap-4">
        <p className="type-mono text-sd-sea">{eyebrow}</p>
        <h2 id={`${id}-title`} className="type-sd-h1 text-sd-pine">
          {title}
        </h2>
        <p className="type-sd-lead text-sd-body lg:max-w-[720px]">{intro}</p>
      </header>
      <aside className="flex max-w-[760px] gap-5 py-2 lg:gap-6">
        <span aria-hidden className="w-1 shrink-0 rounded-[4px] bg-sd-lime" />
        <div className="flex flex-col gap-2">
          <p className="type-mono text-sd-sea">KEY POINT</p>
          <p className="type-sd-key text-sd-pine">{keyPoint}</p>
        </div>
      </aside>
      {children}
    </section>
  );
}

export function SdCard({ tag, title, body }: { tag?: string; title: string; body: string }) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-sd-card p-6 ring-1 ring-sd-line ring-inset lg:gap-4 lg:p-8">
      {tag && <p className="type-mono text-sd-sea">{tag}</p>}
      <h3 className="type-sd-h3 text-sd-pine">{title}</h3>
      <p className="font-sans text-[16px] leading-[26px] font-medium text-sd-body">{body}</p>
    </div>
  );
}

/** A screen in a lime-hairline frame, with a caption below. */
export function SdShot({
  src,
  alt = "",
  caption,
  strongCaption = false,
  sizes = "(min-width: 1024px) 472px, 100vw",
  className,
}: {
  src: string;
  alt?: string;
  caption?: string;
  /** Wide-bold caption (edge cases, listing types) instead of the small body caption. */
  strongCaption?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      <div className="overflow-hidden rounded-lg bg-sd-card ring-1 ring-sd-line">
        <Shot src={src} alt={alt || caption || ""} sizes={sizes} />
      </div>
      {caption && (
        <figcaption
          className={cn(
            strongCaption
              ? "font-cs-wide text-[14px] leading-5 text-sd-pine"
              : "font-sans text-[12px] leading-[18px] font-medium text-sd-body",
          )}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function SdChip({ tone, children }: { tone: SdTone; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex rounded-[8px] px-2 py-1 font-sans text-[12px] leading-4 font-semibold", sdTones[tone])}>
      {children}
    </span>
  );
}

export function SdStat({ value, label, dark = false, big = false }: { value: string; label: string; dark?: boolean; big?: boolean }) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 rounded-2xl",
        big ? "p-6 lg:p-8" : "px-5 py-6",
        dark ? "bg-sd-pine" : "bg-sd-card ring-1 ring-sd-line ring-inset",
      )}
    >
      <p
        className={cn(
          "font-cs-wide",
          big ? "text-[44px] leading-[52px] lg:text-[56px] lg:leading-[64px]" : "text-[32px] leading-[40px] lg:text-[40px] lg:leading-[48px]",
          dark ? "text-sd-lime" : "text-sd-pine",
        )}
      >
        {value}
      </p>
      <p className={cn("font-sans font-medium", big ? "text-[14px] leading-5" : "text-[12px] leading-4", dark ? "text-sd-mist" : "text-sd-body")}>
        {label}
      </p>
    </div>
  );
}
