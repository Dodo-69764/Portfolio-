import Link from "next/link";
import type { Project } from "../content";
import { ProjectMini } from "./Diagrams";

export function ProjectCard({ project, feature = false, tint = "" }: { project: Project; feature?: boolean; tint?: string }) {
  const year = project.date.match(/\d{4}/)?.[0] ?? "";
  const body = (
    <>
      <h3 className="gt" data-t={project.title}>{project.title}</h3>
      <p>{project.short}</p>
      <div className="chips">{project.stack.slice(0, 4).map((s) => <span key={s} className="chip">{s}</span>)}</div>
      <div className="meta"><span>{year}</span><span className="go">Step through it</span></div>
    </>
  );
  return (
    <Link href={`/projects/${project.slug}`} className={`card glass ${tint}${feature ? " feat" : ""}`} data-tags={project.stack.join("|")}>
      <div className="mini"><ProjectMini slug={project.slug} /></div>
      {feature ? <div className="txt">{body}</div> : body}
    </Link>
  );
}
