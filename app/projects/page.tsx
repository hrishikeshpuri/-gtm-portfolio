import type { Metadata } from "next";
import { Projects } from "@/components/projects";
import { absoluteUrl, siteTitle } from "@/lib/site";

const title = `Selected Projects | ${siteTitle}`;
const description = "Intelligent outbound systems, data-driven automation and scalable revenue infrastructure.";
const url = absoluteUrl("/projects");

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images: ["/opengraph-image"] },
};

export default function ProjectsPage() {
  return (
    <main id="main" tabIndex={-1} className="shell project-listing">
      <header>
        <p className="eyebrow">Engineering in Practice</p>
        <h1>Selected Projects</h1>
        <p className="hero-description">{description}</p>
      </header>
      <Projects />
    </main>
  );
}
