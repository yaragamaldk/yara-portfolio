import type { Metadata } from "next";
import { AboutHeader } from "@/components/about/AboutHeader";
import { AcrossMarkets } from "@/components/about/AcrossMarkets";
import { Experience } from "@/components/about/Experience";
import { MyStory } from "@/components/about/MyStory";
import { OffScreen } from "@/components/about/OffScreen";
import { Skills } from "@/components/about/Skills";
import { ContactCta } from "@/components/layout/ContactCta";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { aboutPage } from "@/content/about";

export const metadata: Metadata = {
  title: aboutPage.meta.title,
  description: aboutPage.meta.description,
};

/** /about — Figma "04 — About" (desktop 2006:13467, mobile 2006:13635). */
export default function AboutPage() {
  return (
    <>
      <Nav />
      <main>
        <AboutHeader />
        <MyStory />
        <Experience />
        <Skills />
        <AcrossMarkets />
        <OffScreen />
      </main>
      <ContactCta />
      <Footer />
      <RevealObserver />
    </>
  );
}
