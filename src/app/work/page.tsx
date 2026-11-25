import type { Metadata } from "next";
import { ContactCta } from "@/components/layout/ContactCta";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { WorkHeader } from "@/components/work/WorkHeader";
import { WorkSuite } from "@/components/work/WorkSuite";
import { workPage } from "@/content/work";

export const metadata: Metadata = {
  title: workPage.meta.title,
  description: workPage.meta.description,
};

/** /work — header from Figma "02 — Work"; projects as "The Edit Suite" timeline. */
export default function WorkPage() {
  return (
    <>
      <Nav />
      <main>
        <WorkHeader />
        <WorkSuite />
      </main>
      <ContactCta />
      <Footer />
      <RevealObserver />
    </>
  );
}
