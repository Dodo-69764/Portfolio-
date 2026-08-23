import Link from "next/link";
import type { Project } from "../data";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link className="project-card" href={`/projects/${project.slug}`}>
      <span className="project-date">{project.date}</span>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <div className="tag-row">
        {project.stack.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>
      <strong className="card-link">View case study →</strong>
    </Link>
  );
}
