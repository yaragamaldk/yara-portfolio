import type { Metadata } from "next";
import { ContactCta } from "@/components/layout/ContactCta";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { Engagement } from "@/components/services/Engagement";
import { ServiceList } from "@/components/services/ServiceList";
import { ServicesHeader } from "@/components/services/ServicesHeader";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { servicesPage } from "@/content/services";

export const metadata: Metadata = {
  title: servicesPage.meta.title,
  description: servicesPage.meta.description,
};

/** /services — Figma "05 — Services" (desktop 2006:14073, mobile 2006:14359). */
export default function ServicesPage() {
  return (
    <>
      <Nav />
      <main>
        <ServicesHeader />
        <ServiceList />
        <Engagement />
      </main>
      <ContactCta />
      <Footer />
      <RevealObserver />
    </>
  );
}
