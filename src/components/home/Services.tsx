"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { CheekyNote } from "@/components/ui/CheekyNote";
import { Collapse } from "@/components/ui/Collapse";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { Tag } from "@/components/ui/Tag";
import { Toggle } from "@/components/ui/Toggle";
import { services } from "@/content/home";
import { routes } from "@/content/site";
import { icons } from "@/lib/assets";
import { cn } from "@/lib/cn";

type Service = (typeof services.items)[number];

/** 05 · Services — single-open accordion (Figma component "Service accordion item" 2096:13758). */
export function Services() {
  // Every item starts collapsed, on desktop and mobile.
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section id="services" labelledBy="services-title" tight gap="gap-5 lg:gap-16">
      <SectionHead id="services-title" eyebrow={services.eyebrow} title={services.title} className="lg:gap-5" />

      <div className="flex flex-col gap-2 lg:gap-3">
        {services.items.map((item, i) => (
          <ServiceItem
            key={item.n}
            item={item}
            open={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? null : i)}
          />
        ))}
      </div>

      <Button
        href={services.viewAll.href}
        variant="secondary"
        icon={icons.arrowRight20Light}
        block
        className="max-lg:mt-2"
      >
        {services.viewAll.label}
      </Button>

      <CheekyNote
        lines={services.note}
        rotate={-4}
        className="top-[-64px] right-0 h-[52px] w-[170px] lg:top-[52px] lg:right-[-8.28px] lg:h-[71px] lg:w-[221px]"
      />
    </Section>
  );
}

function ServiceItem({ item, open, onToggle }: { item: Service; open: boolean; onToggle: () => void }) {
  const id = useId();

  return (
    // Clicking anywhere on the card or the toggle block opens/closes it. The button below keeps keyboard + screen-reader access
    // (Enter/Space on it bubbles a click up to this handler).
    <article className="group relative flex cursor-pointer gap-2" onClick={onToggle}>
      <div className="min-w-0 flex-1 rounded-3xl bg-surface-2 p-5 lg:p-8">
        <div
          className={cn(
            "grid grid-cols-[auto_1fr] gap-x-3 lg:grid-cols-[minmax(44px,auto)_360px_1fr] lg:gap-x-6",
            // Mobile rows always top-align; desktop centres the collapsed row (Figma).
            open ? "items-start" : "items-start lg:items-center",
          )}
        >
          {/* Number */}
          <p
            className={cn(
              "type-h5 whitespace-nowrap transition-colors duration-500 ease-out-soft lg:type-h1",
              open ? "text-accent" : "text-fg-muted",
            )}
          >
            {item.n}
          </p>

          {/* Title + "Seen in" */}
          <div className="flex min-w-0 flex-col">
            <h3>
              {/* Stretched button: its ::after covers the whole card + toggle block. */}
              <button
                type="button"
                aria-expanded={open}
                aria-controls={id}
                className={cn(
                  "text-left type-h5 transition-colors duration-500 ease-out-soft after:absolute after:inset-0 after:rounded-3xl lg:type-h3 lg:whitespace-pre-line",
                  open ? "text-accent" : "text-fg hover:text-accent",
                )}
              >
                {item.title}
              </button>
            </h3>
          </div>

          {/* Description + details. On mobile the whole column folds away when closed. */}
          <Collapse
            open={open}
            id={id}
            className={cn("col-span-2 lg:col-span-1", !open && "lg:grid-rows-[1fr] lg:opacity-100")}
          >
            <div className="flex flex-col pt-4 lg:pt-0">
              <p className="type-ui-m text-fg-muted">{item.body}</p>
              <Collapse open={open} className="max-lg:grid-rows-[1fr] max-lg:opacity-100">
                <div className="flex flex-col gap-6 pt-6">
                  <div className="flex flex-col gap-2">
                    <p className="type-mono text-fg-muted">{services.labels.deliverables}</p>
                    <ul className="flex flex-col gap-2">
                      {item.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-3">
                          <Icon src={icons.arrowRight16Light} size={16} />
                          <span className="flex-1 type-body text-fg">{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {item.tags.map((t) => (
                      <li key={t}>
                        <Tag>{t}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>
              </Collapse>
            </div>
          </Collapse>
        </div>
      </div>

      {/* Toggle block */}
      <div
        className={cn(
          "flex w-16 shrink-0 flex-col items-center rounded-3xl bg-surface-2 p-3 lg:w-auto lg:p-4",
          open ? "justify-start lg:pt-9" : "justify-center",
        )}
      >
        <span className="lg:hidden">
          <Toggle open={open} size={40} />
        </span>
        <span className="hidden lg:block">
          <Toggle open={open} size={52} />
        </span>
      </div>
    </article>
  );
}
