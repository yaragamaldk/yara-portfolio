"use client";

import { useId, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { SmartLink } from "@/components/ui/SmartLink";
import { Tag } from "@/components/ui/Tag";
import { inspector } from "@/content/home";
import { icons } from "@/lib/assets";
import { cn } from "@/lib/cn";

type TabName = (typeof inspector.tabs)[number];

/**
 * Figma component "Inspector panel" (2085:9884) — a Figma-style right panel
 * with three working tabs: Design (who) · Prototype (how I work) · Inspect (specs).
 */
export function InspectorPanel({ className }: { className?: string }) {
  const [tab, setTab] = useState<TabName>("Design");
  const id = useId();

  return (
    <aside aria-label="About Yara, inspector panel" className={cn("w-[360px] rounded-2xl bg-surface-2", className)}>
      <div role="tablist" aria-label="Inspector tabs" className="flex items-center gap-5 px-5 py-4 type-mono">
        {inspector.tabs.map((name) => (
          <button
            key={name}
            role="tab"
            type="button"
            id={`${id}-tab-${name}`}
            aria-selected={tab === name}
            aria-controls={`${id}-panel`}
            onClick={() => setTab(name)}
            className={cn("transition-colors", tab === name ? "text-fg" : "text-fg-muted hover:text-fg")}
          >
            {name}
          </button>
        ))}
      </div>

      <div
        key={tab}
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${tab}`}
        className="animate-fade-swap"
      >
        {tab === "Design" && <DesignTab />}
        {tab === "Prototype" && <PrototypeTab />}
        {tab === "Inspect" && <InspectTab />}
      </div>
    </aside>
  );
}

/* --------------------------------- pieces --------------------------------- */

const Divider = () => <div className="h-px w-full bg-surface-3" />;

/** Mono row label — fixed 92px column unless `auto` (section titles like COMPONENTS). */
function Label({ children, auto }: { children: React.ReactNode; auto?: boolean }) {
  return <span className={cn("block shrink-0 type-mono text-fg-muted", auto ? "w-auto" : "w-[92px]")}>{children}</span>;
}

function Value({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("block type-ui-strong-xs whitespace-pre text-fg", className)}>{children}</span>;
}

/* ---------------------------------- tabs ---------------------------------- */

function DesignTab() {
  const d = inspector.design;
  return (
    <>
      <Divider />
      <dl className="flex flex-col gap-4 p-5">
        {d.rows.map((row) => (
          <div key={row.label} className="flex items-center">
            <dt>
              <Label>{row.label}</Label>
            </dt>
            <dd>
              <Value>{row.value}</Value>
            </dd>
          </div>
        ))}
        <div className="flex items-center">
          <dt>
            <Label>{d.speaks.label}</Label>
          </dt>
          <dd className="flex items-center whitespace-pre text-fg">
            <span className="type-ui-strong-xs">{`${d.speaks.english}  · `}</span>
            <span lang="ar" dir="rtl" className="font-arabic text-[12px] leading-6 font-bold">
              {` ${d.speaks.arabic}`}
            </span>
          </dd>
        </div>
      </dl>
      <Divider />
      <div className="flex items-center px-5 py-4">
        <Label>{d.status.label}</Label>
        <Tag size="m">{d.status.value}</Tag>
      </div>
      <Divider />
      <div className="flex flex-col gap-3 px-5 pt-4 pb-5">
        <Label auto>{d.components.label}</Label>
        <div className="flex flex-wrap items-center gap-2">
          {d.components.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </div>
    </>
  );
}

function PrototypeTab() {
  const p = inspector.prototype;
  return (
    <>
      <Divider />
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-center">
          <Label>{p.flow.label}</Label>
          <Tag tone="active">{p.flow.value}</Tag>
        </div>
        {p.links.map((link) => (
          <div key={link.label} className="flex items-center">
            <Label>{link.label}</Label>
            {"href" in link && link.href ? (
              <SmartLink href={link.href} className="group flex items-center hover:text-accent">
                <Icon src={icons.arrowRight16Light} size={16} />
                <Value className="group-hover:text-accent">{link.value}</Value>
              </SmartLink>
            ) : (
              <Value>{link.value}</Value>
            )}
          </div>
        ))}
      </div>
      <Divider />
      <div className="flex flex-col gap-3 px-5 pt-4 pb-5">
        <Label>{p.process.label}</Label>
        <ol className="flex items-center overflow-hidden">
          {p.process.steps.map((step, i) => {
            const last = i === p.process.steps.length - 1;
            return (
              <li key={step} className="flex items-center">
                <Tag tone={last ? "active" : "outline"}>{step}</Tag>
                {!last && <span className="h-px w-3.5 bg-accent" aria-hidden />}
              </li>
            );
          })}
        </ol>
      </div>
      <Divider />
      <dl className="flex flex-col gap-4 p-5">
        {p.specs.map((row) => (
          <div key={row.label} className="flex items-center">
            <dt>
              <Label>{row.label}</Label>
            </dt>
            <dd>
              <Value>{row.value}</Value>
            </dd>
          </div>
        ))}
      </dl>
      <Divider />
      <SmartLink href={p.present.href} className="group flex items-center gap-3 px-5 pt-4 pb-5">
        <Tag size="m" tone="active">
          {p.present.label}
        </Tag>
        <Icon src={icons.arrowRight16Muted} size={16} className="transition-transform group-hover:translate-x-1" />
        <span className="type-mono text-fg-muted">{p.present.hint}</span>
      </SmartLink>
    </>
  );
}

function InspectTab() {
  const c = inspector.inspect;
  return (
    <>
      <Divider />
      <div className="flex flex-col gap-3 p-5">
        <div className="flex w-full items-center justify-between">
          <Label>{c.code.label}</Label>
          <div className="flex items-center gap-2">
            {c.code.languages.map((lang, i) =>
              lang === "العربية" ? (
                <Tag key={lang} tone="outline" typeClassName="font-arabic text-[11px] font-semibold leading-[13px]">
                  <span lang="ar">{lang}</span>
                </Tag>
              ) : (
                <Tag key={lang} tone={i === 0 ? "active" : "outline"}>
                  {lang}
                </Tag>
              ),
            )}
          </div>
        </div>

        <pre className="flex flex-col gap-1 overflow-hidden rounded-[12px] border border-line-subtle bg-sunken p-4 type-mono">
          <CodeLine n={1}>
            <span className="text-accent">{c.code.selector}</span>
            <span className="text-fg-subtle">{" {"}</span>
          </CodeLine>
          {c.code.lines.map(([prop, value], i) => (
            <CodeLine key={prop} n={i + 2}>
              <span className="text-accent-2">{`  ${prop}`}</span>
              <span className="text-fg-subtle">{": "}</span>
              <span className="text-fg">{value}</span>
              <span className="text-fg-subtle">;</span>
            </CodeLine>
          ))}
          <CodeLine n={c.code.lines.length + 2}>
            <span className="text-fg-subtle">{"}"}</span>
          </CodeLine>
        </pre>
      </div>
      <Divider />
      <div className="flex flex-col gap-3 px-5 pt-4 pb-5">
        <Label>{c.tools.label}</Label>
        {/* Wraps so every tool shows as a whole pill (Higgsfield drops to the next line). */}
        <div className="flex flex-wrap items-center gap-2">
          {c.tools.items.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </div>
      <Divider />
      <div className="flex flex-col gap-3 px-5 pt-4 pb-5">
        <Label>{c.assets.label}</Label>
        {c.assets.files.map((file) => (
          <div key={file.name} className="flex w-full items-center justify-between">
            <div className="flex items-center gap-3 whitespace-nowrap">
              <Value>{file.name}</Value>
              <span className="type-mono text-fg-subtle">{file.meta}</span>
            </div>
            <a href={file.href} download className="transition-opacity hover:opacity-80">
              <Tag tone="outline">{"↓  Export"}</Tag>
            </a>
          </div>
        ))}
      </div>
    </>
  );
}

function CodeLine({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-4 whitespace-pre">
      <span className="w-2.5 shrink-0 text-right text-fg-subtle opacity-60">{n}</span>
      <span>{children}</span>
    </span>
  );
}
