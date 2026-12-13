import Link from "next/link";
import { profile, resumeHref } from "../content";
import { Traces } from "./Backdrop";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Traces variant="band" />
      <div className="w">
        <div className="cols">
          <div>
            <h3>Danyal Memon</h3>
            <p style={{ maxWidth: "30em" }}>Machine learning engineer in Islamabad, building LLM, RAG, agent, speech and vision systems that hold up in real use.</p>
          </div>
          <div>
            <h3>Explore</h3>
            <Link href="/projects">Work</Link>
            <Link href="/about">About</Link>
            <Link href="/achievements">Achievements</Link>
            <Link href="/resume">Resume</Link>
          </div>
          <div>
            <h3>Contact</h3>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.linkedinHref}>LinkedIn</a>
            <a href={profile.githubHref}>GitHub</a>
            <a href={profile.whatsappHref}>WhatsApp</a>
          </div>
        </div>
        <div className="base">
          <span>Project walkthroughs use sample data to show how each system works.</span>
          <a href={resumeHref} style={{ margin: 0 }}>Download resume PDF</a>
        </div>
      </div>
    </footer>
  );
}
