import {
  ArrowDownRight,
  ArrowRight,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
} from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import type { Profile } from "@/types";

export function HeroSection({ profile }: { profile: Profile }) {
  return (
    <section className="hero section-shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">
          Software Developer <span aria-hidden="true">·</span> Yogyakarta,
          Indonesia
        </p>
        <h1 id="hero-title" className="hero-title">
          Building web applications from interface to backend.
        </h1>
        <p className="hero-description">
          I’m a Full-stack Developer focused on practical web applications,
          connecting thoughtful interfaces with reliable backend systems to
          solve real-world problems.
        </p>
        <div className="hero-actions">
          <Link className="button button-dark" href="#projects">
            Explore My Work <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link className="button button-quiet" href="/about">
            Get to Know Me
          </Link>
          <Link className="text-link" href="/contact">
            Let’s Talk <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <nav className="hero-socials" aria-label="Social and contact links">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <GithubLogo size={20} aria-hidden="true" />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedinLogo size={20} aria-hidden="true" />
          </a>
          <a
            href={`mailto:${profile.socials.email}`}
            aria-label="Email Rahmat Suhadi"
          >
            <EnvelopeSimple size={20} aria-hidden="true" />
          </a>
        </nav>
      </div>

      <div className="hero-portrait-wrap">
        <div className="hero-portrait-backdrop" aria-hidden="true" />
        <div className="hero-portrait-frame">
          <Image
            src={profile.avatarUrl}
            alt="Rahmat Suhadi wearing an olive overshirt, arms crossed"
            width={1728}
            height={2304}
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 700px) 84vw, (max-width: 1024px) 52vw, 500px"
            className="hero-portrait"
          />
        </div>
        <p className="hero-photo-annotation" aria-hidden="true">
          Thoughtful work,
          <br />
          built with care <ArrowDownRight size={20} />
        </p>
        <p className="hero-location-note">
          <span className="location-mark" aria-hidden="true" />
          Yogyakarta, Indonesia
        </p>
      </div>
    </section>
  );
}
