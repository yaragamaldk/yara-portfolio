import type { Metadata } from "next";
import { NextCaseStudy } from "@/components/case-study/CaseStudyExit";
import { MrHomeCaseStudy, MrExitBar } from "@/components/case-study/mr-home/MrHomeCaseStudy";
import { ContactCta } from "@/components/layout/ContactCta";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { mrHome } from "@/content/case-studies/mr-home";

export const metadata: Metadata = {
  title: mrHome.meta.title,
  description: mrHome.meta.description,
};

/**
 * /work/mr-home — the page lives in Mr. Home's world (white, charcoal, one yellow marker)
 * until the exit bar; next case study, contact and footer are back in Yara's studio.
 */
export default function Page() {
  return (
    <>
      <div data-world="mr-home">
        <Nav world="mr-home" />
        <main>
          <MrHomeCaseStudy />
        </main>
        <MrExitBar />
      </div>
      <NextCaseStudy label={mrHome.next.label} slug={mrHome.next.slug} back={mrHome.next.back} />
      <ContactCta />
      <Footer />
    </>
  );
}
