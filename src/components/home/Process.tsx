import { CheekyNote } from "@/components/ui/CheekyNote";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { process } from "@/content/home";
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

      <CheekyNote
        lines={process.note}
        rotate={5}
        className="top-[-64px] right-0 h-[51px] w-[125px] lg:top-[50px] lg:h-[70px] lg:w-[162px]"
      />
    </Section>
  );
}
