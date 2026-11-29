import type { TechnologyId } from "@/lib/technologies";

export type ProjectImage = { src: string; alt: string };

export type Project = {
  slug: string;
  title: string;
  description: string;
  category: string;
  publicationDate: string;
  coverImage?: ProjectImage;
  stack?: string[];
  technologyIds?: TechnologyId[];
  businessProblem: string;
  architecture: string[];
  engineeringDecisions: string[];
  screenshots: ProjectImage[];
  verifiedMetrics: { label: string; value: string; context: string }[];
  loomUrl?: string;
  githubUrl?: string;
  demoUrl?: string;
  caseStudy: string[];
  status: "draft" | "published";
};

export const projects: Project[] = [];

const slugs = new Set<string>();

for (const project of projects) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug) || slugs.has(project.slug)) {
    throw new Error(`Project slugs must be unique and URL-safe: ${project.slug}`);
  }
  slugs.add(project.slug);
  const date = new Date(project.publicationDate);
  if (project.status === "published" && (!/^\d{4}-\d{2}-\d{2}$/.test(project.publicationDate) || !Number.isFinite(date.valueOf()) || date.toISOString().slice(0, 10) !== project.publicationDate)) {
    throw new Error(`Set a valid YYYY-MM-DD publication date for ${project.slug}`);
  }
}

export const publishedProjects = projects.filter(({ status }) => status === "published")
  .sort((a, b) => b.publicationDate.localeCompare(a.publicationDate));

export function projectPath(slug: string) {
  return `/projects/${slug}`;
}
