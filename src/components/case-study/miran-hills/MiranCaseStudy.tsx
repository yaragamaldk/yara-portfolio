import { Shot } from "@/components/case-study/ui";
import { Crumb } from "@/components/case-study/Crumb";
import { Icon } from "@/components/ui/Icon";
import { SmartLink } from "@/components/ui/SmartLink";
import { miran as mh } from "@/content/case-studies/miran-hills";
import { routes } from "@/content/site";
import { icons } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { MhLegend } from "./MhLegend";

/**
 * /work/miran-hills — Figma "09 — Case study /work/hacienda" (2052:24877):
 * cream, navy and coastal blue; wide light uppercase headings; square-ish corners.
 */
export function MiranCaseStudy() {
  return (
    <>
      <Hero />
      <div className="pb-20 lg:pb-[160px]">
        <MhLegend>
          <Brief />
          <CoBrand />
          <Zoom />
          <Content />
          <TheSystem />
          <Mobile />
          <Live />
        </MhLegend>
      </div>
    </>
  );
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
  title: string;
  intro: string;
  keyPoint: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-40 flex-col gap-8 lg:scroll-mt-36 lg:gap-12">
      <header className="flex flex-col gap-4">
        <p className="font-sans text-[12px] leading-4 font-semibold tracking-[0.04em] text-mh-blue uppercase">{eyebrow}</p>
        <h2 id={`${id}-title`} className="font-nord text-[28px] leading-[34px] text-mh-navy lg:text-[44px] lg:leading-[52px]">
          {title}
        </h2>
        <p className="font-sans text-[17px] leading-7 text-mh-body lg:max-w-[640px] lg:text-[18px] lg:leading-7">{intro}</p>
      </header>
      <aside className="flex max-w-[760px] gap-5 py-2 lg:gap-6">
        <span aria-hidden className="w-1 shrink-0 bg-mh-blue" />
        <div className="flex flex-col gap-2">
          <p className="font-sans text-[12px] leading-4 font-semibold text-mh-blue">KEY POINT</p>
          <p className="font-nord text-[18px] leading-6 text-mh-navy lg:text-[22px] lg:leading-8">{keyPoint}</p>
        </div>
      </aside>
      {children}
    </section>
  );
}

function Card({ tag, title, body, dark = false }: { tag: string; title: string; body: string; dark?: boolean }) {
  return (
    <div className={cn("flex flex-col gap-4 rounded-[4px] p-6 lg:p-8", dark ? "bg-mh-navy" : "bg-mh-card ring-1 ring-mh-line ring-inset")}>
      <p className={cn("font-sans text-[12px] leading-4 font-semibold uppercase", dark ? "text-mh-blue-mid" : "text-mh-blue")}>{tag}</p>
      <h3 className={cn("font-nord text-[20px] leading-7 lg:text-[22px]", dark ? "text-mh-page" : "text-mh-navy")}>{title}</h3>
      <p className={cn("font-sans text-[16px] leading-[26px]", dark ? "text-mh-blue-light" : "text-mh-body")}>{body}</p>
    </div>
  );
}

function Fig({ src, caption, alt, sizes = "(min-width: 1024px) 472px, 100vw", className }: { src: string; caption?: string; alt?: string; sizes?: string; className?: string }) {
  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      <div className="overflow-hidden rounded-[4px] bg-mh-card ring-1 ring-mh-line">
        <Shot src={src} alt={alt || caption || ""} sizes={sizes} />
      </div>
      {caption && <figcaption className="font-sans text-[14px] leading-5 font-medium text-mh-navy">{caption}</figcaption>}
    </figure>
  );
}

function Stat({ value, label, dark = false }: { value: string; label: string; dark?: boolean }) {
  return (
    <div className={cn("flex flex-col gap-2 rounded-[4px] p-6 lg:p-8", dark ? "bg-mh-navy" : "bg-mh-card ring-1 ring-mh-line ring-inset")}>
      <p className={cn("font-nord text-[32px] leading-[40px] lg:text-[44px] lg:leading-[52px]", dark ? "text-mh-page" : "text-mh-navy")}>{value}</p>
      <p className={cn("font-sans text-[14px] leading-5", dark ? "text-mh-blue-mid" : "text-mh-body")}>{label}</p>
    </div>
  );
}

function VisitButton({ label, small = false }: { label: string; small?: boolean }) {
  return (
    <a
      href={mh.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group flex items-center justify-center gap-2 bg-mh-navy font-sans font-semibold text-mh-page transition-colors duration-500 ease-out-soft hover:bg-mh-blue-dark",
        "rounded-[4px]", small ? "w-fit px-5 py-3 text-[12px] leading-4" : "px-6 py-4 text-[16px] leading-6",
      )}
    >
      {label}
      <Icon src={icons.diagonalArrow16Light} size={16} className="transition-transform duration-500 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

function Hero() {
  return (
    <section aria-labelledby="mh-title" className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 pt-8 pb-16 lg:gap-20 lg:px-16 lg:pt-16 lg:pb-[160px]">
      <div className="flex flex-col gap-8 lg:gap-9">
        <Crumb className="font-sans text-[12px] leading-4 font-semibold tracking-[0.04em] text-mh-blue uppercase" text={mh.crumb} />
        <div className="flex flex-col gap-8 lg:flex-row lg:items-stretch lg:gap-6">
          <h1 id="mh-title" className="flex flex-col items-center justify-center gap-8 rounded-[10px] bg-mh-navy p-8 lg:w-[644px] lg:gap-12 lg:p-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mh.logo} alt="Hacienda Ras El Hekma" width={400} height={136} className="h-auto w-[240px] lg:w-[400px]" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mh.lockup} alt="Miran Hills" width={240} height={44} className="h-auto w-[160px] lg:w-[240px]" />
          </h1>
          <div className="flex flex-col justify-center gap-6 lg:w-[644px]">
            <ul className="flex flex-wrap gap-2">
              {mh.tags.map((t) => (
                <li
                  key={t.text}
                  className={cn(
                    "rounded-pill px-3 py-2 font-sans text-[12px] leading-[18px] font-semibold ring-1 ring-inset",
                    "live" in t ? "bg-mh-blue-light text-mh-blue-dark ring-mh-blue-mid" : "bg-mh-card text-mh-navy ring-mh-line",
                  )}
                >
                  {t.text}
                </li>
              ))}
            </ul>
            <p className="font-sans text-[17px] leading-7 text-mh-body lg:text-[18px] lg:leading-7">{mh.intro}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <VisitButton label={mh.visit} />
              <a
                href={mh.zoomLink.href}
                className="group flex items-center justify-center gap-2 rounded-[4px] px-6 py-4 font-sans text-[16px] leading-6 font-semibold text-mh-navy ring-1 ring-mh-navy ring-inset transition-colors duration-500 ease-out-soft hover:bg-mh-blue-light"
              >
                {mh.zoomLink.label}
                <Icon src={icons.arrowDown20Navy} className="transition-transform duration-500 ease-out-soft group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {mh.kpis.map((k) => (
          <div key={k.label} className="flex flex-col gap-2 rounded-[4px] bg-mh-card p-5 ring-1 ring-mh-line ring-inset lg:p-6">
            <dt className="font-sans text-[12px] leading-4 font-semibold text-mh-blue">{k.label}</dt>
            <dd className="flex flex-col gap-2">
              <span className="font-sans text-[17px] leading-6 font-semibold text-mh-navy lg:text-[20px] lg:leading-7">{k.value}</span>
              <span className="font-sans text-[13px] leading-5 font-semibold text-mh-blue lg:text-[14px]">{k.detail}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col items-center gap-4 rounded-2xl bg-mh-navy p-3 sm:flex-row sm:gap-6 sm:p-6 lg:rounded-[40px] lg:p-8">
        <div className="w-full overflow-hidden rounded-[12px] sm:min-w-0 sm:flex-1 lg:rounded-[20px]">
          <Shot src={mh.cover.desktop.src} alt={mh.cover.desktop.alt} sizes="(min-width: 1440px) 984px, 75vw" priority />
        </div>
        <div className="flex shrink-0 flex-col items-center gap-4 sm:w-[24%] lg:w-60">
          <span className="rounded-pill bg-mh-page px-4 py-3 font-nord text-[13px] leading-5 whitespace-nowrap text-mh-navy lg:text-[15px]">{mh.cover.sticker}</span>
          <div className="hidden w-full overflow-hidden rounded-[28px] ring-2 ring-mh-blue sm:block">
            <Shot src={mh.cover.mobile.src} alt={mh.cover.mobile.alt} sizes="240px" priority />
          </div>
        </div>
      </div>
    </section>
  );
}

function Brief() {
  const c = mh.brief;
  return (
    <Chapter id="brief" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
        {c.cards.map((card) => (
          <Card key={card.tag} {...card} />
        ))}
      </div>
    </Chapter>
  );
}

function CoBrand() {
  const c = mh.coBrand;
  return (
    <Chapter id="co-branding" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
        {c.rules.map((r) => (
          <Card key={r.tag} tag={r.tag} title={r.title} body={r.body} dark={"dark" in r && r.dark} />
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {c.shots.map((s) => (
          <Fig key={s.caption} src={s.src} caption={s.caption} />
        ))}
      </div>
      <div className="flex flex-col gap-4 rounded-[4px] bg-mh-blue-light p-6 lg:p-10">
        <p className="font-sans text-[12px] leading-4 font-semibold text-mh-blue-dark uppercase">{c.meetings.title}</p>
        <ul className="flex flex-col gap-3">
          {c.meetings.items.map(([k, v]) => (
            <li key={k} className="flex items-baseline gap-4 font-sans text-[15px] leading-6 lg:text-[16px] lg:leading-7">
              <span aria-hidden className="size-2 shrink-0 translate-y-[-1px] rounded-full bg-mh-navy" />
              <span>
                <span className="font-semibold text-mh-navy">{k}</span> <span className="text-mh-blue-dark">{v}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Chapter>
  );
}

function Zoom() {
  const c = mh.zoom;
  return (
    <Chapter id="shoreline" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <ol className="flex flex-col">
        {c.levels.map((l, i) => {
          const last = i === c.levels.length - 1;
          return (
            <li key={l.title} className="flex gap-4 lg:gap-6">
              <div aria-hidden className="flex w-10 shrink-0 flex-col items-center lg:w-12">
                <span
                  className={cn(
                    "flex size-10 items-center justify-center rounded-full font-nord text-[20px] leading-none ring-1 ring-mh-navy ring-inset lg:size-12",
                    last ? "bg-mh-navy text-mh-page" : "bg-white text-mh-navy",
                  )}
                >
                  +
                </span>
                {!last && <span className="w-px flex-1 bg-mh-navy" />}
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-5 pt-1 pb-14 md:flex-row md:gap-12 lg:pb-20">
                <div className="flex flex-col gap-3 md:w-[248px] md:shrink-0">
                  <p className="font-sans text-[12px] leading-4 font-semibold text-mh-blue">{l.scale}</p>
                  <h3 className="font-nord text-[22px] leading-7 text-mh-navy lg:text-[24px] lg:leading-8">{l.title}</h3>
                  <p className="font-sans text-[16px] leading-[26px] text-mh-body">{l.body}</p>
                </div>
                <Fig src={l.src} alt={`${l.title} — ${l.scale}`} sizes="(min-width: 1440px) 600px, (min-width: 768px) 50vw, 100vw" className="min-w-0 flex-1" />
              </div>
            </li>
          );
        })}
      </ol>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
        {c.numbers.map((n) => (
          <Stat key={n.label} value={n.value} label={n.label} dark={"dark" in n && n.dark} />
        ))}
      </div>
    </Chapter>
  );
}

function Content() {
  const c = mh.content;
  return (
    <Chapter id="content" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <ul className="flex flex-wrap gap-4 lg:gap-6">
        {c.headlines.map((h) => (
          <li
            key={h.text}
            className={cn(
              "rounded-[4px] p-6 font-nord text-[16px] leading-6 lg:text-[20px] lg:leading-7",
              "wide" in h && h.wide ? "w-full md:w-[calc(50%-12px)]" : "w-full md:w-[calc(33.333%-16px)]",
              "dark" in h && h.dark ? "bg-mh-navy text-mh-page" : "bg-mh-card text-mh-navy ring-1 ring-mh-line ring-inset",
            )}
          >
            {h.text}
          </li>
        ))}
      </ul>
      <Fig src={c.villas.src} alt={c.villas.alt} sizes="(min-width: 1440px) 968px, 100vw" />
    </Chapter>
  );
}

function TheSystem() {
  const c = mh.system;
  return (
    <Chapter id="system" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="flex flex-col gap-4 rounded-[4px] bg-mh-card p-5 ring-1 ring-mh-line ring-inset sm:gap-3 lg:p-8">
        {c.ramps.map((r) => (
          <div key={r.name} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-1">
            <p className="font-nord text-[13px] leading-5 text-mh-navy sm:w-[124px] sm:shrink-0 lg:text-[14px]">{r.name}</p>
            <ul className="flex flex-1 gap-1">
              {r.swatches.map((hex, i) => (
                <li key={`${hex}-${i}`} title={hex} className="h-8 flex-1 rounded-[4px] ring-1 ring-mh-line ring-inset sm:h-10" style={{ background: hex }}>
                  <span className="sr-only">{hex}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
        <div className="flex flex-col gap-3 rounded-[4px] bg-mh-navy p-6 lg:p-8">
          <p className="font-sans text-[12px] leading-4 font-semibold text-mh-blue-mid uppercase">{c.type.nord.tag}</p>
          <p className="font-nord text-[26px] leading-8 text-mh-page lg:text-[36px] lg:leading-[44px]">{c.type.nord.sample}</p>
          <p className="font-sans text-[12px] leading-4 text-mh-blue-mid">{c.type.nord.scale}</p>
        </div>
        <div className="flex flex-col gap-3 rounded-[4px] bg-mh-card p-6 ring-1 ring-mh-line ring-inset lg:p-8">
          <p className="font-sans text-[12px] leading-4 font-semibold text-mh-blue uppercase">{c.type.mont.tag}</p>
          <p className="font-sans text-[16px] leading-[26px] text-mh-body">{c.type.mont.sample}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
        {c.numbers.map((n) => (
          <Stat key={n.label} value={n.value} label={n.label} />
        ))}
      </div>
    </Chapter>
  );
}

function Mobile() {
  const c = mh.mobile;
  return (
    <Chapter id="mobile" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <ul className="grid grid-cols-2 gap-4 rounded-[4px] bg-mh-navy p-5 md:grid-cols-4 lg:gap-6 lg:p-10">
        {c.phones.map((p) => (
          <li key={p.caption} className="flex flex-col gap-3">
            <div className="overflow-hidden rounded-2xl ring-1 ring-mh-blue">
              <Shot src={p.src} alt={`${p.caption} on mobile`} sizes="(min-width: 1440px) 196px, 45vw" />
            </div>
            <span className="font-sans text-[14px] leading-5 font-medium text-mh-page">{p.caption}</span>
          </li>
        ))}
      </ul>
    </Chapter>
  );
}

function Live() {
  const c = mh.live;
  return (
    <Chapter id="live" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="flex flex-col gap-4 rounded-[4px] bg-mh-blue-light p-6 sm:flex-row sm:items-center lg:px-8">
        <span aria-hidden className="hidden size-3 shrink-0 rounded-[4px] bg-mh-navy sm:block" />
        <p className="flex-1 font-sans text-[12px] leading-4 font-semibold text-mh-navy">{c.band}</p>
        <VisitButton label={c.button} small />
      </div>
      <div className="flex flex-col gap-8 rounded-[4px] bg-mh-navy p-6 lg:p-12">
        <p className="font-sans text-[12px] leading-4 font-semibold text-mh-blue-mid uppercase">{c.learned.tag}</p>
        {c.learned.items.map((it) => (
          <div key={it.title} className="flex flex-col gap-2">
            <h3 className="font-nord text-[18px] leading-7 text-mh-page lg:text-[22px] lg:leading-8">{it.title}</h3>
            <p className="font-sans text-[16px] leading-[26px] text-mh-blue-light">{it.body}</p>
          </div>
        ))}
      </div>
    </Chapter>
  );
}

/** Figma "Exit — leaving Hacienda": the navy strip, back to All work. */
export function MhExitBar() {
  return (
    <div className="bg-mh-navy">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between lg:px-16 lg:py-8">
        <p className="font-nord text-[20px] leading-7 text-mh-page lg:text-[28px] lg:leading-9">{mh.exit.title}</p>
        <SmartLink href={routes.work} className="group flex w-fit items-center gap-2 rounded-pill bg-mh-page px-5 py-3 type-label text-mh-navy">
          <Icon src={icons.arrowRight20Navy} className="rotate-180 transition-transform duration-500 ease-out-soft group-hover:-translate-x-0.5" />
          {mh.exit.button}
        </SmartLink>
      </div>
    </div>
  );
}
