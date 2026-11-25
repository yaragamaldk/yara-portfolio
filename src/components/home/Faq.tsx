"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Collapse } from "@/components/ui/Collapse";
import { Section } from "@/components/ui/Section";
import { Toggle } from "@/components/ui/Toggle";
import { faq } from "@/content/home";
import { icons } from "@/lib/assets";
import { cn } from "@/lib/cn";

/**
 * 07 · FAQ — single-open accordion (Figma component "FAQ item" 2096:14008).
 * Desktop: the "Ask me anything" button sits under the intro. Phones: it moves below the questions, full width.
 */
export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section id="faq" labelledBy="faq-title" tight gap="gap-7 lg:gap-16" innerClassName="lg:flex-row lg:items-start">
      <div className="flex flex-col gap-2 lg:w-[360px] lg:shrink-0 lg:gap-7">
        <div className="flex flex-col gap-3 lg:gap-5">
          <p className="type-mono text-fg-muted">{faq.eyebrow}</p>
          <h2 id="faq-title" className="type-h1 whitespace-pre-line text-fg lg:type-display-s">
            {faq.title}
          </h2>
        </div>
        <p className="type-ui-m text-fg-muted">
          {faq.intro[0]} <br />
          {faq.intro[1]}
        </p>
        <Button href={faq.cta.href} icon={icons.commentHeart20Dark} className="w-fit max-lg:hidden">
          {faq.cta.label}
        </Button>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        {faq.items.map((item, i) => (
          <FaqItem
            key={item.q}
            question={item.q}
            answer={item.a}
            open={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? null : i)}
          />
        ))}
      </div>

      <Button href={faq.cta.href} icon={icons.commentHeart20Dark} block className="lg:hidden">
        {faq.cta.label}
      </Button>
    </Section>
  );
}

function FaqItem({
  question,
  answer,
  open,
  onToggle,
}: {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}) {
  const id = useId();
  return (
    // Clicking anywhere on the card or the toggle block opens/closes it. The button below keeps keyboard + screen-reader access
    // (Enter/Space on it bubbles a click up to this handler).
    <div className="group relative flex cursor-pointer gap-2" onClick={onToggle}>
      <div className="flex min-w-0 flex-1 flex-col rounded-3xl bg-surface-2 px-5 py-6 lg:px-8">
        <h3>
          {/* Stretched button: its ::after covers the question card and the toggle block. */}
          <button
            type="button"
            aria-expanded={open}
            aria-controls={id}
            className={cn(
              "w-full text-left type-ui-strong-m transition-colors duration-500 ease-out-soft after:absolute after:inset-0 after:rounded-3xl lg:type-ui-strong-l",
              open ? "text-accent" : "text-fg hover:text-accent",
            )}
          >
            {question}
          </button>
        </h3>
        <Collapse open={open} id={id}>
          <p className="pt-3 type-ui-m text-fg-muted">{answer}</p>
        </Collapse>
      </div>
      <div
        className={cn(
          "flex w-16 shrink-0 flex-col items-center rounded-3xl bg-surface-2 p-3 lg:w-auto lg:p-4",
          open ? "justify-start" : "justify-center",
        )}
      >
        <Toggle open={open} size={40} />
      </div>
    </div>
  );
}
