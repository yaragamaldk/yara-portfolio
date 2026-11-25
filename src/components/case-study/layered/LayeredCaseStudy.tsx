import { Shot } from "@/components/case-study/ui";
import { Crumb } from "@/components/case-study/Crumb";
import { Icon } from "@/components/ui/Icon";
import { SmartLink } from "@/components/ui/SmartLink";
import { layered as ly } from "@/content/case-studies/layered";
import { routes } from "@/content/site";
import { icons } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { LyRail } from "./LyRail";

/**
 * /work/layered — Figma "04 — Case study /work/layered" (2032:7302):
 * cream page, burgundy and pink, Brodaers headings, a cake cross-section for a rail.
 */
export function LayeredCaseStudy() {
  return (
    <>
      <Hero />
      <div className="pb-20 lg:pb-[160px]">
        <LyRail>
          <Rules />
          <Flow />
          <Storefront />
          <Counter />
          <Roles />
          <TheSystem />
          <Content />
          <Numbers />
        </LyRail>
      </div>
    </>
  );
}

const statusTone: Record<string, string> = {
  "Awaiting deposit": "bg-ly-page text-[#b98a12] ring-1 ring-[#f3e2b5] ring-inset",
  Pending: "bg-ly-page text-[#b98a12] ring-1 ring-[#f3e2b5] ring-inset",
  Confirmed: "bg-[#edebfe] text-[#5a48f5]",
  Preparing: "bg-ly-butter-soft text-ly-burgundy",
  Ready: "bg-ly-page text-ly-burgundy ring-1 ring-ly-line ring-inset",
  "Out for delivery": "bg-ly-pink text-ly-burgundy",
  Delivered: "bg-[#e4fbe9] text-[#14862b]",
  "Published · Private": "bg-[#e4fbe9] text-[#14862b]",
  "or  Cancelled": "bg-[#fef6f6] text-[#626262]",
};

function Status({ label }: { label: string }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center rounded-pill px-3 py-1 font-sans text-[12px] leading-4 font-semibold whitespace-nowrap", statusTone[label])}>
      {label}
    </span>
  );
}

function Pill({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-pill px-3 py-1 font-sans text-[12px] leading-4 font-semibold whitespace-nowrap",
        dark ? "bg-ly-burgundy text-ly-pink" : "bg-ly-pink text-ly-burgundy",
      )}
    >
      {children}
    </span>
  );
}

function Chapter({
  id,
  eyebrow,
  pill,
  star = false,
  title,
  intro,
  big = false,
  children,
}: {
  id: string;
  eyebrow: string;
  pill?: string;
  star?: boolean;
  title: string;
  intro?: string;
  big?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-40 flex-col gap-6 lg:scroll-mt-36 lg:gap-8">
      <header className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-3">
          <p className="font-mono text-[12px] leading-4 font-medium text-ly-rose">{eyebrow}</p>
          {pill && <Pill dark={star}>{pill}</Pill>}
        </div>
        <h2
          id={`${id}-title`}
          className={cn(
            "font-brodaers text-ly-burgundy",
            big ? "text-[40px] leading-[44px] lg:text-[64px] lg:leading-[72px]" : "text-[30px] leading-9 lg:text-[40px] lg:leading-[48px]",
          )}
        >
          {title}
        </h2>
        {intro && <p className="font-sans text-[15px] leading-6 font-medium text-ly-wine lg:text-[16px]">{intro}</p>}
      </header>
      {children}
    </section>
  );
}

function Fig({
  src,
  caption,
  sizes,
  phone = false,
  light = false,
  className,
}: {
  src: string;
  caption: string;
  sizes: string;
  phone?: boolean;
  light?: boolean;
  className?: string;
}) {
  return (
    <figure className={cn("flex flex-col gap-2", className)}>
      <div className={cn("overflow-hidden bg-ly-card ring-1 ring-ly-line", phone ? "rounded-[20px]" : "rounded-xl")}>
        <Shot src={src} alt={caption} sizes={sizes} />
      </div>
      <figcaption className={cn("font-mono text-[12px] leading-4 font-medium", light ? "text-ly-pink" : "text-ly-gold")}>{caption}</figcaption>
    </figure>
  );
}

function VisitButton({ label, onDark = false }: { label: string; onDark?: boolean }) {
  return (
    <a
      href={ly.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group flex w-fit items-center justify-center gap-2 rounded-pill px-6 py-4 font-sans text-[16px] leading-6 font-semibold transition-colors duration-500 ease-out-soft max-sm:w-full",
        onDark ? "bg-ly-pink text-ly-burgundy hover:bg-[#fde4e4]" : "bg-ly-burgundy text-ly-pink hover:bg-ly-wine",
      )}
    >
      {label}
      <Icon
        src={onDark ? icons.diagonalArrow16Burgundy : icons.diagonalArrow16Pink}
        size={16}
        className="transition-transform duration-500 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  );
}

function Hero() {
  return (
    <section aria-labelledby="ly-title" className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 pt-8 pb-16 lg:gap-12 lg:px-16 lg:pt-16 lg:pb-[160px]">
      <div className="flex flex-col gap-8 lg:gap-9">
        <Crumb className="font-mono text-[12px] leading-4 font-medium text-ly-red" text={ly.crumb} />
        <div className="flex flex-col gap-8 lg:flex-row lg:justify-between lg:gap-6">
          <div className="flex flex-col lg:w-[644px]">
            <h1 id="ly-title">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ly.logo} alt="Layered" width={573} height={120} className="h-16 w-auto self-start sm:h-20 lg:h-[120px]" />
            </h1>
          </div>
          <div className="flex flex-col gap-6 lg:w-[644px]">
            <ul className="flex flex-wrap gap-2">
              {ly.tags.map((t) => (
                <li
                  key={t.text}
                  className={cn(
                    "rounded-pill px-3 py-2 font-sans text-[12px] leading-4 font-semibold",
                    "live" in t ? "bg-ly-page text-ly-rose ring-1 ring-ly-line ring-inset" : "bg-ly-card text-ly-burgundy",
                  )}
                >
                  {t.text}
                </li>
              ))}
            </ul>
            <p className="font-sans text-[17px] leading-7 font-medium text-ly-burgundy lg:text-[18px] lg:leading-7">{ly.intro}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <VisitButton label={ly.visit} />
              <a
                href={ly.flowLink.href}
                className="group flex items-center justify-center gap-2 rounded-pill px-7 py-4 font-sans text-[16px] leading-6 font-semibold text-ly-burgundy ring-1 ring-ly-burgundy ring-inset transition-colors duration-500 ease-out-soft hover:bg-ly-card"
              >
                {ly.flowLink.label}
                <Icon src={icons.arrowDown20Burgundy} className="transition-transform duration-500 ease-out-soft group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {ly.kpis.map((k) => (
          <div key={k.label} className="flex flex-col gap-2 rounded-3xl bg-ly-card p-5 ring-1 ring-ly-line ring-inset lg:p-6">
            <dt className="font-mono text-[12px] leading-4 font-medium text-ly-red">{k.label}</dt>
            <dd className="flex flex-col gap-2">
              <span className="font-sans text-[17px] leading-6 font-semibold text-ly-burgundy lg:text-[20px] lg:leading-7">{k.value}</span>
              <span className="font-sans text-[13px] leading-5 font-semibold text-ly-red lg:text-[14px]">{k.detail}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col items-center gap-4 rounded-[28px] bg-ly-pink p-3 sm:flex-row sm:gap-6 sm:p-6 lg:rounded-[40px] lg:p-8">
        <div className="w-full overflow-hidden rounded-[20px] sm:min-w-0 sm:flex-1">
          <Shot src={ly.cover.desktop.src} alt={ly.cover.desktop.alt} sizes="(min-width: 1440px) 984px, 75vw" priority />
        </div>
        <div className="flex shrink-0 flex-col items-center gap-4 sm:w-[24%] lg:w-60">
          <span className="rounded-pill bg-ly-burgundy px-4 py-3 font-brodaers text-[14px] leading-5 text-ly-pink lg:text-[16px]">{ly.cover.sticker}</span>
          <div className="hidden w-full overflow-hidden rounded-[28px] sm:block">
            <Shot src={ly.cover.mobile.src} alt={ly.cover.mobile.alt} sizes="240px" priority />
          </div>
        </div>
      </div>
    </section>
  );
}

function Rules() {
  const c = ly.rules;
  return (
    <Chapter id="rules" eyebrow={c.eyebrow} title={c.title} intro={c.intro}>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {c.tickets.map((t) => (
          <li key={t.tag} className="flex flex-col gap-2 rounded-2xl border border-dashed border-ly-rose/60 bg-ly-card p-4">
            <p className="font-mono text-[12px] leading-4 font-medium text-ly-rose">{t.tag}</p>
            <p className="font-brodaers text-[18px] leading-6 text-ly-burgundy lg:text-[20px]">
              {t.title[0]}
              <br />
              {t.title[1]}
            </p>
            <p className="font-sans text-[12px] leading-4 font-medium text-ly-wine">{t.body}</p>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-3 rounded-3xl bg-ly-burgundy p-6 sm:flex-row sm:items-center sm:gap-6 lg:p-8">
        <p className="shrink-0 font-mono text-[12px] leading-4 font-medium text-ly-rose">{c.challenge.tag}</p>
        <p className="font-brodaers text-[20px] leading-7 text-ly-pink lg:text-[24px] lg:leading-8">{c.challenge.text}</p>
      </div>
    </Chapter>
  );
}

function Flow() {
  const c = ly.flow;
  return (
    <Chapter id="flow" eyebrow={c.eyebrow} pill={c.pill} star title={c.title} intro={c.intro} big>
      <div className="flex flex-wrap items-center gap-2 rounded-[20px] bg-ly-card p-5 ring-1 ring-ly-line ring-inset lg:p-6">
        <p className="mr-2 font-mono text-[12px] leading-4 font-medium text-[#8f8f8f]">ORDER STATUS</p>
        {c.statuses.map((s, i) => (
          <span key={s.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden className="text-[12px] text-[#8f8f8f]">→</span>}
            <Status label={s.label} />
          </span>
        ))}
        <Status label={c.cancelled} />
      </div>

      <ol className="flex flex-col">
        {c.steps.map((s) => (
          <li key={s.screen} className="flex gap-4 lg:gap-6">
            <div className="hidden w-[152px] shrink-0 flex-col gap-1 lg:flex">
              <p className="font-mono text-[12px] leading-4 font-medium text-ly-rose">{s.day}</p>
              <p className="font-brodaers text-[32px] leading-10 text-ly-burgundy">{s.time}</p>
            </div>
            <div aria-hidden className="flex w-4 shrink-0 flex-col items-center">
              <span className={cn("size-4 shrink-0 rounded-full", "last" in s ? "bg-ly-rose" : "bg-ly-burgundy")} />
              {!("last" in s) && <span className="w-1 flex-1 rounded bg-ly-pink" />}
            </div>
            <div className="mb-8 flex min-w-0 flex-1 flex-col gap-4 rounded-3xl bg-ly-card p-5 ring-1 ring-ly-line ring-inset lg:p-6">
              <p className="font-mono text-[12px] leading-4 font-medium text-ly-rose lg:hidden">
                {s.day} · {s.time}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex flex-col gap-1">
                  <p className="font-mono text-[12px] leading-4 font-medium text-[#8f8f8f]">{s.screen}</p>
                  <h3 className="font-brodaers text-[20px] leading-7 text-ly-burgundy lg:text-[24px] lg:leading-8">{s.title}</h3>
                </div>
                {"status" in s && (
                  <div className="flex items-center gap-1">
                    <Status label={s.status[0]} />
                    <span aria-hidden className="text-[12px] text-[#8f8f8f]">→</span>
                    <Status label={s.status[1]} />
                  </div>
                )}
              </div>
              <ul className="flex flex-col gap-2">
                {s.notes.map((n) => (
                  <li key={n} className="flex gap-2 font-sans text-[14px] leading-6 font-medium text-ly-wine">
                    <span aria-hidden className="font-semibold text-ly-rose">
                      ✦
                    </span>
                    {n}
                  </li>
                ))}
              </ul>
              <div className="flex gap-3">
                {s.frames.map((f) => (
                  <div
                    key={f.src}
                    className={cn("min-w-0 overflow-hidden ring-1 ring-ly-line", "phone" in f ? "rounded-[16px]" : "rounded-xl")}
                    style={{ flex: `${f.w} 1 0` }}
                  >
                    <Shot src={f.src} alt={f.alt} sizes={`(min-width: 1440px) ${f.w}px, ${Math.round((f.w / 704) * 90)}vw`} />
                  </div>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Chapter>
  );
}

function Storefront() {
  const c = ly.storefront;
  return (
    <Chapter id="storefront" eyebrow={c.eyebrow} pill={c.pill} title={c.title} intro={c.intro}>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {c.desktop.map((s) => (
          <Fig key={s.src} src={s.src} caption={s.caption} sizes="(min-width: 1440px) 233px, 45vw" />
        ))}
      </div>
      <div className="scroller-x flex gap-3 rounded-3xl bg-ly-burgundy p-4 lg:grid lg:grid-cols-5 lg:p-6">
        {c.mobile.map((s) => (
          <Fig key={s.src} src={s.src} caption={s.caption} sizes="(min-width: 1440px) 174px, 40vw" phone light className="w-[40vw] shrink-0 sm:w-44 lg:w-auto" />
        ))}
      </div>
    </Chapter>
  );
}

function Counter() {
  const c = ly.counter;
  return (
    <Chapter id="counter" eyebrow={c.eyebrow} pill={c.pill} title={c.title} intro={c.intro}>
      <div className="flex flex-col gap-3 md:flex-row">
        <Fig src={c.overview.src} caption={c.overview.caption} sizes="(min-width: 1440px) 656px, 90vw" className="md:flex-[656]" />
        <div className="flex flex-col gap-3 md:flex-[300]">
          <div className="flex flex-col gap-2 rounded-[20px] bg-ly-burgundy p-5">
            <p className="font-mono text-[12px] leading-4 font-medium text-ly-rose">{c.note.tag}</p>
            <p className="font-brodaers text-[20px] leading-6 text-ly-pink">{c.note.text}</p>
          </div>
          <Fig src={c.detail.src} caption={c.detail.caption} sizes="(min-width: 1440px) 300px, 90vw" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-4">
        {c.grid.map((s) => (
          <Fig key={s.src} src={s.src} caption={s.caption} sizes="(min-width: 1440px) 233px, 45vw" />
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {c.edges.map((s) => (
          <Fig key={s.src} src={s.src} caption={s.caption} sizes="(min-width: 1440px) 478px, 90vw" />
        ))}
      </div>
    </Chapter>
  );
}

const roleTone = {
  butter: { box: "bg-ly-butter-soft", text: "text-ly-burgundy" },
  pink: { box: "bg-ly-pink", text: "text-ly-burgundy" },
  burgundy: { box: "bg-ly-burgundy", text: "text-ly-pink" },
} as const;

function Roles() {
  const c = ly.roles;
  return (
    <Chapter id="roles" eyebrow={c.eyebrow} pill={c.pill} title={c.title} intro={c.intro}>
      <div className="grid gap-3 md:grid-cols-3">
        {c.cards.map((r) => {
          const t = roleTone[r.tone];
          return (
            <div key={r.role} className={cn("flex flex-col gap-3 rounded-3xl p-4", t.box)}>
              <h3 className={cn("font-brodaers text-[24px] leading-8", t.text)}>{r.role}</h3>
              <p className={cn("font-sans text-[12px] leading-4 font-medium", t.text)}>{r.sub}</p>
              <div className="flex gap-2">
                {r.phones.map((p) => (
                  <figure key={p.src} className="flex min-w-0 flex-1 flex-col gap-1">
                    <div className="overflow-hidden rounded-xl">
                      <Shot src={p.src} alt={`${r.role.toLowerCase()}: ${p.caption}`} sizes="(min-width: 1440px) 140px, 30vw" />
                    </div>
                    <figcaption className={cn("font-mono text-[12px] leading-4 font-medium", t.text)}>{p.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Chapter>
  );
}

function TheSystem() {
  const c = ly.system;
  return (
    <Chapter id="system" eyebrow={c.eyebrow} pill={c.pill} title={c.title} intro={c.intro}>
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {c.stats.map((s) => (
          <div key={s.label} className="flex flex-col gap-1 rounded-[20px] bg-ly-card p-5 ring-1 ring-ly-line ring-inset">
            <dd className="font-brodaers text-[36px] leading-[48px] text-ly-burgundy lg:text-[40px]">{s.value}</dd>
            <dt className="font-sans text-[12px] leading-4 font-medium text-ly-gold">{s.label}</dt>
          </div>
        ))}
      </dl>
      <div className="flex flex-col overflow-hidden rounded-3xl ring-1 ring-ly-line">
        {c.ramps.map((r) => (
          <ul key={r.name} className="flex h-12 lg:h-14">
            {r.swatches.map((hex, i) => (
              <li key={`${hex}-${i}`} title={hex} className="flex flex-1 items-center px-2" style={{ background: hex }}>
                {i === 0 && <span className="font-mono text-[10px] leading-3 font-medium text-ly-wine sm:text-[12px]">{r.name}</span>}
                {i === 5 && <span className="font-mono text-[10px] leading-3 font-medium text-current sm:text-[12px]" style={{ color: r.name === "Dark Red" ? "#fff" : "#5c1123" }}>600</span>}
                <span className="sr-only">{hex}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="flex flex-col gap-2 rounded-3xl bg-ly-burgundy p-6">
          <p className="font-brodaers text-[48px] leading-[56px] text-ly-pink lg:text-[64px] lg:leading-[72px]">{c.type.brand.sample}</p>
          <p className="font-sans text-[12px] leading-4 font-medium text-ly-pink">{c.type.brand.note}</p>
        </div>
        <div className="flex flex-col justify-end gap-2 rounded-3xl bg-ly-card p-6 ring-1 ring-ly-line ring-inset">
          <p className="font-sans text-[24px] leading-8 font-bold text-ly-burgundy lg:text-[28px] lg:leading-10">{c.type.text.sample}</p>
          <p className="font-sans text-[12px] leading-4 font-medium text-ly-gold">{c.type.text.note}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-6">
        {c.components.map((s) => (
          <div key={s.src} className={cn("flex flex-col gap-2 rounded-[20px] bg-ly-card p-3 ring-1 ring-ly-line ring-inset", "wide" in s ? "col-span-2 md:col-span-3" : "col-span-1 md:col-span-2")}>
            <div className="overflow-hidden rounded-xl">
              <Shot src={s.src} alt={s.caption} sizes="(min-width: 1440px) 454px, 90vw" />
            </div>
            <p className="font-mono text-[12px] leading-4 font-medium text-ly-gold">{s.caption}</p>
          </div>
        ))}
      </div>
    </Chapter>
  );
}

function Content() {
  const c = ly.content;
  return (
    <Chapter id="content" eyebrow={c.eyebrow} pill={c.pill} title={c.title} intro={c.intro}>
      <ul className="grid grid-cols-3 gap-2 md:grid-cols-6">
        {c.posts.map((src, i) => (
          <li key={src} className="overflow-hidden rounded-xl">
            <Shot src={src} alt={`Layered social post ${i + 1}`} sizes="(min-width: 1440px) 155px, 30vw" />
          </li>
        ))}
      </ul>
    </Chapter>
  );
}

const tileTone = {
  burgundy: "bg-ly-burgundy text-ly-pink",
  pink: "bg-ly-pink text-ly-burgundy",
  butter: "bg-ly-butter-soft text-ly-burgundy",
  rose: "bg-ly-rose text-white",
  plain: "text-ly-burgundy ring-1 ring-ly-line ring-inset",
} as const;

function Numbers() {
  const c = ly.numbers;
  return (
    <Chapter id="numbers" eyebrow={c.eyebrow} title={c.title}>
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {c.tiles.map((t) => (
          <div key={t.label} className={cn("flex flex-col gap-1 rounded-[20px] p-5", tileTone[t.tone])}>
            <dd className="font-brodaers text-[44px] leading-[56px] lg:text-[48px]">{t.value}</dd>
            <dt className="font-sans text-[12px] leading-4 font-medium">{t.label}</dt>
          </div>
        ))}
      </dl>
      <dl className="grid gap-3 md:grid-cols-3">
        {c.states.map((s) => (
          <div key={s.label} className="flex items-center gap-3 rounded-[20px] bg-ly-card p-5 ring-1 ring-ly-line ring-inset">
            <dd className="font-brodaers text-[32px] leading-10 text-ly-burgundy">{s.value}</dd>
            <dt className="font-sans text-[12px] leading-4 font-medium text-ly-wine">{s.label}</dt>
          </div>
        ))}
      </dl>
      <div className="flex flex-col gap-6 rounded-3xl bg-ly-burgundy p-6 sm:flex-row sm:items-center sm:justify-between lg:p-10">
        <div className="flex flex-col gap-2">
          <p className="font-sans text-[12px] leading-4 font-bold text-ly-butter">{c.band.tag}</p>
          <p className="font-brodaers text-[28px] leading-9 text-ly-page lg:text-[32px] lg:leading-10">{c.band.title}</p>
        </div>
        <VisitButton label={c.band.button} onDark />
      </div>
    </Chapter>
  );
}

/** Figma "Exit — leaving Layered": the burgundy strip, back to All work. */
export function LyExitBar() {
  return (
    <div className="bg-ly-burgundy">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between lg:px-16 lg:py-8">
        <p className="font-brodaers text-[26px] leading-8 text-ly-pink lg:text-[32px] lg:leading-10">{ly.exit.title}</p>
        <SmartLink href={routes.work} className="group flex w-fit items-center gap-2 rounded-pill bg-ly-pink px-5 py-3 type-label text-ly-burgundy">
          <Icon src={icons.arrowRight20Burgundy} className="rotate-180 transition-transform duration-500 ease-out-soft group-hover:-translate-x-0.5" />
          {ly.exit.button}
        </SmartLink>
      </div>
    </div>
  );
}
