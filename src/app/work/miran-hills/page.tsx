import type { Metadata } from "next";
import { NextCaseStudy } from "@/components/case-study/CaseStudyExit";
import { MiranCaseStudy, MhExitBar } from "@/components/case-study/miran-hills/MiranCaseStudy";
import { ContactCta } from "@/components/layout/ContactCta";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { miran } from "@/content/case-studies/miran-hills";

export const metadata: Metadata = {
  title: miran.meta.title,
  description: miran.meta.description,
};

/**
 * /work/miran-hills — the page lives in Ras El Hekma's world (cream, navy, coastal blue)
 * until the exit bar; next case study, contact and footer are back in Yara's studio.
 */
export default function Page() {
  return (
    <>
      <div data-world="miran-hills">
        <Nav world="miran-hills" />
        <main>
          <MiranCaseStudy />
        </main>
        <MhExitBar />
      </div>
      <NextCaseStudy label={miran.next.label} slug={miran.next.slug} back={miran.next.back} />
      <ContactCta />
      <Footer />
    </>
  );
}
