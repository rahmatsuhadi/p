import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getFeaturedProjects, getProjects } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "Projects | Rahmat Suhadi" },
  description:
    "Web applications, dashboards, and digital systems Rahmat Suhadi has helped build, with notes on his role and technical decisions.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Selected Projects | Rahmat Suhadi",
    description:
      "Web applications, dashboards, and digital systems with notes on the work behind them.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/projects/khayangan-1.webp",
        alt: "Khayangan cloud platform interface",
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
          <p className="eyebrow">Selected work / archive</p>
          <h1 className="page-title">Projects shaped around real work.</h1>
          <p className="page-lead">
            Web applications, dashboards, and digital systems I’ve helped build,
            with a closer look at my role and the decisions behind each one.
          </p>
        </header>

        <section className="archive-featured" aria-label="Featured projects">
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
                    alt={`${project.name} interface screenshot`}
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
              <p className="eyebrow">More projects</p>
              <h2 id="archive-list-title" className="editorial-heading">
                Other work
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
                      alt={`${project.name} interface screenshot`}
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
                    <ul aria-label={`${project.name} technologies`}>
                      {project.techStack.slice(0, 4).map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="archive-row-link"
                    aria-label={`View case study: ${project.name}`}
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
