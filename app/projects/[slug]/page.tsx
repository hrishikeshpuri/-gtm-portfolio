import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TechnologyTags } from "@/components/technology-stack";
import { publishedProjects, projectPath, type ProjectImage } from "@/lib/projects";
import { getProjectTechnologies } from "@/lib/technologies";
import { webUrl } from "@/lib/portfolio";
import { absoluteUrl, siteTitle } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedProjects.map(({ slug }) => ({ slug }));
}

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  return publishedProjects.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject(params);
  const url = absoluteUrl(projectPath(project.slug));
  const title = `${project.title} | ${siteTitle}`;
  const description = project.description;
  const image = absoluteUrl(project.coverImage?.src || "/opengraph-image");
  return {
    title, description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: { type: "article", title, description, url, publishedTime: project.publicationDate,
      images: image ? [{ url: image, alt: project.coverImage?.alt || siteTitle }] : undefined },
    twitter: { card: "summary_large_image", title, description, images: image ? [image] : undefined },
  };
}

function ProjectImage({ image }: { image: ProjectImage }) {
  return <div className="project-media"><Image src={image.src} alt={image.alt} fill sizes="(max-width: 900px) 90vw, 840px" /></div>;
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject(params);
  const links = [
    { label: "Watch on Loom", url: webUrl(project.loomUrl ?? "") },
    { label: "View on GitHub", url: webUrl(project.githubUrl ?? "") },
    { label: "Open live demo", url: webUrl(project.demoUrl ?? "") },
  ];
  const sections = [
    { title: "Business problem", paragraphs: [project.businessProblem] },
    { title: "System architecture", paragraphs: project.architecture },
    { title: "Engineering decisions", paragraphs: project.engineeringDecisions },
    { title: "Detailed case study", paragraphs: project.caseStudy },
  ];
  const publishedDate = new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(new Date(project.publicationDate));
  return (
    <main className="shell project-page">
      <Link href="/#projects" className="button button-secondary">Back to projects</Link>
      <article>
        <header>
          <p className="eyebrow">{project.category} · <time dateTime={project.publicationDate}>{publishedDate}</time></p>
          <h1>{project.title}</h1>
          <p className="hero-description">{project.description}</p>
          <TechnologyTags technologies={getProjectTechnologies(project)} legacyTools={project.stack} />
        </header>
        {project.coverImage && <ProjectImage image={project.coverImage} />}
        {sections.map(({ title, paragraphs }) => paragraphs.some((paragraph) => paragraph.trim()) && (
          <section key={title} className="project-prose">
            <h2>{title}</h2>
            {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </section>
        ))}
        {!!project.screenshots.length && <section className="project-prose"><h2>Screenshots</h2>{project.screenshots.map((image) => <ProjectImage key={image.src} image={image} />)}</section>}
        {!!project.verifiedMetrics.length && <section className="project-prose"><h2>Verified performance metrics</h2><dl>{project.verifiedMetrics.map(({ label, value, context }) => <div key={label}><dt>{label}</dt><dd><strong>{value}</strong> — {context}</dd></div>)}</dl></section>}
        {links.some(({ url }) => url) && <div className="actions">{links.map(({ label, url }) => url && <a key={label} className="button button-secondary" href={url}>{label}</a>)}</div>}
      </article>
    </main>
  );
}
