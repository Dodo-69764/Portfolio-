import type { Metadata, Viewport } from "next";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: "Danyal Memon, Machine Learning Engineer",
  description:
    "Danyal Memon builds LLM, RAG, agent, speech and computer vision systems and ships them behind FastAPI. Case studies with interactive walkthroughs.",
  openGraph: {
    title: "Danyal Memon, Machine Learning Engineer",
    description: "LLM, RAG, agents, speech and computer vision, shipped behind FastAPI.",
    type: "website"
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = { themeColor: "#fafafc" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
