import type { Metadata } from "next";
import { NextCaseStudy } from "@/components/case-study/CaseStudyExit";
import { PoloCaseStudy, PoExitBar } from "@/components/case-study/polo-avenue/PoloCaseStudy";
import { ContactCta } from "@/components/layout/ContactCta";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { polo } from "@/content/case-studies/polo-avenue";

export const metadata: Metadata = {
  title: polo.meta.title,
  description: polo.meta.description,
};

/**
 * /work/polo-avenue — the page lives in Polo Avenue's world until the exit bar;
 * next case study, contact and footer are back in Yara's studio.
 */
export default function Page() {
  return (
    <>
      <div data-world="polo-avenue">
        <Nav world="polo-avenue" />
        <main>
          <PoloCaseStudy />
        </main>
        <PoExitBar />
      </div>
      <NextCaseStudy label={polo.next.label} slug={polo.next.slug} back={polo.next.back} />
      <ContactCta />
      <Footer />
    </>
  );
}
