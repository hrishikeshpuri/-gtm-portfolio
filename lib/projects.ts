import type { TechnologyId } from "@/lib/technologies";

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: string;
  status: "draft" | "published";
  shortDescription: string;
  description: string;
  thumbnail?: string;
  loomUrl: string;
  technologyIds: readonly TechnologyId[];
  technologyCategories: readonly { title: string; ids: readonly TechnologyId[] }[];
  capabilities: readonly string[];
  featureHighlights?: readonly { value: string; label: string }[];
  engineeringPhilosophy?: string;
  caseStudyPdf?: string;
  caseStudyTitle?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  displayOrder: number;
  seo: { title: string; description: string };
};

export const projects: Project[] = [
  {
    id: "01",
    slug: "clay-outbound-engine",
    title: "End-to-End GTM Outbound Engine",
    category: "Outbound Automation",
    status: "published",
    displayOrder: 1,
    shortDescription: "A Clay-powered outbound system combining account enrichment, decision-maker discovery, 12-point ICP scoring, buying signals and AI personalization.",
    description: "A complete Clay-powered outbound workflow designed to transform raw company data into qualified, personalized and campaign-ready prospects through intelligent enrichment, buying signals and AI-driven research.",
    loomUrl: "https://www.loom.com/share/ea09dc57337249429c442844afc48cc4",
    thumbnail: "/projects/clay-outbound-engine/thumbnail.webp",
    technologyIds: ["clay", "claygent"],
    technologyCategories: [{ title: "Outbound Automation", ids: ["clay", "claygent"] }],
    capabilities: [
      "Company data cleaning and enrichment",
      "Prioritized decision-maker discovery across GTM, Sales and Marketing, and Founders and CEOs",
      "12-point ICP qualification and scoring with lookup tables and formulas",
      "Hiring, funding, leadership changes and technology-fit buying signals",
      "Claygent-powered company and prospect research",
      "AI-generated subject lines, initial emails and follow-up messages",
      "Campaign-ready contact data preparation",
    ],
    seo: {
      title: "End-to-End GTM Outbound Engine",
      description: "See how a Clay-powered outbound workflow enriches accounts, finds decision-makers, scores ICP fit and prepares personalized outreach.",
    },
  },
  {
    id: "02",
    slug: "item-revenue-engine",
    title: "Item Revenue Engine",
    category: "Revenue Intelligence & AI Automation",
    status: "published",
    displayOrder: 2,
    shortDescription: "A multi-provider revenue intelligence engine integrating account discovery, buying signals, enrichment waterfalls, AI personalization and interactive analytics.",
    description: "An end-to-end revenue intelligence system that combines multi-provider data discovery, intelligent account qualification, evidence-backed AI personalization and cost-optimized enrichment waterfalls into a scalable outbound engine.",
    loomUrl: "https://www.loom.com/share/30a2dfce78334684b6204907abcb6cb9",
    thumbnail: "/projects/item-revenue-engine/thumbnail.webp",
    technologyIds: ["codex", "python", "prospeo", "firecrawl", "streamlit"],
    technologyCategories: [
      { title: "Development & AI", ids: ["codex", "openai-api", "python"] },
      { title: "Account Discovery", ids: ["prospeo", "blitz-api", "ocean", "exa"] },
      { title: "Company Enrichment", ids: ["companyenrich", "people-data-labs"] },
      { title: "Website Scraping & Research", ids: ["firecrawl", "zenrows", "bright-data", "tavily", "parallel"] },
      { title: "Buying Signal Intelligence", ids: ["theirstack", "crustdata", "builtwith"] },
      { title: "Contact & Email Enrichment", ids: ["prospeo", "blitz-api", "icypeas", "skrapp", "wiza", "fullenrich", "bettercontact"] },
      { title: "Database & Data Processing", ids: ["sqlite", "pandas"] },
      { title: "Dashboard & Visualization", ids: ["streamlit", "plotly"] },
      { title: "Data Management & Campaign Exports", ids: ["google-sheets", "csv", "lemlist-export"] },
    ],
    capabilities: [
      "Multi-provider account discovery", "Intelligent company enrichment",
      "Website scraping and research", "Buying signal detection",
      "Weighted ICP qualification and scoring", "Dynamic persona selection",
      "Multi-provider decision-maker discovery", "Email enrichment and verification waterfalls",
      "Evidence-backed AI personalization", "Six targeted outbound campaign plays",
      "Personalized four-step email sequences", "API cost optimization",
      "Provider performance analytics", "Interactive revenue intelligence dashboard",
    ],
    featureHighlights: [
      { value: "6", label: "Targeted campaign plays" },
      { value: "4-step", label: "Personalized email sequences" },
    ],
    engineeringPhilosophy: "Engineering the intelligence behind every revenue decision — prioritizing data quality, relevance, cost efficiency and scalability over simply connecting more tools.",
    seo: {
      title: "Item Revenue Engine",
      description: "Explore a multi-provider revenue intelligence system for account discovery, scoring, enrichment waterfalls and evidence-backed AI outreach.",
    },
  },
];

const slugs = new Set<string>();
for (const { slug } of projects) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slugs.has(slug)) {
    throw new Error(`Project slugs must be unique and URL-safe: ${slug}`);
  }
  slugs.add(slug);
}

export const publishedProjects = projects.filter(({ status }) => status === "published")
  .sort((a, b) => a.displayOrder - b.displayOrder);

export function projectPath(slug: string) {
  return `/projects/${slug}`;
}

export function loomEmbedUrl(shareUrl: string) {
  const match = /^https:\/\/www\.loom\.com\/share\/([a-f0-9]{32})$/.exec(shareUrl);
  return match ? `https://www.loom.com/embed/${match[1]}?autoplay=0` : undefined;
}
