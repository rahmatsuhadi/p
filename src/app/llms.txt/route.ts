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
  return startYear === endYear ? startYear : `${startYear} – ${endYear}`;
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
    `> ${profile.title} dari Yogyakarta, Indonesia.`,
    "",
    profile.tagline,
    "",
    "## Profil",
    profile.about.replace(/\n\n/g, "\n"),
    "",
    "## Halaman",
    `- Beranda: ${siteUrl}/`,
    `- Tentang Saya: ${siteUrl}/about`,
    `- Proyek: ${siteUrl}/projects`,
    `- Kontak: ${siteUrl}/contact`,
    "",
    "## Kontak",
    `- CV: ${siteUrl}${profile.resumeUrl}`,
    `- Email: ${profile.socials.email}`,
    `- GitHub: ${profile.socials.github}`,
    `- LinkedIn: ${profile.socials.linkedin}`,
    "",
    "## Keahlian teknis",
    ...skills.map(
      (category) =>
        `- ${category.category}: ${category.items.map((item) => item.name).join(", ")}`,
    ),
    "",
    "## Pengalaman",
    ...experiences.map(
      (experience) =>
        `- ${experience.position} di ${experience.company} (${yearRange(experience.startDate, experience.endDate)})`,
    ),
    "",
    "## Proyek",
    ...projects.map(
      (project) =>
        `- [${project.name}](${siteUrl}/projects/${project.slug}): ${project.shortDescription} Peran: ${project.position}. Teknologi: ${project.techStack.join(", ")}.`,
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
