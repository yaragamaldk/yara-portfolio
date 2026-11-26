"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { CheekyNote } from "@/components/ui/CheekyNote";
import { Icon } from "@/components/ui/Icon";
import { FilterBar } from "@/components/ui/FilterBar";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectCarousel } from "./ProjectCarousel";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { work, type WorkFilter } from "@/content/home";
import { projects as allProjects } from "@/content/projects";
import { icons } from "@/lib/assets";

/** 03 · Selected work — filterable projects (Figma 2006:11372). Mobile: dropdown filter + swipe carousel. */
export function SelectedWork() {
  const [filter, setFilter] = useState<WorkFilter>("All work");
  // "All work" = the homepage picks. A category pulls from every project (picks first) so no filter
  // comes up short or empty; "View all work" below has the full list.
  const inFilter = (f: WorkFilter) => {
    if (f === "All work") return work.projects;
    const picks = work.projects.map((p) => p.slug) as string[];
    const ordered = [...work.projects, ...allProjects.filter((p) => !picks.includes(p.slug))];
    return ordered.filter((p) => (p.categories as readonly string[]).includes(f)).slice(0, work.perFilter);
  };
  const projects = inFilter(filter);
  const counts = Object.fromEntries(work.filters.map((f) => [f, inFilter(f).length])) as Record<WorkFilter, number>;

  return (
    <Section id="work" labelledBy="work-title" tight gap="gap-7 lg:gap-12">
      <SectionHead
        id="work-title"
        eyebrow={work.eyebrow}
        title={work.title}
        className="lg:gap-5"
        titleClassName="max-md:text-[72px] max-md:leading-[72px]"
      >
        <CheekyNote
          lines={work.note}
          rotate={-4}
          className="top-[-64px] right-[49px] h-[67px] w-[106px] lg:top-[14px] lg:right-[110.39px] lg:h-[93px] lg:w-[137.5px]"
        />
        <Icon
          src={icons.handDrawnArrow}
          width={30}
          height={34}
          className="pointer-events-none absolute top-[44px] right-[80px] hidden lg:block"
        />
      </SectionHead>

      <div className="flex flex-col gap-7 lg:gap-10">
        <div className="flex flex-col gap-7 lg:gap-8">
          <FilterBar
            options={work.filters}
            value={filter}
            onChange={setFilter}
            label="Filter projects"
            counts={counts}
          />

          {projects.length > 0 ? (
            <div key={filter} className="animate-fade-swap">
              {/* Mobile: swipe carousel. Tablet and desktop: the Figma 2-column grid. */}
              <ProjectCarousel projects={projects} />
              <div className="hidden auto-rows-fr grid-cols-2 gap-6 md:grid">
                {projects.map((p, i) => (
                  <ProjectCard key={p.slug} project={p} priority={i < 2} />
                ))}
              </div>
            </div>
          ) : (
            <p className="animate-fade-swap rounded-3xl bg-surface-2 p-8 type-body text-fg-muted">{work.emptyState}</p>
          )}
        </div>

        <Button href={work.viewAll.href} variant="secondary" icon={icons.arrowRight20Light} block>
          {work.viewAll.label}
        </Button>
      </div>
    </Section>
  );
}
