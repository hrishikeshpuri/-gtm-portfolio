import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { SiteContact, SiteFooter } from "@/components/site-contact";
import { portfolio } from "@/lib/portfolio";
import { absoluteUrl } from "@/lib/site";
import "./background.css";

type BackgroundRoute = "experience" | "education";

export function backgroundMetadata(page: BackgroundRoute, label: string, description: string): Metadata {
  const title = `${label} | ${portfolio.name} — ${portfolio.title}`;
  const url = absoluteUrl(`/${page}`);
  const image = { url: absoluteUrl("/opengraph-image"), alt: `${portfolio.name} — ${portfolio.title}` };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", images: [{ ...image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function BackgroundPage({ page, label, eyebrow, heading, subtitle, children }: {
  page: BackgroundRoute;
  label: string;
  eyebrow: string;
  heading: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Navigation name={portfolio.name} title={portfolio.title} page={page} />
      <main id="main" tabIndex={-1}>
        <div className="shell background-page">
          <nav aria-label="Breadcrumb">
            <ol className="background-crumbs">
              <li><Link href="/">Home</Link></li>
              <li><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">{label}</span></li>
            </ol>
          </nav>
          <header className="background-header">
            <p className="eyebrow">{eyebrow}</p>
            <h1>{heading}</h1>
            <p className="hero-description">{subtitle}</p>
          </header>
          {children}
        </div>
        <SiteContact />
      </main>
      <SiteFooter />
    </>
  );
}
