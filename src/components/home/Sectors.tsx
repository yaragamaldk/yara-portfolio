import { CheekyNote } from "@/components/ui/CheekyNote";
import { LinkCard } from "@/components/ui/LinkCard";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { SwipeCarousel } from "@/components/ui/SwipeCarousel";
import { sectors } from "@/content/home";
import { routes } from "@/content/site";

/**
 * 04 · Industries (Figma 2006:11478). 4×2 grid on desktop, 2 columns on tablet, and on
 * phones the same swipe carousel as Selected work (counter + dots instead of a hint).
 */
export function Sectors() {
  return (
    <Section id="sectors" labelledBy="sectors-title" tight gap="gap-7 lg:gap-10">
      <div className="flex flex-col gap-2 lg:gap-7">
        <SectionHead id="sectors-title" eyebrow={sectors.eyebrow} title={sectors.title} className="lg:gap-5" />
        <p className="type-body text-fg-muted lg:w-[620px]">{sectors.intro}</p>
      </div>

      <SwipeCarousel
        label="Sectors"
        slideNames={sectors.items.map((item) => item.title.replace(/\n/g, " "))}
        listClassName="md:mx-0 md:grid md:auto-rows-fr md:snap-none md:grid-cols-2 md:gap-4 md:overflow-visible md:px-0 lg:grid-cols-4"
        itemClassName="md:w-auto"
      >
        {sectors.items.map((item) => (
          <LinkCard
            key={item.n}
            // TODO(confirm): link each sector to a filtered Work view once it exists.
            href={routes.work}
            eyebrow={item.n}
            title={item.title}
            body={item.body}
            cta={sectors.cta}
            tone={item.tone}
            // Phones: one-line titles at Heading/H5 (the "\n" breaks only apply from 1024px).
            // Height: every card matches the tallest one (carousel slides stretch; the grid uses equal rows).
            titleBreaks="desktop"
            titleClassName="max-md:type-h5"
            panelClassName="max-md:justify-start max-md:p-5"
            className="h-full md:min-h-[280px]"
            // Same text-block height on every grid card so eyebrows and titles line up.
            textClassName="md:min-h-[160px]"
          />
        ))}
      </SwipeCarousel>

      <CheekyNote
        lines={sectors.note}
        rotate={5}
        className="top-[-64px] right-0 h-[57px] w-[196px] lg:top-[132px] lg:h-[78px] lg:w-[255px]"
      />
    </Section>
  );
}
