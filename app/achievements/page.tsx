import type { Metadata } from "next";
import { AchievementGraph } from "../components/AchievementGraph";
import { Aura, GlassTitle } from "../components/Backdrop";
import { certificatesPdfHref } from "../content";

export const metadata: Metadata = {
  title: "Achievements | Danyal Memon",
  description: "An interactive graph of Danyal Memon's awards and certificates, from 2009 to 2024."
};

export default function AchievementsPage() {
  return (
    <>
      <section className="page-hero">
        <Aura />
        <div className="w split">
          <GlassTitle as="h1" text="Fifteen years of building things." />
          <div>
            <p className="lede" style={{ margin: 0 }}>Every certificate is a node. Earlier work feeds what came after, from a school model competition in 2009 to first place in an AI challenge.</p>
            <p className="muted" style={{ fontSize: 14, marginTop: 12 }}>Point at a node to light up its connections. Select one to see the certificate.</p>
          </div>
        </div>
      </section>
      <section className="sec tight" style={{ paddingTop: 12 }}>
        <Aura />
        <div className="w">
          <AchievementGraph />
          <p style={{ marginTop: 24 }}><a className="go" href={certificatesPdfHref}>Download all certificates as one PDF</a></p>
        </div>
      </section>
    </>
  );
}
