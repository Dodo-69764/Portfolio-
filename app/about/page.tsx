import type { Metadata } from "next";
import { NeuralBackdrop } from "../components/NeuralBackdrop";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { profile, skillGroups } from "../data";

export const metadata: Metadata = {
  title: "About | Danyal Memon",
  description: "Background, education, and technical focus of machine learning engineer Danyal Memon."
};

export default function AboutPage() {
  return (
    <main>
      <SiteHeader />
      <section className="inner-hero page-shell">
        <NeuralBackdrop />
        <p className="eyebrow">About</p>
        <h1>Engineering intelligence for the messy real world.</h1>
        <p className="inner-lede">{profile.summary}</p>
      </section>

      <section className="about-grid page-shell">
        <article className="content-panel about-story">
          <p className="eyebrow">Working philosophy</p>
          <h2>Useful AI needs more than an accurate model.</h2>
          <p>I work across data preparation, model development, retrieval, API design, deployment, and user-facing delivery. That full-system view helps turn experiments into products people can actually use.</p>
          <p>My background in signal processing and telecommunications supports a practical approach to computer vision, multimodal systems, and production ML.</p>
        </article>
        <aside className="content-panel education-card">
          <p className="eyebrow">Education</p>
          <h3>Iqra University</h3>
          <p>B.S. in Telecommunications</p>
          <span>Signal Processing & Machine Learning</span>
          <span>2017 - 2025 · Karachi, Pakistan</span>
          <strong>Thesis</strong>
          <p>Optimizing Solar Panel Placement Using Computer Vision</p>
        </aside>
      </section>

      <section className="page-shell detail-section" aria-labelledby="skills-page-title">
        <p className="eyebrow">Capabilities</p>
        <h2 id="skills-page-title">Technical toolkit</h2>
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <article className="content-panel" key={group.label}>
              <h3>{group.label}</h3>
              <div className="tag-row">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
            </article>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
