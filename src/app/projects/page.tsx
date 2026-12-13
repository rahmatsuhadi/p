import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getFeaturedProjects, getProjects } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "Proyek Pengembangan Web — Portofolio Rahmat Suhadi" },
  description:
    "Lihat berbagai proyek aplikasi web, dashboard, e-commerce, dan sistem digital yang pernah Rahmat Suhadi kerjakan.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Proyek Pengembangan Web — Portofolio Rahmat Suhadi",
    description:
      "Aplikasi web, dashboard, e-commerce, dan sistem digital dengan penjelasan kontribusi di setiap proyek.",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/images/projects/khayangan-1.webp",
        alt: "Tampilan platform cloud Khayangan",
      },
    ],
  },
};

export default function ProjectsPage() {
  const projects = getProjects();
  const featured = getFeaturedProjects();
  const featuredSlugs = new Set(featured.map((project) => project.slug));
  const archive = projects.filter(
    (project) => !featuredSlugs.has(project.slug),
  );

  return (
    <main id="main-content" className="page-main">
      <div className="page-shell projects-page">
        <header className="page-heading">
          <p className="eyebrow">Karya pilihan / arsip</p>
          <h1 className="page-title">Proyek yang pernah saya kerjakan.</h1>
          <p className="page-lead">
            Kumpulan aplikasi dan sistem yang saya kembangkan melalui pengalaman
            profesional, kolaborasi tim, dan proyek mandiri.
          </p>
        </header>

        <section className="archive-featured" aria-label="Proyek pilihan">
          {featured.map((project, index) => (
            <article
              className={`archive-feature archive-feature-${index + 1}`}
              key={project.slug}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="archive-feature-link group"
              >
                <div className="archive-feature-image">
                  <Image
                    src={project.thumbnail}
                    alt={`${project.name} tampilan aplikasi`}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1024px) 50vw, 60vw"
                    className="object-contain p-5 transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="archive-feature-arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
                <div className="archive-feature-copy">
                  <p className="project-category">{project.category}</p>
                  <h2>{project.name}</h2>
                  <p>{project.shortDescription}</p>
                  <span className="archive-role">{project.position}</span>
                  <ul
                    className="project-tech-list"
                    aria-label={`Teknologi ${project.name}`}
                  >
                    {project.techStack.slice(0, 4).map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                </div>
              </Link>
            </article>
          ))}
        </section>

        {archive.length > 0 && (
          <section
            className="archive-list-section"
            aria-labelledby="archive-list-title"
          >
            <div className="about-section-heading">
              <p className="eyebrow">Proyek lainnya</p>
              <h2 id="archive-list-title" className="editorial-heading">
                Karya lainnya
              </h2>
            </div>
            <div className="archive-list">
              {archive.map((project) => (
                <article className="archive-row" key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="archive-row-image"
                  >
                    <Image
                      src={project.thumbnail}
                      alt={`${project.name} tampilan aplikasi`}
                      fill
                      sizes="(max-width: 700px) 35vw, 180px"
                      className="object-contain p-2"
                    />
                  </Link>
                  <div className="archive-row-copy">
                    <p className="project-category">{project.category}</p>
                    <h3>
                      <Link href={`/projects/${project.slug}`}>
                        {project.name}
                      </Link>
                    </h3>
                    <p>{project.shortDescription}</p>
                    <ul aria-label={`${project.name} teknologi`}>
                      {project.techStack.slice(0, 4).map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="archive-row-link"
                    aria-label={`Lihat detail proyek: ${project.name}`}
                  >
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
