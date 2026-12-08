import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Aura, GlassTitle, Traces } from "../components/Backdrop";
import { education, experience, skills } from "../content";

export const metadata: Metadata = {
  title: "About | Danyal Memon",
  description: "Background, experience, education and the way machine learning engineer Danyal Memon works."
};

const principles = [
  { title: "Start from the user, not the model", text: "I pick the model after I understand who will use the output and what a wrong answer costs them." },
  { title: "Make it cheap to run", text: "Quantised local models, async jobs and caching mean a system can stay on without a big cloud bill." },
  { title: "Leave it explainable", text: "Clear APIs, logs with request IDs and written-up decisions, so the next engineer can pick it up." }
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <Aura />
        <Traces variant="hero" />
        <div className="w about-grid">
          <div>
            <GlassTitle as="h1" text="From signal processing to shipping models." />
            <p className="lede">I studied telecommunications at Iqra University in Karachi. A solar panel placement project won an inter-university AI challenge there, and it pulled me into machine learning for good.</p>
            <p className="body">Since then I have built RAG systems, document pipelines, a multi-agent procurement workflow, an Urdu voice agent and computer vision for rooftops and ID cards. The part I enjoy most comes after the notebook: making a model fast, affordable and reliable enough that other people can depend on it.</p>
            <div className="btn-row">
              <Link className="btn" href="/projects">See the work</Link>
              <Link className="btn ghost" href="/contact">Contact me</Link>
            </div>
          </div>
          <div className="portrait glass solid">
            <div className="img"><Image src="/images/danyal-portrait.webp" alt="Portrait of Danyal Memon" fill sizes="(max-width: 860px) 380px, 40vw" priority /></div>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <Aura />
        <div className="w">
          <GlassTitle text="How I work" className="h2" />
          <p className="sub">Three habits that show up in every project.</p>
          <div className="principles">
            {principles.map((p, i) => (
              <div key={p.title} className={`glass ${["tint-blue", "tint-amber", "tint-cyan"][i]}`}><h3>{p.title}</h3><p>{p.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec deep on-dark">
        <Aura />
        <Traces variant="wave" />
        <div className="w">
          <GlassTitle text="Experience" className="h2" />
          <p className="sub">Roles and what I did in them.</p>
          <div className="tl">
            {experience.slice().reverse().map((job) => (
              <div key={job.company} className="job glass dark">
                <div className="d">{job.dates}</div>
                <h3>{job.role}</h3>
                <div className="where">{job.company}, {job.place}</div>
                <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <Aura />
        <div className="w">
          <GlassTitle text="Education" className="h2" />
          <div className="edu glass solid" style={{ marginTop: 32 }}>
            <div className="muted">{education.dates}</div>
            <div>
              <h3 style={{ fontSize: 22, fontWeight: 600 }}>{education.school}</h3>
              <p className="muted" style={{ marginTop: 4 }}>{education.degree}</p>
              <p style={{ marginTop: 12 }}>Thesis: {education.thesis}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <Aura />
        <div className="w">
          <GlassTitle text="Skills" className="h2" />
          <p className="sub">What I reach for, grouped by job.</p>
          <div className="stack three">
            {skills.map((group, i) => (
              <div key={group.group} className={`layer glass ${["tint-blue", "tint-cyan", "tint-amber", ""][i % 4]}`}>
                <h4>{group.group}</h4>
                <div className="chips">{group.items.map((item) => <span key={item} className="chip">{item}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
