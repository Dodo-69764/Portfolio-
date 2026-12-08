import type { Metadata } from "next";
import { Aura, GlassTitle, Traces } from "../components/Backdrop";
import { WorkGrid } from "../components/WorkGrid";
import { earlierWork, projects } from "../content";

export const metadata: Metadata = {
  title: "Work | Danyal Memon",
  description: "Case studies of LLM, RAG, agent, speech and computer vision systems, each with an interactive walkthrough."
};

export default function ProjectsPage() {
  return (
    <>
      <section className="page-hero">
        <Aura />
        <Traces variant="wave" />
        <div className="w split">
          <GlassTitle as="h1" text="Systems I've built and shipped." />
          <p className="lede">Six case studies. Each one has a step-by-step walkthrough you can play, the pipeline drawn out, and the trade-offs I made along the way.</p>
        </div>
      </section>
      <section className="sec tight" style={{ paddingTop: 0 }}>
        <Aura />
        <div className="w"><WorkGrid projects={projects} /></div>
      </section>
      <section className="sec alt">
        <div className="w">
          <GlassTitle text="Earlier projects" className="h2" />
          <p className="sub">Smaller builds from 2024 and 2025, mostly computer vision.</p>
          <div className="earlier">
            {earlierWork.map((item) => (
              <div key={item.title} className="glass solid"><h3>{item.title}</h3><p>{item.text}</p></div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
