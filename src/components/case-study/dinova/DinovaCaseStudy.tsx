import { Shot } from "@/components/case-study/ui";
import { Crumb } from "@/components/case-study/Crumb";
import { Icon } from "@/components/ui/Icon";
import { SmartLink } from "@/components/ui/SmartLink";
import { dinova as dn } from "@/content/case-studies/dinova";
import { routes } from "@/content/site";
import { icons } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { DnReport } from "./DnReport";

/**
 * /work/dinova — Figma "18 — Case study /work/dinova" (2060:6488):
 * white, black and a little beige; Isidora Sans; square corners and a lot of air.
 * Not public yet, so there is no live link.
 */
export function DinovaCaseStudy() {
  return (
    <>
      <Hero />
      <div className="pb-20 lg:pb-[160px]">
        <DnReport>
          <Brief />
          <Space />
          <Objects />
          <Shop />
          <Learn />
          <TheSystem />
        </DnReport>
      </div>
    </>
  );
}

const eyebrowCls = "font-isidora text-[11px] leading-3 font-semibold tracking-[0.14em] uppercase text-dn-muted";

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
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-40 flex-col gap-10 lg:scroll-mt-36 lg:gap-14">
      <header className="flex flex-col gap-6">
        <p className={eyebrowCls}>{eyebrow}</p>
        <h2 id={`${id}-title`} className="font-isidora text-[30px] leading-9 font-bold text-dn-black lg:text-[40px] lg:leading-[48px]">
          {title}
        </h2>
        <p className="font-isidora text-[17px] leading-7 font-medium text-dn-body lg:max-w-[600px] lg:text-[18px] lg:leading-7">{intro}</p>
      </header>
      <aside className="flex max-w-[760px] flex-col gap-3 border-t border-dn-black pt-6">
        <p className={eyebrowCls}>Key point</p>
        <p className="font-isidora text-[18px] leading-7 font-semibold text-dn-black lg:text-[22px] lg:leading-8">{keyPoint}</p>
      </aside>
      {children}
    </section>
  );
}

function Card({ tag, title, body, dark = false }: { tag: string; title: string; body: string; dark?: boolean }) {
  return (
    <div className={cn("flex flex-col gap-4 p-6 lg:p-8", dark ? "bg-dn-black" : "bg-dn-beige")}>
      <p className={cn("font-isidora text-[11px] leading-3 font-semibold tracking-[0.14em] uppercase", dark ? "text-dn-silver" : "text-dn-muted")}>{tag}</p>
      <h3 className={cn("font-isidora text-[22px] leading-7 font-bold", dark ? "text-white" : "text-dn-black")}>{title}</h3>
      <p className={cn("font-isidora text-[16px] leading-7 font-medium", dark ? "text-dn-silver" : "text-dn-body")}>{body}</p>
    </div>
  );
}

function Fig({ src, caption, sizes, phone = false, className }: { src: string; caption: string; sizes: string; phone?: boolean; className?: string }) {
  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      <div className={cn("overflow-hidden", phone ? "rounded-[20px] ring-1 ring-[#e6e3e0]" : "")}>
        <Shot src={src} alt={caption} sizes={sizes} />
      </div>
      <figcaption className="font-isidora text-[13px] leading-5 font-medium text-dn-muted">{caption}</figcaption>
    </figure>
  );
}

function Hero() {
  return (
    <section aria-labelledby="dn-title" className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 pt-8 pb-16 lg:gap-24 lg:px-16 lg:pt-16 lg:pb-[160px]">
      <div className="flex flex-col gap-8 lg:gap-12">
        <Crumb className={eyebrowCls} text={dn.crumb} />
        <div className="flex flex-col gap-8 lg:flex-row lg:justify-between lg:gap-6">
          <div className="flex flex-col gap-8 lg:w-[644px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={dn.logo} alt="DiNova" width={104} height={72} className="h-14 w-auto self-start lg:h-[72px]" />
            <h1 id="dn-title" className="font-isidora text-[38px] leading-[46px] font-bold text-dn-black lg:text-[56px] lg:leading-[64px]">
              {dn.title[0]}
              <br />
              {dn.title[1]}
            </h1>
          </div>
          <div className="flex flex-col gap-8 lg:w-[644px] lg:pl-12">
            <ul className="flex flex-wrap gap-2">
              {dn.tags.map((t) => (
                <li key={t} className="px-4 py-2 font-isidora text-[12px] leading-4 font-semibold text-dn-black ring-1 ring-[#e6e3e0] ring-inset">
                  {t}
                </li>
              ))}
            </ul>
            <p className="font-isidora text-[17px] leading-7 font-medium text-dn-body lg:text-[18px] lg:leading-7">{dn.intro}</p>
            <p className="w-fit bg-dn-black px-6 py-4 font-isidora text-[13px] leading-4 font-semibold text-white max-sm:w-full max-sm:text-center">{dn.status}</p>
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {dn.kpis.map((k) => (
          <div key={k.label} className="flex flex-col gap-2 p-5 ring-1 ring-[#e6e3e0] ring-inset lg:p-6">
            <dt className={eyebrowCls}>{k.label}</dt>
            <dd className="flex flex-col gap-2">
              <span className="font-isidora text-[17px] leading-6 font-bold text-dn-black lg:text-[20px] lg:leading-7">{k.value}</span>
              <span className="font-isidora text-[13px] leading-5 font-medium text-dn-muted lg:text-[14px]">{k.detail}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col items-center gap-4 bg-dn-beige p-3 sm:flex-row sm:gap-6 sm:p-6 lg:p-8">
        <div className="w-full overflow-hidden bg-white sm:min-w-0 sm:flex-1">
          <Shot src={dn.cover.desktop.src} alt={dn.cover.desktop.alt} sizes="(min-width: 1440px) 984px, 75vw" priority />
        </div>
        <div className="flex shrink-0 flex-col items-center gap-6 sm:w-[24%] lg:w-60">
          <span className="bg-dn-black px-4 py-3 font-isidora text-[12px] leading-4 font-semibold text-white">{dn.cover.sticker}</span>
          <div className="hidden w-full overflow-hidden rounded-[20px] bg-white sm:block">
            <Shot src={dn.cover.mobile.src} alt={dn.cover.mobile.alt} sizes="240px" priority />
          </div>
        </div>
      </div>
    </section>
  );
}

function Brief() {
  const c = dn.brief;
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

function Space() {
  const c = dn.space;
  return (
    <Chapter id="space" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="flex flex-col gap-16 lg:gap-24">
        {c.shots.map((s) => (
          <Fig key={s.src} src={s.src} caption={s.caption} sizes="(min-width: 1440px) 968px, 90vw" />
        ))}
      </div>
    </Chapter>
  );
}

function Objects() {
  const c = dn.objects;
  return (
    <Chapter id="objects" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="flex flex-col gap-16 lg:gap-24">
        {c.shots.map((s) => (
          <Fig key={s.src} src={s.src} caption={s.caption} sizes="(min-width: 1440px) 968px, 90vw" />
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

function Shop() {
  const c = dn.shop;
  return (
    <Chapter id="shop" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid gap-6 md:grid-cols-2">
        {c.tall.map((s) => (
          <Fig key={s.src} src={s.src} caption={s.caption} sizes="(min-width: 1440px) 472px, 90vw" />
        ))}
        {c.short.map((s) => (
          <Fig key={s.src} src={s.src} caption={s.caption} sizes="(min-width: 1440px) 472px, 90vw" />
        ))}
      </div>
    </Chapter>
  );
}

function Learn() {
  const c = dn.learn;
  return (
    <Chapter id="learn" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid gap-6 md:grid-cols-2">
        {c.shots.map((s) => (
          <Fig key={s.src} src={s.src} caption={s.caption} sizes="(min-width: 1440px) 472px, 90vw" />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
        {c.phones.map((p) => (
          <Fig key={p.src} src={p.src} caption={p.caption} phone sizes="(min-width: 1440px) 224px, 45vw" />
        ))}
      </div>
    </Chapter>
  );
}

function TheSystem() {
  const c = dn.system;
  return (
    <Chapter id="system" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="flex flex-col gap-5">
        {c.ramps.map((r) => (
          <div key={r.name} className="flex flex-col gap-2">
            <p className={eyebrowCls}>{r.name}</p>
            <ul className="flex h-10 ring-1 ring-[#e6e3e0] ring-inset">
              {r.swatches.map((hex, i) => (
                <li key={`${hex}-${i}`} title={hex} className="flex-1" style={{ background: hex }}>
                  <span className="sr-only">{hex}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-6 bg-dn-black p-6 sm:flex-row sm:items-center sm:justify-between lg:p-10">
        <div className="flex flex-col gap-2">
          <p className="font-isidora text-[11px] leading-3 font-semibold tracking-[0.14em] text-dn-silver uppercase">{c.band.tag}</p>
          <p className="font-isidora text-[24px] leading-8 font-bold text-white lg:text-[28px] lg:leading-9">{c.band.title}</p>
        </div>
        <p className="w-fit px-6 py-4 font-isidora text-[13px] leading-4 font-semibold text-white ring-1 ring-white/60 ring-inset">{c.band.pill}</p>
      </div>
    </Chapter>
  );
}

/** Figma "Exit — leaving DiNova": the black strip, back to All work. */
export function DnExitBar() {
  return (
    <div className="bg-dn-black">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between lg:px-16 lg:py-8">
        <p className="font-isidora text-[26px] leading-8 font-bold text-white lg:text-[32px] lg:leading-10">{dn.exit.title}</p>
        <SmartLink href={routes.work} className="group flex w-fit items-center gap-2 rounded-pill bg-white px-5 py-3 type-label text-dn-black">
          <Icon src={icons.arrowRight20Dark} className="rotate-180 transition-transform duration-500 ease-out-soft group-hover:-translate-x-0.5" />
          {dn.exit.button}
        </SmartLink>
      </div>
    </div>
  );
}
