import { CheekyNote } from "@/components/ui/CheekyNote";
import { workPage } from "@/content/work";

/** Figma "Page header" — desktop 2006:12060, mobile 2006:12323. */
export function WorkHeader() {
  return (
    <header className="container-page pt-12 pb-10 lg:pt-24 lg:pb-16">
      <div data-reveal className="relative flex flex-col gap-4 lg:gap-6">
        <p className="type-mono text-fg-muted">{workPage.eyebrow}</p>
        <h1 className="type-display-s text-fg lg:type-display-2xl">{workPage.title}</h1>
        <p className="type-body text-fg-muted lg:max-w-[876px] lg:type-body-l">{workPage.intro}</p>

        {/* Quick facts — label first in the DOM for screen readers, shown under the number. */}
        <dl className="flex items-center justify-between gap-6 rounded-2xl bg-surface-2 px-10 py-5 lg:w-fit lg:justify-start lg:gap-12 lg:px-6">
          {workPage.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse gap-1">
              <dt className="type-mono-s text-fg-muted">{fact.label}</dt>
              <dd className="type-h4 text-accent lg:type-h2">{fact.value}</dd>
            </div>
          ))}
        </dl>

        {/* Boxes are Figma's rotated bounds, measured from the content column. */}
        <CheekyNote
          lines={workPage.note}
          rotate={5}
          rotateLg={-4}
          className="top-[-30.08px] right-0 h-[68.49px] w-[104.85px] lg:top-[334px] lg:right-[98.46px] lg:h-[92.86px] lg:w-[135.54px]"
        />
      </div>
    </header>
  );
}
