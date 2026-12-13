import type { Metadata, Viewport } from "next";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-sans/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import { PageAura } from "./components/Backdrop";
import { GlassDefs, GlassPointer } from "./components/Glass";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: "Danyal Memon, Machine Learning Engineer",
  description:
    "Danyal Memon builds AI that holds up after the demo: LLM, RAG, agent, speech and computer vision systems shipped behind FastAPI. Case studies with interactive walkthroughs.",
  openGraph: {
    title: "Danyal Memon, Machine Learning Engineer",
    description: "AI that holds up after the demo. Case studies with interactive walkthroughs.",
    type: "website"
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = { themeColor: "#0b1626" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <PageAura />
        <GlassDefs />
        <GlassPointer />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
