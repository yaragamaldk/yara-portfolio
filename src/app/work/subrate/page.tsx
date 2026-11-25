import type { Metadata } from "next";
import { ExitBar, NextCaseStudy } from "@/components/case-study/CaseStudyExit";
import { SubrateCaseStudy } from "@/components/case-study/subrate/SubrateCaseStudy";
import { ContactCta } from "@/components/layout/ContactCta";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { subrate } from "@/content/case-studies/subrate";

export const metadata: Metadata = {
  title: subrate.meta.title,
  description: subrate.meta.description,
};

/**
 * /work/subrate — the page lives in Subrate's world (black, lime, wide type)
 * until the exit bar; the next case study, contact and footer are back in
 * Yara's studio. Arriving here plays the lime curtain (WorldTransition).
 */
export default function SubratePage() {
  return (
    <>
      <div data-world="subrate">
        <Nav world="subrate" />
        <main>
          <SubrateCaseStudy />
        </main>
        <ExitBar title={subrate.exit.title} button={subrate.exit.button} />
      </div>
      <NextCaseStudy label={subrate.next.label} slug={subrate.next.slug} back={subrate.next.back} />
      <ContactCta />
      <Footer />
    </>
  );
}
