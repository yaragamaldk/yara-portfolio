import type { Metadata } from "next";
import { ContactView } from "@/components/contact/ContactView";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { contactPage, type ContactMode } from "@/content/contact";

export const metadata: Metadata = {
  title: contactPage.meta.title,
  description: contactPage.meta.description,
};

/**
 * /contact — Figma "06 — Contact" (desktop 2006:14647, mobile 2006:14785).
 * /contact?for=hiring opens the recruiter version, "06b" (desktop 2018:11666, mobile 2018:11911).
 * No yellow Contact CTA here — this page is the contact.
 */
export default async function ContactPage({ searchParams }: { searchParams: Promise<{ for?: string }> }) {
  const { for: audience } = await searchParams;
  const initialMode: ContactMode = audience === "hiring" ? "hiring" : "project";
  return (
    <>
      <Nav />
      <main>
        <ContactView initialMode={initialMode} />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
