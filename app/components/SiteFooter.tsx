import Link from "next/link";
import { profile, resumeHref } from "../content";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap-wide">
        <p className="note">
          Project walkthroughs use sample data to show how each system works. Ask me for a live run or a code walkthrough.
        </p>
        <div className="row">
          <span>Danyal Memon, machine learning engineer, {profile.location}</span>
          <nav aria-label="Footer">
            <Link href="/projects">Work</Link>
            <a href={resumeHref}>Resume PDF</a>
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href={profile.linkedinHref}>LinkedIn</a>
            <a href={profile.githubHref}>GitHub</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
