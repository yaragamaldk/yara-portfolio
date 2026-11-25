import { Button } from "@/components/ui/Button";
import { contactPage } from "@/content/contact";

/** Figma "Recruiter strip" — the yellow band under the form. */
export function RecruiterStrip({ copy }: { copy: { title: string; body: string } }) {
  return (
    <section
      aria-labelledby="recruiter-title"
      data-reveal
      className="flex flex-col gap-3 rounded-2xl bg-accent p-6 text-on-accent lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:p-10"
    >
      <div className="flex flex-col gap-2">
        <h2 id="recruiter-title" className="type-h4 lg:type-h2">
          {copy.title}
        </h2>
        <p className="type-body">{copy.body}</p>
      </div>
      <div className="flex flex-col gap-3 md:flex-row">
        {contactPage.stripActions.map((action) => (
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
    </section>
  );
}
