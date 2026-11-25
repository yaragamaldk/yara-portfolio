import { CheekyNote } from "@/components/ui/CheekyNote";
import { LinkCard } from "@/components/ui/LinkCard";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { audience } from "@/content/home";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

const mobileHeights = ["h-[288px]", "h-[320px]", "h-[288px]"];

/** 01 · Start here — routes each kind of visitor (Figma 2006:10611). */
export function AudienceRouter() {
  return (
    <Section id="start" labelledBy="audience-title" tight gap="gap-7 lg:gap-12">
      <SectionHead id="audience-title" eyebrow={audience.eyebrow} title={audience.title} className="lg:gap-5" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-5">
        {audience.cards.map((card, i) => (
          <LinkCard
            key={card.title}
            {...card}
            download={card.href === site.cvUrl}
            titleBreaks="desktop"
            // Fixed card heights from Figma (mobile 288/320/288 → 344 desktop).
            className={cn(mobileHeights[i], "lg:h-[344px]")}
            // Figma pins every card's text block to the tallest one (184px) so the three line up.
            textClassName="lg:min-h-[184px]"
          />
        ))}
      </div>

      <CheekyNote
        lines={audience.note}
        rotate={5}
        className="top-[-35px] right-px h-[53px] w-[158px] lg:top-[-20px] lg:right-0 lg:h-[73px] lg:w-[206px]"
      />
    </Section>
  );
}
