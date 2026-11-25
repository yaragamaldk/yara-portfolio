import { Button } from "@/components/ui/Button";
import { LinkCard } from "@/components/ui/LinkCard";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { servicesPage } from "@/content/services";

/** Figma "Engagement" — ways to work together (desktop 2006:14288). */
export function Engagement() {
  const { engagement } = servicesPage;
  return (
    <Section id="engagement" labelledBy="engagement-title">
      <SectionHead id="engagement-title" eyebrow={engagement.eyebrow} title={engagement.title} size="m" />

      <div className="grid gap-5 lg:grid-cols-2">
        {engagement.cards.map((card) => (
          // Fixed card heights from Figma: 288 mobile → 320 desktop.
          <LinkCard key={card.title} {...card} className="h-[288px] lg:h-[320px]" />
        ))}
      </div>

      <p className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-3">
        <span className="type-mono text-accent">{engagement.addOn.label}</span>
        <span className="type-body text-fg-muted">{engagement.addOn.body}</span>
      </p>

      <div className="flex flex-col gap-5 rounded-3xl bg-surface-2 p-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-2 lg:w-[560px]">
          <h3 className="type-h4 text-fg lg:type-h3">{engagement.notSure.title}</h3>
          <p className="type-body text-fg-muted">{engagement.notSure.body}</p>
        </div>
        <Button href={engagement.notSure.cta.href} icon={engagement.notSure.cta.icon} className="w-full lg:w-auto">
          {engagement.notSure.cta.label}
        </Button>
      </div>
    </Section>
  );
}
