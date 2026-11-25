import { Shot } from "@/components/case-study/ui";
import { Crumb } from "@/components/case-study/Crumb";
import { Icon } from "@/components/ui/Icon";
import { projecx as px } from "@/content/case-studies/projecx";
import { icons } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { PxIndex } from "./PxIndex";
import { Braces, PxChapter, PxNote, PxShot, PxStat } from "./ui";

/**
 * /work/projecx — Figma "06 — Case study /work/projecx" (2050:21229):
 * full immersion in PROJECX's dark-and-lime world.
 */
export function ProjecxCaseStudy() {
  return (
    <>
      <Hero />
      <div className="pb-20 lg:pb-[160px]">
        <PxIndex>
          <Brief />
          <TheMap />
          <FourDoors />
          <Platforms />
          <Proof />
          <TwoLights />
          <GlassyX />
          <Mobile />
          <Hub />
          <Shipped />
        </PxIndex>
      </div>
    </>
  );
}

function VisitButton({ small = false }: { small?: boolean }) {
  return (
    <a
      href={px.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group flex items-center justify-center gap-2 bg-px-lime font-sans font-semibold text-black transition-colors duration-500 ease-out-soft hover:bg-[#d9f75f]",
        "rounded-pill", small ? "w-fit px-4 py-2 text-[12px] leading-4" : "px-6 py-4 text-[16px] leading-6",
      )}
    >
      {px.visit}
      <Icon src={icons.diagonalArrow16Dark} size={16} className="transition-transform duration-500 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

function Hero() {
  return (
    <section
      aria-labelledby="px-title"
      className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 pt-8 pb-16 lg:gap-20 lg:px-16 lg:pt-16 lg:pb-[160px]"
    >
      <div className="flex flex-col gap-8 lg:gap-9">
        <Crumb className="type-mono text-px-lime" text={px.crumb} />
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
          <h1 id="px-title" className="lg:w-[644px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={px.logo} alt="PROJECX" width={600} height={152} className="h-16 w-auto sm:h-24 lg:h-[152px]" />
          </h1>
          <div className="flex flex-col gap-6 lg:w-[644px]">
            <ul className="flex flex-wrap gap-2">
              {px.tags.map((t) => (
                <li
                  key={t.text}
                  className={cn(
                    "rounded-pill px-3 py-2 font-sans text-[12px] leading-[18px] font-semibold ring-1 ring-inset",
                    "live" in t ? "bg-px-lime-sub text-px-lime ring-px-lime-ink" : "bg-px-card text-white ring-px-line",
                  )}
                >
                  {t.text}
                </li>
              ))}
            </ul>
            <p className="type-px-lead text-px-body">{px.intro}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <VisitButton />
              <a
                href={px.quiz.href}
                className="group flex items-center justify-center gap-2 rounded-pill px-6 py-4 font-sans text-[16px] leading-6 font-semibold text-px-lime ring-1 ring-px-lime ring-inset transition-colors duration-500 ease-out-soft hover:bg-px-lime-sub"
              >
                {px.quiz.label}
                <Icon src={icons.arrowDown20Px} className="transition-transform duration-500 ease-out-soft group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {px.kpis.map((k) => (
          <div key={k.label} className="flex flex-col gap-2 rounded-[16px] bg-px-card p-5 ring-1 ring-px-line ring-inset lg:p-6">
            <dt className="type-mono text-px-lime">{k.label}</dt>
            <dd className="flex flex-col gap-2">
              <span className="font-sans text-[17px] leading-6 font-semibold text-white lg:text-[20px] lg:leading-7">{k.value}</span>
              <span className="font-sans text-[13px] leading-5 font-semibold text-px-lime lg:text-[14px]">{k.detail}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col items-center gap-4 rounded-2xl bg-px-lime p-3 sm:flex-row sm:gap-6 sm:p-6 lg:rounded-[40px] lg:p-8">
        <div className="w-full overflow-hidden rounded-[12px] sm:min-w-0 sm:flex-1 lg:rounded-[20px]">
          <Shot src={px.cover.desktop.src} alt={px.cover.desktop.alt} sizes="(min-width: 1440px) 984px, 75vw" priority />
        </div>
        <div className="flex shrink-0 flex-col items-center gap-4 sm:w-[24%] lg:w-60">
          <span className="rounded-pill bg-px-page px-4 py-3 font-px text-[15px] leading-5 font-semibold whitespace-nowrap text-px-lime lg:text-[16px]">
            {px.cover.sticker}
          </span>
          <div className="hidden w-full overflow-hidden rounded-[28px] ring-2 ring-px-page sm:block">
            <Shot src={px.cover.mobile.src} alt={px.cover.mobile.alt} sizes="240px" priority />
          </div>
        </div>
      </div>
    </section>
  );
}

function Card({ tag, title, body }: { tag: string; title: string; body: string }) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-px-card p-6 ring-1 ring-px-line ring-inset lg:p-8">
      <Braces>{tag}</Braces>
      <h3 className="font-px text-[20px] leading-7 font-semibold text-white lg:text-[22px]">{title}</h3>
      <p className="font-sans text-[14px] leading-[22px] font-medium text-px-body">{body}</p>
    </div>
  );
}

function Brief() {
  const c = px.brief;
  return (
    <PxChapter id="brief" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
        {c.cards.map((card) => (
          <Card key={card.tag} {...card} />
        ))}
      </div>
      <div className="flex flex-col gap-3 rounded-2xl bg-px-lime p-6 md:flex-row md:gap-6 lg:p-8">
        <p className="type-mono shrink-0 pt-1.5 text-black">{c.challenge.tag}</p>
        <p className="font-px text-[18px] leading-7 font-semibold text-black lg:text-[22px] lg:leading-8">{c.challenge.text}</p>
      </div>
    </PxChapter>
  );
}

function TheMap() {
  const c = px.map;
  return (
    <PxChapter id="the-map" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <PxShot src={c.menus.src} alt={c.menus.alt} rounded="rounded-xl" sizes="968px" />
      <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
        {c.columns.map((col) => (
          <div key={col.title} className="flex flex-col gap-4 rounded-xl bg-px-card p-6 ring-1 ring-px-line ring-inset lg:p-8">
            <div className="flex items-start justify-between gap-2">
              <p className="font-px text-[16px] leading-6 font-semibold text-white">{col.title}</p>
              <span className="shrink-0 rounded-[8px] bg-px-lime-sub px-2 py-1 font-sans text-[12px] leading-4 font-semibold text-px-lime-text">
                {col.pill}
              </span>
            </div>
            <ul className="flex flex-col gap-3">
              {col.items.map((it) => (
                <li key={it} className="flex gap-2 font-sans text-[12px] leading-4 font-medium text-px-body">
                  <span aria-hidden className="text-px-lime">↳</span>
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-4">
        <ol className="grid grid-cols-2 gap-2 rounded-xl bg-px-card p-4 ring-1 ring-px-line ring-inset sm:flex lg:p-8">
          {c.flow.map((f, i) => {
            const last = i === c.flow.length - 1;
            return (
              <li
                key={f}
                className={cn(
                  "flex flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-2",
                  last ? "col-span-2 bg-px-lime" : "ring-1 ring-px-line ring-inset",
                )}
              >
                <span className={cn("type-mono", last ? "text-black" : "text-px-lime")}>{String(i + 1).padStart(2, "0")}</span>
                <span className={cn("font-px text-[14px] leading-5 font-semibold", last ? "text-black" : "text-white")}>{f}</span>
              </li>
            );
          })}
        </ol>
        <PxNote>{c.note}</PxNote>
      </div>
    </PxChapter>
  );
}

function FourDoors() {
  const c = px.doors;
  return (
    <PxChapter id="four-doors" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      {/* One card per audience, read top to bottom: who → what they need to believe → the page built for them. */}
      <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
        {c.items.map((d) => (
          <article key={d.n} className="flex flex-col gap-6 rounded-2xl bg-px-card p-5 ring-1 ring-px-line ring-inset lg:p-7">
            <header className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-3">
                <p className="flex items-baseline gap-2">
                  <span className="type-mono text-px-muted">DOOR</span>
                  <span className="font-px text-[40px] leading-none font-semibold text-px-lime">{d.n.replace("DOOR ", "")}</span>
                </p>
                <h3 className="font-px text-[22px] leading-7 font-semibold text-white lg:text-[24px] lg:leading-8">{d.title}</h3>
              </div>
              <span className="size-14 shrink-0 overflow-hidden rounded-full bg-[#0f0f0f] lg:size-16">
                <Shot src={d.disc} alt="" sizes="64px" />
              </span>
            </header>

            <div className="flex flex-col gap-2 border-l-2 border-px-lime pl-4">
              <p className="font-mono text-[10px] leading-3 tracking-[0.08em] text-px-muted">{c.believe}</p>
              <p className="font-sans text-[17px] leading-7 font-medium text-white">{d.belief}</p>
            </div>

            <figure className="mt-auto flex flex-col gap-3 rounded-xl bg-[#0f0f0f] p-3 ring-1 ring-px-line ring-inset">
              <figcaption className="flex flex-col items-start gap-3 px-1 pt-1">
                <span className="font-mono text-[10px] leading-3 tracking-[0.08em] text-px-muted">{c.own}</span>
                <span className="flex items-center gap-2 font-sans text-[12px] leading-4 font-medium text-px-muted">
                  {c.mainButton}
                  <span className="rounded-full px-3 py-1 font-semibold text-px-lime ring-1 ring-px-lime ring-inset">{d.cta}</span>
                </span>
              </figcaption>
              <div className="overflow-hidden rounded-lg">
                <Shot src={d.land} alt={`${d.title} — landing page`} sizes="(min-width: 1440px) 452px, (min-width: 768px) 48vw, 100vw" />
              </div>
            </figure>
          </article>
        ))}
      </div>

      {/* The 30-second quiz — on a white "paper" panel, like the site's own white containers */}
      <div className="flex flex-col gap-4 rounded-2xl bg-white p-5 lg:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-2">
            <Braces tone="paper">{c.quiz.eyebrow}</Braces>
            <h3 className="font-px text-[26px] leading-8 font-semibold text-black lg:text-[32px] lg:leading-10">{c.quiz.title}</h3>
          </div>
          <p className="type-mono text-px-paper-muted">{c.quiz.meta}</p>
        </div>
        <ol className="grid gap-6 sm:grid-cols-3">
          {c.quiz.steps.map((s) => (
            <li key={s.n} className="flex flex-col gap-3">
              <div className="overflow-hidden rounded-lg ring-1 ring-[#d9d9d9]">
                <Shot src={s.src} alt={`Quiz step ${s.n} — ${s.title}`} sizes="(min-width: 1440px) 285px, 33vw" />
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-[8px] bg-px-lime px-2 py-1 type-mono text-black">{s.n}</span>
                <span className="font-px text-[14px] leading-5 font-semibold text-black">{s.title}</span>
              </div>
              <p className="font-sans text-[12px] leading-4 font-medium text-px-paper-muted">{s.body}</p>
            </li>
          ))}
        </ol>
        <PxNote paper>{c.quiz.note}</PxNote>
      </div>

      <div className="flex flex-col gap-4">
        <Braces>{c.tabs.eyebrow}</Braces>
        <div className="grid gap-4 sm:grid-cols-2">
          {c.tabs.items.map((t) => (
            <PxShot key={t.caption} src={t.src} caption={t.caption} />
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3 lg:gap-6">
        {c.stats.map((s) => (
          <PxStat key={s.label} value={s.value} label={s.label} body={s.body} lime={"lime" in s && s.lime} />
        ))}
      </div>
    </PxChapter>
  );
}

const statusPill = {
  live: "bg-px-lime-sub text-px-lime ring-px-lime [--dot:var(--color-px-lime)]",
  use: "bg-px-line text-white ring-white [--dot:#fff]",
  soon: "bg-px-card text-px-muted ring-px-line-2 [--dot:var(--color-px-muted)]",
  order: "bg-px-card text-px-lime ring-px-lime [--dot:var(--color-px-lime)]",
} as const;

function Platforms() {
  const c = px.platforms;
  return (
    <PxChapter id="platforms" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
        {c.statuses.map((s) => (
          <li key={s.label} className="flex flex-col gap-4 rounded-xl bg-px-card p-5 ring-1 ring-px-line ring-inset lg:p-8">
            <span
              className={cn(
                "flex w-fit items-center gap-2 rounded-[12px] px-3 py-1 font-sans text-[10px] leading-3 font-semibold ring-1 ring-inset",
                statusPill[s.tone],
              )}
            >
              <span aria-hidden className="size-1.5 rounded-full bg-(--dot)" />
              {s.label}
            </span>
            <span className="font-sans text-[12px] leading-4 font-medium text-white">{s.items}</span>
          </li>
        ))}
      </ul>
      <div className="grid gap-6 md:grid-cols-2">
        {c.shots.map((s) => (
          <PxShot key={s.caption} src={s.src} caption={s.caption} />
        ))}
      </div>
      <div className="flex flex-col gap-4">
        <div className="grid gap-6 md:grid-cols-2">
          {c.who.map((s) => (
            <PxShot key={s.caption} src={s.src} caption={s.caption} />
          ))}
        </div>
        <PxNote>{c.note}</PxNote>
      </div>
    </PxChapter>
  );
}

function Proof() {
  const c = px.proof;
  return (
    <PxChapter id="proof" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <PxShot src={c.page.src} alt={c.page.alt} rounded="rounded-xl" sizes="(min-width: 1440px) 968px, 100vw" />
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
        {c.cases.map((cs) => (
          <li key={cs.title} className="flex flex-col gap-2">
            <div className="overflow-hidden rounded-[12px] ring-1 ring-px-line">
              <Shot src={cs.src} alt={`${cs.title} — case study page`} sizes="(min-width: 1440px) 224px, 50vw" />
            </div>
            <p className="font-px text-[14px] leading-5 font-semibold text-white">{cs.title}</p>
            <span className="w-fit rounded-[8px] bg-px-lime-sub px-2 py-1 font-sans text-[12px] leading-4 font-semibold text-px-lime-text">
              {cs.result}
            </span>
          </li>
        ))}
      </ul>
    </PxChapter>
  );
}

function TwoLights() {
  const c = px.lights;
  return (
    <PxChapter id="two-lights" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl ring-1 ring-px-line">
          <Shot src={c.dark} alt="The homepage in Dark mode" sizes="(min-width: 1440px) 484px, 50vw" />
          <Shot src={c.light} alt="The same homepage in Light mode" sizes="(min-width: 1440px) 484px, 50vw" />
        </div>
        <div className="flex flex-wrap items-center gap-4 lg:gap-6">
          <span className="flex gap-1 rounded-[20px] bg-px-card p-1 ring-1 ring-px-line ring-inset">
            <span className="rounded-2xl bg-px-lime px-4 py-2 font-sans text-[12px] leading-4 font-semibold text-black">Dark</span>
            <span className="rounded-2xl px-4 py-2 font-sans text-[12px] leading-4 font-semibold text-px-body">Light</span>
          </span>
          <span className="font-sans text-[12px] leading-4 font-medium text-px-muted">{c.caption}</span>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="overflow-x-auto rounded-xl bg-px-card ring-1 ring-px-line ring-inset">
          <table className="w-full min-w-[520px] border-collapse">
            <thead>
              <tr className="bg-px-head">
                {c.cols.map((col, i) => (
                  <th key={col} scope="col" className={cn("px-5 py-3 text-left type-mono font-medium text-px-muted", i > 0 && "w-[28%]")}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.tokens.map(([name, light, dark]) => {
                const hi = name === c.highlight;
                return (
                  <tr key={name} className={cn(hi && "bg-px-lime-sub")}>
                    <th scope="row" className={cn("px-5 py-3 text-left type-mono font-medium normal-case", hi ? "text-px-lime" : "text-white")}>
                      {name}
                    </th>
                    {[light, dark].map(([hex, label], i) => (
                      <td key={i} className="px-5 py-3">
                        <span className="flex items-center gap-2 font-sans text-[12px] leading-4 font-medium text-px-body">
                          <span className="size-5 shrink-0 rounded-[8px] ring-1 ring-px-line-2 ring-inset" style={{ background: hex }} />
                          {label}
                        </span>
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <PxNote>{c.note}</PxNote>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
        {c.numbers.map((n) => (
          <div key={n.label} className="flex flex-col gap-1 rounded-lg bg-px-card p-6 ring-1 ring-px-line ring-inset lg:p-8">
            <p className="font-px text-[36px] leading-[44px] font-semibold text-px-lime lg:text-[40px] lg:leading-[48px]">{n.value}</p>
            <p className="font-sans text-[12px] leading-4 font-medium text-px-body">{n.label}</p>
          </div>
        ))}
      </div>
    </PxChapter>
  );
}

function GlassyX() {
  const c = px.glassy;
  return (
    <PxChapter id="glassy-x" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="flex flex-col gap-4 md:flex-row">
        <PxShot src={c.big.src} caption={c.big.caption} rounded="rounded-2xl" sizes="(min-width: 1440px) 576px, 60vw" className="md:flex-[576]" />
        <div className="flex flex-col gap-4 md:flex-[376]">
          {c.small.map((s) => (
            <PxShot key={s.caption} src={s.src} caption={s.caption} rounded="rounded-2xl" sizes="(min-width: 1440px) 376px, 40vw" />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
          {c.discs.map((d) => (
            <PxShot key={d.caption} src={d.src} caption={d.caption} rounded="rounded-2xl" sizes="(min-width: 1440px) 224px, 50vw" />
          ))}
        </div>
        <PxNote>{c.note}</PxNote>
      </div>
    </PxChapter>
  );
}

function Mobile() {
  const c = px.mobile;
  return (
    <PxChapter id="mobile" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      {/* Generous row gaps so each caption clearly belongs to the screen above it, not the one below. */}
      <ul className="grid grid-cols-2 gap-x-4 gap-y-10 rounded-2xl bg-px-card p-4 ring-1 ring-px-line ring-inset sm:grid-cols-3 md:grid-cols-5 lg:gap-x-6 lg:gap-y-14 lg:p-10">
        {c.phones.map((p) => (
          <li key={p.caption}>
            <PxShot src={p.src} caption={p.caption} rounded="rounded-xl" frameClassName="ring-px-line-2" className="gap-3" sizes="(min-width: 1440px) 164px, 40vw" />
          </li>
        ))}
      </ul>
    </PxChapter>
  );
}

function Hub() {
  const c = px.hub;
  return (
    <PxChapter id="hub" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="flex flex-col gap-4 md:flex-row">
        <PxShot src={c.docs.src} caption={c.docs.caption} sizes="(min-width: 1440px) 600px, 60vw" className="md:flex-[600]" />
        <div className="flex flex-col gap-4 md:flex-[352]">
          <PxShot src={c.cmdk.src} caption={c.cmdk.caption} sizes="(min-width: 1440px) 352px, 40vw" />
          <PxShot src={c.portal.src} caption={c.portal.caption} sizes="(min-width: 1440px) 352px, 40vw" />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl bg-px-card ring-1 ring-px-line ring-inset">
        <div className="flex items-center justify-between gap-4 bg-px-head px-5 py-4">
          <p className="type-px-eyebrow text-px-muted">
            <span className="text-px-lime">{"{"}</span> {c.audit.title.replace(/[{}]/g, "").trim()}{" "}
            <span className="text-px-lime">{"}"}</span>
          </p>
          <span className="shrink-0 rounded-[8px] bg-px-lime-sub px-2 py-1 font-sans text-[12px] leading-4 font-semibold text-px-lime-text">
            {c.audit.pill}
          </span>
        </div>
        <ol>
          {c.audit.fixes.map(([title, body], i) => (
            <li key={title} className="flex flex-col gap-1 border-t border-px-line px-5 py-3 sm:flex-row sm:items-center sm:gap-6">
              <span className="flex items-center gap-4 sm:w-[300px] sm:shrink-0">
                <span className="w-9 shrink-0 font-px text-[12px] leading-4 font-light text-px-lime">{`{ ${String(i + 1).padStart(2, "0")} }`}</span>
                <span className="font-px text-[14px] leading-5 font-semibold text-white">{title}</span>
              </span>
              <span className="pl-[52px] font-sans text-[12px] leading-4 font-medium text-px-body sm:pl-0">{body}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-col items-center gap-6 rounded-xl bg-px-card p-6 ring-1 ring-px-line ring-inset sm:flex-row lg:p-8">
        <div className="w-[164px] shrink-0 overflow-hidden rounded-xl ring-1 ring-px-line-2">
          <Shot src={c.rtl.src} alt="A docs article in Arabic, right-to-left, on mobile" sizes="164px" />
        </div>
        <div className="flex flex-col gap-3">
          <Braces>{c.rtl.eyebrow}</Braces>
          <h3 className="font-px text-[22px] leading-7 font-semibold text-white lg:text-[24px] lg:leading-8">{c.rtl.title}</h3>
          <p className="font-sans text-[14px] leading-[22px] font-medium text-px-body">{c.rtl.body}</p>
        </div>
      </div>
    </PxChapter>
  );
}

function Shipped() {
  const c = px.shipped;
  return (
    <PxChapter id="shipped" eyebrow={c.eyebrow} title={c.title} intro={c.intro} keyPoint={c.key}>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {c.numbers.map((n) => (
          <PxStat key={n.label} value={n.value} label={n.label} body={n.body} lime={"lime" in n && n.lime} size="m" />
        ))}
      </div>
      <div className="flex flex-col gap-4 rounded-xl bg-px-lime-sub p-6 ring-1 ring-px-lime-ink ring-inset sm:flex-row sm:items-center lg:p-8">
        <span aria-hidden className="hidden size-3 shrink-0 rounded-[4px] bg-px-lime sm:block" />
        <p className="flex-1 type-mono text-px-lime">{c.live}</p>
        <VisitButton small />
      </div>
      <div className="flex flex-col gap-4 rounded-2xl bg-white p-6 lg:p-8">
        <Braces tone="paper">{c.learned.tag}</Braces>
        {c.learned.items.map((it) => (
          <div key={it.title} className="flex flex-col gap-1">
            <h3 className="font-px text-[20px] leading-7 font-semibold text-black lg:text-[24px] lg:leading-8">{it.title}</h3>
            <p className="font-sans text-[14px] leading-[22px] font-medium text-px-paper-body">{it.body}</p>
          </div>
        ))}
      </div>
    </PxChapter>
  );
}
