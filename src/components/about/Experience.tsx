import { Button } from "@/components/ui/Button";
import { CheekyNote } from "@/components/ui/CheekyNote";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { aboutPage } from "@/content/about";

/** Figma "Experience" — desktop 2006:13602. */
export function Experience() {
  const { experience } = aboutPage;
  return (
    <Section id="experience" labelledBy="experience-title">
      <SectionHead id="experience-title" eyebrow={experience.eyebrow} title={experience.title} size="m" />

      <Button href={experience.cta.href} icon={experience.cta.icon} download className="w-full md:w-fit">
        {experience.cta.label}
      </Button>

      <ol className="flex flex-col gap-2">
        {experience.roles.map((item) => (
          <li
            key={item.org}
            className="flex flex-col gap-2 rounded-2xl bg-surface-2 px-5 py-6 lg:grid lg:grid-cols-[400px_1fr_auto] lg:items-start lg:gap-10 lg:rounded-3xl lg:p-8"
          >
            <div className="flex flex-col gap-2">
              <p className="type-mono text-accent">{item.org}</p>
              <h3 className="type-h4 text-fg lg:type-h3">{item.role}</h3>
            </div>
            <p className="type-ui-m text-fg-muted">{item.summary}</p>
            <p className="type-mono text-fg-muted">{item.dates}</p>
          </li>
        ))}
      </ol>

      {/* Boxes are Figma's rotated bounds, measured from the content column. */}
      <CheekyNote
        lines={experience.note}
        rotate={-4}
        rotateLg={5}
        className="top-[-64px] right-0 h-[48.41px] w-[124.49px] lg:top-[80px] lg:right-[24px] lg:h-[69.56px] lg:w-[162.28px]"
      />
    </Section>
  );
}
