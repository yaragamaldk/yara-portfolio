import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SmartLink } from "@/components/ui/SmartLink";
import { aboutPage } from "@/content/about";
import { icons } from "@/lib/assets";
import { SketchShipPortrait } from "./SketchShipPortrait";

/** Figma "About header" — desktop 2006:13481, mobile (2006:13635 › About header). */
export function AboutHeader() {
  const { header } = aboutPage;
  return (
    <header className="container-page flex flex-col gap-4 pt-12 pb-10 lg:gap-10 lg:pt-24 lg:pb-16">
      <div data-reveal className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-16">
        {/* Intro */}
        <div className="flex flex-col gap-4 lg:min-w-0 lg:flex-1 lg:gap-6">
          <p className="type-mono text-fg-muted">{header.eyebrow}</p>
          <h1 className="type-display-m text-fg lg:type-display-106">{header.title}</h1>
          <p className="type-note-xl text-accent lg:type-note-2xl">{header.note}</p>
          <p className="type-body text-fg-muted lg:type-body-l">{header.intro}</p>
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            {header.actions.map((action) => (
              <Button
                key={action.label}
                href={action.href}
                icon={action.icon}
                variant={action.variant}
                download={"download" in action ? action.download : undefined}
                className="w-full md:w-auto"
              >
                {action.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Wireframe ↔ shipped portrait */}
        <figure className="flex flex-col gap-3 lg:w-[400px] lg:shrink-0">
          <SketchShipPortrait />
          <figcaption className="hidden type-note text-accent lg:block">{header.portrait.note}</figcaption>
        </figure>
      </div>

      {/* Quick facts — 2×2 on mobile, one row from 1024px. */}
      <dl
        data-reveal
        className="grid grid-cols-[repeat(2,140px)] items-start gap-5 rounded-2xl bg-surface-2 p-6 lg:flex lg:justify-between lg:gap-0"
      >
        {header.facts.map((fact) => (
          // Figma gives the last column a fixed 148px box, which sets the spacing between all four.
          <div key={fact.label} className="flex flex-col gap-2 lg:last:w-[148px]">
            <dt className="type-mono-s text-fg-muted">{fact.label}</dt>
            <dd className="type-ui-strong-m text-fg">
              {"href" in fact ? (
                <SmartLink href={fact.href} className="group inline-flex items-center gap-2">
                  <span className="underline-offset-4 group-hover:underline">{fact.value}</span>
                  <Icon
                    src={icons.diagonalArrow16Light}
                    size={16}
                    className="transition-transform duration-500 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </SmartLink>
              ) : (
                fact.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
