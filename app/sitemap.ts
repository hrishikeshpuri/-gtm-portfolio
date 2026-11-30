import type { MetadataRoute } from "next";
import { publishedProjects, projectPath } from "@/lib/projects";
import { absoluteUrl, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl.href },
    { url: absoluteUrl("/projects") },
    ...publishedProjects.map(({ slug }) => ({
      url: absoluteUrl(projectPath(slug)),
    })),
  ];
}
