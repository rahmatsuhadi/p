import type { MetadataRoute } from "next";
import { getProjects, getSiteUrl } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const staticRoutes = [
    { path: "", priority: 1 },
    { path: "/about", priority: 0.7 },
    { path: "/projects", priority: 0.9 },
    { path: "/contact", priority: 0.6 },
  ];
  const projectRoutes: MetadataRoute.Sitemap = getProjects().map((project) => ({
    url: `${siteUrl}/projects/${project.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
    images: [`${siteUrl}${project.thumbnail}`],
  }));

  return [
    ...staticRoutes.map(({ path, priority }) => ({
      url: `${siteUrl}${path}`,
      changeFrequency: "monthly" as const,
      priority,
    })),
    ...projectRoutes,
  ];
}
