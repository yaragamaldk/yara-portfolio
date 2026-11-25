"use client";

import { useCallback, useState } from "react";
import { contactPage, type ContactMode } from "@/content/contact";
import { ContactForm } from "./ContactForm";
import { ContactHeader } from "./ContactHeader";
import { ContactMethods } from "./ContactMethods";
import { RecruiterStrip } from "./RecruiterStrip";

/**
 * Figma "06 — Contact" + "06b — Contact ?for=hiring". One page, two modes: the
 * form's audience toggle swaps the header, the booking card, the form fields and
 * the yellow strip, and keeps the URL in sync so /contact?for=hiring can be shared.
 */
export function ContactView({ initialMode }: { initialMode: ContactMode }) {
  const [mode, setMode] = useState<ContactMode>(initialMode);

  const changeMode = useCallback((next: ContactMode) => {
    setMode(next);
    const url = new URL(window.location.href);
    if (next === "hiring") url.searchParams.set("for", "hiring");
    else url.searchParams.delete("for");
    window.history.replaceState(null, "", url);
  }, []);

  const copy = contactPage.modes[mode];

  return (
    <>
      <ContactHeader copy={copy} mode={mode} />
      <div className="container-page flex flex-col gap-6 pb-20 lg:gap-16 lg:pb-[120px]">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
          <ContactMethods booking={copy.booking} />
          <ContactForm mode={mode} onModeChange={changeMode} />
        </div>
        <RecruiterStrip copy={copy.strip} />
      </div>
    </>
  );
}
