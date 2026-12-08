import type { Metadata } from "next";
import { CertificateGrid } from "../components/CertificateGrid";
import { certificatesPdfHref } from "../content";

export const metadata: Metadata = {
  title: "Achievements | Danyal Memon",
  description: "Awards and certificates from Danyal Memon's science fairs, competitions and AI work, from 2009 to 2024."
};

export default function AchievementsPage() {
  return (
    <>
      <section className="case-hero">
        <div className="wrap">
          <h1 className="title-1">Fifteen years of building things.</h1>
          <p className="lede">
            From a model competition at school to a national science fair, and later first place in an inter-university AI
            challenge. Select any certificate to see the original.
          </p>
        </div>
      </section>
      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <CertificateGrid />
          <p style={{ marginTop: 32 }}><a className="more" href={certificatesPdfHref}>Download all certificates as one PDF</a></p>
        </div>
      </section>
    </>
  );
}
