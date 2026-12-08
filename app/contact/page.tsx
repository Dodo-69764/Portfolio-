import type { Metadata } from "next";
import { profile } from "../content";

export const metadata: Metadata = { title: "Contact | Danyal Memon", description: "Contact Danyal Memon by email, WhatsApp, LinkedIn or GitHub." };

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "WhatsApp", value: profile.phoneDisplay, href: profile.whatsappHref },
  { label: "LinkedIn", value: profile.linkedinDisplay, href: profile.linkedinHref },
  { label: "GitHub", value: profile.githubDisplay, href: profile.githubHref }
];

export default function ContactPage() {
  return (
    <>
      <section className="case-hero">
        <div className="wrap">
          <h1 className="title-1">Let&rsquo;s talk.</h1>
          <p className="lede">
            I&rsquo;m based in {profile.location} and open to AI engineering roles, remote or on-site. Email is the fastest way to
            reach me.
          </p>
        </div>
      </section>
      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <ul className="contact-list">
            {channels.map((channel) => (
              <li key={channel.label}>
                <a href={channel.href}>
                  <span>{channel.label}</span>
                  <strong>{channel.value}</strong>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
