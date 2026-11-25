import { CheekyNote } from "@/components/ui/CheekyNote";
import { contactPage, type ContactMode } from "@/content/contact";
import { cn } from "@/lib/cn";

type Copy = (typeof contactPage.modes)[ContactMode];

/**
 * Figma "Page header" (2006:14661 / 2018:11695). Note boxes are Figma's rotated
 * bounds, measured from the content column; each mode has its own.
 */
const noteBoxes: Record<ContactMode, string> = {
  project:
    "top-[-32px] right-0 h-[52.25px] w-[179.36px] lg:top-[224px] lg:right-0 xl:right-[-38.65px] lg:h-[75.92px] lg:w-[235px]",
  hiring:
    "top-[-32px] right-0 h-[50.09px] w-[148.43px] lg:top-[224px] lg:right-[3.19px] lg:h-[72.26px] lg:w-[193.16px]",
};
/** Figma text-box widths, so the intro breaks where the design does. */
const introWidths: Record<ContactMode, string> = { project: "lg:w-[771px]", hiring: "lg:w-[799px]" };

export function ContactHeader({ copy, mode }: { copy: Copy; mode: ContactMode }) {
  return (
    <header className="container-page pt-12 pb-10 lg:pt-24 lg:pb-16">
      <div data-reveal className="relative flex flex-col gap-4 lg:gap-6">
        <p className="type-mono text-fg-muted">{contactPage.eyebrow}</p>
        {/* key: replay the fade when the mode changes */}
        <h1 key={`t-${mode}`} className="animate-fade-swap type-h1 whitespace-pre-line text-fg lg:type-display-120">
          {copy.title}
        </h1>
        <p
          key={`i-${mode}`}
          className={cn("animate-fade-swap type-body text-fg-muted lg:type-body-l", introWidths[mode])}
        >
          {copy.intro}
        </p>
        <CheekyNote key={`n-${mode}`} lines={copy.note} rotate={-4} rotateLg={5} className={noteBoxes[mode]} />
      </div>
    </header>
  );
}
