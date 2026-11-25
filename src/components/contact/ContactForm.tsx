"use client";

import { useEffect, useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { contactPage, type ContactField, type ContactMode } from "@/content/contact";
import { site } from "@/content/site";
import { icons } from "@/lib/assets";
import { cn } from "@/lib/cn";

/*
 * Figma "Contact form" (2006:14667 › Contact form, 2018:11700 › Contact form).
 *
 * There's no backend yet, so sending opens the visitor's email app with every
 * answer filled in (to site.email). TODO(confirm): swap `send()` for a form
 * service (Formspree, Resend…) once one is chosen — the fields stay the same.
 */

const fieldBox =
  "w-full rounded-lg bg-surface-1 px-4 type-ui-s text-fg outline-none placeholder:text-fg-muted " +
  "ring-1 ring-transparent transition-[box-shadow] duration-300 focus-visible:ring-accent " +
  "[&:user-invalid]:ring-rec";

function Label({ htmlFor, children, required }: { htmlFor: string; children: string; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="type-mono-s text-fg-muted">
      {children}
      {required && <span aria-hidden> *</span>}
    </label>
  );
}

export function ContactForm({ mode, onModeChange }: { mode: ContactMode; onModeChange: (m: ContactMode) => void }) {
  const { form } = contactPage.modes[mode];
  const fieldRows = form.fieldRows as readonly (readonly ContactField[])[];
  const id = useId();
  // Figma shows the first chip selected in both modes.
  const [chips, setChips] = useState<string[]>([form.chips.options[0]]);
  const [selects, setSelects] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  // New mode, new questions.
  useEffect(() => {
    setChips([contactPage.modes[mode].form.chips.options[0]]);
    setSelects({});
    setSent(false);
  }, [mode]);

  const toggleChip = (option: string) =>
    setChips((current) =>
      form.chips.multiple
        ? current.includes(option)
          ? current.filter((c) => c !== option)
          : [...current, option]
        : [option],
    );

  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const line = (label: string, value: FormDataEntryValue | string | null | undefined) =>
      value ? `${label.charAt(0)}${label.slice(1).toLowerCase()}: ${value}` : null;

    const lines = [
      ...fieldRows.flat().map((f) => line(f.label, data.get(f.name))),
      line(form.chips.label.replace("?", ""), chips.join(", ")),
      ...form.selects.map((s) => line(s.label, selects[s.name])),
      "",
      String(data.get(form.message.name) ?? ""),
    ].filter((l) => l !== null);

    const subject = `${form.subject} — ${data.get("name") ?? ""}${data.get("company") ? ` (${data.get("company")})` : ""}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  };

  return (
    <div className="flex flex-col gap-5 rounded-3xl bg-surface-2 p-5 lg:grow lg:gap-8 lg:p-7">
      {/* Figma "Audience toggle" */}
      <div
        role="tablist"
        aria-label="What brings you here?"
        className="flex rounded-pill border border-line bg-surface-1 p-1"
      >
        {(["project", "hiring"] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => onModeChange(m)}
            className={cn(
              "h-11 flex-1 rounded-pill px-3 type-label-s transition-colors duration-500 ease-out-soft",
              mode === m ? "bg-accent text-on-accent" : "text-fg-muted hover:text-fg",
            )}
          >
            {contactPage.toggle[m]}
          </button>
        ))}
      </div>

      <form key={mode} onSubmit={send} className="flex animate-fade-swap flex-col gap-5">
        {fieldRows.map((row, i) => (
          <div key={i} className={cn("grid gap-4", row.length === 2 && "lg:grid-cols-2")}>
            {row.map((f) => (
              <div key={f.name} className="flex flex-col gap-2">
                <Label htmlFor={`${id}-${f.name}`} required={f.required}>
                  {f.label}
                </Label>
                <input
                  id={`${id}-${f.name}`}
                  name={f.name}
                  type={f.type ?? "text"}
                  required={f.required}
                  placeholder={f.placeholder}
                  autoComplete={
                    f.name === "name"
                      ? "name"
                      : f.name === "email"
                        ? "email"
                        : f.name === "company"
                          ? "organization"
                          : "off"
                  }
                  className={cn(fieldBox, "h-[52px]")}
                />
              </div>
            ))}
          </div>
        ))}

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 type-mono-s text-fg-muted">{form.chips.label}</legend>
          <div className="flex flex-wrap gap-2">
            {form.chips.options.map((option) => {
              const on = chips.includes(option);
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleChip(option)}
                  className={cn(
                    // Figma Tag Size=L: 8 × 16 padding, UI Strong/XS.
                    "rounded-pill border px-4 py-2 type-ui-strong-xs transition-colors duration-300",
                    on
                      ? "border-transparent bg-accent text-on-accent"
                      : "border-line bg-surface-2 text-fg hover:border-fg-subtle hover:bg-surface-3",
                  )}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="grid gap-4 lg:grid-cols-2">
          {form.selects.map((s) => (
            <div key={s.name} className="flex flex-col gap-2">
              <Label htmlFor={`${id}-${s.name}`}>{s.label}</Label>
              <div className="relative">
                <select
                  id={`${id}-${s.name}`}
                  name={s.name}
                  value={selects[s.name] ?? ""}
                  onChange={(e) => setSelects((v) => ({ ...v, [s.name]: e.target.value }))}
                  className={cn(
                    fieldBox,
                    "h-[52px] cursor-pointer appearance-none pr-8",
                    !selects[s.name] && "text-fg-muted",
                  )}
                >
                  <option value="" disabled>
                    {s.placeholder}
                  </option>
                  {s.options.map((o) => (
                    <option key={o} value={o} className="text-fg">
                      {o}
                    </option>
                  ))}
                </select>
                <Icon
                  src={icons.angleSmallDown20Muted}
                  className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor={`${id}-${form.message.name}`} required>
            {form.message.label}
          </Label>
          <textarea
            id={`${id}-${form.message.name}`}
            name={form.message.name}
            required
            placeholder={form.message.placeholder}
            className={cn(fieldBox, "h-[140px] resize-none py-4")}
          />
        </div>

        <Button type="submit" icon={form.submit.icon} block>
          {form.submit.label}
        </Button>

        <p className="type-ui-xs text-fg-muted" aria-live="polite">
          {sent ? (
            <>
              {contactPage.sent}{" "}
              <a href={`mailto:${site.email}`} className="text-accent underline underline-offset-2">
                {contactPage.sentFallback}
              </a>
              .
            </>
          ) : (
            contactPage.privacy
          )}
        </p>
      </form>
    </div>
  );
}
