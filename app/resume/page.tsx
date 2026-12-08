import type { Metadata } from "next";
import { resumeHref } from "../content";

export const metadata: Metadata = { title: "Resume | Danyal Memon", description: "View or download Danyal Memon's resume." };

export default function ResumePage() {
  return (
    <>
      <section className="case-hero">
        <div className="wrap next-case">
          <div>
            <h1 className="title-1">Resume</h1>
            <p className="lede">One page, updated December 2026.</p>
          </div>
          <a className="pill" href={resumeHref} download>Download PDF</a>
        </div>
      </section>
      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="resume-frame">
            <iframe src={`${resumeHref}#view=FitH`} title="Danyal Memon resume" />
          </div>
          <p className="small muted" style={{ marginTop: 14 }}>
            Preview not showing? <a href={resumeHref}>Open the PDF directly</a>.
          </p>
        </div>
      </section>
    </>
  );
}
