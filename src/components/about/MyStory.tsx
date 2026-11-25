import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { Tag } from "@/components/ui/Tag";
import { aboutPage } from "@/content/about";
import { cn } from "@/lib/cn";

/** Figma "My story" — four chapters on a yellow rail (desktop 2006:13523). */
export function MyStory() {
  const { story } = aboutPage;
  return (
    <Section id="story" labelledBy="story-title">
      <SectionHead id="story-title" eyebrow={story.eyebrow} title={story.title} size="m">
        <p className="type-note text-accent lg:type-note-2xl">{story.note}</p>
      </SectionHead>

      <ol>
        {story.chapters.map((ch) => (
          <li key={ch.id} className="flex gap-4 lg:gap-8">
            {/* Rail: dot + line running to the next chapter. CH.04 (in progress) is a dashed ring. */}
            <div aria-hidden className="flex w-4 shrink-0 flex-col items-center">
              <span
                className={cn(
                  "size-4 shrink-0 rounded-full",
                  "current" in ch ? "border-2 border-dashed border-accent" : "bg-accent",
                )}
              />
              <span className="w-0.5 grow bg-accent" />
            </div>

            <div className="flex grow flex-col gap-3 pb-10 lg:flex-row lg:gap-10 lg:pb-14">
              <div className="flex flex-col gap-2 lg:w-80 lg:shrink-0">
                <p className="type-mono text-accent">{ch.meta}</p>
                <h3 className="type-h3 text-fg lg:type-h2">{ch.title}</h3>
              </div>
              <div className="flex flex-col gap-4 lg:grow">
                <p className="type-body text-fg-muted">{ch.body}</p>
                {"punchline" in ch && <p className="hidden type-note text-accent lg:block">{ch.punchline}</p>}
                <ul className="flex flex-wrap gap-2">
                  {ch.tags.map((tag) => (
                    <li key={tag}>
                      <Tag>{tag}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
