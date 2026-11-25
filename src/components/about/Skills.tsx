import { CheekyNote } from "@/components/ui/CheekyNote";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { Tag } from "@/components/ui/Tag";
import { aboutPage } from "@/content/about";

/** Figma "Skills" — desktop 2006:13799. */
export function Skills() {
  const { skills } = aboutPage;
  return (
    <Section id="skills" labelledBy="skills-title">
      <SectionHead id="skills-title" eyebrow={skills.eyebrow} title={skills.title} size="m" />

      <div className="grid gap-5 lg:grid-cols-3">
        {skills.groups.map((group) => (
          <div key={group.label} className="flex flex-col gap-4 rounded-3xl bg-surface-2 p-6 lg:h-[300px]">
            <h3 className="type-mono text-accent">{group.label}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item}>
                  <Tag size="m">{item}</Tag>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <CheekyNote
        lines={skills.note}
        rotate={5}
        rotateLg={-4}
        className="top-[-64px] right-0 h-[50.39px] w-[124.03px] lg:top-[-4px] lg:right-[43.73px] lg:h-[66.82px] lg:w-[160.52px]"
      />
    </Section>
  );
}
