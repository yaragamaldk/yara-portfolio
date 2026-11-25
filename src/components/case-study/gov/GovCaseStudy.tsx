import { Shot } from "@/components/case-study/ui";
import { Crumb } from "@/components/case-study/Crumb";
import { Icon } from "@/components/ui/Icon";
import { gov } from "@/content/case-studies/government-platform";
import { icons } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { GovCaseFile } from "./GovCaseFile";
import { GovCard, GovChapter, GovShot, GovStat } from "./ui";

/**
 * /work/government-platform — Figma "10 — Case study /work/government-platform"
 * (2052:25829): spacious · full immersion · NDA (every screen blurred).
 */
export function GovCaseStudy() {
  return (
    <>
      <Hero />
      <div className="pb-20 lg:pb-[160px]">
        <GovCaseFile>
          <Brief />
          <WorkingWithPm />
          <AdToVerdict />
          <ArabicFirst />
          <WhoHandlesWhat />
          <WholeCountry />
          <HelpCenter />
          <TheSystem />
          <Handover />
        </GovCaseFile>
      </div>
    </>
  );
}

function Hero() {
  return (
    <section
      aria-labelledby="gv-title"
      className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 pt-8 pb-16 lg:gap-20 lg:px-16 lg:pt-16 lg:pb-[160px]"
    >
      <div className="flex flex-col gap-8 lg:gap-9">
        <Crumb className="font-zain text-[12px] leading-5 font-bold tracking-[0.08em] text-gv-gold" text={gov.crumb} />
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-6">
          <h1 id="gv-title" className="lg:w-[644px]">
            <span className="sr-only">Government platform (NDA)</span>
            <span
              aria-hidden
              className="flex h-[120px] w-full max-w-[355px] items-center justify-center rounded-[12px] bg-gv-card ring-1 ring-gv-line ring-inset lg:h-[166px]"
            >
              <span className="type-mono text-[16px] tracking-[0.12em] text-gv-gold-ink">{gov.logoPlate}</span>
            </span>
          </h1>
          <div className="flex flex-col gap-6 lg:w-[644px]">
            <ul className="flex flex-wrap gap-2">
              {gov.tags.map((t) => (
                <li
                  key={t.text}
                  className={cn(
                    "rounded-pill px-3 py-2 type-gv-tag ring-1 ring-inset",
                    t.tone === "gold"
                      ? "bg-gv-gold-50 text-gv-gold-ink ring-gv-gold-200"
                      : "bg-gv-card text-gv-ink ring-gv-line",
                  )}
                >
                  {t.text}
                </li>
              ))}
            </ul>
            <p className="font-zain text-[17px] leading-7 text-gv-body lg:text-[18px]">{gov.intro}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <span className="flex items-center justify-center rounded-[8px] bg-gv-gold px-6 py-4 type-gv-label text-white">
                {gov.ndaButton}
              </span>
              <a
                href={gov.follow.href}
                className="group flex items-center justify-center gap-2 rounded-[8px] px-6 py-4 type-gv-label text-gv-gold-ink ring-1 ring-gv-gold ring-inset transition-colors duration-500 ease-out-soft hover:bg-gv-gold-50"
              >
                {gov.follow.label}
                <Icon
                  src={icons.arrowDown20Olive}
                  className="transition-transform duration-500 ease-out-soft group-hover:translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* KPI cards — MY ROLE · CLIENT · SCOPE · YEAR (same four on every case study) */}
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {gov.kpis.map((k) => (
          <div
            key={k.label}
            className="flex flex-col gap-2 rounded-[16px] bg-gv-card p-5 ring-1 ring-gv-line ring-inset lg:p-6"
          >
            <dt className="font-zain text-[12px] leading-4 font-bold tracking-[0.16em] text-gv-gold">{k.label}</dt>
            <dd className="flex flex-col gap-2">
              <span className="font-zain text-[18px] leading-6 font-bold text-gv-ink lg:text-[20px] lg:leading-7">
                {k.value}
              </span>
              <span className="font-zain text-[13px] leading-5 font-bold text-gv-gold lg:text-[14px]">{k.detail}</span>
            </dd>
          </div>
        ))}
      </dl>

      {/* Cover — desktop + mobile, both blurred */}
      <div className="flex flex-col items-center gap-4 rounded-2xl bg-gv-ink p-3 sm:flex-row sm:gap-6 sm:p-6 lg:rounded-[40px] lg:p-8">
        <div className="w-full overflow-hidden rounded-[12px] sm:min-w-0 sm:flex-1 lg:rounded-[20px]">
          <Shot
            src={gov.cover.desktop.src}
            alt={gov.cover.desktop.alt}
            sizes="(min-width: 1440px) 984px, 75vw"
            priority
          />
        </div>
        <div className="flex shrink-0 flex-col items-center gap-4 sm:w-[24%] lg:w-60">
          <span className="rounded-pill bg-gv-gold-50 px-4 py-3 font-zain text-[15px] leading-6 font-extrabold whitespace-nowrap text-gv-ink lg:text-[16px] lg:leading-7">
            {gov.cover.sticker}
          </span>
          <div className="hidden w-full overflow-hidden rounded-[28px] sm:block">
            <Shot src={gov.cover.mobile.src} alt={gov.cover.mobile.alt} sizes="240px" priority />
          </div>
        </div>
      </div>
    </section>
  );
}

function Brief() {
  const c = gov.brief;
  return (
    <GovChapter id="brief" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
        {c.cards.map((card) => (
          <GovCard key={card.tag} {...card} />
        ))}
      </div>
      <aside className="flex flex-col items-start gap-3 rounded-[12px] bg-gv-gold-50 px-6 py-5 sm:flex-row sm:items-center sm:gap-4">
        <span className="shrink-0 rounded-[8px] bg-gv-ink px-3 py-1 font-zain text-[14px] leading-6 font-extrabold text-white">
          NDA
        </span>
        <p className="type-gv-label text-gv-gold-ink">{c.nda}</p>
      </aside>
    </GovChapter>
  );
}

function WorkingWithPm() {
  const c = gov.pm;
  return (
    <GovChapter id="pm" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
        {c.roles.map((r) => (
          <GovCard key={r.tag} tag={r.tag} title={r.title} body={r.body} dark={"dark" in r && r.dark} />
        ))}
      </div>
    </GovChapter>
  );
}

function AdToVerdict() {
  const c = gov.chain;
  return (
    <GovChapter id="ad-to-verdict" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <ol className="flex flex-col">
        {c.steps.map((s, i) => {
          const last = i === c.steps.length - 1;
          return (
            <li key={s.tag} className="flex gap-4 lg:gap-6">
              {/* Spine: a numbered stamp and the line to the next step */}
              <div aria-hidden className="flex w-10 shrink-0 flex-col items-center lg:w-12">
                <span
                  className={cn(
                    "flex size-10 items-center justify-center rounded-full font-zain text-[20px] leading-9 font-extrabold text-white lg:size-12 lg:text-[22px]",
                    last ? "bg-gv-ink" : "bg-gv-gold",
                  )}
                >
                  {s.n}
                </span>
                {!last && <span className="w-0.5 flex-1 bg-gv-gold-200" />}
              </div>
              <div
                className="flex min-w-0 flex-1 flex-col gap-5 pt-1 pb-14 md:flex-row md:gap-12 lg:pb-20"
              >
                <div className="flex flex-col gap-3 md:w-[248px] md:shrink-0">
                  <p className="font-zain text-[12px] leading-5 font-bold tracking-[0.12em] text-gv-gold">{s.tag}</p>
                  <h3 className="font-zain text-[26px] leading-8 font-extrabold text-gv-ink lg:text-[28px] lg:leading-9">
                    {s.title}
                  </h3>
                  <p className="type-gv-body text-gv-body">{s.body}</p>
                </div>
                <GovShot
                  src={s.src}
                  alt={`Step ${s.n} — ${s.title} (blurred)`}
                  sizes="(min-width: 1440px) 600px, (min-width: 768px) 50vw, 100vw"
                  className="min-w-0 flex-1"
                />
              </div>
            </li>
          );
        })}
      </ol>

      <div className="flex flex-col gap-6 rounded-lg bg-gv-ink p-8 md:flex-row md:items-center md:gap-12 lg:p-12">
        <div className="flex flex-col gap-1 md:w-[280px] md:shrink-0">
          <p className="font-zain text-[80px] leading-[76px] font-extrabold text-white lg:text-[96px] lg:leading-[88px]">
            {c.result.number}
          </p>
          <p className="font-zain text-[22px] leading-7 font-extrabold text-gv-gold-200 lg:text-[24px]">
            {c.result.label}
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <p className="type-gv-eyebrow text-gv-gold-200">{c.result.tag}</p>
          <p className="type-gv-lead text-white">{c.result.body}</p>
          <p className="font-zain text-[14px] leading-5 text-gv-gold-200">{c.result.source}</p>
        </div>
      </div>
    </GovChapter>
  );
}

function ArabicFirst() {
  const c = gov.arabic;
  return (
    <GovChapter id="arabic-first" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid gap-6 md:grid-cols-2">
        {c.shots.map((s) => (
          <GovShot key={s.caption} src={s.src} alt={s.alt} caption={s.caption} />
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
        {c.rules.map((r) => (
          <GovCard key={r.title} title={r.title} body={r.body} />
        ))}
      </div>
    </GovChapter>
  );
}

function WhoHandlesWhat() {
  const c = gov.routing;
  return (
    <GovChapter id="who-handles-what" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid gap-6 md:grid-cols-2">
        {c.shots.map((s) => (
          <GovShot key={s.caption} src={s.src} caption={s.caption} />
        ))}
      </div>
      <GovShot src={c.roles.src} caption={c.roles.caption} sizes="(min-width: 1440px) 968px, 100vw" />
    </GovChapter>
  );
}

function WholeCountry() {
  const c = gov.country;
  return (
    <GovChapter id="whole-country" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <GovShot src={c.map.src} alt={c.map.alt} sizes="(min-width: 1440px) 968px, 100vw" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
        {c.reports.map((r) => (
          <GovShot key={r.caption} src={r.src} caption={r.caption} small sizes="(min-width: 1440px) 307px, 50vw" />
        ))}
      </div>
    </GovChapter>
  );
}

function HelpCenter() {
  const c = gov.help;
  return (
    <GovChapter id="help-center" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid gap-6 md:grid-cols-2">
        {c.shots.map((s) => (
          <GovShot key={s.caption} src={s.src} caption={s.caption} small />
        ))}
      </div>
      <GovShot src={c.article.src} alt={c.article.alt} sizes="(min-width: 1440px) 968px, 100vw" />
    </GovChapter>
  );
}

function TheSystem() {
  const c = gov.system;
  return (
    <GovChapter id="system" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="flex flex-col gap-4 rounded-lg bg-gv-card p-5 ring-1 ring-gv-line ring-inset sm:gap-3 lg:p-8">
        {c.ramps.map((r) => (
          <div key={r.name} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-1">
            <p className="font-zain text-[18px] leading-8 font-extrabold text-gv-ink sm:w-[124px] sm:shrink-0">
              {r.name}
            </p>
            <ul className="flex flex-1 gap-1">
              {r.swatches.map((hex) => (
                <li
                  key={hex}
                  title={hex}
                  className="h-8 flex-1 rounded-[8px] ring-1 ring-black/5 ring-inset sm:h-10"
                  style={{ background: hex }}
                >
                  <span className="sr-only">{hex}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-[450fr_494fr] lg:gap-6">
        {c.type.map((t) => {
          const dark = "dark" in t && t.dark;
          return (
            <div
              key={t.tag}
              className={cn(
                "flex flex-col gap-3 rounded-lg p-6 lg:p-8",
                dark ? "bg-gv-ink" : "bg-gv-card ring-1 ring-gv-line ring-inset",
              )}
            >
              <p className={cn("type-gv-eyebrow", dark ? "text-gv-gold-200" : "text-gv-gold")}>{t.tag}</p>
              <p
                lang={"rtl" in t && t.rtl ? "ar" : "en"}
                dir={"rtl" in t && t.rtl ? "rtl" : undefined}
                className={cn(
                  "font-zain font-extrabold",
                  dark
                    ? "text-[40px] leading-[52px] text-white lg:text-[48px]"
                    : "text-[32px] leading-[40px] text-gv-ink lg:text-[40px] lg:leading-[68px]",
                  "rtl" in t && t.rtl && "text-left",
                )}
              >
                {t.sample}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
        {c.numbers.map((n) => (
          <GovStat key={n.label} value={n.value} label={n.label} />
        ))}
      </div>
    </GovChapter>
  );
}

function Handover() {
  const c = gov.handover;
  return (
    <GovChapter id="handover" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid gap-4 sm:grid-cols-3 lg:gap-6">
        {c.numbers.map((n) => (
          <GovStat key={n.label} value={n.value} label={n.label} dark={"dark" in n && n.dark} big />
        ))}
      </div>
      <div className="flex flex-col gap-8 rounded-lg bg-gv-card p-6 ring-1 ring-gv-line ring-inset lg:p-12">
        <p className="type-gv-eyebrow text-gv-gold">{c.learned.tag}</p>
        {c.learned.items.map((it) => (
          <div key={it.title} className="flex flex-col gap-2">
            <h3 className="font-zain text-[22px] leading-8 font-extrabold text-gv-ink lg:text-[26px] lg:leading-[44px]">
              {it.title}
            </h3>
            <p className="type-gv-body text-gv-body">{it.body}</p>
          </div>
        ))}
      </div>
    </GovChapter>
  );
}
