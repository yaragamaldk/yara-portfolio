import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { aboutPage } from "@/content/about";
import { cn } from "@/lib/cn";

/** Figma text-box widths on desktop, so each paragraph breaks where the design does. */
const bodyWidths = ["lg:w-[281px]", "lg:w-[280px]", "lg:w-[292px]"];

/** Figma "Across markets band" — the yellow band (desktop 2006:13854). */
export function AcrossMarkets() {
  const { markets } = aboutPage;
  return (
    <Section id="markets" labelledBy="markets-title" className="bg-accent text-on-accent">
      <SectionHead
        id="markets-title"
        eyebrow={markets.eyebrow}
        size="m"
        tone="on-accent"
        title={markets.titleLines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      />

      <ol className="grid gap-6 lg:grid-cols-3 lg:gap-5">
        {markets.points.map((point, i) => (
          <li key={point.title} className="flex flex-col gap-2">
            <p aria-hidden className="type-h3">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="type-h4">{point.title}</h3>
            <p className={cn("type-body-s", bodyWidths[i])}>{point.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
