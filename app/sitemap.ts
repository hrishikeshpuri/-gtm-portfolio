import type { MetadataRoute } from "next";
import { publishedProjects, projectPath } from "@/lib/projects";
import { absoluteUrl, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  return [
    { url: siteUrl.href },
    ...publishedProjects.map(({ slug, publicationDate }) => ({
      url: absoluteUrl(projectPath(slug))!,
      lastModified: publicationDate,
    })),
  ];
}
