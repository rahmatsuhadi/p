import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/data";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    host: new URL(siteUrl).host,
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
