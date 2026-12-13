import Link from "next/link";
import { formatDateRange } from "@/lib/format";
import type { Experience, Project } from "@/types";

interface ExperienceListProps {
  experiences: Experience[];
  projects?: Project[];
  compact?: boolean;
}

export function ExperienceList({
  experiences,
  projects = [],
  compact = false,
}: ExperienceListProps) {
  const projectMap = new Map(
    projects.map((project) => [project.slug, project]),
  );

  return (
    <div className="experience-list">
      {experiences.map((experience) => {
        const meta = [experience.employmentType, experience.location]
          .filter(Boolean)
          .join(" · ");
        const contributions = compact
          ? experience.contributions.slice(0, 2)
          : experience.contributions;
        const linkedProjects = (experience.projectSlugs ?? [])
          .map((slug) => projectMap.get(slug))
          .filter((project): project is Project => Boolean(project));

        return (
          <article
            className="experience-row"
            key={`${experience.company}-${experience.position}-${experience.startDate}`}
          >
            <div className="experience-title-block">
              <h3>{experience.position}</h3>
              <p>{experience.company}</p>
              {meta && <p className="experience-meta">{meta}</p>}
            </div>
            <p className="experience-dates">
              {formatDateRange(experience.startDate, experience.endDate)}
            </p>
            <div className="experience-body">
              {!compact && experience.summary && (
                <p className="experience-summary">{experience.summary}</p>
              )}
              <ul className="experience-contributions">
                {contributions.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
              {!compact &&
                experience.techStack &&
                experience.techStack.length > 0 && (
                  <ul
                    className="experience-tech-list"
                    aria-label={`Teknologi di ${experience.company}`}
                  >
                    {experience.techStack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                )}
              {!compact && linkedProjects.length > 0 && (
                <div className="experience-projects">
                  <span>Proyek terkait:</span>
                  {linkedProjects.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className="experience-project-link"
                    >
                      {project.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
