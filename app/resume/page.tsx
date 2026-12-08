import type { Metadata } from "next";
import { Aura, GlassTitle } from "../components/Backdrop";
import { resumeHref } from "../content";

export const metadata: Metadata = { title: "Resume | Danyal Memon", description: "View or download Danyal Memon's resume." };

export default function ResumePage() {
  return (
    <>
      <section className="page-hero">
        <Aura />
        <div className="w split">
          <GlassTitle as="h1" text="Resume" />
          <div>
            <p className="lede" style={{ margin: 0 }}>One page, updated December 2026.</p>
            <div className="btn-row" style={{ marginTop: 20 }}><a className="btn" href={resumeHref} download>Download PDF</a></div>
          </div>
        </div>
      </section>
      <section className="sec tight" style={{ paddingTop: 0 }}>
        <Aura />
        <div className="w">
          <div className="resume-frame glass solid"><iframe src={`${resumeHref}#view=FitH`} title="Danyal Memon resume" /></div>
          <p className="muted" style={{ fontSize: 14, marginTop: 14 }}>Preview not showing? <a href={resumeHref} style={{ color: "var(--signal)" }}>Open the PDF directly</a>.</p>
        </div>
      </section>
    </>
  );
}
