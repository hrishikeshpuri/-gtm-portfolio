import type { TechnologyId } from "./technologies";

interface Achievement {
  value: number;
  suffix?: "%" | "+";
  label: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  employmentType?: string;
  domain?: string;
  location: string;
  country: string;
  startDate: string;
  endDate?: string;
  employmentStatus: "unconfirmed" | "current" | "ended";
  summary: string;
  contributionHighlights: string;
  logoPath?: `/logos/companies/${string}`;
  technologyIds: readonly TechnologyId[];
  expertiseTags?: readonly string[];
  achievements?: readonly Achievement[];
  achievementScope?: string;
  workflow?: readonly TechnologyId[];
  displayOrder: number;
}

export const experiences: readonly Experience[] = [
  {
    id: "ai-bonding",
    company: "AI Bonding GmbH",
    role: "SDR & GTM Engineer",
    employmentType: "Working Student",
    location: "Berlin, Germany",
    country: "Germany",
    startDate: "2025-12",
    employmentStatus: "unconfirmed",
    summary: "Engineered AI-powered outbound workflows connecting account discovery, ICP segmentation, data enrichment and multichannel activation. Automated research and lead data pipelines to improve operational efficiency and data reliability.",
    contributionHighlights: "Built automated B2B GTM workflows, developed ICP frameworks and buyer personas, supported AI-powered research, and managed personalized email and LinkedIn outreach.",
    logoPath: "/logos/companies/ai-bonding.jpeg",
    technologyIds: ["clay", "n8n", "instantly", "heyreach", "claude", "airtable", "typeform"],
    achievements: [
      { value: 850, suffix: "+", label: "Responses processed" },
      { value: 92, suffix: "%", label: "Data accuracy" },
      { value: 70, suffix: "%", label: "Reduction in manual handling" },
    ],
    achievementScope: "Résumé-reported results for automated lead and research data pipelines.",
    displayOrder: 1,
  },
  {
    id: "camphire",
    company: "Camphire GmbH",
    role: "Sales Operations",
    employmentType: "Working Student",
    location: "Berlin, Germany",
    country: "Germany",
    startDate: "2025-10",
    endDate: "2025-12",
    employmentStatus: "ended",
    summary: "Built signal-driven prospecting systems combining ICP filtering, lead scoring, decision-maker intelligence and founder-led outbound campaigns.",
    contributionHighlights: "Standardized and validated prospect databases, supported personalized outreach sequences, and improved the consistency of CRM data.",
    technologyIds: ["clay", "instantly"],
    expertiseTags: ["ICP Scoring", "Buying Signals", "Decision-Maker Mapping", "Data Quality"],
    displayOrder: 2,
  },
  {
    id: "7dayschic",
    company: "7Dayschic",
    role: "Sales Operations",
    employmentType: "Internship",
    location: "London, United Kingdom",
    country: "United Kingdom",
    startDate: "2025-08",
    endDate: "2025-10",
    employmentStatus: "ended",
    summary: "Developed an automated market intelligence pipeline for the DACH IT services sector, connecting data discovery, validation and structured prospect databases.",
    contributionHighlights: "Integrated webhook-based data transfers, scheduled automation, conditional filtering and deduplication to support continuous market research and lead generation.",
    logoPath: "/logos/companies/7dayschic.jpeg",
    technologyIds: ["clay", "zapier", "airtable", "odoo"],
    expertiseTags: ["Webhooks", "Data Validation"],
    workflow: ["clay", "zapier", "airtable"],
    displayOrder: 3,
  },
  {
    id: "acceligize",
    company: "Acceligize",
    role: "Lead Generation Executive",
    domain: "Marketing & Advertising",
    location: "Pune, India",
    country: "India",
    startDate: "2022-03",
    endDate: "2022-07",
    employmentStatus: "ended",
    summary: "Executed international B2B demand generation campaigns, combining lead qualification, CRM-driven outreach and campaign intelligence to support qualified pipeline development.",
    contributionHighlights: "Supported campaigns across NORDICS, LATAM, EMEA, APAC and BENELUX markets while analyzing conversion rates and cost per lead to identify campaign optimization opportunities.",
    logoPath: "/logos/companies/acceligize.webp",
    technologyIds: ["hubspot", "zoho", "apollo", "zoominfo"],
    expertiseTags: ["BANT Qualification", "Campaign Analytics"],
    displayOrder: 4,
  },
  {
    id: "unbound-b2b",
    company: "Unbound B2B",
    role: "Advisor — Lead Generation",
    domain: "Marketing & Advertising",
    location: "Pune, India",
    country: "India",
    startDate: "2021-11",
    endDate: "2022-01",
    employmentStatus: "ended",
    summary: "Connected targeted prospect research, lead qualification and CRM operations to support structured B2B customer acquisition.",
    contributionHighlights: "Supported marketing campaigns, maintained accurate prospect databases and coordinated qualified lead handoffs between marketing and sales teams.",
    logoPath: "/logos/companies/unbound-b2b.png",
    technologyIds: [],
    expertiseTags: ["B2B Prospecting", "CRM Operations", "Lead Qualification", "Market Research", "Sales Enablement"],
    displayOrder: 5,
  },
  {
    id: "nst-enterprise",
    company: "N.S.T. Enterprise",
    role: "Project Management Trainee",
    domain: "Business Development",
    location: "Guwahati, India",
    country: "India",
    startDate: "2019-08",
    endDate: "2021-02",
    employmentStatus: "ended",
    summary: "Coordinated business development projects, cross-functional teams and client delivery while building business intelligence dashboards for campaign and pipeline performance.",
    contributionHighlights: "Built dashboards to track campaign ROI, client retention and sales pipeline performance. Supported client proposals, project budgets and resource coordination.",
    technologyIds: ["power-bi", "tableau", "asana", "hubspot"],
    expertiseTags: ["Project Management", "Business Intelligence"],
    displayOrder: 6,
  },
];
