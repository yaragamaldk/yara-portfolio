import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { aboutPage } from "@/content/about";

/** Figma "Off-screen" — desktop 2006:13873. Six cards, 3 × 2 from 1024px. */
export function OffScreen() {
  const { offScreen } = aboutPage;
  return (
    <Section id="off-screen" labelledBy="off-screen-title">
      <SectionHead id="off-screen-title" eyebrow={offScreen.eyebrow} title={offScreen.title} size="m" />

      <ol className="grid gap-5 lg:grid-cols-3">
        {offScreen.items.map((item, i) => (
          <li key={item.title} className="flex flex-col gap-3 rounded-3xl bg-surface-2 p-6 lg:h-[200px]">
            <p aria-hidden className="type-mono text-accent">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="type-h3 text-fg">{item.title}</h3>
            <p className="type-body-s text-fg-muted">{item.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
