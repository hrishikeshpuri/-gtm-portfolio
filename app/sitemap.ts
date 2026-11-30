import type { MetadataRoute } from "next";
import { publishedProjects, projectPath } from "@/lib/projects";
import { absoluteUrl, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl.href },
    { url: absoluteUrl("/projects") },
    { url: absoluteUrl("/experience") },
    { url: absoluteUrl("/education") },
    ...publishedProjects.map(({ slug }) => ({
      url: absoluteUrl(projectPath(slug)),
    })),
  ];
}
