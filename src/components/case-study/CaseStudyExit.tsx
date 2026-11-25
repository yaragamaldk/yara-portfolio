import { Icon } from "@/components/ui/Icon";
import { LabelLink } from "@/components/ui/LabelLink";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SmartLink } from "@/components/ui/SmartLink";
import { projectBySlug } from "@/content/projects";
import { routes } from "@/content/site";
import { icons } from "@/lib/assets";

/**
 * Figma "Case study / Exit bar" (2101:18252) — the last strip in the project's
 * colours. Its button leaves the project for All work (playing the studio
 * curtain); scrolling on reaches the next case study in Yara's studio colours.
 */
export function ExitBar({ title, button }: { title: string; button: string }) {
  return (
    <div className="bg-cs-accent">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between lg:px-16 lg:py-8">
        <p className="type-cs-exit text-black">{title}</p>
        <SmartLink
          href={routes.work}
          className="group flex w-fit items-center gap-2 rounded-pill bg-cs-ink px-5 py-3 type-label text-cs-accent"
        >
          <Icon
            src={icons.arrowRight20Subrate}
            className="rotate-180 transition-transform duration-500 ease-out-soft group-hover:-translate-x-0.5"
          />
          {button}
        </SmartLink>
      </div>
    </div>
  );
}

/** Figma "Case study / Next case study" (2101:18785) — in Yara's studio colours. */
export function NextCaseStudy({ label, slug, back }: { label: string; slug: string; back: string }) {
  const project = projectBySlug(slug);
  return (
    <section id="next-case-study" aria-label={label} className="scroll-mt-24 bg-page">
      <div className="container-page flex flex-col gap-6 py-20 lg:py-[120px]">
        <p className="type-mono text-fg-muted">{label}</p>
        <ProjectCard project={project} />
        <LabelLink
          href={routes.work}
          icon={icons.arrowRight20Light}
          className="w-fit flex-row-reverse type-label text-fg [&_img]:rotate-180"
        >
          {back}
        </LabelLink>
      </div>
    </section>
  );
}
