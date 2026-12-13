import { experience } from "../content";

export function Experience({ full = true }: { full?: boolean }) {
  return (
    <div className="xp-list">
      {experience.map((job) => (
        <article key={job.company} className="xp glass">
          <div className="xp-side">
            <span className="xp-now"><b aria-hidden="true" />{job.dates}</span>
            <h3>{job.role}</h3>
            <div className="where">{job.company}, {job.place}</div>
            <p className="xp-sum">{job.summary}</p>
            <div className="chips">{job.tools.map((t) => <span key={t} className="chip">{t}</span>)}</div>
          </div>
          <ul className="xp-points">
            {(full ? job.points : job.points.slice(0, 4)).map((p) => <li key={p}>{p}</li>)}
          </ul>
        </article>
      ))}
    </div>
  );
}
