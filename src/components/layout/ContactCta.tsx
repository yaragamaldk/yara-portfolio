import { Button } from "@/components/ui/Button";
import { CheekyNote } from "@/components/ui/CheekyNote";
import { contactCta } from "@/content/home";

/** Figma component "Contact CTA" (2063:21221) — the yellow closing section used on every page. */
/** `tight`: the homepage uses 56px top/bottom padding on phones (64px elsewhere). */
export function ContactCta({ tight = false }: { tight?: boolean }) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className={`scroll-mt-24 bg-accent text-on-accent lg:py-[120px] ${tight ? "py-14" : "py-16"}`}
    >
      <div className="container-page">
        <div className="relative flex flex-col items-center gap-6 text-center lg:gap-8">
          <p className="type-mono-s lg:type-mono">{contactCta.eyebrow}</p>

          <h2
            id="contact-title"
            className="type-display-s whitespace-nowrap md:text-[96px] md:leading-[92px] lg:type-display-xl"
          >
            {contactCta.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>

          <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row">
            {contactCta.actions.map((action) => (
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

          {/* Phones: "Remote worldwide" drops to its own second line (Figma). */}
          <p className="type-ui-xs whitespace-pre lg:type-ui-s">
            {contactCta.meta.slice(0, -1).join("  ·  ")}
            <br className="md:hidden" />
            <span className="max-md:hidden">{"  "}</span>
            {`·  ${contactCta.meta.at(-1)}`}
          </p>

          <CheekyNote
            lines={contactCta.note}
            rotate={-4}
            className="right-0 -bottom-[46px] h-[49px] w-[129px] lg:top-[-80px] lg:right-[-0.28px] lg:bottom-auto lg:h-[67px] lg:w-[168px]"
            textClassName="type-note-s text-on-accent lg:type-note"
          />
        </div>
      </div>
    </section>
  );
}
