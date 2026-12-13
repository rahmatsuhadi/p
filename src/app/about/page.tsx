import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  getEducation,
  getExperiences,
  getProfile,
  getSkills,
} from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "Tentang Saya — Rahmat Suhadi, Full-stack Web Developer" },
  description:
    "Kenali perjalanan, pengalaman, dan fokus pengembangan Rahmat Suhadi dalam membangun aplikasi web dan sistem digital.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Tentang Rahmat Suhadi, Full-stack Web Developer",
    description:
      "Perjalanan, pengalaman, dan fokus pengembangan aplikasi web Rahmat Suhadi.",
    type: "profile",
    locale: "id_ID",
    images: [
      {
        url: "/images/me-casual.webp",
        alt: "Rahmat Suhadi mengenakan kemeja luar warna zaitun",
      },
    ],
  },
};

function formatDateRange(startDate: string, endDate: string) {
  const formatDate = (value: string) => {
    const [year, month] = value.split("-");
    if (!month) return year;
    const label = new Intl.DateTimeFormat("id-ID", {
      month: "short",
      timeZone: "UTC",
    }).format(new Date(Date.UTC(Number(year), Number(month) - 1, 1)));
    return `${label} ${year}`;
  };
  return `${formatDate(startDate)} – ${formatDate(endDate)}`;
}

export default function AboutPage() {
  const profile = getProfile();
  const experiences = getExperiences();
  const education = getEducation();
  const skills = getSkills();
  const primarySkills = skills.filter(
    (group) => group.category !== "Sedang Dipelajari",
  );

  return (
    <main id="main-content" className="page-main">
      <div className="page-shell about-page">
        <header className="page-heading">
          <p className="eyebrow">Tentang Saya</p>
          <h1 className="page-title">
            Full-stack Web Developer dengan fokus pada aplikasi web.
          </h1>
          <p className="page-lead">
            Saya Rahmat Suhadi, Full-stack Web Developer dari Yogyakarta.
            Pengalaman saya mencakup pengembangan aplikasi web pada sisi
            frontend dan integrasi backend.
          </p>
        </header>

        <section className="about-story" aria-labelledby="about-story-title">
          <div className="about-story-photo">
            <Image
              src="/images/me-casual.webp"
              alt="Rahmat Suhadi mengenakan kemeja luar warna zaitun dan kaus putih"
              fill
              sizes="(max-width: 700px) 85vw, 420px"
              className="object-contain object-bottom"
            />
            <span className="story-note" aria-hidden="true">
              Yogyakarta
            </span>
          </div>
          <div className="about-story-copy">
            <p className="eyebrow">Pendekatan kerja</p>
            <h2 id="about-story-title" className="editorial-heading">
              Perangkat lunak yang membantu pekerjaan sehari-hari.
            </h2>
            <div className="story-prose">
              {profile.about.split("\n\n").map((paragraph) => (
                <p key={paragraph.slice(0, 36)}>{paragraph}</p>
              ))}
            </div>
            <div className="about-actions">
              <a
                className="button button-dark"
                href={profile.resumeUrl}
                download="CV-Rahmat-Suhadi.pdf"
              >
                Unduh CV
              </a>
              <Link className="text-link" href="/contact">
                Hubungi Saya
              </Link>
            </div>
          </div>
        </section>

        <section className="about-section" aria-labelledby="experience-title">
          <div className="about-section-heading">
            <p className="eyebrow">Pengalaman kerja</p>
            <h2 id="experience-title" className="editorial-heading">
              Pengalaman
            </h2>
          </div>
          <div className="experience-list">
            {experiences.map((experience) => (
              <article
                className="experience-row"
                key={`${experience.company}-${experience.position}`}
              >
                <div className="experience-title-block">
                  <h3>{experience.position}</h3>
                  <p>{experience.company}</p>
                </div>
                <p className="experience-dates">
                  {formatDateRange(experience.startDate, experience.endDate)}
                </p>
                <ul>
                  {experience.contributions.map((contribution) => (
                    <li key={contribution}>{contribution}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section
          className="about-details"
          aria-label="Keahlian teknis dan pendidikan"
        >
          <div id="skills" className="about-section skills-section">
            <div className="about-section-heading">
              <p className="eyebrow">Pengembangan aplikasi web</p>
              <h2 className="editorial-heading">Keahlian teknis</h2>
            </div>
            <div className="skill-groups">
              {primarySkills.map((group) => (
                <section className="skill-group" key={group.category}>
                  <h3>{group.category}</h3>
                  <ul>
                    {group.items.map((skill) => (
                      <li key={skill.name}>{skill.name}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
            <section
              className="skill-exploration"
              aria-labelledby="exploring-title"
            >
              <h3 id="exploring-title">Sedang Dipelajari</h3>
              <p>Pengembangan aplikasi mobile</p>
            </section>
          </div>

          <div className="about-section education-section">
            <div className="about-section-heading">
              <p className="eyebrow">Pendidikan</p>
              <h2 className="editorial-heading">Pendidikan</h2>
            </div>
            <div className="education-list">
              {education.map((item) => (
                <article className="education-row" key={item.institution}>
                  <p className="experience-dates">
                    {formatDateRange(item.startDate, item.endDate)}
                  </p>
                  <h3>{item.degree}</h3>
                  <p className="education-institution">{item.institution}</p>
                  {item.description && (
                    <p className="education-description">{item.description}</p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
