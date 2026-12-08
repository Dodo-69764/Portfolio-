import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Aura, GlassTitle, Traces } from "../../components/Backdrop";
import { PipelineDiagram } from "../../components/Diagrams";
import { Walkthrough } from "../../components/Walkthrough";
import { projects } from "../../content";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: `${project.title} | Danyal Memon`, description: project.short } : {};
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const tints = ["tint-blue", "tint-amber", "tint-cyan"];

  return (
    <article>
      <header className="page-hero">
        <Aura />
        <Traces variant="hero" />
        <div className="w">
          <Link className="crumb" href="/projects">All work</Link>
          <GlassTitle as="h1" text={project.title} />
          <p className="lede">{project.short}</p>
          <dl className="facts">
            <div className="glass solid"><dt>When</dt><dd>{project.date}</dd></div>
            <div className="glass solid"><dt>My role</dt><dd>{project.role}</dd></div>
            <div className="glass solid"><dt>Core stack</dt><dd>{project.stack.slice(0, 3).join(", ")}</dd></div>
            <div className="glass solid"><dt>Code</dt><dd>{project.repo ? <a href={project.repo}>View on GitHub</a> : project.codeNote ?? "Available on request"}</dd></div>
          </dl>
        </div>
      </header>

      <section className="sec deep on-dark" aria-labelledby="run-title">
        <Aura />
        <Traces variant="wave" />
        <div className="w">
          <GlassTitle id="run-title" text="See it work" className="h2" />
          <p className="sub">Press play, or click any step to jump to it.</p>
          <Walkthrough scenarios={project.scenarios} title={project.title} />
        </div>
      </section>

      <section className="sec">
        <Aura />
        <div className="w problem">
          <GlassTitle text="The problem" className="h2" />
          <div>
            <p>{project.problem}</p>
            <ul className="chips" style={{ marginTop: 24, listStyle: "none" }}>
              {project.outcome.map((o) => <li key={o} className="chip" style={{ fontSize: 14, padding: "8px 14px", borderRadius: 12 }}>{o}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <Aura />
        <div className="w">
          <GlassTitle text="How it works" className="h2" />
          <p className="sub">The pipeline end to end. Orange packets are data moving between stages.</p>
          <div className="pipeline glass solid"><PipelineDiagram stages={project.flow} id={`pl-${project.slug}`} /></div>
          <ol className="steps">
            {project.how.map((item, i) => (
              <li key={item.title} className={`glass ${tints[i % 3]}`}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <Aura />
        <Traces variant="wave" />
        <div className="w">
          <GlassTitle text="Decisions worth asking me about" className="h2" />
          <p className="sub">Open any question to read my answer.</p>
          <div className="decisions">
            {project.decisions.map((item, i) => (
              <details key={item.q} className={`glass ${tints[i % 3]}`} open={i === 0}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sec tight">
        <Aura />
        <div className="w">
          <div className="layer glass solid" style={{ marginBottom: 20 }}>
            <h4>Built with</h4>
            <div className="chips">{project.stack.map((s) => <span key={s} className="chip" style={{ fontSize: 14, padding: "6px 12px" }}>{s}</span>)}</div>
          </div>
          <div className="next-case glass dark on-dark">
            <div>
              <span style={{ color: "#a9bbd1", fontSize: 14 }}>Next project</span>
              <div className="t">{next.title}</div>
            </div>
            <Link className="btn hot" href={`/projects/${next.slug}`}>Open next project</Link>
          </div>
        </div>
      </section>
    </article>
  );
}
