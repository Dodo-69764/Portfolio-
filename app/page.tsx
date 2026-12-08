import Link from "next/link";
import { Walkthrough } from "./components/Walkthrough";
import { experience, projects, resumeHref } from "./content";

export default function HomePage() {
  const [feature, ...rest] = projects;
  const pairs = rest.slice(0, 2);
  const thirds = rest.slice(2);

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1 className="display gradient-text">AI that reads documents, answers calls and sees rooftops.</h1>
          <p className="lede">
            I&rsquo;m Danyal, a machine learning engineer in Islamabad. I build LLM, RAG and computer vision systems and ship
            them as FastAPI services that other teams can call.
          </p>
          <div className="hero-actions">
            <Link className="pill" href="/projects">See the work</Link>
            <a className="pill ghost" href={resumeHref}>Download resume</a>
          </div>
        </div>
        <div className="hero-stage">
          <div className="wrap stage-intro">
            <h2 className="title-2">Try one before you read about it.</h2>
            <p>
              Step through how my compliance pipeline grades a piece of audit evidence.{" "}
              <Link className="more" href={`/projects/${feature.slug}`}>Read the case study</Link>
            </p>
          </div>
          <div className="wrap-wide">
            <Walkthrough scenarios={feature.scenarios} title={feature.title} />
          </div>
        </div>
      </section>

      <section className="section mist" aria-labelledby="work-title">
        <div className="wrap-wide">
          <div className="section-head">
            <h2 id="work-title" className="title-1">Selected work</h2>
            <p className="lede">Every project has a walkthrough you can click through, plus the decisions behind it.</p>
          </div>
          <div className="tiles">
            <Link className="tile feature" href={`/projects/${feature.slug}`}>
              <div className="glow" aria-hidden="true" />
              <div className="feature-grid">
                <div className="tile-body">
                  <h3>{feature.title}</h3>
                  <p>{feature.short}</p>
                  <div className="tile-foot">
                    <span className="tile-stack">{feature.stack.slice(0, 4).join(", ")}</span>
                  </div>
                  <span className="more" style={{ display: "inline-block", marginTop: 18 }}>Open case study</span>
                </div>
                <div className="feature-preview" aria-hidden="true">
                  <div className="grade">Partially Compliant</div>
                  <div className="meter"><span style={{ width: "78%" }} /></div>
                  <ul>
                    <li>No evidence logs are protected from tampering</li>
                    <li>Collection shown, but no record of alert review</li>
                    <li>Arabic translation included</li>
                  </ul>
                </div>
              </div>
            </Link>
            {pairs.map((project) => (
              <ProjectTile key={project.slug} slug={project.slug} title={project.title} short={project.short} stack={project.stack} size="half" />
            ))}
            {thirds.map((project) => (
              <ProjectTile key={project.slug} slug={project.slug} title={project.title} short={project.short} stack={project.stack} size="third" />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="exp-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="exp-title" className="title-1">Where I&rsquo;ve worked</h2>
          </div>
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

      <section className="section night cta-band">
        <div className="wrap">
          <h2 className="title-1 gradient-text">Have a problem that needs a model behind an API?</h2>
          <p className="lede">I&rsquo;m open to AI engineering roles, remote or on-site. Happy to walk you through any of these projects.</p>
          <div className="hero-actions">
            <Link className="pill" href="/contact">Get in touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}

function ProjectTile({ slug, title, short, stack, size }: { slug: string; title: string; short: string; stack: string[]; size: "half" | "third" }) {
  return (
    <Link className={`tile${size === "third" ? " third" : ""}`} href={`/projects/${slug}`}>
      <div className="tile-body">
        <h3>{title}</h3>
        <p>{short}</p>
      </div>
      <div className="tile-foot">
        <span className="tile-stack">{stack.slice(0, 3).join(", ")}</span>
        <span className="more">Open</span>
      </div>
    </Link>
  );
}
