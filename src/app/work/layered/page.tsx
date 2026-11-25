import type { Metadata } from "next";
import { NextCaseStudy } from "@/components/case-study/CaseStudyExit";
import { LayeredCaseStudy, LyExitBar } from "@/components/case-study/layered/LayeredCaseStudy";
import { ContactCta } from "@/components/layout/ContactCta";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { layered } from "@/content/case-studies/layered";

export const metadata: Metadata = {
  title: layered.meta.title,
  description: layered.meta.description,
};

/**
 * /work/layered — the page lives in Layered's world until the exit bar;
 * next case study, contact and footer are back in Yara's studio.
 */
export default function Page() {
  return (
    <>
      <div data-world="layered">
        <Nav world="layered" />
        <main>
          <LayeredCaseStudy />
        </main>
        <LyExitBar />
      </div>
      <NextCaseStudy label={layered.next.label} slug={layered.next.slug} back={layered.next.back} />
      <ContactCta />
      <Footer />
    </>
  );
}
