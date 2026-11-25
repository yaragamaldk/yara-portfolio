import Image from "next/image";
import { projectHref, type Project } from "@/content/projects";
import { icons } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";
import { SmartLink } from "./SmartLink";

/**
 * Figma component "Project card v2" (2006:15151 / hover 2006:15175).
 * Hover: the device mockup zooms from 484×304 @ (92,68) to 700×440 @ (32,20)
 * and the yellow "Enter project's world" bar rises in.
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
      className={cn("group flex h-full scroll-mt-32 flex-col gap-2 lg:scroll-mt-40", className)}
    >
      {/* Shell */}
      <div className="relative rounded-3xl bg-surface-2 p-2">
        {/* Cover */}
        <div className="relative h-[440px] overflow-hidden rounded-2xl bg-surface-1">
          <div
            className={cn(
              "absolute top-[68px] left-[92px] h-[304px] w-[484px] origin-top-left",
              "transition-transform duration-[900ms] ease-out-soft",
              // 700 / 484 = 1.4463 → lands exactly on the hover frame (32, 20, 700×440)
              "group-hover:translate-x-[-60px] group-hover:translate-y-[-48px] group-hover:scale-[1.4463]",
              "group-focus-visible:translate-x-[-60px] group-focus-visible:translate-y-[-48px] group-focus-visible:scale-[1.4463]",
            )}
          >
            <Image
              src={image}
              alt={`${title} — product screens`}
              fill
              sizes="700px"
              priority={priority}
              className="object-cover opacity-60"
            />
          </div>
        </div>

        {/* CTA bar (hover) */}
        <div
          className={cn(
            "absolute inset-x-2 bottom-1 flex h-16 items-center justify-center gap-1 rounded-2xl bg-accent px-4 py-3",
            "translate-y-2 opacity-0 transition-[opacity,transform] duration-500 ease-out-soft",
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
      <div className="flex h-[108px] shrink-0 items-start justify-between rounded-xl bg-surface-2 p-4 lg:h-24">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <h3 className="type-h5 whitespace-nowrap text-fg">{title}</h3>
          <p className="line-clamp-2 type-ui-s text-fg-muted lg:line-clamp-1">{subtitle}</p>
        </div>
        <p className="type-ui-strong-s text-fg-muted">{year}</p>
      </div>
    </SmartLink>
  );
}
