import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { publishedProjects, projectPath } from "@/lib/projects";
import { publicAsset } from "@/lib/site";
import { ProjectThumbnail } from "./project-thumbnail";
import { ProjectTechnologyPills } from "./project-technology-pills";

export function Projects() {
  return (
    <div className="project-grid">
      {publishedProjects.map((project, index) => (
        <article key={project.slug}>
          <Link href={projectPath(project.slug)} className="card project-card">
            <div className="project-media">
              <ProjectThumbnail src={project.thumbnail && publicAsset(project.thumbnail)} sizes="(max-width: 720px) 90vw, 560px" eager={index === 0} />
            </div>
            <div className="project-card-copy">
              <p className="project-meta"><span>Project {project.id}</span><span>{project.category}</span></p>
              <h2>{project.title}</h2>
              <p>{project.shortDescription}</p>
              <ProjectTechnologyPills ids={project.technologyIds} />
              <span className="project-cta">View Project <ArrowUpRight size={16} aria-hidden="true" /></span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
