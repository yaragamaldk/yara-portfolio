import { Shot } from "@/components/case-study/ui";
import { Crumb } from "@/components/case-study/Crumb";
import { Icon } from "@/components/ui/Icon";
import { sharedrobe as sd } from "@/content/case-studies/sharedrobe";
import { icons } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { SdRail } from "./SdRail";
import { SdCard, SdChapter, SdChip, SdShot, SdStat } from "./ui";

/**
 * /work/sharedrobe — Figma "07 — Case study /work/sharedrobe" (2051:22092):
 * spacious · full immersion. The admin panel only.
 */
export function SharedrobeCaseStudy() {
  return (
    <>
      <Hero />
      <div className="pb-20 lg:pb-[160px]">
        <SdRail>
          <Brief />
          <StoryToScreen />
          <OneRental />
          <Listings />
          <BackOffice />
          <Permissions />
          <BadDays />
          <TheSystem />
          <Handover />
        </SdRail>
      </div>
    </>
  );
}

function Hero() {
  return (
    <section
      aria-labelledby="sd-title"
      className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 pt-8 pb-16 lg:gap-20 lg:px-16 lg:pt-16 lg:pb-[160px]"
    >
      <div className="flex flex-col gap-8 lg:gap-9">
        <Crumb className="type-mono text-sd-sea" text={sd.crumb} />
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
          <h1 id="sd-title" className="lg:w-[644px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={sd.logo} alt="Sharedrobe" width={558} height={76} className="h-10 w-auto sm:h-14 lg:h-[76px]" />
          </h1>
          <div className="flex flex-col gap-6 lg:w-[644px]">
            <ul className="flex flex-wrap gap-2">
              {sd.tags.map((t) => (
                <li
                  key={t.text}
                  className={cn(
                    "rounded-pill px-3 py-2 font-sans text-[12px] leading-[18px] font-semibold ring-1 ring-inset",
                    t.tone === "purple"
                      ? "bg-sd-purple-soft text-sd-purple-ink ring-sd-purple-line"
                      : "bg-sd-card text-sd-pine ring-sd-line",
                  )}
                >
                  {t.text}
                </li>
              ))}
            </ul>
            <p className="type-sd-lead text-sd-body">{sd.intro}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <span className="flex items-center justify-center rounded-[8px] bg-sd-pine px-6 py-4 font-sans text-[16px] leading-6 font-semibold text-sd-lime">
                {sd.privateButton}
              </span>
              <a
                href={sd.follow.href}
                className="group flex items-center justify-center gap-2 rounded-[8px] px-6 py-4 font-sans text-[16px] leading-6 font-semibold text-sd-pine ring-1 ring-sd-pine ring-inset transition-colors duration-500 ease-out-soft hover:bg-sd-lime-soft"
              >
                {sd.follow.label}
                <Icon
                  src={icons.arrowDown20Pine}
                  className="transition-transform duration-500 ease-out-soft group-hover:translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* KPI cards — MY ROLE · CLIENT · SCOPE · YEAR */}
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {sd.kpis.map((k) => (
          <div key={k.label} className="flex flex-col gap-2 rounded-2xl bg-sd-card p-5 ring-1 ring-sd-line ring-inset lg:p-6">
            <dt className="type-mono text-sd-sea">{k.label}</dt>
            <dd className="flex flex-col gap-2">
              <span className="font-sans text-[17px] leading-6 font-semibold text-sd-pine lg:text-[20px] lg:leading-7">
                {k.value}
              </span>
              <span className="font-sans text-[13px] leading-5 font-semibold text-sd-sea lg:text-[14px]">{k.detail}</span>
            </dd>
          </div>
        ))}
      </dl>

      {/* Cover */}
      <div className="flex flex-col items-center gap-4 rounded-2xl bg-sd-pine p-3 sm:flex-row sm:gap-6 sm:p-6 lg:rounded-[40px] lg:p-8">
        <div className="w-full overflow-hidden rounded-[12px] sm:min-w-0 sm:flex-1 lg:rounded-[20px]">
          <Shot src={sd.cover.desktop.src} alt={sd.cover.desktop.alt} sizes="(min-width: 1440px) 984px, 75vw" priority />
        </div>
        <div className="flex shrink-0 flex-col items-center gap-4 sm:w-[24%] lg:w-60">
          <span className="rounded-pill bg-sd-lime px-4 py-3 font-cs-wide text-[13px] leading-5 whitespace-nowrap text-sd-pine lg:text-[14px]">
            {sd.cover.sticker}
          </span>
          <div className="hidden w-full overflow-hidden rounded-[28px] ring-1 ring-sd-lime sm:block">
            <Shot src={sd.cover.side.src} alt={sd.cover.side.alt} sizes="240px" priority />
          </div>
        </div>
      </div>
    </section>
  );
}

function Brief() {
  const c = sd.brief;
  return (
    <SdChapter id="brief" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
        {c.cards.map((card) => (
          <SdCard key={card.tag} {...card} />
        ))}
      </div>
    </SdChapter>
  );
}

function StoryToScreen() {
  const c = sd.stories;
  return (
    <SdChapter id="story-to-screen" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      {/* Pipeline: STORY (PM) → FLOW → STATES (me) → BUILD (engineering) */}
      <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:items-center">
        {c.pipeline.map((p, i) => {
          const purple = p.tone === "purple";
          return (
            <li key={p.title} className="contents">
              {i > 0 && <Icon src={icons.arrowRight24Sea} size={24} className="hidden shrink-0 lg:block" />}
              <div
                className={cn(
                  "flex flex-col gap-2 rounded-xl p-6 lg:min-w-0 lg:flex-1",
                  purple ? "bg-sd-purple-soft" : "bg-sd-lime-soft",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={cn("font-cs-wide text-[16px] leading-6", purple ? "text-sd-purple-ink" : "text-sd-lime-ink")}>
                    {p.title}
                  </span>
                  <span
                    className={cn(
                      "rounded-[8px] bg-white px-2 py-1 font-sans text-[12px] leading-4 font-semibold",
                      purple ? "text-sd-purple-ink" : "text-sd-lime-ink",
                    )}
                  >
                    {p.owner}
                  </span>
                </div>
                <p className="font-sans text-[12px] leading-[18px] font-medium text-sd-body">{p.body}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <p className="type-mono text-sd-sea">{c.label}</p>
      <div className="flex flex-col gap-10 lg:gap-12">
        {c.items.map((s) => (
          <div key={s.tag} className="flex flex-col gap-4 md:flex-row md:items-center md:gap-12">
            <blockquote className="flex flex-col gap-4 rounded-2xl bg-sd-purple-soft p-6 md:w-[320px] md:shrink-0 lg:p-8">
              <p className="type-mono text-sd-purple-ink">{s.tag}</p>
              <p className="font-cs-wide text-[15px] leading-[22px] text-sd-purple-ink lg:text-[16px] lg:leading-6">{s.quote}</p>
            </blockquote>
            <SdShot src={s.src} caption={s.caption} sizes="(min-width: 1440px) 600px, (min-width: 768px) 55vw, 100vw" className="min-w-0 flex-1" />
          </div>
        ))}
      </div>
    </SdChapter>
  );
}

function OneRental() {
  const c = sd.rental;
  return (
    <SdChapter id="one-rental" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <ol className="flex flex-col">
        {c.stops.map((s, i) => {
          const last = i === c.stops.length - 1;
          return (
            <li key={s.tag} className="flex gap-4 lg:gap-6">
              <div aria-hidden className="flex w-10 shrink-0 flex-col items-center lg:w-12">
                <span className="flex size-10 items-center justify-center rounded-full bg-sd-pine font-cs-wide text-[16px] leading-6 text-sd-lime lg:size-12 lg:text-[18px]">
                  {i + 1}
                </span>
                {!last && <span className="w-0.5 flex-1 bg-sd-line" />}
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-5 pt-2 pb-12 md:flex-row md:gap-12 lg:pb-16">
                <div className="flex flex-col gap-3 md:w-[248px] md:shrink-0">
                  <p className="type-mono text-sd-sea">{s.tag}</p>
                  <h3 className="font-cs-wide text-[22px] leading-[30px] text-sd-pine lg:text-[24px] lg:leading-8">{s.title}</h3>
                  <p className="font-sans text-[16px] leading-[26px] font-medium text-sd-body">{s.body}</p>
                  <ul className="flex flex-wrap gap-2">
                    {s.chips.map((chip) => (
                      <li key={chip}>
                        <SdChip tone={s.tone}>{chip}</SdChip>
                      </li>
                    ))}
                  </ul>
                </div>
                <SdShot
                  src={s.src}
                  alt={`Stop ${i + 1} — ${s.title}`}
                  sizes="(min-width: 1440px) 600px, (min-width: 768px) 50vw, 100vw"
                  className="min-w-0 flex-1"
                />
              </div>
            </li>
          );
        })}
      </ol>

      <div className="flex flex-col gap-6 rounded-2xl bg-sd-pine p-6 md:flex-row md:items-center md:gap-12 lg:p-10">
        <div className="flex flex-col gap-4 md:w-[320px] md:shrink-0">
          <p className="type-mono text-sd-lime">{c.record.tag}</p>
          <h3 className="font-cs-wide text-[22px] leading-[30px] text-white lg:text-[24px] lg:leading-8">{c.record.title}</h3>
          <p className="font-sans text-[16px] leading-[26px] font-medium text-sd-mist">{c.record.body}</p>
        </div>
        <div className="min-w-0 flex-1 overflow-hidden rounded-lg">
          <Shot src={c.record.src} alt="The order timeline" sizes="(min-width: 1440px) 520px, 100vw" />
        </div>
      </div>
    </SdChapter>
  );
}

function Listings() {
  const c = sd.listings;
  return (
    <SdChapter id="listings" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid gap-6 sm:grid-cols-3">
        {c.types.map((t) => (
          <figure key={t.title} className="flex flex-col gap-3">
            <div className="overflow-hidden rounded-lg ring-1 ring-sd-line">
              <Shot src={t.src} alt={`${t.title} detail page`} sizes="(min-width: 1440px) 307px, 33vw" />
            </div>
            <figcaption className="flex flex-col gap-1">
              <span className="font-cs-wide text-[18px] leading-6 text-sd-pine">{t.title}</span>
              <span className="font-sans text-[14px] leading-5 font-medium text-sd-body">{t.body}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </SdChapter>
  );
}

function BackOffice() {
  const c = sd.backOffice;
  return (
    <SdChapter id="back-office" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <ul className="flex flex-wrap gap-2 lg:gap-3">
        {c.lists.map((l) => (
          <li
            key={l}
            className="rounded-[8px] bg-sd-card px-2 py-1 font-sans text-[12px] leading-4 font-semibold text-sd-pine ring-1 ring-sd-line ring-inset"
          >
            {l}
          </li>
        ))}
      </ul>
      <ol className="grid grid-cols-4 gap-2 sm:grid-cols-7">
        {c.pattern.map((p, i) => {
          const on = i === c.patternActive;
          return (
            <li
              key={p}
              className={cn(
                "flex flex-col items-center gap-1 rounded-lg px-2 py-3 text-center lg:px-3 lg:py-4",
                on ? "bg-sd-pine" : "bg-sd-lime-soft",
              )}
            >
              <span className={cn("type-mono", on ? "text-sd-lime" : "text-sd-sea")}>{String(i + 1).padStart(2, "0")}</span>
              <span className={cn("font-cs-wide text-[11px] leading-4 lg:text-[12px]", on ? "text-white" : "text-sd-pine")}>{p}</span>
            </li>
          );
        })}
      </ol>
      <div className="grid gap-6 sm:grid-cols-3">
        {c.shots.map((s) => (
          <SdShot key={s.caption} src={s.src} caption={s.caption} sizes="(min-width: 1440px) 307px, 33vw" />
        ))}
      </div>
    </SdChapter>
  );
}

function Check({ on }: { on: boolean }) {
  return (
    <span
      className={cn(
        "flex size-5 items-center justify-center rounded-[8px]",
        on ? "bg-sd-pine" : "bg-sd-card ring-1 ring-sd-line ring-inset",
      )}
    >
      {on && (
        <svg viewBox="0 0 12 12" width="12" height="12" fill="none" aria-hidden>
          <path d="M2.5 6.2l2.3 2.3 4.7-5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}

function Permissions() {
  const c = sd.permissions;
  return (
    <SdChapter id="permissions" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="overflow-hidden rounded-2xl bg-sd-card ring-1 ring-sd-line ring-inset">
        <table className="w-full border-collapse">
          <caption className="sr-only">Permissions for the example role “Content moderator”</caption>
          <thead>
            <tr className="bg-sd-lime-soft">
              {c.cols.map((col, i) => (
                <th
                  key={col}
                  scope="col"
                  className={cn(
                    "py-4 type-mono font-medium text-sd-pine",
                    i === 0 ? "pl-5 text-left lg:pl-8" : "w-16 text-center sm:w-[120px]",
                    i === c.cols.length - 1 && "pr-3 lg:pr-8",
                  )}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {c.rows.map(([module, ...verbs]) => (
              <tr key={module} className="border-t border-sd-line">
                <th scope="row" className="py-3 pl-5 text-left font-sans text-[13px] leading-5 font-medium text-sd-ink sm:text-[14px] lg:pl-8">
                  {module}
                </th>
                {verbs.map((v, i) => (
                  <td key={i} className={cn("py-3", i === verbs.length - 1 && "pr-3 lg:pr-8")}>
                    <span className="flex justify-center">
                      <Check on={v} />
                      <span className="sr-only">{v ? "allowed" : "not allowed"}</span>
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="border-t border-sd-line bg-sd-page px-5 py-4 font-sans text-[12px] leading-4 font-medium text-sd-body lg:px-8">
          {c.legend}
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {c.shots.map((s) => (
          <SdShot key={s.caption} src={s.src} caption={s.caption} />
        ))}
      </div>
    </SdChapter>
  );
}

function BadDays() {
  const c = sd.badDays;
  return (
    <SdChapter id="bad-days" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid gap-6 md:grid-cols-2">
        {c.shots.map((s) => (
          <SdShot key={s.caption} src={s.src} caption={s.caption} strongCaption />
        ))}
      </div>
      <p className="rounded-xl bg-sd-lime-soft px-6 py-5 font-sans text-[15px] leading-6 font-medium text-sd-lime-ink lg:px-8 lg:py-6 lg:text-[16px]">
        {c.empty}
      </p>
    </SdChapter>
  );
}

function TheSystem() {
  const c = sd.system;
  return (
    <SdChapter id="system" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="flex flex-col gap-4 rounded-2xl bg-sd-card p-5 ring-1 ring-sd-line ring-inset sm:gap-3 lg:p-8">
        {c.ramps.map((r) => (
          <div key={r.name} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-1">
            <p className="font-cs-wide text-[13px] leading-5 text-sd-pine sm:w-[124px] sm:shrink-0">{r.name}</p>
            <ul className="flex flex-1 gap-1">
              {r.swatches.map((hex, i) => (
                <li
                  key={`${hex}-${i}`}
                  title={hex}
                  className="h-8 flex-1 rounded-[8px] ring-1 ring-sd-line ring-inset sm:h-10"
                  style={{ background: hex }}
                >
                  <span className="sr-only">{hex}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
        {c.numbers.map((n) => (
          <SdStat key={n.label} value={n.value} label={n.label} />
        ))}
      </div>
    </SdChapter>
  );
}

function Handover() {
  const c = sd.handover;
  return (
    <SdChapter id="handover" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid gap-4 sm:grid-cols-3 lg:gap-6">
        {c.numbers.map((n) => (
          <SdStat key={n.label} value={n.value} label={n.label} dark={"dark" in n && n.dark} big />
        ))}
      </div>
      <div className="flex flex-col gap-8 rounded-2xl bg-sd-pine p-6 lg:p-12">
        <p className="type-mono text-sd-lime">{c.learned.tag}</p>
        {c.learned.items.map((it) => (
          <div key={it.title} className="flex flex-col gap-2">
            <h3 className="font-cs-wide text-[19px] leading-7 text-white lg:text-[22px] lg:leading-8">{it.title}</h3>
            <p className="font-sans text-[16px] leading-[26px] font-medium text-sd-mist">{it.body}</p>
          </div>
        ))}
      </div>
    </SdChapter>
  );
}
