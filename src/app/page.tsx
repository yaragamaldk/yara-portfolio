import { ContactCta } from "@/components/layout/ContactCta";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { AudienceRouter } from "@/components/home/AudienceRouter";
import { Faq } from "@/components/home/Faq";
import { Hero } from "@/components/home/hero/Hero";
import { Process } from "@/components/home/Process";
import { Sectors } from "@/components/home/Sectors";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Services } from "@/components/home/Services";
import { Story } from "@/components/home/Story";
import { RevealObserver } from "@/components/ui/RevealObserver";

/** Homepage — section order follows Figma "01 — Home". */
export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <AudienceRouter />
        <Story />
        <SelectedWork />
        <Sectors />
        <Services />
        <Process />
        <Faq />
      </main>
      <ContactCta tight />
      <Footer />
      <RevealObserver />
    </>
  );
}
