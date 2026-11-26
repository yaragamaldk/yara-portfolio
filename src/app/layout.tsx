import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { CardGooFilter } from "@/components/ui/CardBridge";
import { SiteCursor } from "@/components/layout/SiteCursor";
import { WorldTransition } from "@/components/layout/WorldTransition";
import { Motion } from "@/components/layout/Motion";
import { motionBootScript } from "@/content/motion";
import { CaseStudyAssist } from "@/components/case-study/CaseStudyAssist";
import { worldTransitionBootScript } from "@/content/worlds";
import { site } from "@/content/site";

// Self-hosted fonts (no request to Google at runtime). Only the weights the design uses.
import "@fontsource/anton/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/caveat/700.css";
import "@fontsource/cairo/600.css";
import "@fontsource/cairo/700.css";
// Case-study brand faces (Subrate): wide headings + Arabic samples.
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/almarai/800.css";
import "@fontsource/montserrat/700.css";
// Government platform: Zain (Arabic + Latin).
import "@fontsource/zain/400.css";
import "@fontsource/zain/700.css";
import "@fontsource/zain/800.css";
// PROJECX: Space Grotesk stands in for Nebulica.
import "@fontsource/space-grotesk/300.css";
import "@fontsource/space-grotesk/600.css";
// Layered: Lilita One (in capitals) stands in for Brodaers Round. Polo Avenue: Montserrat Light/Regular/ExtraLight.
import "@fontsource/lilita-one/400.css";
import "@fontsource/montserrat/200.css";
import "@fontsource/montserrat/300.css";
import "@fontsource/montserrat/400.css";
// DiNova: Urbanist stands in for Isidora Sans (+ Alt).
import "@fontsource/urbanist/500.css";
import "@fontsource/urbanist/600.css";
import "@fontsource/urbanist/700.css";
// Flow case studies: Jost (Futura), Outfit (Ninetea, Ezra), Space Grotesk 700 (Nebulica), Bebas Neue, Black Han Sans.
import "@fontsource/jost/300.css";
import "@fontsource/jost/500.css";
import "@fontsource/outfit/500.css";
import "@fontsource/outfit/700.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/bebas-neue/400.css";
import "@fontsource/black-han-sans/400.css";
// Esproses: Cormorant Garamond (headings) + Lato. Kidzonet: Plus Jakarta Sans. Qaws: Montserrat Black.
// Jet's FatFrank → Lilita One (already loaded); Qaws' DG Tebian → Cairo Bold (already loaded).
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/cormorant-garamond/700-italic.css";
import "@fontsource/lato/400.css";
import "@fontsource/lato/700.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/montserrat/900.css";
import "./globals.css";

// JetBrains Mono comes from the official 2.304 release (src/fonts) rather than npm:
// the npm subsets drop the arrows (→ ↔ ▶) used in the timeline and inspector.
const jetbrainsMono = localFont({
  src: "../fonts/JetBrainsMono-Medium.woff2",
  weight: "500",
  style: "normal",
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  openGraph: { title: site.title, description: site.description, type: "website" },
};

const scrollTopScript = `try{if("scrollRestoration" in history)history.scrollRestoration="manual";var t=function(){if(!location.hash)window.scrollTo(0,0)};t();addEventListener("DOMContentLoaded",t);addEventListener("pageshow",function(e){if(e.persisted)t()})}catch(e){}`;

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={jetbrainsMono.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: worldTransitionBootScript }} />
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
        {/* Always open a page at the top (unless the link points at a #section):
            stops the browser restoring an old scroll position. */}
        <script dangerouslySetInnerHTML={{ __html: scrollTopScript }} />
      </head>
      <body id="top">
        {children}
        <CardGooFilter />
        <SiteCursor />
        <WorldTransition />
        <Motion />
        <CaseStudyAssist />
      </body>
    </html>
  );
}
