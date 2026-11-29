import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { aboutPage } from "@/content/about";
import { MirrorCard, OverlapStrip } from "./MarketsVisuals";

/**
 * The yellow "Based in Egypt. Working worldwide." band. Shown, not told: the overlap strip
 * proves the shared hours, the mirror card proves Arabic/RTL, and the three points shrink
 * to short labels underneath.
 */
export function AcrossMarkets() {
  const { markets } = aboutPage;
  return (
    <Section id="markets" labelledBy="markets-title" className="bg-accent text-on-accent">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <SectionHead
          id="markets-title"
          eyebrow={markets.eyebrow}
          size="m"
          tone="on-accent"
          title={markets.titleLines.map((line) => (
            <span key={line} className="block lg:whitespace-nowrap">
              {line}
            </span>
          ))}
        />
        <MirrorCard />
      </div>

      <OverlapStrip />

      <ol className="grid gap-6 border-t border-on-accent/20 pt-8 lg:grid-cols-3 lg:gap-10">
        {markets.points.map((point) => (
          <li key={point.title} className="flex flex-col gap-2">
            <h3 className="type-mono">{point.title}</h3>
            <p className="type-body-s">{point.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
