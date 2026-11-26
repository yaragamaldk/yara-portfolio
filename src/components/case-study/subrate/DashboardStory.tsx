import { ArrowRight, ChevronRight } from "@/components/case-study/glyphs";
import { Chapter, DataTable, KeyPoint, Note, Pill, Shot, SnapshotCards, type Tone } from "@/components/case-study/ui";
import { subrate } from "@/content/case-studies/subrate";
import { cn } from "@/lib/cn";

const d = subrate.dashboard;

/** The dashboard story — 13 chapters (Figma "Content panel" 2032:13519). */
export function DashboardStory({ onSwitch }: { onSwitch: () => void }) {
  return (
    <>
      <Brief />
      <BeforeAfter />
      <Navigation />
      <Journey />
      <EditProject />
      <Integrations />
      <Tokens />
      <Components />
      <Grid />
      <Canvas />
      <EdgeCases />
      <Website onSwitch={onSwitch} />
      <Reflection />
    </>
  );
}

/* 01 ------------------------------------------------------------------- */
function Brief() {
  return (
    <Chapter id="brief" crumb={d.brief.crumb} title={d.brief.title} pill={d.brief.pill}>
      <SnapshotCards cards={d.brief.cards} />
      <Note>{d.brief.note}</Note>
    </Chapter>
  );
}

/* 02 ------------------------------------------------------------------- */
function BeforeAfter() {
  const c = d.beforeAfter;
  return (
    <Chapter id="before-after" crumb={c.crumb} title={c.title} intro={c.intro}>
      <div className="grid gap-4 md:grid-cols-2">
        {[
          { ...c.before, tone: "red" as Tone },
          { ...c.after, tone: "lime" as Tone },
        ].map((s) => (
          <figure key={s.label} className="flex flex-col gap-3 rounded-2xl bg-cs-card p-3">
            <figcaption className="p-1">
              <Pill tone={s.tone}>{s.label}</Pill>
            </figcaption>
            <Shot src={s.src} alt={s.alt} className="rounded-[8px]" />
          </figure>
        ))}
      </div>
      <DataTable
        cols={c.table.cols}
        template="160px minmax(0,1fr) minmax(0,1fr)"
        rows={c.table.rows.map(([area, before, after]) => [
          <span key="a" className="type-ui-strong-s text-cs-ink">
            {area}
          </span>,
          <span key="b" className="type-body-s text-cs-muted">
            {before}
          </span>,
          <span key="c" className="type-body-s text-cs-ink">
            {after}
          </span>,
        ])}
      />
    </Chapter>
  );
}

/* 03 ------------------------------------------------------------------- */
function Navigation() {
  const c = d.navigation;
  const groupBg: Record<string, string> = {
    lime: "bg-cs-accent-soft",
    purple: "bg-cs-purple-soft",
    grey: "bg-cs-panel",
  };
  return (
    <Chapter id="navigation" crumb={c.crumb} title={c.title} pill={c.pill} intro={c.intro}>
      {/* Side by side only when each card has room for the sidebar shot + its notes. */}
      <div className="grid gap-4 xl:grid-cols-2">
        {/* v1 */}
        <div className="flex flex-col gap-4 rounded-2xl bg-cs-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Pill tone="red">{c.v1.label}</Pill>
            <span className="type-mono text-cs-muted">{c.v1.caption}</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {c.v1.shots.map((s) => (
              <figure key={s.caption} className="flex flex-col gap-2">
                <Shot src={s.src} alt={`v1 sidebar — ${s.caption}`} className="rounded-[12px]" sizes="220px" />
                <figcaption className="type-mono text-cs-muted">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
          <ul className="flex flex-wrap gap-2">
            {c.v1.issues.map((i) => (
              <li key={i}>
                <Pill tone="red" square>
                  {i}
                </Pill>
              </li>
            ))}
          </ul>
        </div>
        {/* v2 */}
        <div className="flex flex-col gap-4 rounded-2xl bg-cs-ink p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Pill tone="accent">{c.v2.label}</Pill>
            <span className="type-mono text-cs-muted">{c.v2.caption}</span>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Shot
              src={c.v2.src}
              alt="v2 sidebar — expanded and collapsed"
              className="w-[176px] max-w-full shrink-0 self-center rounded-[12px] sm:self-start"
              sizes="176px"
            />
            <ul className="flex min-w-0 flex-1 flex-col gap-2">
              {c.v2.notes.map(([t, b]) => (
                <li key={t} className="flex flex-col gap-1 rounded-[12px] bg-cs-surface-2 p-3">
                  <span className="type-ui-strong-xs text-cs-accent">{t}</span>
                  <span className="type-ui-xs text-cs-silver">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Grouping by intent */}
      <div className="flex flex-col gap-4 rounded-2xl bg-cs-card p-5 lg:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="type-cs-h3 text-cs-ink">{c.grouping.title}</h3>
          <Pill tone="lime" square>
            {c.grouping.pill}
          </Pill>
        </div>
        <div className="flex flex-col items-stretch gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-col gap-2 rounded-lg bg-cs-tint p-4 lg:w-60 lg:shrink-0">
            <p className="type-mono text-cs-muted">10 MODULES</p>
            <ul className="flex flex-wrap gap-2">
              {c.grouping.unsorted.map((u) => (
                <li key={u}>
                  <Pill tone="white" square>
                    {u}
                  </Pill>
                </li>
              ))}
            </ul>
          </div>
          <ArrowRight className="shrink-0 self-center text-cs-muted max-lg:rotate-90" />
          <div className="grid flex-1 gap-4 sm:grid-cols-3">
            {c.grouping.groups.map((g) => (
              <div key={g.label} className={cn("flex flex-col gap-2 rounded-lg p-4", groupBg[g.tone])}>
                <p className="type-mono text-cs-ink">{g.label}</p>
                <p className="type-ui-xs text-cs-grey">{g.hint}</p>
                <ul className="flex flex-col gap-2">
                  {g.items.map((i) => (
                    <li key={i} className="rounded-[8px] bg-cs-card px-3 py-2 type-ui-strong-s text-cs-ink">
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Path to mentions */}
      <div className="flex flex-col gap-3 rounded-2xl bg-cs-card p-5 lg:p-6">
        <h3 className="type-cs-h3 text-cs-ink">{c.path.title}</h3>
        {(
          [
            ["v1", "red", c.path.v1],
            ["v2", "lime", c.path.v2],
          ] as const
        ).map(([k, tone, steps]) => (
          <ol key={k} className="flex flex-wrap items-center gap-2" aria-label={`${k} path`}>
            <li>
              <Pill tone={tone} mono>
                {k}
              </Pill>
            </li>
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-2">
                {i > 0 && <ChevronRight className="text-cs-muted" />}
                <Pill tone="soft" square className="px-3">
                  {s}
                </Pill>
              </li>
            ))}
          </ol>
        ))}
      </div>

      {/* Nav components */}
      <div className="grid gap-3 md:grid-cols-2">
        {c.closeups.map((x) => (
          <figure key={x.title} className="flex flex-col gap-5 rounded-xl bg-cs-card p-3">
            <Shot src={x.src} alt={x.title} className="rounded-[12px]" />
            <figcaption className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-1 pb-1">
              <span className="type-ui-strong-s text-cs-ink">{x.title}</span>
              <span className="type-mono text-cs-muted">{x.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Chapter>
  );
}

/* 04 ------------------------------------------------------------------- */
function Journey() {
  const c = d.journey;
  const m = c.mention;
  return (
    <Chapter id="journey" crumb={c.crumb} title={c.title} pill={c.pill} intro={c.intro}>
      {/* The mention itself (Subrate component, rebuilt) */}
      <blockquote className="flex flex-col gap-3 rounded-xl bg-cs-card p-5 ring-1 ring-[#e3e3e3] ring-inset">
        <div className="flex flex-wrap items-center gap-2">
          <span aria-hidden className="size-6 rounded-[8px] bg-[#e1306c]" />
          <span className="text-[16px] leading-5 font-bold text-cs-ink">{m.handle}</span>
          <Pill tone="pink" square>
            {m.tier}
          </Pill>
          <span className="type-ui-xs text-cs-muted">{m.source}</span>
        </div>
        <p className="type-body text-cs-ink">{m.quote}</p>
        <div className="flex flex-wrap gap-2">
          {m.chips.map((ch) => (
            <Pill key={ch.text} tone={ch.tone as Tone} square>
              {ch.text}
            </Pill>
          ))}
        </div>
      </blockquote>

      <ol className="flex flex-col">
        {c.steps.map((s, i) => {
          const last = i === c.steps.length - 1;
          return (
            <li
              key={s.where}
              className="grid grid-cols-[32px_minmax(0,1fr)] gap-3 md:grid-cols-[40px_minmax(0,1fr)] md:gap-6"
            >
              <div aria-hidden className="flex flex-col items-center">
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full font-cs-wide text-[14px] leading-5 md:size-10 md:text-[16px]",
                    last ? "bg-cs-accent text-cs-ink" : "bg-cs-ink text-cs-accent",
                  )}
                >
                  {i + 1}
                </span>
                {!last && <span className="w-1 flex-1 rounded-full bg-cs-grey-3" />}
              </div>
              <div className={cn("flex flex-col gap-4 rounded-2xl bg-cs-card p-5", !last && "mb-6")}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-col gap-3">
                    <p className="type-mono text-cs-muted">{s.where}</p>
                    <h3 className="type-cs-h3 text-cs-ink">{s.title}</h3>
                  </div>
                  <Pill tone={s.status.tone as Tone}>{s.status.text}</Pill>
                </div>
                <div className="flex flex-col gap-4 md:flex-row md:gap-6">
                  <p className="type-body-s text-cs-body md:w-[280px] md:shrink-0">{s.body}</p>
                  <Shot
                    src={s.src}
                    alt={`${s.where} — ${s.title}`}
                    className="min-w-0 flex-1 rounded-[12px]"
                    sizes="(min-width: 1024px) 568px, 100vw"
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </Chapter>
  );
}

/* 05 ------------------------------------------------------------------- */
function Marker({ n }: { n: number }) {
  return (
    <span
      className="flex size-5 shrink-0 items-center justify-center rounded-full bg-cs-red-soft type-mono-s text-cs-red-deep"
      aria-label={`Marker ${n}`}
    >
      {n}
    </span>
  );
}

/** The product lead's prototype, redrawn as a wireframe (markers 1–4 match the table). */
function WizardWireframe() {
  const mono = "type-mono-s text-cs-muted";
  return (
    <div
      className="flex flex-col gap-3 rounded-[8px] bg-[#fafafa] p-4 ring-1 ring-cs-grey-3 ring-inset"
      aria-label="Wireframe of the Edit project wizard"
    >
      <div className="flex items-center gap-2">
        <span className="type-ui-strong-xs text-cs-grey">Edit project</span>
        <span className="flex-1" />
        <span className={cn(mono, "rounded-[8px] px-2 py-0.5 ring-1 ring-cs-grey-3 ring-inset")}>STEP 1 OF 5</span>
        <Marker n={1} />
      </div>
      <div className="flex items-center gap-1">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className={cn("h-1 flex-1 rounded-full", i === 0 ? "bg-cs-muted" : "bg-cs-grey-3")} />
        ))}
        <Marker n={2} />
      </div>
      <div className="flex gap-3">
        <div className="flex w-[27%] shrink-0 flex-col gap-1.5 rounded-[6px] p-2 ring-1 ring-cs-grey-3 ring-inset">
          {["General", "Entities", "Keywords", "Sources", "Notify"].map((s, i) => (
            <span key={s} className={cn(mono, "rounded-[4px] px-1.5 py-1", i === 0 && "bg-cs-panel")}>
              {s}
            </span>
          ))}
          <Marker n={2} />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <span className={mono}>PROJECT NAME</span>
          <span className="h-6 rounded-[4px] bg-cs-panel" />
          <span className={mono}>DESCRIPTION</span>
          <span className="h-12 rounded-[4px] bg-cs-panel" />
          <div className="flex flex-col gap-1.5 rounded-[6px] p-2 ring-1 ring-cs-grey-3 ring-inset">
            <div className="flex items-center justify-between">
              <span className={mono}>READINESS 3 / 5</span>
              <Marker n={1} />
            </div>
            <span className={mono}>✓ Name</span>
            <span className={mono}>✓ Entities</span>
            <span className={mono}>○ Keywords</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={mono}>☐ Start paused</span>
            <Marker n={4} />
          </div>
          <span className="min-h-16 flex-1" />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        <span className={mono}>← Back</span>
        <span className="flex-1" />
        {["Save draft", "Save", "Continue →"].map((b, i) => (
          <span
            key={b}
            className={cn(mono, "rounded-[6px] px-2 py-1.5 ring-1 ring-cs-muted ring-inset", i === 2 && "bg-cs-grey-3")}
          >
            {b}
          </span>
        ))}
        <Marker n={3} />
      </div>
    </div>
  );
}

function EditProject() {
  const c = d.editProject;
  return (
    <Chapter id="edit-project" crumb={c.crumb} title={c.title} pill={c.pill} intro={c.intro}>
      <div className="grid gap-4 md:grid-cols-2">
        <figure className="flex flex-col gap-3 rounded-2xl bg-cs-card p-3">
          <figcaption className="p-1">
            <Pill tone="soft" className="text-cs-body">
              {c.prototypeLabel}
            </Pill>
          </figcaption>
          <WizardWireframe />
        </figure>
        <figure className="flex flex-col gap-3 rounded-2xl bg-cs-card p-3">
          <figcaption className="p-1">
            <Pill tone="limeInk">{c.final.label}</Pill>
          </figcaption>
          <Shot src={c.final.src} alt={c.final.alt} className="rounded-[8px]" />
        </figure>
      </div>
      <p className="type-mono text-cs-muted">{c.markersNote}</p>
      <DataTable
        cols={c.table.cols}
        template="24px minmax(0,1fr) minmax(0,1fr) 256px"
        rows={[
          ...c.table.rows.map((r) => [
            <span key="n" className="type-mono text-cs-muted">
              {r.n}
            </span>,
            <span key="p" className="type-body-s text-cs-grey">
              {r.problem}
            </span>,
            <span key="f" className="type-body-s text-cs-ink">
              {r.fix}
            </span>,
            <span key="o" className="flex flex-col gap-2">
              <Pill tone={"outcomeNote" in r ? "soft" : "limeInk"}>{r.outcome}</Pill>
              {"outcomeNote" in r && <span className="type-ui-xs text-cs-grey">{r.outcomeNote}</span>}
            </span>,
          ]),
        ]}
        footer={
          <p className="flex gap-4 border-t border-cs-panel bg-[#fafafa] px-5 py-4 md:px-6">
            <span className="type-mono text-cs-muted">{c.table.more.n}</span>
            <span className="type-body-s text-cs-grey">{c.table.more.text}</span>
          </p>
        }
      />
      <div className="grid gap-4 md:grid-cols-2">
        {c.next.map((n) => (
          <div key={n.tag} className="flex flex-col gap-2 rounded-2xl bg-cs-card p-6">
            <p className="type-mono text-cs-muted">{n.tag}</p>
            <h3 className="type-cs-h3 whitespace-pre-line text-cs-ink">{n.title}</h3>
            <p className="type-body-s text-cs-grey">{n.body}</p>
          </div>
        ))}
      </div>
      <KeyPoint>{c.keyPoint}</KeyPoint>
    </Chapter>
  );
}

/* 06 ------------------------------------------------------------------- */
function Node({ tone, title, body }: { tone: "tint" | "ink" | "lime" | "red"; title: string; body?: string }) {
  const bg = { tint: "bg-cs-tint", ink: "bg-cs-ink", lime: "bg-cs-accent-soft", red: "bg-cs-red-soft" }[tone];
  const fg = { tint: "text-cs-ink", ink: "text-cs-accent", lime: "text-cs-ink", red: "text-cs-red-deep" }[tone];
  return (
    <div className={cn("flex flex-col gap-1 rounded-[12px] px-4 py-3", bg)}>
      <span className={cn("type-ui-strong-s", fg)}>{title}</span>
      {body && <span className={cn("type-ui-xs", tone === "ink" ? "text-cs-grey-3" : "text-cs-grey")}>{body}</span>}
    </div>
  );
}

function Down({ label }: { label?: string }) {
  return (
    <span className="flex items-center gap-2 px-4" aria-hidden>
      <span className="type-ui-strong-s text-cs-muted">↓</span>
      {label && <span className="type-mono-s text-cs-muted">{label}</span>}
    </span>
  );
}

function Integrations() {
  const c = d.integrations;
  const g = c.gate;
  return (
    <Chapter id="integrations" crumb={c.crumb} title={c.title} pill={c.pill} intro={c.intro}>
      <div className="grid gap-4 md:grid-cols-[minmax(0,560fr)_minmax(0,400fr)]">
        <div className="flex flex-col gap-3 rounded-2xl bg-cs-card p-5 lg:p-6">
          <p className="type-mono text-cs-muted">{g.label}</p>
          <Node tone="tint" title={g.start} />
          <Down />
          <Node tone="ink" title={g.question.title} body={g.question.body} />
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Down label={g.no.label} />
              <Node tone="lime" title={g.no.title} body={g.no.body} />
            </div>
            <div className="flex flex-col gap-2">
              <Down label={g.yes.label} />
              <Node tone="tint" title={g.yes.test.title} body={g.yes.test.body} />
              <Down />
              <Node tone="lime" title={g.yes.pass} />
              <Node tone="red" title={g.yes.fail.title} body={g.yes.fail.body} />
            </div>
          </div>
          <div className="mt-auto grid gap-3 border-t border-cs-panel pt-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1">
              <p className="type-mono text-cs-muted">WHAT IT COSTS</p>
              <p className="type-body-s text-cs-ink">{g.costs}</p>
            </div>
            <div className="flex flex-col gap-1">
              <p className="type-mono text-cs-muted">WHAT IT PROTECTS</p>
              <p className="type-body-s text-cs-ink">{g.protects}</p>
            </div>
          </div>
        </div>
        <figure className="flex flex-col gap-3 rounded-2xl bg-cs-card p-3">
          <figcaption className="p-1">
            <Pill tone="limeInk">{c.shot.label}</Pill>
          </figcaption>
          <Shot src={c.shot.src} alt={c.shot.alt} className="rounded-[8px]" sizes="(min-width: 1024px) 376px, 100vw" />
        </figure>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="type-cs-h3 text-cs-ink">{c.subTitle}</h3>
        <p className="type-body text-cs-body">{c.subBody}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {c.moves.map((m, i) => (
          <div key={m.tag} className="flex flex-col gap-2 rounded-2xl bg-cs-card p-6">
            <p className="type-mono text-cs-muted">{m.tag}</p>
            <h3 className="type-cs-h3 text-cs-ink">{m.title}</h3>
            <p className="type-body-s text-cs-grey">{m.body}</p>
            {"src" in m && m.src && (
              <Shot
                src={m.src}
                alt="Rotate secret confirmation"
                className="mt-2 rounded-[8px] bg-cs-tint ring-1 ring-cs-panel"
                sizes="270px"
              />
            )}
            {i === 2 && (
              <ul className="mt-2 flex flex-col gap-2">
                {c.flags.map((f) => (
                  <li
                    key={f.text}
                    className={cn(
                      "flex flex-col gap-1 rounded-[12px] px-3 py-2",
                      f.kind === "MISSING" ? "bg-cs-red-soft" : "bg-cs-tint",
                    )}
                  >
                    <span className={cn("type-mono-s", f.kind === "MISSING" ? "text-cs-red-deep" : "text-cs-grey")}>
                      {f.kind}
                    </span>
                    <span className="type-ui-xs text-cs-ink">{f.text}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
      <KeyPoint>{c.keyPoint}</KeyPoint>
    </Chapter>
  );
}

/* 07 ------------------------------------------------------------------- */
function Tokens() {
  const c = d.tokens;
  const cols = "84px repeat(11, minmax(0,1fr))";
  return (
    <Chapter id="tokens" crumb={c.crumb} title={c.title} pill={c.pill} intro={c.intro}>
      <div className="scroller-x rounded-2xl bg-cs-card p-5 lg:p-6">
        <div className="flex min-w-[720px] flex-col gap-2">
          <div className="grid gap-1" style={{ gridTemplateColumns: cols }}>
            <span />
            {c.steps.map((s) => (
              <span key={s} className="type-mono text-cs-muted">
                {s}
              </span>
            ))}
          </div>
          {c.ramps.map((r) => (
            <div key={r.name} className="grid items-center gap-1" style={{ gridTemplateColumns: cols }}>
              <span className="type-ui-strong-s text-cs-ink">{r.name}</span>
              {r.values.map((v, i) => (
                <span
                  key={i}
                  title={`${r.name} / ${c.steps[i]} · ${v}`}
                  className={cn(
                    "h-10 rounded-[8px]",
                    i === 0 && v === "#f7f7f7" && "ring-1 ring-[#e3e3e3] ring-inset",
                    r.name === "Yellow" && i === 6 && "ring-1 ring-cs-ink ring-inset",
                  )}
                  style={{ background: v }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <ol
        className="flex flex-col items-stretch gap-2 rounded-2xl bg-cs-ink p-5 md:flex-row md:items-center lg:p-6"
        aria-label="One value, traced"
      >
        {c.chain.map(([k, v], i) => (
          <li key={k} className="flex flex-col items-stretch gap-2 md:flex-1 md:flex-row md:items-center">
            {i > 0 && <ArrowRight className="shrink-0 self-center text-cs-accent max-md:rotate-90" />}
            <span className="flex flex-1 flex-col gap-2 rounded-lg bg-cs-surface-2 p-4">
              <span className="type-mono text-cs-muted">{k}</span>
              <span className="flex items-center gap-2">
                <span aria-hidden className="size-4 shrink-0 rounded-[4px] bg-cs-accent" />
                <span className="type-ui-strong-s text-white">{v}</span>
              </span>
            </span>
          </li>
        ))}
      </ol>

      <div className="grid gap-4 md:grid-cols-3">
        {c.type.map((t) => (
          <div key={t.name} className="flex flex-col gap-2 rounded-2xl bg-cs-card p-6">
            <span
              lang={t.font === "arabic" ? "ar" : undefined}
              className={cn(
                "text-[64px] leading-[72px] text-cs-ink",
                t.font === "wide" && "font-cs-wide",
                t.font === "sans" && "font-sans font-semibold",
                t.font === "arabic" && "font-[family-name:var(--font-cs-arabic)] font-extrabold",
              )}
            >
              {t.sample}
            </span>
            <span className="type-ui-strong-m text-cs-ink">{t.name}</span>
            <span className="type-ui-xs text-cs-muted">{t.use}</span>
          </div>
        ))}
      </div>
    </Chapter>
  );
}

/* 08 ------------------------------------------------------------------- */
function Components() {
  const c = d.components;
  return (
    <Chapter id="components" crumb={c.crumb} title={c.title} pill={c.pill} intro={c.intro}>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {c.columns.map((col) => (
          <div key={col.name} className="flex flex-col gap-2 rounded-xl bg-[#e4e4e4] p-3">
            <div className="flex items-center gap-2 p-1">
              <span aria-hidden className="size-2 rounded-full" style={{ background: col.dot }} />
              <span className="flex-1 type-ui-strong-s text-cs-ink">{col.name}</span>
              <Pill tone="white" square>
                {col.cards.length}
              </Pill>
            </div>
            <ul className="flex flex-col gap-2">
              {col.cards.map((card) => (
                <li key={card} className="rounded-[12px] bg-cs-card p-3 type-ui-strong-xs text-cs-ink">
                  {card}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {c.stats.map(([n, label]) => (
          <div key={label} className="flex flex-col-reverse gap-1 rounded-xl bg-cs-card p-5">
            <dt className="type-ui-xs text-cs-muted">{label}</dt>
            <dd className="font-cs-wide text-[28px] leading-9 text-cs-ink lg:text-[32px] lg:leading-10">{n}</dd>
          </div>
        ))}
      </dl>
      <div className="grid gap-3 md:grid-cols-3">
        {c.closeups.map((x) => (
          <figure key={x.title} className="flex flex-col gap-3 rounded-xl bg-cs-card p-3">
            <Shot
              src={x.src}
              alt={x.title}
              className="rounded-[12px] bg-[#f2f2f2]"
              sizes="(min-width: 1024px) 293px, 100vw"
            />
            <figcaption className="flex flex-col gap-2 px-1 pb-1">
              <span className="type-ui-strong-s text-black">{x.title}</span>
              <span className="type-mono text-cs-muted">{x.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Chapter>
  );
}

/* 09 ------------------------------------------------------------------- */
function Grid() {
  const c = d.grid;
  return (
    <Chapter id="grid" crumb={c.crumb} title={c.title} pill={c.pill} intro={c.intro}>
      <ol className="flex flex-wrap items-end gap-3 rounded-2xl bg-cs-card p-5 lg:p-6" aria-label="Spacing scale">
        {c.scale.map((n) => (
          <li key={n} className="flex w-[64px] flex-col gap-2 lg:w-[82px]">
            <span
              aria-hidden
              className={cn(
                "rounded-[4px]",
                (c.accentSteps as readonly number[]).includes(n) ? "bg-cs-accent" : "bg-cs-ink",
              )}
              style={{ width: n, height: n }}
            />
            <span className="type-mono text-cs-muted">{n}</span>
          </li>
        ))}
      </ol>
      <div className="grid gap-3 md:grid-cols-[minmax(0,472fr)_minmax(0,240fr)_minmax(0,240fr)]">
        <div className="overflow-hidden rounded-xl bg-cs-card">
          <Shot src={c.desktop.src} alt={c.desktop.alt} sizes="(min-width: 1024px) 472px, 100vw" />
        </div>
        {c.devices.map((dv) => (
          <div key={dv.name} className="flex flex-col items-center justify-center gap-3 rounded-xl bg-cs-card p-6">
            <span
              aria-hidden
              className="flex h-[140px] gap-1 rounded-[12px] p-2 ring-1 ring-cs-ink ring-inset"
              style={{ width: dv.w }}
            >
              {Array.from({ length: dv.cols }, (_, i) => (
                <span key={i} className="flex-1 rounded-[4px] bg-cs-accent" />
              ))}
            </span>
            <span className="type-ui-strong-s text-black">{dv.name}</span>
            <span className="type-mono text-cs-muted">{dv.spec}</span>
          </div>
        ))}
      </div>
    </Chapter>
  );
}

/* 10 ------------------------------------------------------------------- */
function Canvas() {
  const c = d.canvas;
  return (
    <Chapter id="canvas" crumb={c.crumb} title={c.title} pill={c.pill} intro={c.intro}>
      <ul className="grid gap-3 rounded-[32px] bg-cs-ink p-4 sm:grid-cols-2 lg:grid-cols-6 lg:p-8">
        {c.flows.map((f) => (
          <li
            key={f.name}
            className={cn(
              "flex flex-col gap-3 rounded-xl bg-cs-surface-3 p-3",
              "size" in f && f.size === "xl"
                ? "sm:col-span-2 lg:col-span-4"
                : "size" in f && f.size === "l"
                  ? "lg:col-span-2"
                  : "lg:col-span-2",
            )}
          >
            <Shot
              src={f.src}
              alt={`${f.name} — zoomed-out flow`}
              className="rounded-[12px] bg-[#1f1f1f]"
              sizes="(min-width: 1024px) 576px, 100vw"
            />
            <div className="flex items-center justify-between gap-2 px-1">
              <span className="type-ui-strong-s text-white">{f.name}</span>
              <span className="rounded-[8px] bg-cs-line px-2 py-1 type-mono whitespace-nowrap text-cs-accent">
                {f.count}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </Chapter>
  );
}

/* 11 ------------------------------------------------------------------- */
function EdgeCases() {
  const c = d.edgeCases;
  return (
    <Chapter id="edge-cases" crumb={c.crumb} title={c.title} pill={c.pill} intro={c.intro}>
      <DataTable
        cols={c.cols}
        template="176px 64px minmax(0,1fr) 104px"
        rows={c.rows.map(([state, count, where]) => [
          <span key="s" className="type-ui-strong-s text-cs-ink">
            {state}
          </span>,
          <span key="c" className="font-cs-wide text-[16px] leading-5 text-cs-ink">
            {count}
          </span>,
          <span key="w" className="type-body-s text-cs-grey">
            {where}
          </span>,
          <Pill key="p" tone="green">
            {c.status}
          </Pill>,
        ])}
      />
      <div className="grid gap-3 md:grid-cols-[269fr_326fr_316fr]">
        {c.frames.map((f) => (
          <Shot
            key={f.src}
            src={f.src}
            alt={f.alt}
            className="rounded-[6px]"
            sizes="(min-width: 1024px) 330px, 100vw"
          />
        ))}
      </div>
    </Chapter>
  );
}

/* 12 ------------------------------------------------------------------- */
function Website({ onSwitch }: { onSwitch: () => void }) {
  const c = d.website;
  return (
    <Chapter id="website" crumb={c.crumb} title={c.title} pill={c.pill} intro={c.intro}>
      <div className="grid gap-4 md:grid-cols-[minmax(0,440fr)_minmax(0,520fr)]">
        {/* Browser — the homepage, scrollable end to end */}
        <div className="flex flex-col overflow-hidden rounded-2xl bg-cs-ink">
          <div className="flex items-center gap-2 px-4 py-3">
            <span className="size-3 rounded-full bg-cs-red" />
            <span className="size-3 rounded-full bg-[#f2ba2b]" />
            <span className="size-3 rounded-full bg-cs-green" />
            <span className="ml-1 flex-1 truncate rounded-[8px] bg-cs-surface-2 px-3 py-1 type-mono text-cs-muted">
              {c.url}
            </span>
          </div>
          <div
            className="scroller-y h-[480px] overflow-y-auto md:h-[720px]"
            tabIndex={0}
            aria-label="Subrate homepage — scroll to see the full page"
          >
            <Shot src={c.homepage.src} alt={c.homepage.alt} sizes="(min-width: 1024px) 440px, 100vw" />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 rounded-2xl bg-cs-card p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="type-cs-h4 text-cs-ink">{c.demo.title}</h3>
              <Pill tone="lime" square>
                {c.demo.pill}
              </Pill>
            </div>
            <ol className="grid grid-cols-2 gap-x-2 gap-y-3 sm:grid-cols-4">
              {c.demo.states.map((s) => (
                <li key={s.label} className="flex flex-col gap-1">
                  <Shot src={s.src} alt={s.label} className="rounded-[8px]" sizes="120px" />
                  <span className="text-[10px] leading-3 font-medium text-cs-grey">{s.label}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col gap-4 rounded-2xl bg-cs-ink p-6">
            <p className="type-mono text-cs-accent">{c.arabic.tag}</p>
            <p
              lang="ar"
              dir="rtl"
              className="self-start font-[family-name:var(--font-cs-arabic)] text-[48px] leading-[64px] font-extrabold text-white"
            >
              {c.arabic.sample}
            </p>
            <p className="type-body-s text-cs-silver">{c.arabic.body}</p>
          </div>
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-cs-card p-5">
            <span className="type-ui-strong-s text-cs-ink">{c.mobile.label}</span>
            <Pill tone="amber">{c.mobile.status}</Pill>
          </div>
          <button
            type="button"
            onClick={onSwitch}
            className="mt-auto rounded-pill bg-cs-ink px-6 py-4 type-label text-cs-accent transition-colors duration-500 ease-out-soft hover:bg-cs-dark"
          >
            {c.switchCta}
          </button>
        </div>
      </div>
    </Chapter>
  );
}

/* 13 ------------------------------------------------------------------- */
function Reflection() {
  const c = d.reflection;
  return (
    <Chapter id="reflection" crumb={c.crumb} title={c.title}>
      <ol className="flex flex-col rounded-2xl bg-cs-card p-5 lg:p-6">
        {c.entries.map((e, i) => {
          const last = i === c.entries.length - 1;
          return (
            <li key={e.tag} className="grid grid-cols-[16px_minmax(0,1fr)] gap-4">
              <div aria-hidden className="flex flex-col items-center">
                <span
                  className={cn("size-4 shrink-0 rounded-full", "next" in e && e.next ? "bg-cs-accent" : "bg-cs-ink")}
                />
                {!last && <span className="w-1 flex-1 rounded-full bg-cs-grey-3" />}
              </div>
              <div className={cn("flex flex-col gap-1", !last && "pb-6")}>
                <p className="type-mono text-cs-muted">{e.tag}</p>
                <h3 className="type-cs-h3 text-cs-ink">{e.title}</h3>
                <p className="type-body-s text-cs-grey">{e.body}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <Note>{c.note}</Note>
    </Chapter>
  );
}
