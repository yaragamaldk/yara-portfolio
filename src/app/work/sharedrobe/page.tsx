import type { Metadata } from "next";
import { NextCaseStudy } from "@/components/case-study/CaseStudyExit";
import { SdExitBar } from "@/components/case-study/sharedrobe/SdExitBar";
import { SharedrobeCaseStudy } from "@/components/case-study/sharedrobe/SharedrobeCaseStudy";
import { ContactCta } from "@/components/layout/ContactCta";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { sharedrobe } from "@/content/case-studies/sharedrobe";

export const metadata: Metadata = {
  title: sharedrobe.meta.title,
  description: sharedrobe.meta.description,
};

/**
 * /work/sharedrobe — the page lives in Sharedrobe's world (mint, pine, lime)
 * until the exit bar; next case study, contact and footer are back in Yara's
 * studio. Arriving here plays the lime curtain (WorldTransition).
 */
export default function SharedrobePage() {
  return (
    <>
      <div data-world="sharedrobe">
        <Nav world="sharedrobe" />
        <main>
          <SharedrobeCaseStudy />
        </main>
        <SdExitBar title={sharedrobe.exit.title} button={sharedrobe.exit.button} />
      </div>
      <NextCaseStudy label={sharedrobe.next.label} slug={sharedrobe.next.slug} back={sharedrobe.next.back} />
      <ContactCta />
      <Footer />
    </>
  );
}
