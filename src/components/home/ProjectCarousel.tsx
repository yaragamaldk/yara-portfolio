import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { SmartLink } from "@/components/ui/SmartLink";
import { SwipeCarousel } from "@/components/ui/SwipeCarousel";
import { ProgramFeed } from "@/components/work/ProgramFeed";
import { projectHref, type Project } from "@/content/projects";
import { workReels } from "@/content/work-reels";
import { icons } from "@/lib/assets";

/**
 * Mobile Selected work (<768px), using the shared SwipeCarousel. The cover is the project's
 * screens on a "monitor", panning by itself (one card shows at a time).
 */
export function ProjectCarousel({ projects }: { projects: readonly Project[] }) {
  return (
    <div className="md:hidden">
      <SwipeCarousel label="Selected projects" slideNames={projects.map((p) => p.title)}>
        {projects.map((p, i) => (
          <SmartLink key={p.slug} href={projectHref(p.slug)} className="group flex h-full flex-col gap-2">
            <div className="rounded-3xl bg-surface-2 p-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface-1">
                {workReels[p.slug] ? (
                  <ProgramFeed frames={workReels[p.slug]!} title={p.title} />
                ) : (
                  <Image
                    src={p.image}
                    alt={`${p.title} — product screens`}
                    width={2016}
                    height={1270}
                    sizes="(max-width: 767px) 110vw, 1px"
                    priority={i === 0}
                    className="absolute top-[3%] left-[-14%] h-auto w-[128%] max-w-none"
                  />
                )}
              </div>
            </div>
            <div className="flex flex-1 items-start justify-between gap-3 rounded-xl bg-surface-2 p-4">
              <div className="flex min-w-0 flex-col gap-1.5">
                <h3 className="type-h5 text-fg">{p.title}</h3>
                <p className="type-ui-s text-fg-muted">{p.subtitle}</p>
              </div>
              <span className="flex shrink-0 flex-col items-end gap-2">
                <span className="type-ui-strong-s text-fg-muted">{p.year}</span>
                <Icon src={icons.diagonalArrow16Light} size={16} />
              </span>
            </div>
          </SmartLink>
        ))}
      </SwipeCarousel>
    </div>
  );
}
