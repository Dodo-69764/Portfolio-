import type { Metadata } from "next";
import { Aura, GlassTitle, Traces } from "../components/Backdrop";
import { profile, resumeHref } from "../content";

export const metadata: Metadata = { title: "Contact | Danyal Memon", description: "Contact Danyal Memon by email, WhatsApp, LinkedIn or GitHub." };

const channels = [
  { label: "Email, fastest reply", value: profile.email, href: `mailto:${profile.email}`, tint: "tint-amber" },
  { label: "WhatsApp", value: profile.phoneDisplay, href: profile.whatsappHref, tint: "tint-cyan" },
  { label: "LinkedIn", value: profile.linkedinDisplay, href: profile.linkedinHref, tint: "tint-blue" },
  { label: "GitHub", value: profile.githubDisplay, href: profile.githubHref, tint: "" }
];

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <Aura />
        <Traces variant="hero" />
        <div className="w split">
          <GlassTitle as="h1" text="Let's talk." />
          <p className="lede">I&rsquo;m based in {profile.location} and open to AI engineering roles, remote or on-site. Send me the problem you&rsquo;re working on and I&rsquo;ll tell you how I would approach it.</p>
        </div>
      </section>
      <section className="sec tight" style={{ paddingTop: 0 }}>
        <Aura />
        <div className="w">
          <div className="contact-grid">
            {channels.map((c) => (
              <a key={c.label} href={c.href} className={`glass ${c.tint}`}><span>{c.label}</span><strong>{c.value}</strong></a>
            ))}
          </div>
          <div className="btn-row"><a className="btn" href={resumeHref}>Download resume</a></div>
        </div>
      </section>
    </>
  );
}
