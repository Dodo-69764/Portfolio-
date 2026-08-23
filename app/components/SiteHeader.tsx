import Link from "next/link";
import { resumeHref } from "../data";

const navigation = [
  ["Home", "/"],
  ["About", "/about"],
  ["Experience", "/experience"],
  ["Projects", "/projects"],
  ["Achievements", "/achievements"],
  ["Resume", "/resume"],
  ["Contact", "/contact"]
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="site-mark" href="/" aria-label="Danyal Memon home">
        DM<span>/ML</span>
      </Link>
      <nav className="site-nav" aria-label="Primary navigation">
        {navigation.map(([label, href]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </nav>
      <a className="header-resume" href={resumeHref} download>
        Resume PDF
      </a>
    </header>
  );
}
