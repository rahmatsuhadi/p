import {
  ArrowUpRight,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
} from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import { getProfile } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "Contact Rahmat Suhadi | Full-stack Developer" },
  description:
    "Contact Rahmat Suhadi in Yogyakarta about software development opportunities, collaborations, and product ideas.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Rahmat Suhadi",
    description:
      "For development opportunities, collaborations, or a product idea, email Rahmat Suhadi.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/workspace-still-life.webp",
        alt: "Developer workspace with an open notebook and laptop",
      },
    ],
  },
};

export default function ContactPage() {
  const profile = getProfile();
  const links = [
    {
      label: "GitHub",
      description: "Code and project repositories",
      href: profile.socials.github,
      Icon: GithubLogo,
    },
    {
      label: "LinkedIn",
      description: "Professional profile",
      href: profile.socials.linkedin,
      Icon: LinkedinLogo,
    },
  ];

  return (
    <main id="main-content" className="page-main contact-page-main">
      <div className="page-shell contact-page">
        <div className="contact-page-copy">
          <p className="eyebrow">Get in touch</p>
          <h1 className="page-title">Let’s talk about what you’re building.</h1>
          <p className="page-lead">
            For development opportunities, collaborations, or a product idea,
            email is the best way to reach me.
          </p>
          <a
            className="button button-dark"
            href={`mailto:${profile.socials.email}`}
          >
            <EnvelopeSimple size={18} aria-hidden="true" />
            Email Rahmat
          </a>
          <p className="contact-page-email">{profile.socials.email}</p>
        </div>
        <nav className="contact-links" aria-label="Other contact profiles">
          {links.map(({ label, description, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-link-icon">
                <Icon size={20} aria-hidden="true" />
              </span>
              <span className="contact-link-copy">
                <strong>{label}</strong>
                <span>{description}</span>
              </span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          ))}
        </nav>
        <p className="contact-location">Based in Yogyakarta, Indonesia</p>
      </div>
    </main>
  );
}
