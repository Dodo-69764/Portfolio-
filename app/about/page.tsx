import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { education, experience, skills } from "../content";

export const metadata: Metadata = {
  title: "About | Danyal Memon",
  description: "Background, experience, education and skills of machine learning engineer Danyal Memon."
};

export default function AboutPage() {
  return (
    <>
      <section className="wrap about-hero">
        <div>
          <h1 className="title-1">From signal processing to shipping models.</h1>
          <p className="lede">
            I studied telecommunications at Iqra University in Karachi, where a solar panel placement project won an
            inter-university AI challenge and pulled me into machine learning for good.
          </p>
          <p className="body">
            Since then I have built RAG systems, document pipelines, a multi-agent procurement workflow, an Urdu voice agent
            and computer vision for rooftops and ID cards. What I enjoy most is the part after the notebook: making a model
            fast, cheap and reliable enough that someone else can depend on it.
          </p>
          <p className="body">
            Before AI I spent three years writing for clients, which is why my APIs come with clear docs and my demos come
            with a story.
          </p>
          <div className="hero-actions" style={{ justifyContent: "flex-start" }}>
            <Link className="pill" href="/projects">See the work</Link>
            <Link className="pill ghost" href="/contact">Contact me</Link>
          </div>
        </div>
        <div className="portrait">
          <Image src="/images/danyal-portrait.webp" alt="Portrait of Danyal Memon" fill sizes="(max-width: 860px) 360px, 40vw" priority />
        </div>
      </section>

      <section className="section mist">
        <div className="wrap">
          <div className="section-head"><h2 className="title-2">Experience</h2></div>
          <ol className="timeline">
            {experience.map((job) => (
              <li key={job.company}>
                <div className="when">{job.dates}</div>
                <div>
                  <h3>{job.role}</h3>
                  <div className="where">{job.company}, {job.place}</div>
                  <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2 className="title-2">Education</h2></div>
          <div className="edu">
            <div className="muted">{education.dates}</div>
            <div>
              <h3 className="title-3">{education.school}</h3>
              <p className="muted" style={{ marginTop: 4 }}>{education.degree}</p>
              <p style={{ marginTop: 12 }}>Thesis: {education.thesis}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section mist">
        <div className="wrap">
          <div className="section-head"><h2 className="title-2">What I work with</h2></div>
          <div className="skills-grid">
            {skills.map((group) => (
              <div key={group.group}>
                <h3>{group.group}</h3>
                <p>{group.items.join(", ")}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
