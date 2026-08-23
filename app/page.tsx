import Image from "next/image";
import Link from "next/link";
import { NeuralBackdrop } from "./components/NeuralBackdrop";
import { ProjectCard } from "./components/ProjectCard";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { certificates, profile, projects, resumeHref, skillGroups } from "./data";

export default function Home() {
  return (
    <main>
      <SiteHeader />
      <section className="home-hero page-shell">
        <NeuralBackdrop />
        <div className="hero-copy home-hero-copy">
          <p className="eyebrow">Machine learning engineer · Islamabad</p>
          <h1>
            I build AI systems that move from <span>model</span> to meaningful product.
          </h1>
          <p className="hero-lede">{profile.summary}</p>
          <div className="hero-actions">
            <Link className="primary-action" href="/projects">
              Explore projects
            </Link>
            <a className="secondary-action" href={resumeHref} download>
              Download resume
            </a>
          </div>
          <div className="direct-links" aria-label="Direct contact links">
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href={profile.whatsappHref}>WhatsApp</a>
            <a href={profile.linkedinHref}>LinkedIn</a>
            <a href={profile.githubHref}>GitHub</a>
          </div>
        </div>
        <div className="hero-portrait" aria-label="Portrait of Danyal Memon">
          <div className="portrait-orbit portrait-orbit-one" aria-hidden="true">CV</div>
          <div className="portrait-orbit portrait-orbit-two" aria-hidden="true">RAG</div>
          <div className="portrait-frame">
            <Image
              src="/images/danyal-portrait.webp"
              alt="Danyal Memon in professional attire"
              fill
              priority
              sizes="(max-width: 900px) 80vw, 430px"
              className="portrait-image"
            />
            <div className="portrait-status"><span className="status-dot" /> Open to ML opportunities</div>
            <div className="portrait-caption">
              <span>Danyal Memon</span>
              <strong>Machine Learning Engineer</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="home-section page-shell" aria-labelledby="featured-projects">
        <div className="split-heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="featured-projects">Production thinking, research depth.</h2>
          </div>
          <Link className="text-link" href="/projects">All projects →</Link>
        </div>
        <div className="project-grid">
          {projects.slice(0, 3).map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>

      <section className="skills-band page-shell" aria-labelledby="skills-title">
        <div>
          <p className="eyebrow">Technical range</p>
          <h2 id="skills-title">From perception to deployment.</h2>
        </div>
        <div className="skill-preview">
          {skillGroups.map((group) => (
            <div key={group.label}>
              <strong>{group.label}</strong>
              <p>{group.items.slice(0, 5).join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="achievement-teaser page-shell" aria-labelledby="achievement-teaser-title">
        <div className="teaser-network" aria-hidden="true">
          {certificates.slice(0, 5).map((certificate, index) => (
            <div className={`teaser-node teaser-node-${index + 1}`} key={certificate.id}>
              <Image src={certificate.image} alt="" fill sizes="84px" />
            </div>
          ))}
        </div>
        <div>
          <p className="eyebrow">Achievement graph</p>
          <h2 id="achievement-teaser-title">A visual history of curiosity becoming impact.</h2>
          <p>Explore nine source-backed milestones in an interactive neural certificate network.</p>
          <Link className="primary-action" href="/achievements">Open achievement graph</Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
