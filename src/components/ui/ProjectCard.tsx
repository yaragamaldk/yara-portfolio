import Image from "next/image";
import { ProgramFeed } from "@/components/work/ProgramFeed";
import { projectHref, type Project } from "@/content/projects";
import { workReels } from "@/content/work-reels";
import { icons } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { CardBridge, cardLift, cardMotion, metaRise } from "./CardBridge";
import { Icon } from "./Icon";
import { SmartLink } from "./SmartLink";

/**
 * Figma component "Project card v2" (2006:15151 / hover 2006:15175).
 * Cover: the project's real screens on a "monitor" (same as the Work page program monitor).
 * Hover: the screens pan (REC) and the yellow "Enter project's world" bar rises in.
 */
type ProjectCardProps = {
  project: Project;
  className?: string;
  priority?: boolean;
};

export function ProjectCard({ project, className, priority }: ProjectCardProps) {
  const { slug, title, subtitle, year, image, cta } = project;
  return (
    <SmartLink
      id={slug}
      href={projectHref(slug)}
      data-motion-unit
      className={cn("group flex h-full scroll-mt-32 flex-col lg:scroll-mt-40", className)}
    >
      {/* The whole card lifts a touch on hover; the link itself stays put so the hover never flickers. */}
      <div className={cn("relative isolate flex flex-1 flex-col gap-2", cardMotion, cardLift)}>
        {/* Surface: on hover the meta bar glides up and merges with the shell. */}
        <CardBridge metaClassName="h-[108px] rounded-xl lg:h-24" />

        {/* Shell */}
        <div className="relative rounded-3xl p-2">
          {/* Cover: the project's screens on a monitor; rolls (pan and scan) while the card is hovered. */}
          <div className="relative h-[440px] overflow-hidden rounded-2xl bg-surface-1">
            {workReels[slug] ? (
              <ProgramFeed frames={workReels[slug]!} title={title} mode="hover" timecodeTop />
            ) : (
              <Image
                src={image}
                alt={`${title} — product screens`}
                fill
                sizes="700px"
                priority={priority}
                className="object-cover"
              />
            )}
          </div>

          {/* CTA bar (hover) */}
          <div
            className={cn(
              "absolute inset-x-2 bottom-1 flex h-16 items-center justify-center gap-1 rounded-2xl bg-accent px-4 py-3",
              "translate-y-3 opacity-0 transition-[opacity,transform] duration-[800ms] ease-[cubic-bezier(0.45,0,0.2,1)]",
              "group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100",
            )}
            aria-hidden
          >
            <span className="type-label-s text-on-accent">{cta}</span>
            <Icon src={icons.arrowRight20Ink} />
          </div>
        </div>

        {/* Meta */}
        {/* Fixed height so every card is the same size on every page: room for a 2-line subtitle below 1024px, 1 line above. */}
        <div
          className={cn(
            "flex h-[108px] shrink-0 items-start justify-between rounded-xl p-4 lg:h-24",
            cardMotion,
            metaRise,
          )}
        >
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <h3 className="type-h5 whitespace-nowrap text-fg">{title}</h3>
            <p className="line-clamp-2 type-ui-s text-fg-muted lg:line-clamp-1">{subtitle}</p>
          </div>
          <p className="type-ui-strong-s text-fg-muted">{year}</p>
        </div>
      </div>
    </SmartLink>
  );
}
