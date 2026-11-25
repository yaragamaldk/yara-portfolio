import { ArrowRight } from "@/components/case-study/glyphs";
import { Chapter, DataTable, Note, Pill, Shot, SnapshotCards, type Tone } from "@/components/case-study/ui";
import { Icon } from "@/components/ui/Icon";
import { subrate } from "@/content/case-studies/subrate";
import { icons } from "@/lib/assets";
import { cn } from "@/lib/cn";

const w = subrate.website;

/** The website story — 7 chapters (Figma "Content panel" 2032:14612). */
export function WebsiteStory({ onSwitch }: { onSwitch: () => void }) {
  return (
    <>
      <Chapter id="w-brief" crumb={w.brief.crumb} title={w.brief.title} pill={w.brief.pill}>
        <SnapshotCards cards={w.brief.cards} />
        <Note>{w.brief.note}</Note>
      </Chapter>
      <Sitemap />
      <Solutions />
      <Interactions />
      <Demo />
      <System />
      <Build onSwitch={onSwitch} />
    </>
  );
}

function Sitemap() {
  const c = w.sitemap;
  return (
    <Chapter id="w-sitemap" crumb={c.crumb} title={c.title} pill={c.pill} intro={c.intro}>
      <div className="flex flex-col gap-4 rounded-[32px] bg-cs-ink p-4 lg:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Shot src={c.home.src} alt="Home page" className="w-full rounded-[12px] sm:w-[200px] sm:shrink-0" sizes="200px" />
          <div className="flex flex-col gap-1">
            <p className="type-mono text-cs-muted">{c.home.tag}</p>
            <p className="type-cs-h3 text-white">{c.home.title}</p>
            <p className="type-body-s text-cs-silver">{c.home.body}</p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {c.branches.map((b) => (
            <div key={b.label} className="flex flex-col gap-2 rounded-xl bg-cs-surface-3 p-3">
              <div className="flex items-center justify-between p-1">
                <span className="type-mono text-cs-accent">{b.label}</span>
                <span className="rounded-[8px] bg-cs-line px-2 py-1 type-ui-strong-xs text-white">
                  {b.pages.length}
                </span>
              </div>
              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-1">
                {b.pages.map(([label, src]) => (
                  <li key={label} className="flex flex-col gap-2">
                    <Shot src={src} alt="" className="rounded-[8px]" sizes="200px" />
                    <span className="type-ui-strong-xs text-white">{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-cs-accent px-4 py-3">
          <span className="type-ui-strong-s text-cs-ink">{c.demo.text}</span>
          <span className="rounded-[8px] bg-cs-ink px-2 py-1 type-ui-strong-xs text-cs-accent">{c.demo.pill}</span>
        </div>
      </div>
    </Chapter>
  );
}

function Solutions() {
  const c = w.solutions;
  return (
    <Chapter id="w-solutions" crumb={c.crumb} title={c.title} pill={c.pill} intro={c.intro}>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {c.pages.map((p) => (
          <li key={p.title} className="flex flex-col gap-3 rounded-2xl bg-cs-card p-3">
            <Shot
              src={p.src}
              alt={`${p.title} — solution page`}
              className="rounded-lg"
              sizes="(min-width: 1024px) 211px, 50vw"
            />
            <div className="flex flex-col gap-1 px-1 pb-1">
              <span className="type-ui-strong-s text-cs-ink">{p.title}</span>
              <span className="type-ui-xs text-cs-muted">{p.body}</span>
            </div>
          </li>
        ))}
      </ul>
    </Chapter>
  );
}

function PatternCard({
  title,
  trigger,
  body,
  children,
}: {
  title: string;
  trigger: string;
  body: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-[32px] bg-cs-ink p-5 lg:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="type-cs-h3 text-white">{title}</h3>
        <span className="rounded-[8px] bg-cs-line px-2 py-1 type-mono text-cs-accent">{trigger}</span>
      </div>
      <p className="type-body-s text-cs-silver">{body}</p>
      {children}
    </div>
  );
}

function Interactions() {
  const c = w.interactions;
  return (
    <Chapter id="w-interactions" crumb={c.crumb} title={c.title} pill={c.pill} intro={c.intro}>
      {c.patterns.map((p) => (
        <PatternCard key={p.title} title={p.title} trigger={p.trigger} body={p.body}>
          <ol className="grid grid-cols-2 gap-2 md:flex md:items-center">
            {p.states.map(([label, src], i) => (
              <li key={label} className="contents">
                {i > 0 && <ArrowRight className="hidden shrink-0 text-cs-accent md:block" />}
                <figure className="flex min-w-0 flex-1 flex-col gap-2">
                  <Shot
                    src={src}
                    alt={`${p.title} — ${label}`}
                    className="rounded-[12px] bg-cs-surface-2"
                    sizes="(min-width: 1024px) 283px, 50vw"
                  />
                  <figcaption className="type-mono text-cs-muted">{label}</figcaption>
                </figure>
              </li>
            ))}
          </ol>
        </PatternCard>
      ))}
      <PatternCard title={c.megaMenu.title} trigger={c.megaMenu.trigger} body={c.megaMenu.body}>
        <Shot src={c.megaMenu.src} alt="Mega-menu" className="rounded-lg" sizes="(min-width: 1024px) 928px, 100vw" />
      </PatternCard>
    </Chapter>
  );
}

function Demo() {
  const c = w.demo;
  return (
    <Chapter id="w-demo" crumb={c.crumb} title={c.title} pill={c.pill} intro={c.intro}>
      <ol className="grid grid-cols-2 gap-3 rounded-2xl bg-cs-card p-4 md:grid-cols-4 lg:p-6">
        {c.states.map((s) => (
          <li key={s.label} className="flex flex-col gap-2">
            <Shot src={s.src} alt={s.label} className="rounded-[12px]" sizes="(min-width: 1024px) 223px, 50vw" />
            <div className="flex flex-wrap items-center justify-between gap-1">
              <span className="type-ui-strong-xs text-cs-ink">{s.label}</span>
              <Pill tone={s.tone as Tone} square>
                {s.tag}
              </Pill>
            </div>
          </li>
        ))}
      </ol>
    </Chapter>
  );
}

function System() {
  const c = w.system;
  return (
    <Chapter id="w-system" crumb={c.crumb} title={c.title} pill={c.pill} intro={c.intro}>
      <DataTable
        cols={c.cols}
        template="160px minmax(0,1fr) minmax(0,1fr)"
        rows={c.rows.map(([k, a, b]) => [
          <span key="k" className="type-ui-strong-s text-cs-ink">
            {k}
          </span>,
          <span key="a" className="type-body-s text-cs-ink">
            {a}
          </span>,
          <span key="b" className="type-body-s text-cs-ink">
            {b}
          </span>,
        ])}
      />
    </Chapter>
  );
}

function Build({ onSwitch }: { onSwitch: () => void }) {
  const c = w.build;
  return (
    <Chapter id="w-build" crumb={c.crumb} title={c.title}>
      <div className="grid gap-4 md:grid-cols-2">
        {c.cards.map((card) => (
          <div key={card.title} className="flex flex-col gap-3 rounded-2xl bg-cs-card p-6">
            <Pill tone={card.tone as Tone}>{card.status}</Pill>
            <h3 className="type-cs-h3 text-cs-ink">{card.title}</h3>
            <p className="type-body-s text-cs-body">{card.body}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-3">
        {subrate.websiteUrl ? (
          <a
            href={subrate.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-pill bg-cs-ink px-6 py-4 type-label text-cs-accent"
          >
            Visit the live website <Icon src={icons.diagonalArrow16Accent} size={16} />
          </a>
        ) : (
          <span
            aria-disabled
            className="flex items-center justify-center gap-2 rounded-pill bg-cs-ink px-6 py-4 type-label text-cs-accent"
          >
            {subrate.websiteLabel}
          </span>
        )}
        <button
          type="button"
          onClick={onSwitch}
          className={cn(
            "rounded-pill px-6 py-4 type-label text-cs-ink ring-1 ring-cs-ink ring-inset",
            "transition-colors duration-500 ease-out-soft hover:bg-cs-ink hover:text-cs-accent",
          )}
        >
          {c.switchCta}
        </button>
      </div>
    </Chapter>
  );
}
