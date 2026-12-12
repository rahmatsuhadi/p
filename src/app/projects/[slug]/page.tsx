import {
  ArrowLeft,
  ArrowRight,
  ArrowSquareOut,
  GithubLogo,
} from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ScreenshotLightbox } from "@/components/ui/ScreenshotLightbox";
import {
  getAdjacentProjects,
  getProfile,
  getProjectBySlug,
  getProjects,
  getSiteUrl,
} from "@/lib/data";
import { ProjectDetailClient } from "./client";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found", robots: { index: false } };

  const siteUrl = getSiteUrl();
  const title = `${project.name} | Rahmat Suhadi`;

  return {
    title: project.name,
    description: project.shortDescription,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title,
      description: project.shortDescription,
      type: "article",
      locale: "en_US",
      url: `${siteUrl}/projects/${project.slug}`,
      siteName: "Rahmat Suhadi",
      images: [
        {
          url: `${siteUrl}${project.thumbnail}`,
          alt: `${project.name} interface`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.shortDescription,
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const profile = getProfile();
  const siteUrl = getSiteUrl();
  const { prev, next } = getAdjacentProjects(slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        inLanguage: "en-US",
        name: project.name,
        description: project.fullDescription,
        url: `${siteUrl}/projects/${project.slug}`,
        image: `${siteUrl}${project.thumbnail}`,
        author: { "@type": "Person", name: profile.name, url: siteUrl },
        keywords: project.techStack.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${siteUrl}/projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.name,
            item: `${siteUrl}/projects/${project.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <main id="main-content" className="case-study-main">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD is serialized from local project data
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectDetailClient>
        <article className="case-study-shell">
          <Link href="/projects" className="case-back-link">
            <ArrowLeft size={16} aria-hidden="true" /> All Projects
          </Link>
          <header className="case-heading">
            <p className="eyebrow">{project.category}</p>
            <h1>{project.name}</h1>
            <p className="case-role">My role: {project.position}</p>
            <p className="case-summary">{project.shortDescription}</p>
            <ul className="case-tech-list" aria-label="Technologies used">
              {project.techStack.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
            {(project.liveUrl || project.repoUrl) && (
              <div className="case-external-links">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button button-dark"
                  >
                    Visit Project{" "}
                    <ArrowSquareOut size={16} aria-hidden="true" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button button-quiet"
                  >
                    View Source <GithubLogo size={17} aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </header>

          <div className="case-hero-image">
            <Image
              src={project.thumbnail}
              alt={`${project.name} interface`}
              fill
              loading="eager"
              sizes="(max-width: 800px) 100vw, 1200px"
              className="object-contain"
            />
          </div>

          <div className="case-content-grid">
            <aside className="case-overview">
              <p className="eyebrow">Project overview</p>
              <p>{project.fullDescription}</p>
            </aside>
            <div className="case-sections">
              <section aria-labelledby="case-challenge-title">
                <p className="eyebrow">Context</p>
                <h2 id="case-challenge-title">The challenge</h2>
                <ul>
                  {project.problems.map((problem) => (
                    <li key={problem}>{problem}</li>
                  ))}
                </ul>
              </section>
              <section aria-labelledby="case-contribution-title">
                <p className="eyebrow">My contribution</p>
                <h2 id="case-contribution-title">What I built</h2>
                <ul>
                  {project.solutions.map((solution) => (
                    <li key={solution}>{solution}</li>
                  ))}
                </ul>
              </section>
              <section aria-labelledby="case-technical-title">
                <p className="eyebrow">Implementation</p>
                <h2 id="case-technical-title">Technical decisions</h2>
                <p>{project.techStackReasons}</p>
              </section>
            </div>
          </div>

          {project.screenshots.length > 0 && (
            <section
              className="case-screenshots"
              aria-labelledby="case-screenshots-title"
            >
              <div className="case-section-heading">
                <p className="eyebrow">Product views</p>
                <h2 id="case-screenshots-title">In the product</h2>
              </div>
              <ScreenshotLightbox
                screenshots={project.screenshots}
                projectName={project.name}
              />
            </section>
          )}

          {(prev || next) && (
            <nav className="case-project-nav" aria-label="Related projects">
              {prev ? (
                <Link
                  href={`/projects/${prev.slug}`}
                  className="case-project-link"
                >
                  <span>
                    <ArrowLeft size={15} aria-hidden="true" /> Previous project
                  </span>
                  <strong>{prev.name}</strong>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link
                  href={`/projects/${next.slug}`}
                  className="case-project-link case-project-next"
                >
                  <span>
                    Next project <ArrowRight size={15} aria-hidden="true" />
                  </span>
                  <strong>{next.name}</strong>
                </Link>
              )}
            </nav>
          )}
        </article>
      </ProjectDetailClient>
    </main>
  );
}
