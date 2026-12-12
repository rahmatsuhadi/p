import {
  ArrowDownRight,
  ArrowRight,
  BracketsCurly,
  ChartLineUp,
  Code,
  Database,
} from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types";

const selectedProjectSlugs = [
  "khayangan-cloud-orchestrator",
  "parisada-meet",
  "karthi-arta",
];

const projectSummaries: Record<string, string> = {
  "khayangan-cloud-orchestrator":
    "A customer portal for configuring cloud servers, placing orders, and monitoring virtual machines.",
  "parisada-meet":
    "An internal video meeting platform built with LiveKit SFU and server-side recording.",
  "karthi-arta":
    "A personal finance PWA built for offline transaction tracking and AI-assisted receipt scanning.",
};

const projectCategories: Record<string, string> = {
  "khayangan-cloud-orchestrator": "Cloud Platform",
  "parisada-meet": "Real-time Application",
};

const projectTitles: Record<string, string> = {
  "parisada-meet": "Parisada Meet",
};

const capabilities = [
  {
    title: "Frontend Engineering",
    description:
      "Responsive interfaces built with React, Next.js, or Nuxt, with careful attention to states and maintainable components.",
    icon: Code,
    color: "capability-peach",
  },
  {
    title: "Full-stack Applications",
    description:
      "Working across the interface, application logic, and APIs to connect a complete product flow.",
    icon: BracketsCurly,
    color: "capability-sage",
  },
  {
    title: "Dashboards & Digital Systems",
    description:
      "Tools for managing projects, files, services, and operational data, shaped around the work people need to do.",
    icon: ChartLineUp,
    color: "capability-blue",
  },
  {
    title: "Performance & API Integration",
    description:
      "Connecting REST APIs and third-party services, then making loading, feedback, and error states clear.",
    icon: Database,
    color: "capability-paper",
  },
];

const principles = [
  {
    title: "Understand the problem",
    description:
      "Learn who uses the product, what slows them down, and which constraints the system has to respect.",
  },
  {
    title: "Build with intention",
    description:
      "Choose a straightforward structure, connect the right data, and make important states visible.",
  },
  {
    title: "Refine the details",
    description:
      "Test the flow across screen sizes, handle edge cases, and improve what makes the product easier to use and maintain.",
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isPhone = project.slug === "karthi-arta";

  return (
    <article
      className={`project-card project-card-${index + 1} group ${isPhone ? "project-card-phone" : ""}`}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="project-card-link"
        aria-label={`View case study: ${project.name}`}
      >
        <div className="project-card-image">
          <Image
            src={project.thumbnail}
            alt={`${project.name} application screenshot`}
            fill
            sizes="(max-width: 700px) 100vw, (max-width: 1024px) 50vw, 58vw"
            className={isPhone ? "object-contain p-3" : "object-contain"}
          />
          <span className="project-card-arrow" aria-hidden="true">
            <ArrowDownRight size={19} weight="regular" />
          </span>
        </div>
        <div className="project-card-copy">
          <div className="project-card-heading">
            <p className="project-category">
              {projectCategories[project.slug] ?? project.category}
            </p>
            <h3>{projectTitles[project.slug] ?? project.name}</h3>
          </div>
          <p className="project-card-description">
            {projectSummaries[project.slug] ?? project.shortDescription}
          </p>
          <ul className="project-tech-list" aria-label="Technologies">
            {project.techStack.slice(0, 3).map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>
      </Link>
    </article>
  );
}

export function HomeShowcase({ projects }: { projects: Project[] }) {
  const selectedProjects = selectedProjectSlugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is Project => Boolean(project));

  return (
    <>
      <section
        className="about-preview section-shell"
        aria-labelledby="about-preview-title"
      >
        <div className="about-preview-copy" data-reveal>
          <p className="eyebrow">A little about me</p>
          <h2 id="about-preview-title" className="editorial-heading">
            Connecting thoughtful interfaces with systems that work.
          </h2>
          <p className="body-copy">
            I’m Rahmat, a Full-stack Developer in Yogyakarta. My work centers
            on web applications, from frontend engineering through backend
            services and API integration.
          </p>
          <div className="about-preview-actions">
            <Link className="text-link" href="/about">
              More About Me <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              className="text-link"
              href="/resume.pdf"
              download="Rahmat-Suhadi-Resume.pdf"
            >
              Download Résumé <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="archive-note" data-reveal>
          <span className="archive-note-number">
            {String(projects.length).padStart(2, "0")}
          </span>
          <span>
            projects
            <br />
            in the archive
          </span>
        </div>
      </section>

      <section
        className="capabilities section-shell"
        aria-labelledby="capabilities-title"
      >
        <div className="section-intro">
          <p className="eyebrow">What I build</p>
          <h2 id="capabilities-title" className="editorial-heading">
            From the first interaction to the data behind it.
          </h2>
          <p className="body-copy">
            I work on the parts that make a web product useful day to day.
          </p>
        </div>
        <div className="capability-list" data-reveal>
          {capabilities.map(
            ({ title, description, icon: Icon, color }, index) => (
              <article className={`capability ${color}`} key={title}>
                <div className="capability-topline">
                  <span className="capability-icon" aria-hidden="true">
                    <Icon size={21} weight="regular" />
                  </span>
                  <span className="capability-index">0{index + 1}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ),
          )}
        </div>
      </section>

      <section
        id="projects"
        className="selected-work section-shell"
        aria-labelledby="selected-work-title"
      >
        <div className="work-heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="selected-work-title" className="editorial-heading">
              Systems built for real workflows.
            </h2>
          </div>
          <Link className="text-link work-archive-link" href="/projects">
            View All Projects <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="project-grid" data-reveal>
          {selectedProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      <section
        className="approach section-shell"
        aria-labelledby="approach-title"
      >
        <div className="approach-heading">
          <p className="eyebrow">My approach</p>
          <h2 id="approach-title" className="editorial-heading">
            Good software starts with understanding the work.
          </h2>
        </div>
        <div className="principle-list" data-reveal>
          {principles.map((principle, index) => (
            <article className="principle" key={principle.title}>
              <span className="principle-number">0{index + 1}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="contact-callout section-shell"
        aria-labelledby="contact-title"
      >
        <div className="contact-panel" data-reveal>
          <div className="contact-copy">
            <p className="eyebrow">Have something in mind?</p>
            <h2 id="contact-title" className="editorial-heading">
              Have an idea worth building?
            </h2>
            <p className="body-copy">
              Let's talk about development opportunities, collaborations, and
              interesting web products.
            </p>
            <Link className="button button-dark" href="/contact">
              Let’s Talk <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="contact-workspace">
            <Image
              src="/images/workspace-still-life.webp"
              alt="Warm workspace with an open notebook, keyboard, laptop, and potted fern in natural sunlight"
              fill
              sizes="(max-width: 700px) 100vw, 38vw"
              className="object-contain"
            />
          </div>
          <p className="contact-annotation" aria-hidden="true">
            Start with a<br />
            conversation.
          </p>
        </div>
      </section>
    </>
  );
}
