import {
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
} from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import type { Profile } from "@/types";

export function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Link href="/" className="footer-brand">
            Rahmat<span>.</span>
          </Link>
          <p className="footer-statement">
            Full-stack Developer building web applications, dashboards, and business systems.
          </p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <nav className="footer-socials" aria-label="Social links">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <GithubLogo size={19} aria-hidden="true" />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedinLogo size={19} aria-hidden="true" />
          </a>
          <a
            href={`mailto:${profile.socials.email}`}
            aria-label="Email Rahmat Suhadi"
          >
            <EnvelopeSimple size={19} aria-hidden="true" />
          </a>
        </nav>
      </div>
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>Yogyakarta, Indonesia</p>
      </div>
    </footer>
  );
}
