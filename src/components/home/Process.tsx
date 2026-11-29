import { CheekyNote } from "@/components/ui/CheekyNote";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { SmartLink } from "@/components/ui/SmartLink";
import { process } from "@/content/home";
import { icons } from "@/lib/assets";
import { ProcessArt, ProcessArtRow } from "./ProcessArt";

/** 06 · How I work (Figma 2006:11667). */
export function Process() {
  return (
    <Section id="process" labelledBy="process-title" tight gap="gap-7 lg:gap-16">
      <SectionHead id="process-title" eyebrow={process.eyebrow} title={process.title} className="lg:gap-5" />

      {/* Each step is shown, not told: the same screen gets more finished card by card. */}
      <ProcessArtRow>
        {process.steps.map((step, i) => {
          return (
            <li key={step.n} className="flex flex-col gap-4 rounded-2xl bg-surface-2 p-3 pb-5">
              <ProcessArt step={i} />
              <div className="flex flex-col gap-1.5 px-2">
                <h3 className="flex items-baseline gap-2 type-h4 text-fg">
                  <span className="type-mono text-accent">{step.n}</span>
                  {step.title}
                </h3>
                <p className="type-body-s text-fg-muted">{step.body}</p>
              </div>
            </li>
          );
        })}
      </ProcessArtRow>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:items-start">
        <div className="flex flex-col gap-4 rounded-2xl bg-accent p-7 text-on-accent">
          <div className="flex flex-col gap-4 lg:gap-2">
            <p className="type-mono">{process.partner.eyebrow}</p>
            <h3 className="type-h4 lg:type-h3">{process.partner.title}</h3>
            <p className="type-body-s lg:w-[391px]">{process.partner.body}</p>
          </div>
          {/* Anton label + arrow on every screen size (per Figma). */}
          <SmartLink
            href={process.partner.cta.href}
            className="group inline-flex w-fit items-center gap-1 type-label whitespace-nowrap"
          >
            {process.partner.cta.label}
            <Icon
              src={icons.arrowRight20Dark}
              className="transition-transform duration-500 ease-out-soft group-hover:translate-x-1"
            />
          </SmartLink>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl bg-surface-2 p-7 lg:gap-2 lg:self-stretch">
          <p className="type-mono text-fg-muted">{process.markets.eyebrow}</p>
          <h3 className="type-h4 text-fg lg:type-h3">{process.markets.title}</h3>
          <p className="type-body-s text-fg-muted">{process.markets.body}</p>
        </div>
      </div>

      <CheekyNote
        lines={process.note}
        rotate={5}
        className="top-[-64px] right-0 h-[51px] w-[125px] lg:top-[50px] lg:h-[70px] lg:w-[162px]"
      />
    </Section>
  );
}
