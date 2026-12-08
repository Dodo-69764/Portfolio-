import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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

  return (
    <article>
      <header className="case-hero">
        <div className="wrap-wide">
          <Link className="crumb" href="/projects">All work</Link>
          <h1 className="title-1">{project.title}</h1>
          <p className="lede">{project.short}</p>
          <dl className="facts">
            <div><dt>When</dt><dd>{project.date}</dd></div>
            <div><dt>My role</dt><dd>{project.role}</dd></div>
            <div>
              <dt>Code</dt>
              <dd>{project.repo ? <a href={project.repo}>View on GitHub</a> : project.codeNote ?? "Available on request"}</dd>
            </div>
          </dl>
        </div>
      </header>

      <section className="section night">
        <div className="wrap-wide">
          <div className="section-head">
            <h2 className="title-2">See it work</h2>
            <p className="lede">Press play, or click any step to jump to it.</p>
          </div>
          <Walkthrough scenarios={project.scenarios} title={project.title} />
        </div>
      </section>

      <section className="section">
        <div className="wrap-wide problem">
          <h2 className="title-2">The problem</h2>
          <p>{project.problem}</p>
        </div>
      </section>

      <section className="section mist">
        <div className="wrap-wide">
          <div className="section-head">
            <h2 className="title-2">How it works</h2>
          </div>
          <ol className="flow">
            {project.how.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap-wide">
          <div className="section-head">
            <h2 className="title-2">Decisions worth asking me about</h2>
          </div>
          <div className="decisions">
            {project.decisions.map((item) => (
              <div key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight mist">
        <div className="wrap-wide">
          <h2 className="title-3">Built with</h2>
          <ul className="stack-list" style={{ marginTop: 18 }}>
            {project.stack.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap-wide next-case">
          <div>
            <p className="muted small">Next project</p>
            <p className="title-3">{next.title}</p>
          </div>
          <Link className="pill" href={`/projects/${next.slug}`}>Open next project</Link>
        </div>
      </section>
    </article>
  );
}
