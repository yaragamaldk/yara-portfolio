import { Shot } from "@/components/case-study/ui";
import { Crumb } from "@/components/case-study/Crumb";
import { Icon } from "@/components/ui/Icon";
import { SmartLink } from "@/components/ui/SmartLink";
import { mrHome as mr } from "@/content/case-studies/mr-home";
import { routes } from "@/content/site";
import { icons } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { MrCutList } from "./MrCutList";

/**
 * /work/mr-home — Figma "17 — Case study /work/mr-home" (2060:5964):
 * minimal and compact — white, charcoal, square corners and one yellow marker.
 */
export function MrHomeCaseStudy() {
  return (
    <>
      <Hero />
      <div className="pb-20 lg:pb-[160px]">
        <MrCutList>
          <Brief />
          <Rooms />
          <Marker />
          <Projects />
          <Mobile />
          <TheSystem />
        </MrCutList>
      </div>
    </>
  );
}

/** The highlighter block behind key words (Figma "Marker"). */
function Mark({ children }: { children: React.ReactNode }) {
  return <span className="box-decoration-clone bg-mr-marker px-2">{children}</span>;
}

function Chapter({
  id,
  eyebrow,
  title,
  intro,
  keyPoint,
  children,
}: {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
  keyPoint: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-40 flex-col gap-8 lg:scroll-mt-36 lg:gap-12">
      <header className="flex flex-col gap-5">
        <p className="font-sans text-[12px] leading-4 font-semibold text-mr-muted">{eyebrow}</p>
        <h2 id={`${id}-title`} className="font-helony text-[30px] leading-[38px] text-mr-ink lg:text-[40px] lg:leading-[48px]">
          {title}
        </h2>
        <p className="font-sans text-[17px] leading-7 font-medium text-mr-body lg:max-w-[640px] lg:text-[18px] lg:leading-7">{intro}</p>
      </header>
      <aside className="flex max-w-[760px] gap-5 py-2 lg:gap-6">
        <span aria-hidden className="w-1 shrink-0 bg-mr-yellow" />
        <div className="flex flex-col gap-2">
          <p className="font-sans text-[12px] leading-4 font-semibold text-mr-muted">KEY POINT</p>
          <p className="font-sans text-[18px] leading-7 font-semibold text-mr-ink lg:text-[22px] lg:leading-8">{keyPoint}</p>
        </div>
      </aside>
      {children}
    </section>
  );
}

function Card({ tag, title, body, dark = false }: { tag: string; title: string; body: string; dark?: boolean }) {
  return (
    <div className={cn("flex flex-col gap-4 p-6 lg:p-8", dark ? "bg-mr-ink" : "bg-mr-card")}>
      <p className={cn("font-sans text-[12px] leading-4 font-semibold", dark ? "text-mr-yellow" : "text-mr-muted")}>{tag}</p>
      <h3 className={cn("font-helony text-[22px] leading-7 lg:text-[24px] lg:leading-8", dark ? "text-white" : "text-mr-ink")}>{title}</h3>
      <p className={cn("font-sans text-[16px] leading-[26px] font-medium", dark ? "text-mr-silver" : "text-mr-body")}>{body}</p>
    </div>
  );
}

function Fig({ src, caption, sizes = "(min-width: 1440px) 968px, 100vw", className, frame = "ring-1 ring-mr-line" }: { src: string; caption: string; sizes?: string; className?: string; frame?: string }) {
  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      <div className={cn("overflow-hidden", frame)}>
        <Shot src={src} alt={caption} sizes={sizes} />
      </div>
      <figcaption className="font-sans text-[13px] leading-5 font-medium text-mr-muted lg:text-[14px]">{caption}</figcaption>
    </figure>
  );
}

function VisitButton() {
  return (
    <a
      href={mr.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex w-fit items-center justify-center gap-2 bg-mr-yellow px-7 py-4 font-sans text-[14px] leading-5 font-bold text-mr-ink transition-colors duration-500 ease-out-soft hover:bg-[#f0db68] max-sm:w-full"
    >
      {mr.visit}
      <Icon src={icons.diagonalArrow16Dark} size={16} className="transition-transform duration-500 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

function Hero() {
  return (
    <section aria-labelledby="mr-title" className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 pt-8 pb-16 lg:gap-20 lg:px-16 lg:pt-16 lg:pb-[160px]">
      <div className="flex flex-col gap-8 lg:gap-10">
        <Crumb className="font-sans text-[12px] leading-4 font-semibold text-mr-muted" text={mr.crumb} />
        <div className="flex flex-col gap-8 lg:flex-row lg:justify-between lg:gap-6">
          <div className="flex flex-col gap-6 lg:w-[644px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mr.logo} alt="Mr. Home" width={220} height={56} className="h-11 w-auto self-start lg:h-14" />
            <h1 id="mr-title" className="font-helony text-[36px] leading-[48px] text-mr-ink lg:text-[56px] lg:leading-[72px]">
              {mr.title[0]}
              <br />
              <Mark>{mr.title[1]}</Mark>
            </h1>
          </div>
          <div className="flex flex-col gap-8 lg:w-[644px] lg:pt-4 lg:pl-12">
            <ul className="flex flex-wrap gap-2">
              {mr.tags.map((t) => (
                <li
                  key={t.text}
                  className={cn("px-4 py-2 font-sans text-[12px] leading-4 font-semibold text-mr-ink", "soft" in t ? "bg-mr-yellow-soft" : "bg-mr-card")}
                >
                  {t.text}
                </li>
              ))}
            </ul>
            <p className="font-sans text-[17px] leading-7 font-medium text-mr-body lg:text-[18px] lg:leading-7">{mr.intro}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <VisitButton />
              <a
                href={mr.roomsLink.href}
                className="group flex items-center justify-center gap-2 px-7 py-4 font-sans text-[14px] leading-5 font-bold text-mr-ink ring-1 ring-mr-ink ring-inset transition-colors duration-500 ease-out-soft hover:bg-mr-card"
              >
                {mr.roomsLink.label}
                <Icon src={icons.arrowDown20Charcoal} className="transition-transform duration-500 ease-out-soft group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {mr.kpis.map((k) => (
          <div key={k.label} className="flex flex-col gap-2 bg-mr-card p-5 lg:p-6">
            <dt className="font-sans text-[12px] leading-4 font-semibold text-mr-muted">{k.label}</dt>
            <dd className="flex flex-col gap-2">
              <span className="font-helony text-[17px] leading-6 text-mr-ink lg:text-[20px] lg:leading-7">{k.value}</span>
              <span className="font-sans text-[13px] leading-5 font-medium text-mr-muted lg:text-[14px]">{k.detail}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col items-center gap-4 bg-mr-ink p-3 sm:flex-row sm:gap-6 sm:p-6 lg:p-8">
        <div className="w-full overflow-hidden sm:min-w-0 sm:flex-1">
          <Shot src={mr.cover.desktop.src} alt={mr.cover.desktop.alt} sizes="(min-width: 1440px) 984px, 75vw" priority />
        </div>
        <div className="flex shrink-0 flex-col items-center gap-6 sm:w-[24%] lg:w-60">
          <span className="bg-mr-yellow px-4 py-3 font-sans text-[12px] leading-4 font-bold text-mr-ink">{mr.cover.sticker}</span>
          <div className="hidden w-full overflow-hidden rounded-[20px] sm:block">
            <Shot src={mr.cover.mobile.src} alt={mr.cover.mobile.alt} sizes="240px" priority />
          </div>
        </div>
      </div>
    </section>
  );
}

function Brief() {
  const c = mr.brief;
  return (
    <Chapter id="brief" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
        {c.cards.map((card) => (
          <Card key={card.tag} tag={card.tag} title={card.title} body={card.body} dark={"dark" in card && card.dark} />
        ))}
      </div>
    </Chapter>
  );
}

function Rooms() {
  const c = mr.rooms;
  return (
    <Chapter id="rooms" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="flex flex-col gap-10 lg:gap-12">
        {c.shots.map((s) => (
          <Fig key={s.src} src={s.src} caption={s.caption} />
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
        {c.cards.map((card) => (
          <Card key={card.tag} tag={card.tag} title={card.title} body={card.body} dark={"dark" in card && card.dark} />
        ))}
      </div>
    </Chapter>
  );
}

function Marker() {
  const c = mr.marker;
  return (
    <Chapter
      id="marker"
      eyebrow={c.eyebrow}
      title={
        <>
          {c.title[0]} <Mark>{c.title[1]}</Mark>
        </>
      }
      intro={c.intro}
      keyPoint={c.key}
    >
      <div className="flex flex-col gap-10 lg:gap-12">
        {c.shots.map((s) => (
          <Fig key={s.src} src={s.src} caption={s.caption} />
        ))}
      </div>
    </Chapter>
  );
}

function Projects() {
  const c = mr.projects;
  return (
    <Chapter id="projects" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid gap-6 md:grid-cols-2">
        {c.shots.map((s) => (
          <Fig key={s.src} src={s.src} caption={s.caption} sizes="(min-width: 1440px) 472px, 50vw" />
        ))}
      </div>
    </Chapter>
  );
}

function Mobile() {
  const c = mr.mobile;
  return (
    <Chapter id="mobile" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
        {c.phones.map((p) => (
          <Fig key={p.src} src={p.src} caption={p.caption} frame="rounded-[20px] ring-1 ring-mr-line" sizes="(min-width: 1440px) 224px, 45vw" />
        ))}
      </div>
    </Chapter>
  );
}

function TheSystem() {
  const c = mr.system;
  return (
    <Chapter id="system" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="flex flex-col gap-5">
        {c.ramps.map((r) => (
          <div key={r.name} className="flex flex-col gap-2">
            <p className="font-sans text-[12px] leading-4 font-semibold text-mr-muted">{r.name}</p>
            <ul className="flex h-10 ring-1 ring-mr-line ring-inset lg:h-12">
              {r.swatches.map((hex, i) => (
                <li key={`${hex}-${i}`} title={hex} className="flex-1" style={{ background: hex }}>
                  <span className="sr-only">{hex}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
        {c.type.map((t) => (
          <div key={t.tag} className="flex flex-col gap-3 bg-mr-card p-6 lg:p-8">
            <p className="font-sans text-[12px] leading-4 font-semibold text-mr-muted">{t.tag}</p>
            <p
              className={cn(
                "text-mr-ink",
                "heading" in t && t.heading ? "font-helony text-[26px] leading-8 lg:text-[32px] lg:leading-10" : "font-sans text-[18px] leading-7 font-medium lg:text-[20px]",
              )}
            >
              {t.sample}
            </p>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-6 rounded-2xl bg-mr-ink p-6 sm:flex-row sm:items-center sm:justify-between lg:p-10">
        <div className="flex flex-col gap-2">
          <p className="font-sans text-[12px] leading-4 font-semibold text-mr-yellow">{c.band.tag}</p>
          <p className="font-helony text-[26px] leading-8 text-white lg:text-[32px] lg:leading-10">{c.band.title}</p>
        </div>
        <VisitButton />
      </div>
    </Chapter>
  );
}

/** Figma "Exit — leaving Mr. Home": the yellow strip, back to All work. */
export function MrExitBar() {
  return (
    <div className="bg-mr-yellow">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between lg:px-16 lg:py-8">
        <p className="font-helony text-[24px] leading-8 text-mr-ink lg:text-[32px] lg:leading-10">{mr.exit.title}</p>
        <SmartLink href={routes.work} className="group flex w-fit items-center gap-2 rounded-pill bg-mr-ink px-5 py-3 type-label text-mr-yellow">
          <Icon src={icons.arrowRight20Yellow} className="rotate-180 transition-transform duration-500 ease-out-soft group-hover:-translate-x-0.5" />
          {mr.exit.button}
        </SmartLink>
      </div>
    </div>
  );
}
