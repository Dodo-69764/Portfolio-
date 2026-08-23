import type { Metadata } from "next";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { resumeHref } from "../data";

export const metadata: Metadata = { title: "Resume | Danyal Memon", description: "View or download Danyal Memon's resume." };

export default function ResumePage() {
  return (
    <main>
      <SiteHeader />
      <section className="resume-page page-shell">
        <div className="split-heading">
          <div><p className="eyebrow">Resume</p><h1>Experience on paper.</h1></div>
          <a className="primary-action" href={resumeHref} download>Download PDF</a>
        </div>
        <div className="resume-viewer">
          <iframe src={`${resumeHref}#view=FitH`} title="Danyal Memon resume PDF" />
          <p>PDF preview unavailable. <a href={resumeHref}>Open the resume directly.</a></p>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
