import {
  ArrowUpRight,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
} from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import { getProfile } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "Hubungi Rahmat Suhadi — Full-stack Web Developer" },
  description:
    "Terbuka untuk kesempatan kerja, kolaborasi pengembangan software, dan proyek freelance di bidang web development.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Hubungi Rahmat Suhadi",
    description:
      "Hubungi Rahmat Suhadi untuk kesempatan kerja, kolaborasi, atau proyek pengembangan aplikasi web.",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/images/workspace-still-life.webp",
        alt: "Meja kerja dengan laptop dan buku catatan",
      },
    ],
  },
};

export default function ContactPage() {
  const profile = getProfile();
  const links = [
    {
      label: "GitHub",
      description: "Kode dan repositori proyek",
      href: profile.socials.github,
      Icon: GithubLogo,
    },
    {
      label: "LinkedIn",
      description: "Profil profesional",
      href: profile.socials.linkedin,
      Icon: LinkedinLogo,
    },
  ];

  return (
    <main id="main-content" className="page-main contact-page-main">
      <div className="page-shell contact-page">
        <div className="contact-page-copy">
          <p className="eyebrow">Kontak</p>
          <h1 className="page-title">
            Mari bicarakan sesuatu yang bisa kita bangun bersama.
          </h1>
          <p className="page-lead">
            Saya terbuka untuk kesempatan kerja di bidang software maupun
            kolaborasi proyek freelance. Silakan hubungi saya melalui email.
          </p>
          <div className="contact-paths">
            <section>
              <h2>Kesempatan Kerja</h2>
              <p>
                Terbuka untuk bergabung dengan perusahaan atau tim pengembangan
                software sebagai Web Developer maupun Full-stack Developer.
              </p>
              <a
                className="button button-dark"
                href={`mailto:${profile.socials.email}?subject=Kesempatan%20Kerja`}
              >
                <EnvelopeSimple size={18} aria-hidden="true" /> Hubungi Saya
              </a>
            </section>
            <section>
              <h2>Kolaborasi Proyek</h2>
              <p>
                Saya tertarik membantu mengembangkan website, aplikasi web,
                dashboard, atau sistem digital sesuai kebutuhan bisnis.
              </p>
              <a
                className="button button-quiet"
                href={`mailto:${profile.socials.email}?subject=Kolaborasi%20Proyek`}
              >
                <EnvelopeSimple size={18} aria-hidden="true" /> Diskusikan
                Proyek
              </a>
            </section>
          </div>
          <p className="contact-page-email">{profile.socials.email}</p>
        </div>
        <nav className="contact-links" aria-label="Profil dan kontak lainnya">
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
        <p className="contact-location">Berbasis di Yogyakarta, Indonesia</p>
      </div>
    </main>
  );
}
