import type { Metadata } from "next";
import { ProjectCard } from "../components/ProjectCard";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { projects } from "../data";

export const metadata: Metadata = {
  title: "Projects | Danyal Memon",
  description: "Machine learning, computer vision, RAG, and generative AI projects by Danyal Memon."
};

export default function ProjectsPage() {
  return (
    <main>
      <SiteHeader />
      <section className="inner-hero page-shell compact-hero">
        <p className="eyebrow">Project index</p>
        <h1>AI systems designed around measurable use.</h1>
        <p className="inner-lede">From compliance automation and multimodal search to biometrics and solar optimization.</p>
      </section>
      <section className="project-grid project-index page-shell" aria-label="Project list">
        {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </section>
      <SiteFooter />
    </main>
  );
}
