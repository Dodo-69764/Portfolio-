import { profile } from "../data";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <strong>{profile.name}</strong>
        <span>Machine learning systems built for real-world use.</span>
      </div>
      <div className="footer-links">
        <a href={`mailto:${profile.email}`}>Email</a>
        <a href={profile.whatsappHref}>WhatsApp</a>
        <a href={profile.linkedinHref}>LinkedIn</a>
        <a href={profile.githubHref}>GitHub</a>
      </div>
    </footer>
  );
}
