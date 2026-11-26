import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import { hero } from "@/content/home";
import { brand, cursors, icons } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { InspectorPanel } from "./InspectorPanel";
import { LogoMarquee } from "./LogoMarquee";
import { LiveSize } from "./LiveSize";
import { YouCursor } from "./YouCursor";

/**
 * Hero (Figma 2006:10419 desktop · 2006:11341 mobile).
 * The wordmark sits on a selected Figma "artboard" next to an inspector panel;
 * a purple "You" cursor follows the visitor around.
 */
export function Hero() {
  return (
    <section data-hero aria-label="Introduction" className="overflow-x-clip">
      <div className="container-page">
        <div className="relative flex flex-col gap-6 pt-8 pb-12 lg:gap-24 lg:py-16">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <Artboard />
            <InspectorPanel className="hidden shrink-0 lg:block" />
            <Tag size="m" className="w-fit lg:hidden">
              {hero.status}
            </Tag>
          </div>

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-5 lg:w-[660px] lg:gap-8">
              {/* lg:-mb-[3px]: the Caveat flourish makes the last line box 3px taller than
                  Figma's; pulling the CTAs up keeps everything below on the Figma grid. */}
              <p className="text-[20px] leading-8 font-medium text-fg lg:-mb-[3px]">
                {hero.intro.text}
                <span className="lg:text-[22px]"> </span>
                <span className="font-note text-[26px] leading-7 font-bold text-accent lg:text-[32px] lg:leading-9">
                  {hero.intro.flourish}
                  {/* Desktop: the full stop is part of the handwritten flourish; mobile keeps it in Montserrat. */}
                  <span className="hidden lg:inline">.</span>
                </span>
                <span className="lg:hidden">.</span>
              </p>
              <div className="flex flex-col gap-3 md:flex-row">
                {hero.ctas.map((cta) => (
                  <Button
                    key={cta.label}
                    href={cta.href}
                    icon={cta.icon}
                    variant={cta.variant}
                    download={"download" in cta ? cta.download : undefined}
                    className="w-full md:w-auto"
                  >
                    {cta.label}
                  </Button>
                ))}
              </div>
            </div>
            <ScrollHint />
          </div>

          <TrustedBy />
          <YouCursor />
        </div>
      </div>
    </section>
  );
}

/*
 * The selected wordmark on its "artboard", with resize handles and Yara's cursor.
 * On load Yara drag-selects it like in Figma: the marquee grows from the top-left corner to the
 * bottom-right with her cursor, the size label counts up live, then the handles snap on.
 * Animations live in globals.css (hero-marquee-*); reduced motion shows the finished frame.
 */
function Artboard() {
  const handles = ["start", "mid", "end"].flatMap((y) =>
    ["start", "mid", "end"].filter((x) => !(x === "mid" && y === "mid")).map((x) => ({ x, y })),
  );
  // Handle offsets come from Figma; the mobile artboard places them slightly inset,
  // so the values switch at md via CSS variables set on the selection box.
  const pos = {
    x: { start: "-5.5px", mid: "var(--handle-mid-x)", end: "var(--handle-end-x)" },
    y: { start: "-5.5px", mid: "var(--handle-mid-y)", end: "var(--handle-end-y)" },
  } as const;

  return (
    <div className="relative flex w-full flex-col gap-3 lg:w-fit">
      <p className="type-mono whitespace-pre text-accent">{hero.artboardLabel}</p>

      <div
        data-motion="off"
        data-hero-selection
        className={cn(
          "relative p-3",
          "[--handle-end-x:calc(100%-5.5px)] [--handle-end-y:calc(100%-5.5px)] [--handle-mid-x:calc(50%-3.5px)] [--handle-mid-y:calc(50%-7.5px)]",
          "md:[--handle-end-x:calc(100%-1.5px)] md:[--handle-end-y:calc(100%-1.5px)] md:[--handle-mid-x:calc(50%-5.5px)] md:[--handle-mid-y:calc(50%-5.5px)]",
        )}
      >
        {/* Below lg the wordmark fills the page width (lined up with the nav bar); lg+ keeps Figma's 528×328. */}
        <h1 className="relative aspect-[300/190] w-full md:aspect-[528/331] lg:aspect-auto lg:h-[328px] lg:w-[528px]">
          <picture>
            <source media="(min-width: 768px)" srcSet={brand.wordmarkHero} />
            <img
              src={brand.wordmarkMobileHero}
              alt="Yara Gamal"
              width={300}
              height={190}
              className="absolute top-[-1px] left-0 h-auto w-full max-w-none md:top-[-2px] lg:h-[331px] lg:w-[528px]"
            />
          </picture>
        </h1>

        {/* The selection marquee: drawn from the top-left corner out to the bottom-right. */}
        <span aria-hidden className="hero-marquee pointer-events-none absolute top-0 left-0 size-full border-[1.5px] border-accent" />

        {handles.map(({ x, y }, i) => (
          <span
            key={`${x}-${y}`}
            aria-hidden
            className="hero-handle absolute size-2 border-[1.5px] border-accent bg-fg"
            style={{ left: pos.x[x as keyof typeof pos.x], top: pos.y[y as keyof typeof pos.y], animationDelay: `${1750 + i * 45}ms` }}
          />
        ))}

        {/* Yara's cursor: drags from the top-left corner and parks on the bottom-right handle */}
        <div
          aria-hidden
          className="hero-drag-cursor absolute top-[calc(100%-13.5px)] left-[calc(100%-5.5px)] h-[52px] w-20"
        >
          <Icon src={cursors.yara} width={20} height={28} className="absolute -top-px -left-px" />
          <span className="absolute top-6 left-4 rounded-pill bg-accent px-2 py-1 type-mono text-on-accent">Yara</span>
        </div>
      </div>

      <div className="flex w-full justify-center">
        <span className="hero-size rounded-pill bg-accent px-2 py-1 type-mono text-on-accent tabular-nums">
          <span className="sr-only">{hero.sizeTag.desktop}</span>
          <span aria-hidden className="hero-size-live" />
          <LiveSize />
        </span>
      </div>

      <p data-type-delay="1900" className="absolute top-[444px] left-[284px] hidden type-note whitespace-nowrap text-accent lg:block">
        {hero.selectionNote}
      </p>
    </div>
  );
}

/* Mouse + cascading chevrons — jumps to the first section. */
function ScrollHint() {
  return (
    <a href="#start" aria-label="Scroll to content" className="relative hidden h-[60px] w-6 shrink-0 lg:block">
      <Icon src={icons.mouse24} size={24} className="absolute top-0 left-0" />
      <span className="absolute top-6 left-1 h-9 w-4 animate-scroll-hint">
        <Icon src={icons.chevronDown16Step1} size={16} className="absolute top-0 left-0" />
        <Icon src={icons.chevronDown16Step2} size={16} className="absolute top-2 left-0" />
        <Icon src={icons.chevronDown16Step3} size={16} className="absolute top-4 left-0" />
      </span>
    </a>
  );
}

function TrustedBy() {
  return (
    <div className="flex flex-col gap-6 lg:py-7">
      <hr className="h-px border-0 bg-surface-3 lg:hidden" />
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-8">
        <p className="shrink-0 type-mono text-fg-muted">TRUSTED BY</p>
        <LogoMarquee />
      </div>
    </div>
  );
}
