import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { projects } from "../../data";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: `${project.title} | Danyal Memon`, description: project.summary } : {};
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main>
      <SiteHeader />
      <article className="project-detail page-shell">
        <Link className="text-link" href="/projects">← Project index</Link>
        <p className="eyebrow">{project.date}</p>
        <h1>{project.title}</h1>
        <p className="project-summary">{project.summary}</p>
        <div className="tag-row">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        {project.metric ? <div className="project-metric">{project.metric}</div> : null}
        <section className="content-panel project-work" aria-labelledby="project-work-title">
          <p className="eyebrow">What I built</p>
          <h2 id="project-work-title">System highlights</h2>
          <ul>{project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
        </section>
      </article>
      <SiteFooter />
    </main>
  );
}
