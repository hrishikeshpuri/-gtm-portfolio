import type { ReactNode } from "react";
import { Navigation } from "@/components/navigation";
import { portfolio } from "@/lib/portfolio";

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Navigation brand={portfolio.brand} name={portfolio.name} projectsPage />
      {children}
    </>
  );
}
