import type { Metadata } from "next";
import { NextCaseStudy } from "@/components/case-study/CaseStudyExit";
import { DinovaCaseStudy, DnExitBar } from "@/components/case-study/dinova/DinovaCaseStudy";
import { ContactCta } from "@/components/layout/ContactCta";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { dinova } from "@/content/case-studies/dinova";

export const metadata: Metadata = {
  title: dinova.meta.title,
  description: dinova.meta.description,
};

/**
 * /work/dinova — the page lives in DiNova's world until the exit bar;
 * next case study, contact and footer are back in Yara's studio.
 */
export default function Page() {
  return (
    <>
      <div data-world="dinova">
        <Nav world="dinova" />
        <main>
          <DinovaCaseStudy />
        </main>
        <DnExitBar />
      </div>
      <NextCaseStudy label={dinova.next.label} slug={dinova.next.slug} back={dinova.next.back} />
      <ContactCta />
      <Footer />
    </>
  );
}
