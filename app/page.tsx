import Link from "next/link";
import { Aura, GlassTitle, Traces } from "./components/Backdrop";
import { HeroDiagram } from "./components/Diagrams";
import { ProjectCard } from "./components/ProjectCard";
import { experience, projects, resumeHref, stackLayers } from "./content";

const recognition = [
  { big: "1st", text: "Inter-university AI challenge, 50+ teams, 2024", tint: "tint-amber" },
  { big: "1st", text: "QS ImpACT Skills Award, SDG Metropolis, 2024", tint: "tint-blue" },
  { big: "National", text: "Intel National Science Fair finalist, 2014", tint: "tint-cyan" },
  { big: "9", text: "certificates from 2009 to 2024", tint: "" }
];

export default function HomePage() {
  const featured = projects.find((p) => p.slug === "procure-to-pay-agents")!;
  const rest = projects.filter((p) => ![featured.slug, "ai-compliance-evaluation-pipeline", "fineprint-contract-risk"].includes(p.slug));
  const compliance = projects.find((p) => p.slug === "ai-compliance-evaluation-pipeline")!;

  return (
    <>
      <div className="hero-wrap">
        <Aura />
        <Traces variant="hero" />
        <div className="w">
          <section className="hero">
            <div>
              <GlassTitle as="h1" text="I build AI that holds up after the demo." />
              <p className="lede">
                I&rsquo;m a machine learning engineer in Islamabad. I design LLM, RAG and computer vision systems, then do the
                unglamorous part: making them fast, affordable and reliable enough for real people to use.
              </p>
              <div className="btn-row">
                <Link className="btn" href="/projects">See the work</Link>
                <a className="btn ghost" href={resumeHref}>Resume</a>
              </div>
            </div>
            <div>
              <HeroDiagram />
              <p className="muted" style={{ fontSize: 14, marginTop: 10 }}>
                A live sketch of my compliance pipeline. <Link href={`/projects/${compliance.slug}`} style={{ color: "var(--signal)", fontWeight: 600 }}>Step through the full run</Link>
              </p>
            </div>
          </section>
          <div className="strip glass solid">
            <div><b>Red Buffer</b>ML Intern, now</div>
            <div><b>Sabhi</b>ML Engineer, 2025 to 2026</div>
            <div><b>Iqra University</b>BS Telecom, solar thesis</div>
            <div><b>1st of 50+ teams</b>Inter-university AI challenge</div>
          </div>
        </div>
      </div>

      <section className="sec alt" aria-labelledby="work-title">
        <Aura />
        <div className="w">
          <GlassTitle id="work-title" text="Selected work" className="h2" />
          <p className="sub">Each card shows how the system is wired. Open one to step through a sample run and the decisions behind it. <Link href="/projects" style={{ color: "var(--signal)", fontWeight: 600 }}>See all six</Link></p>
          <div className="cards">
            <ProjectCard project={featured} feature tint="tint-blue" />
            {[compliance, ...rest].map((p, i) => (
              <ProjectCard key={p.slug} project={p} tint={["tint-amber", "tint-cyan", "tint-blue", "tint-amber", "tint-cyan"][i]} />
            ))}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="stack-title">
        <Aura />
        <Traces variant="wave" />
        <div className="w">
          <GlassTitle id="stack-title" text="What I build with" className="h2" />
          <p className="sub">Grouped by where each tool sits in a system.</p>
          <div className="stack">
            {stackLayers.map((layer, i) => (
              <div key={layer.group} className={`layer glass ${["tint-blue", "tint-cyan", "tint-amber", ""][i]}`}>
                <h4>{layer.group}</h4>
                <div className="chips">{layer.items.map((item) => <span key={item} className="chip">{item}</span>)}</div>
              </div>
            ))}
          </div>

          <GlassTitle text="Recognition" className="h2" />
          <p className="sub">From school science fairs to AI challenges.</p>
          <div className="ach">
            {recognition.map((r) => (
              <Link key={r.text} href="/achievements" className={`glass ${r.tint}`}><b>{r.big}</b><span>{r.text}</span></Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec deep on-dark" aria-labelledby="exp-title">
        <Aura />
        <Traces variant="wave" />
        <div className="w">
          <GlassTitle id="exp-title" text="Experience" className="h2" />
          <p className="sub">Where these systems were built.</p>
          <div className="tl">
            {experience.slice().reverse().map((job) => (
              <div key={job.company} className="job glass dark">
                <div className="d">{job.dates}</div>
                <h3>{job.role}</h3>
                <div className="where">{job.company}, {job.place}</div>
                <ul>{job.points.slice(0, 2).map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <Aura />
        <div className="w">
          <div className="cta glass dark on-dark">
            <Traces variant="band" />
            <GlassTitle text="Need a model wired into your product?" />
            <Link className="btn hot" href="/contact">Get in touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
