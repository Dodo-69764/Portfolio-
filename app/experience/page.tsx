import type { Metadata } from "next";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { experiences } from "../data";

export const metadata: Metadata = {
  title: "Experience | Danyal Memon",
  description: "Professional experience across machine learning engineering and technical content."
};

export default function ExperiencePage() {
  return (
    <main>
      <SiteHeader />
      <section className="inner-hero page-shell compact-hero">
        <p className="eyebrow">Experience</p>
        <h1>Building systems, sharing knowledge, shipping outcomes.</h1>
      </section>
      <section className="timeline page-shell" aria-label="Professional experience timeline">
        {experiences.map((experience, index) => (
          <article className="timeline-entry" key={experience.role}>
            <div className="timeline-index">0{index + 1}</div>
            <div className="timeline-meta"><strong>{experience.dates}</strong><span>{experience.location}</span></div>
            <div className="timeline-copy">
              <p className="eyebrow">{experience.company}</p>
              <h2>{experience.role}</h2>
              <ul>{experience.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
            </div>
          </article>
        ))}
      </section>
      <SiteFooter />
    </main>
  );
}
