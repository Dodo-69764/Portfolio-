import type { Metadata } from "next";
import Link from "next/link";
import { earlierWork, projects } from "../content";

export const metadata: Metadata = {
  title: "Work | Danyal Memon",
  description: "Case studies of LLM, RAG, agent, voice and computer vision systems built by Danyal Memon."
};

export default function ProjectsPage() {
  return (
    <>
      <section className="case-hero">
        <div className="wrap">
          <h1 className="title-1">Work</h1>
          <p className="lede">
            Six systems I designed and built, each with a step-by-step walkthrough and the trade-offs I made along the way.
          </p>
        </div>
      </section>

      <section className="section mist tight">
        <div className="wrap-wide tiles">
          {projects.map((project, index) => (
            <Link key={project.slug} className={`tile${index === 0 ? " feature" : ""}`} href={`/projects/${project.slug}`}>
              {index === 0 ? <div className="glow" aria-hidden="true" /> : null}
              <div className="tile-body">
                <h3>{project.title}</h3>
                <p>{project.short}</p>
              </div>
              <div className="tile-foot">
                <span className="tile-stack">{project.date}. {project.stack.slice(0, 4).join(", ")}</span>
                <span className="more">Open</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2 className="title-2">Earlier projects</h2>
            <p className="lede">Smaller builds from 2024 and 2025, mostly computer vision.</p>
          </div>
          <div className="earlier">
            {earlierWork.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
