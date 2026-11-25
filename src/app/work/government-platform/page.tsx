import type { Metadata } from "next";
import { NextCaseStudy } from "@/components/case-study/CaseStudyExit";
import { GovCaseStudy } from "@/components/case-study/gov/GovCaseStudy";
import { GovExitBar } from "@/components/case-study/gov/GovExitBar";
import { ContactCta } from "@/components/layout/ContactCta";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { gov } from "@/content/case-studies/government-platform";

export const metadata: Metadata = {
  title: gov.meta.title,
  description: gov.meta.description,
};

/**
 * /work/government-platform — the page lives in the platform's world (paper,
 * olive, Zain) until the exit bar; the next case study, contact and footer are
 * back in Yara's studio. Arriving here plays the olive curtain (WorldTransition).
 */
export default function GovernmentPlatformPage() {
  return (
    <>
      <div data-world="gov">
        <Nav world="gov" />
        <main>
          <GovCaseStudy />
        </main>
        <GovExitBar title={gov.exit.title} button={gov.exit.button} />
      </div>
      <NextCaseStudy label={gov.next.label} slug={gov.next.slug} back={gov.next.back} />
      <ContactCta />
      <Footer />
    </>
  );
}
