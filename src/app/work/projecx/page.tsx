import type { Metadata } from "next";
import { NextCaseStudy } from "@/components/case-study/CaseStudyExit";
import { ProjecxCaseStudy } from "@/components/case-study/projecx/ProjecxCaseStudy";
import { PxExitBar } from "@/components/case-study/projecx/PxExitBar";
import { ContactCta } from "@/components/layout/ContactCta";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { projecx } from "@/content/case-studies/projecx";

export const metadata: Metadata = {
  title: projecx.meta.title,
  description: projecx.meta.description,
};

/**
 * /work/projecx — the page lives in PROJECX's world (black, lime, braces) until
 * the exit bar; next case study, contact and footer are back in Yara's studio.
 */
export default function ProjecxPage() {
  return (
    <>
      <div data-world="projecx">
        <Nav world="projecx" />
        <main>
          <ProjecxCaseStudy />
        </main>
        <PxExitBar title={projecx.exit.title} button={projecx.exit.button} />
      </div>
      <NextCaseStudy label={projecx.next.label} slug={projecx.next.slug} back={projecx.next.back} />
      <ContactCta />
      <Footer />
    </>
  );
}
