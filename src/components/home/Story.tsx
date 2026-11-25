import { CheekyNote } from "@/components/ui/CheekyNote";
import { Icon } from "@/components/ui/Icon";
import { LabelLink } from "@/components/ui/LabelLink";
import { Section } from "@/components/ui/Section";
import { story } from "@/content/home";
import { icons } from "@/lib/assets";
import { StoryTimeline } from "./story/StoryTimeline";

/** 02 · My story — from video editing to product design (Figma 2006:10661). */
export function Story() {
  return (
    <Section id="story" labelledBy="story-title" tight gap="gap-5">
      <div className="flex items-center justify-between">
        <p className="type-mono text-fg-muted">{story.eyebrow}</p>
        <p className="flex items-center gap-2 type-mono text-fg-muted">
          <Icon src={icons.recDot8} size={8} className="animate-rec" />
          {story.rec}
        </p>
      </div>

      <div className="flex flex-col gap-10 lg:gap-12">
        <div className="flex flex-col gap-2 lg:gap-7">
          <h2 id="story-title" className="type-h2 text-fg md:text-[72px] md:leading-[76px] lg:type-display-l">
            <span className="block">{story.titleLines[0]}</span>
            {story.titleLines[1]} <span className="text-accent">{story.titleHighlight}</span>
          </h2>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <p className="type-body-s text-fg-muted lg:w-[620px] lg:type-body">{story.body}</p>
            <LabelLink href={story.cta.href} icon={icons.arrowRight20Accent} className="w-fit type-label text-accent">
              {story.cta.label}
            </LabelLink>
          </div>
        </div>

        <StoryTimeline />
      </div>

      <CheekyNote
        lines={story.note}
        rotate={6}
        align="left"
        textClassName="type-note"
        className="h-[75px] w-[185px] max-lg:relative lg:top-[148px] lg:left-[817.58px]"
      />
    </Section>
  );
}
