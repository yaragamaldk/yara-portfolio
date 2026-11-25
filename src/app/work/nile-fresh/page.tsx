import type { Metadata } from "next";
import { NextCaseStudy } from "@/components/case-study/CaseStudyExit";
import { FlowCaseStudy, FlowExitBar } from "@/components/case-study/flow/FlowCaseStudy";
import { ContactCta } from "@/components/layout/ContactCta";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { flowCases } from "@/content/case-studies/flow";

const fc = flowCases["nile-fresh"];

export const metadata: Metadata = { title: fc.meta.title, description: fc.meta.description };

/** /work/nile-fresh — drawn from its Figma frame; back in Yara's studio after the exit bar. */
export default function Page() {
  return (
    <>
      <div data-world="nile-fresh" style={{ background: fc.data.bg }}>
        <Nav world="nile-fresh" />
        <main>
          <FlowCaseStudy fc={fc} />
        </main>
        <FlowExitBar fc={fc} />
      </div>
      <NextCaseStudy label={fc.next.label} slug={fc.next.slug} back={fc.next.back} />
      <ContactCta />
      <Footer />
    </>
  );
}
