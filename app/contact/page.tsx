import type { Metadata } from "next";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { profile } from "../data";

export const metadata: Metadata = { title: "Contact | Danyal Memon", description: "Contact Danyal Memon by email, WhatsApp, LinkedIn, or GitHub." };

const contacts = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "WhatsApp", value: profile.phoneDisplay, href: profile.whatsappHref },
  { label: "Phone", value: profile.phoneDisplay, href: profile.phoneHref },
  { label: "LinkedIn", value: "linkedin.com/in/daniyal69764", href: profile.linkedinHref },
  { label: "GitHub", value: "github.com/dodo-69764", href: profile.githubHref }
];

export default function ContactPage() {
  return (
    <main>
      <SiteHeader />
      <section className="contact-page page-shell">
        <div className="contact-intro">
          <p className="eyebrow">Contact</p>
          <h1>Let’s build something intelligent and useful.</h1>
          <p>{profile.location}. Open to machine learning engineering opportunities, applied AI work, and product-focused collaborations.</p>
        </div>
        <div className="contact-list">
          {contacts.map((contact, index) => (
            <a key={contact.label} href={contact.href}>
              <span>0{index + 1} / {contact.label}</span>
              <strong>{contact.value}</strong>
              <b aria-hidden="true">↗</b>
            </a>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
