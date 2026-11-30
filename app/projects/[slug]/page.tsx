import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { LoomVideo } from "@/components/loom-video";
import { PDFCaseStudyCarousel } from "@/components/pdf-case-study-carousel";
import { ProjectTechnologyPills } from "@/components/project-technology-pills";
import { loomEmbedUrl, publishedProjects, projectPath } from "@/lib/projects";
import { webUrl } from "@/lib/portfolio";
import { absoluteUrl, publicAsset, siteTitle } from "@/lib/site";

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
  const title = `${project.seo.title} | ${siteTitle}`;
  const description = project.seo.description;
  const thumbnail = project.thumbnail && publicAsset(project.thumbnail);
  const image = absoluteUrl(thumbnail || "/opengraph-image");
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description, url, images: [{ url: image, alt: project.title }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject(params);
  const thumbnail = project.thumbnail && publicAsset(project.thumbnail);
  const pdf = project.caseStudyPdf && publicAsset(project.caseStudyPdf);
  const embed = loomEmbedUrl(project.loomUrl);
  const index = publishedProjects.indexOf(project);
  const previous = publishedProjects[index - 1];
  const next = publishedProjects[index + 1];
  const resources = [
    { label: "View on GitHub", url: webUrl(project.githubUrl ?? "") },
    { label: "Open live demo", url: webUrl(project.liveDemoUrl ?? "") },
  ];

  return (
    <main id="main" tabIndex={-1} className="shell project-page">
      <Link href="/projects" className="project-cta"><ArrowLeft size={16} aria-hidden="true" /> Back to Projects</Link>
      <article>
        <header>
          <p className="eyebrow">{project.category}</p>
          <h1>{project.title}</h1>
          <p className="hero-description">{project.description}</p>
        </header>
        {embed ? <LoomVideo key={project.slug} title={project.title} thumbnail={thumbnail} shareUrl={project.loomUrl} embedUrl={embed} /> : <p>Video unavailable.</p>}
        {pdf && <PDFCaseStudyCarousel file={pdf} title={project.caseStudyTitle || "Case study"} />}
        <section className="project-prose">
          <h2>System capabilities</h2>
          {project.featureHighlights && (
            <dl className="project-highlights">
              {project.featureHighlights.map(({ value, label }) => (
                <div className="card" key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          )}
          <ul className="project-capabilities">
            {project.capabilities.map((capability) => (
              <li className="card" key={capability}><Check size={17} aria-hidden="true" />{capability}</li>
            ))}
          </ul>
        </section>
        <section className="project-prose">
          <h2>Technology stack</h2>
          <div className="project-stack">
            {project.technologyCategories.map(({ title, ids }) => (
              <div className="card" key={title}>
                <h3>{title}</h3>
                <ProjectTechnologyPills ids={ids} />
              </div>
            ))}
          </div>
        </section>
        {project.engineeringPhilosophy && (
          <section className="project-prose project-philosophy">
            <h2>Engineering philosophy</h2>
            <p>{project.engineeringPhilosophy}</p>
          </section>
        )}
        {resources.some(({ url }) => url) && (
          <section className="project-prose">
            <h2>Project resources</h2>
            <div className="actions">
              {resources.map(({ label, url }) => url && <a key={label} className="button button-secondary" href={url}>{label}</a>)}
            </div>
          </section>
        )}
      </article>
      {(previous || next) && <nav className="project-neighbors" aria-label="More projects">
        {previous && <Link className="project-cta" href={projectPath(previous.slug)}><ArrowLeft size={16} aria-hidden="true" /> {previous.title}</Link>}
        {next && <Link className="project-cta" rel="next" href={projectPath(next.slug)}>{next.title} <ArrowRight size={16} aria-hidden="true" /></Link>}
      </nav>}
    </main>
  );
}
