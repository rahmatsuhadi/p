import {
  getExperiences,
  getProfile,
  getProjects,
  getSiteUrl,
  getSkills,
} from "@/lib/data";

export const dynamic = "force-static";

function yearRange(startDate: string, endDate: string) {
  const startYear = startDate.slice(0, 4);
  const endYear = endDate.slice(0, 4);
  return startYear === endYear ? startYear : `${startYear} to ${endYear}`;
}

export function GET() {
  const profile = getProfile();
  const projects = getProjects();
  const experiences = getExperiences();
  const skills = getSkills();
  const siteUrl = getSiteUrl();
  const lines = [
    `# ${profile.name}`,
    "",
    `> ${profile.title} based in Yogyakarta, Indonesia.`,
    "",
    profile.tagline,
    "",
    "## Profile",
    profile.about.replace(/\n\n/g, "\n"),
    "",
    "## Pages",
    `- Home: ${siteUrl}/`,
    `- About: ${siteUrl}/about`,
    `- Projects: ${siteUrl}/projects`,
    `- Contact: ${siteUrl}/contact`,
    "",
    "## Contact",
    `- Résumé: ${siteUrl}${profile.resumeUrl}`,
    `- Email: ${profile.socials.email}`,
    `- GitHub: ${profile.socials.github}`,
    `- LinkedIn: ${profile.socials.linkedin}`,
    "",
    "## Skills and capabilities",
    ...skills.map(
      (category) =>
        `- ${category.category}: ${category.items.map((item) => item.name).join(", ")}`,
    ),
    "",
    "## Experience",
    ...experiences.map(
      (experience) =>
        `- ${experience.position} at ${experience.company} (${yearRange(experience.startDate, experience.endDate)})`,
    ),
    "",
    "## Projects",
    ...projects.map(
      (project) =>
        `- [${project.name}](${siteUrl}/projects/${project.slug}): ${project.shortDescription} Role: ${project.position}. Stack: ${project.techStack.join(", ")}.`,
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
