import { Shot } from "@/components/case-study/ui";
import { Crumb } from "@/components/case-study/Crumb";
import { Icon } from "@/components/ui/Icon";
import { SmartLink } from "@/components/ui/SmartLink";
import { polo as po } from "@/content/case-studies/polo-avenue";
import { routes } from "@/content/site";
import { icons } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { PoSwingTag } from "./PoSwingTag";

/**
 * /work/polo-avenue — Figma "11 — Case study /work/polo-avenue" (2053:26751):
 * ivory, ink and one red; Montserrat Light; square corners, like a boutique.
 */
export function PoloCaseStudy() {
  return (
    <>
      <Hero />
      <div className="pb-20 lg:pb-[160px]">
        <PoSwingTag>
          <Brief />
          <TheMap />
          <Thread />
          <Designers />
          <Shop />
          <Art />
          <Portal />
          <Mobile />
          <TheSystem />
          <Handover />
        </PoSwingTag>
      </div>
    </>
  );
}

const label = "font-sans text-[12px] leading-4 font-semibold tracking-[0.08em] uppercase text-po-red";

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
      <header className="flex flex-col gap-5">
        <p className={label}>{eyebrow}</p>
        <h2 id={`${id}-title`} className="font-sans text-[30px] leading-[38px] font-light text-po-ink lg:text-[44px] lg:leading-[52px]">
          {title}
        </h2>
        <p className="font-sans text-[17px] leading-7 text-po-body lg:max-w-[640px] lg:text-[18px] lg:leading-7">{intro}</p>
      </header>
      <aside className="flex max-w-[760px] gap-5 py-2 lg:gap-6">
        <span aria-hidden className="w-1 shrink-0 rounded bg-po-red" />
        <div className="flex flex-col gap-2">
          <p className={label}>Key point</p>
          <p className="font-sans text-[18px] leading-7 font-light text-po-ink lg:text-[22px] lg:leading-8">{keyPoint}</p>
        </div>
      </aside>
      {children}
    </section>
  );
}

function Card({ tag, title, body, dark = false }: { tag: string; title: string; body: string; dark?: boolean }) {
  return (
    <div className={cn("flex flex-col gap-4 p-6 lg:p-8", dark ? "bg-po-ink" : "bg-po-card ring-1 ring-po-line ring-inset")}>
      <p className={label}>{tag}</p>
      <h3 className={cn("font-sans text-[22px] leading-7 font-light lg:text-[24px] lg:leading-7", dark ? "text-white" : "text-po-ink")}>{title}</h3>
      <p className={cn("font-sans text-[16px] leading-6", dark ? "text-po-silver" : "text-po-body")}>{body}</p>
    </div>
  );
}

function Fig({ src, caption, sizes, phone = false, className }: { src: string; caption: string; sizes: string; phone?: boolean; className?: string }) {
  return (
    <figure className={cn("flex flex-col gap-4", className)}>
      <div className={cn("overflow-hidden bg-po-card ring-1 ring-po-line", phone ? "rounded-[20px]" : "rounded-[4px]")}>
        <Shot src={src} alt={caption} sizes={sizes} />
      </div>
      <figcaption className="font-sans text-[13px] leading-5 text-po-muted lg:text-[14px]">{caption}</figcaption>
    </figure>
  );
}

function VisitButton({ red = false }: { red?: boolean }) {
  return (
    <a
      href={po.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group flex w-fit items-center justify-center gap-2 rounded-pill px-6 py-4 font-sans text-[12px] leading-4 font-semibold tracking-[0.08em] text-white uppercase transition-colors duration-500 ease-out-soft max-sm:w-full",
        red ? "bg-po-red hover:bg-[#e32912]" : "bg-po-ink hover:bg-po-body",
      )}
    >
      {po.visit}
      <Icon src={icons.diagonalArrow16Light} size={16} className="transition-transform duration-500 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

function Hero() {
  return (
    <section aria-labelledby="po-title" className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 pt-8 pb-16 lg:gap-20 lg:px-16 lg:pt-16 lg:pb-[160px]">
      <div className="flex flex-col gap-8 lg:gap-10">
        <Crumb className={label} text={po.crumb} />
        <div className="flex flex-col gap-8 lg:flex-row lg:justify-between lg:gap-6">
          <div className="flex flex-col gap-8 lg:w-[644px] lg:gap-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={po.logo} alt="Polo Avenue" width={384} height={64} className="h-10 w-auto self-start lg:h-16" />
            <h1 id="po-title" className="font-sans text-[36px] leading-[44px] font-light text-po-ink uppercase lg:text-[56px] lg:leading-[60px]">
              {po.title[0]}
              <br />
              <em className="text-po-red">{po.title[1]}</em>
            </h1>
          </div>
          <div className="flex flex-col gap-8 lg:w-[644px] lg:pl-12">
            <ul className="flex flex-wrap gap-2">
              {po.tags.map((t) => (
                <li
                  key={t.text}
                  className={cn(
                    "rounded-pill px-4 py-2 font-sans text-[12px] leading-4 font-semibold tracking-[0.04em] uppercase",
                    "soft" in t ? "bg-po-blush text-[#b5210f]" : "bg-po-card text-po-body ring-1 ring-po-line ring-inset",
                  )}
                >
                  {t.text}
                </li>
              ))}
            </ul>
            <p className="font-sans text-[17px] leading-7 text-po-body lg:text-[18px] lg:leading-7">{po.intro}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <VisitButton />
              <a
                href={po.threadLink.href}
                className="group flex items-center justify-center gap-2 rounded-pill px-6 py-4 font-sans text-[12px] leading-4 font-semibold tracking-[0.08em] text-po-ink uppercase ring-1 ring-po-ink ring-inset transition-colors duration-500 ease-out-soft hover:bg-po-card"
              >
                {po.threadLink.label}
                <Icon src={icons.arrowDown20Ink} size={16} className="transition-transform duration-500 ease-out-soft group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {po.kpis.map((k) => (
          <div key={k.label} className="flex flex-col gap-2 bg-po-card p-5 ring-1 ring-po-line ring-inset lg:p-6">
            <dt className={label}>{k.label}</dt>
            <dd className="flex flex-col gap-2">
              <span className="font-sans text-[17px] leading-6 font-light text-po-ink lg:text-[20px] lg:leading-7">{k.value}</span>
              <span className="font-sans text-[13px] leading-5 text-po-muted lg:text-[14px]">{k.detail}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col items-center gap-4 bg-po-blush p-3 sm:flex-row sm:gap-6 sm:p-6 lg:p-8">
        <div className="w-full overflow-hidden rounded-[4px] sm:min-w-0 sm:flex-1">
          <Shot src={po.cover.desktop.src} alt={po.cover.desktop.alt} sizes="(min-width: 1440px) 984px, 75vw" priority />
        </div>
        <div className="flex shrink-0 flex-col items-center gap-6 sm:w-[24%] lg:w-60">
          <span className="rounded-pill bg-po-red px-4 py-3 font-sans text-[12px] leading-4 font-semibold tracking-[0.04em] text-white uppercase">{po.cover.sticker}</span>
          <div className="hidden w-full overflow-hidden rounded-[24px] sm:block">
            <Shot src={po.cover.mobile.src} alt={po.cover.mobile.alt} sizes="240px" priority />
          </div>
        </div>
      </div>
    </section>
  );
}

function Brief() {
  const c = po.brief;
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

function TheMap() {
  const c = po.map;
  return (
    <Chapter id="map" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
        {c.columns.map((col) => (
          <div key={col.title} className="flex flex-col bg-po-card px-6 pt-6 pb-2 ring-1 ring-po-line ring-inset lg:px-8 lg:pt-8">
            <p className={cn(label, "pb-4")}>{col.title}</p>
            <ul>
              {col.items.map((it) => (
                <li key={it} className="border-t border-po-line py-3 font-sans text-[16px] leading-6 text-po-ink">
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {c.shots.map((s) => (
          <Fig key={s.src} src={s.src} caption={s.caption} sizes="(min-width: 1440px) 472px, 90vw" />
        ))}
      </div>
    </Chapter>
  );
}

function Thread() {
  const c = po.thread;
  return (
    <Chapter id="thread" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <ol className="flex flex-col">
        {c.stops.map((s, i) => {
          const last = i === c.stops.length - 1;
          return (
            <li key={s.n} className="flex gap-4 lg:gap-8">
              <div aria-hidden className="flex w-10 shrink-0 flex-col items-center lg:w-12">
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-full font-sans text-[12px] font-semibold ring-1 ring-po-red ring-inset lg:size-12",
                    i === 0 ? "bg-po-red text-white" : "bg-po-card text-po-red",
                  )}
                >
                  {s.n}
                </span>
                {!last && <span className="w-px flex-1 bg-po-red" />}
              </div>
              <div className={cn("flex min-w-0 flex-1 flex-col gap-4", !last && "pb-16")}>
                <p className={label}>{s.where}</p>
                <h3 className="font-sans text-[24px] leading-8 font-light text-po-ink lg:text-[30px] lg:leading-9">{s.title}</h3>
                <p className="font-sans text-[16px] leading-6 text-po-body lg:max-w-[640px]">{s.body}</p>
                <div className="mt-2 overflow-hidden rounded-[4px] bg-po-card ring-1 ring-po-line">
                  <Shot src={s.src} alt={s.title} sizes="(min-width: 1440px) 888px, 85vw" />
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
        {c.cards.map((card) => (
          <Card key={card.tag} tag={card.tag} title={card.title} body={card.body} dark={"dark" in card && card.dark} />
        ))}
      </div>
    </Chapter>
  );
}

function Designers() {
  const c = po.designers;
  return (
    <Chapter id="designers" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid gap-6 md:grid-cols-2">
        {c.shots.map((s) => (
          <Fig key={s.src} src={s.src} caption={s.caption} sizes="(min-width: 1440px) 472px, 90vw" />
        ))}
      </div>
      <Fig src={c.strip.src} caption={c.strip.caption} sizes="(min-width: 1440px) 968px, 90vw" />
    </Chapter>
  );
}

function Shop() {
  const c = po.shop;
  return (
    <Chapter id="shop" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <Fig src={c.hero.src} caption={c.hero.caption} sizes="(min-width: 1440px) 968px, 90vw" />
      <div className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 lg:gap-x-5">
        {c.grid.map((s) => (
          <Fig key={s.src} src={s.src} caption={s.caption} sizes="(min-width: 1440px) 308px, 45vw" />
        ))}
      </div>
    </Chapter>
  );
}

function Art() {
  const c = po.art;
  return (
    <Chapter id="art" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid items-start gap-6 md:grid-cols-2">
        <Fig src={c.long.src} caption={c.long.caption} sizes="(min-width: 1440px) 472px, 90vw" />
        <div className="flex flex-col gap-6">
          {c.side.map((s) => (
            <Fig key={s.src} src={s.src} caption={s.caption} sizes="(min-width: 1440px) 472px, 90vw" />
          ))}
        </div>
      </div>
    </Chapter>
  );
}

function Portal() {
  const c = po.portal;
  return (
    <Chapter id="portal" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <Fig src={c.hero.src} caption={c.hero.caption} sizes="(min-width: 1440px) 968px, 90vw" />
      <div className="grid gap-6 md:grid-cols-2">
        {c.shots.map((s) => (
          <Fig key={s.src} src={s.src} caption={s.caption} sizes="(min-width: 1440px) 472px, 90vw" />
        ))}
      </div>
    </Chapter>
  );
}

function Mobile() {
  const c = po.mobile;
  return (
    <Chapter id="mobile" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
        {c.phones.map((p) => (
          <Fig key={p.src} src={p.src} caption={p.caption} phone sizes="(min-width: 1440px) 224px, 45vw" />
        ))}
      </div>
    </Chapter>
  );
}

function Numbers({ items }: { items: readonly { value: string; label: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
      {items.map((n) => (
        <div key={n.label} className="flex flex-col gap-3 bg-po-card p-6 ring-1 ring-po-line ring-inset lg:p-7">
          <dd className="font-sans text-[44px] leading-[52px] font-extralight text-po-ink lg:text-[56px] lg:leading-[68px]">{n.value}</dd>
          <dt className="font-sans text-[14px] leading-5 text-po-muted">{n.label}</dt>
        </div>
      ))}
    </dl>
  );
}

function TheSystem() {
  const c = po.system;
  return (
    <Chapter id="system" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <Numbers items={c.numbers} />
      <div className="flex flex-col gap-6">
        {c.ramps.map((r) => (
          <div key={r.name} className="flex flex-col gap-3">
            <p className={label}>{r.name}</p>
            <ul className="flex h-24 ring-1 ring-po-line ring-inset lg:h-[120px]">
              {r.swatches.map(([step, hex], i) => {
                const dark = r.name === "Greyscale" ? i >= 5 : i >= 5;
                return (
                  <li key={step} className="flex min-w-0 flex-1 flex-col justify-end gap-1 p-1.5 lg:p-3" style={{ background: hex }}>
                    <span className={cn("font-sans text-[9px] leading-3 font-semibold lg:text-[10px]", dark ? "text-white" : "text-po-ink")}>{step}</span>
                    <span className={cn("hidden font-sans text-[10px] leading-3 sm:block", dark ? "text-white" : "text-po-ink")}>{hex}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className="grid items-start gap-6 md:grid-cols-2">
        <Fig src={c.type.src} caption={c.type.caption} sizes="(min-width: 1440px) 472px, 90vw" />
        <div className="flex flex-col gap-6">
          {c.side.map((s) => (
            <Fig key={s.src} src={s.src} caption={s.caption} sizes="(min-width: 1440px) 472px, 90vw" />
          ))}
        </div>
      </div>
    </Chapter>
  );
}

function Handover() {
  const c = po.handover;
  return (
    <Chapter id="handover" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <Numbers items={c.numbers} />
      <div className="flex flex-col gap-6">
        <p className={label}>{c.learned.tag}</p>
        <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {c.learned.items.map((it) => (
            <Card key={it.n} tag={it.n} title={it.title} body={it.body} dark={"dark" in it && it.dark} />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-6 rounded-3xl bg-po-ink p-6 sm:flex-row sm:items-center sm:justify-between lg:p-10">
        <div className="flex flex-col gap-2">
          <p className={label}>{c.band.tag}</p>
          <p className="font-sans text-[26px] leading-8 font-light text-white lg:text-[32px] lg:leading-10">{c.band.title}</p>
        </div>
        <VisitButton red />
      </div>
    </Chapter>
  );
}

/** Figma "Exit — leaving Polo Avenue": the ink strip, back to All work. */
export function PoExitBar() {
  return (
    <div className="bg-po-ink">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between lg:px-16 lg:py-8">
        <p className="font-sans text-[26px] leading-8 font-light text-white lg:text-[32px] lg:leading-10">{po.exit.title}</p>
        <SmartLink href={routes.work} className="group flex w-fit items-center gap-2 rounded-pill bg-white px-5 py-3 type-label text-po-red">
          <Icon src={icons.arrowRight20Red} className="rotate-180 transition-transform duration-500 ease-out-soft group-hover:-translate-x-0.5" />
          {po.exit.button}
        </SmartLink>
      </div>
    </div>
  );
}
