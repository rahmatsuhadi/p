import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types";

interface ProjectsSectionProps {
  projects: Project[];
  featuredProjects: Project[];
}

export function ProjectsSection({ featuredProjects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[.16em] text-accent">
              Selected work
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-[-.03em] sm:text-5xl">
              Proyek pilihan
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground hover:text-accent"
          >
            Semua proyek <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.slice(0, 3).map((project, index) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className={`group overflow-hidden rounded-[26px] border border-border bg-surface transition-transform duration-300 hover:-translate-y-1 ${index === 1 ? "lg:mt-10" : ""}`}
            >
              <div
                className={`relative aspect-[4/3] overflow-hidden p-4 ${index === 1 ? "bg-[#e8eee7]" : index === 2 ? "bg-[#f0e8df]" : "bg-[#e8edf1]"}`}
              >
                <Image
                  src={project.thumbnail}
                  alt={`Tampilan ${project.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-5">
                <p className="mb-2 text-xs text-accent">{project.category}</p>
                <h3 className="mb-2 font-[family-name:var(--font-display)] text-2xl font-semibold leading-tight group-hover:text-accent">
                  {project.name}
                </h3>
                <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {project.shortDescription}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
