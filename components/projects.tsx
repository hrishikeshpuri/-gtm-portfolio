import Image from "next/image";
import Link from "next/link";
import { publishedProjects, projectPath } from "@/lib/projects";
import { getProjectTechnologies } from "@/lib/technologies";
import { TechnologyTags } from "./technology-stack";

export function Projects() {
  if (!publishedProjects.length) return null;

  return (
    <section className="section shell" id="projects" aria-labelledby="projects-title" tabIndex={-1}>
      <h2 id="projects-title">Projects</h2>
      <div className="project-grid">
        {publishedProjects.map((project) => (
          <article className="card project-card" key={project.slug}>
            {project.coverImage && <div className="project-media"><Image src={project.coverImage.src} alt={project.coverImage.alt} fill sizes="(max-width: 720px) 90vw, 550px" /></div>}
            <div className="project-card-copy">
              <p className="project-meta">{project.category}</p>
              <h3><Link href={projectPath(project.slug)}>{project.title}</Link></h3>
              <p>{project.description}</p>
              <TechnologyTags technologies={getProjectTechnologies(project)} legacyTools={project.stack} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
