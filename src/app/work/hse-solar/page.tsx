import type { Metadata } from "next";
import { NextCaseStudy } from "@/components/case-study/CaseStudyExit";
import { FlowCaseStudy, FlowExitBar } from "@/components/case-study/flow/FlowCaseStudy";
import { ContactCta } from "@/components/layout/ContactCta";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { flowCases } from "@/content/case-studies/flow";

const fc = flowCases["hse-solar"];

export const metadata: Metadata = { title: fc.meta.title, description: fc.meta.description };

/** /work/hse-solar — drawn from its Figma frame; back in Yara's studio after the exit bar. */
export default function Page() {
  return (
    <>
      <div data-world="hse-solar" style={{ background: fc.data.bg }}>
        <Nav world="hse-solar" />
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
