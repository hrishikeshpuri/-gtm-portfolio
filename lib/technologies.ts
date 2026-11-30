export const technologyCategories = [
  { id: "ai-engineering", title: "AI Engineering & Orchestration" },
  { id: "automation", title: "Workflow Automation & Data Orchestration" },
  { id: "prospecting", title: "Prospecting & Contact Intelligence" },
  { id: "enrichment", title: "Data Enrichment & Verification" },
  { id: "research", title: "AI Search & Web Research" },
  { id: "extraction", title: "Web Scraping & Data Extraction" },
  { id: "signals", title: "Company Intelligence & Buying Signals" },
  { id: "outbound", title: "Outbound & Sales Engagement" },
  { id: "infrastructure", title: "Database Infrastructure & AI Retrieval" },
] as const;

export type TechnologyCategory = (typeof technologyCategories)[number]["id"];

export type Technology = {
  id: string;
  name: string;
  category: TechnologyCategory;
  description: string;
  logoPath: `/logos/${string}`;
  websiteUrl: `https://${string}`;
  associatedProjects: readonly string[];
  displayOrder: number;
};

export const technologies = [
  { id: "codex", name: "Codex", category: "ai-engineering",
    description: "AI-powered software engineering and agentic development.", logoPath: "/logos/codex.png",
    websiteUrl: "https://openai.com/codex/", associatedProjects: [], displayOrder: 1 },

  { id: "claude-code", name: "Claude Code", category: "ai-engineering",
    description: "Agentic coding, development and orchestration.", logoPath: "/logos/claude-code.png",
    websiteUrl: "https://claude.com/product/claude-code", associatedProjects: [], displayOrder: 2 },

  { id: "clay", name: "Clay", category: "automation",
    description: "GTM data orchestration and enrichment.", logoPath: "/logos/clay.png",
    websiteUrl: "https://clay.com/", associatedProjects: [], displayOrder: 3 },

  { id: "n8n", name: "n8n", category: "automation",
    description: "Workflow automation and API integrations.", logoPath: "/logos/n8n.png",
    websiteUrl: "https://n8n.io/", associatedProjects: [], displayOrder: 4 },

  { id: "make", name: "Make.com", category: "automation",
    description: "Visual workflow automation and integration.", logoPath: "/logos/make.png",
    websiteUrl: "https://make.com/", associatedProjects: [], displayOrder: 5 },

  { id: "bitscale", name: "Bitscale", category: "automation",
    description: "AI-powered GTM workflows and enrichment.", logoPath: "/logos/bitscale.png",
    websiteUrl: "https://bitscale.ai/", associatedProjects: [], displayOrder: 6 },

  { id: "apollo", name: "Apollo", category: "prospecting",
    description: "B2B prospecting and contact intelligence.", logoPath: "/logos/apollo.png",
    websiteUrl: "https://apollo.io/", associatedProjects: [], displayOrder: 7 },

  { id: "prospeo", name: "Prospeo", category: "prospecting",
    description: "Contact discovery and email verification.", logoPath: "/logos/prospeo.png",
    websiteUrl: "https://prospeo.io/", associatedProjects: [], displayOrder: 8 },

  { id: "wiza", name: "Wiza", category: "prospecting",
    description: "LinkedIn contact discovery and enrichment.", logoPath: "/logos/wiza.png",
    websiteUrl: "https://wiza.co/", associatedProjects: [], displayOrder: 9 },

  { id: "icypeas", name: "Icypeas", category: "prospecting",
    description: "Email finding and verification.", logoPath: "/logos/icypeas.png",
    websiteUrl: "https://icypeas.com/", associatedProjects: [], displayOrder: 10 },

  { id: "ai-ark", name: "AI Ark", category: "prospecting",
    description: "B2B contact and company intelligence.", logoPath: "/logos/ai-ark.svg",
    websiteUrl: "https://ai-ark.com/", associatedProjects: [], displayOrder: 11 },

  { id: "blitz-api", name: "Blitz API", category: "prospecting",
    description: "B2B prospecting and data APIs.", logoPath: "/logos/blitz-api.png",
    websiteUrl: "https://blitz-api.ai/", associatedProjects: [], displayOrder: 12 },

  { id: "airscale", name: "Airscale", category: "prospecting",
    description: "Prospecting and lead generation.", logoPath: "/logos/airscale.svg",
    websiteUrl: "https://airscale.io/", associatedProjects: [], displayOrder: 13 },

  { id: "fullenrich", name: "FullEnrich", category: "enrichment",
    description: "Waterfall contact enrichment.", logoPath: "/logos/fullenrich.svg",
    websiteUrl: "https://fullenrich.com/", associatedProjects: [], displayOrder: 14 },

  { id: "bettercontact", name: "BetterContact", category: "enrichment",
    description: "Contact enrichment and verification.", logoPath: "/logos/bettercontact.png",
    websiteUrl: "https://bettercontact.rocks/", associatedProjects: [], displayOrder: 15 },

  { id: "people-data-labs", name: "People Data Labs", category: "enrichment",
    description: "Person and company data APIs.", logoPath: "/logos/people-data-labs.svg",
    websiteUrl: "https://peopledatalabs.com/", associatedProjects: [], displayOrder: 16 },

  { id: "companyenrich", name: "CompanyEnrich", category: "enrichment",
    description: "Company data enrichment.", logoPath: "/logos/companyenrich.svg",
    websiteUrl: "https://companyenrich.com/", associatedProjects: [], displayOrder: 17 },

  { id: "crustdata", name: "Crustdata", category: "enrichment",
    description: "People and company intelligence.", logoPath: "/logos/crustdata.png",
    websiteUrl: "https://crustdata.com/", associatedProjects: [], displayOrder: 18 },

  { id: "exa", name: "Exa", category: "research",
    description: "Semantic AI search and research.", logoPath: "/logos/exa.svg",
    websiteUrl: "https://exa.ai/", associatedProjects: [], displayOrder: 19 },

  { id: "tavily", name: "Tavily", category: "research",
    description: "AI-powered web search and research.", logoPath: "/logos/tavily.svg",
    websiteUrl: "https://tavily.com/", associatedProjects: [], displayOrder: 20 },

  { id: "parallel", name: "Parallel", category: "research",
    description: "Web research APIs for AI agents.", logoPath: "/logos/parallel.svg",
    websiteUrl: "https://parallel.ai/", associatedProjects: [], displayOrder: 21 },

  { id: "zenrows", name: "ZenRows", category: "extraction",
    description: "Web scraping infrastructure.", logoPath: "/logos/zenrows.svg",
    websiteUrl: "https://zenrows.com/", associatedProjects: [], displayOrder: 22 },

  { id: "firecrawl", name: "Firecrawl", category: "extraction",
    description: "AI-ready web data extraction.", logoPath: "/logos/firecrawl.png",
    websiteUrl: "https://firecrawl.dev/", associatedProjects: [], displayOrder: 23 },

  { id: "apify", name: "Apify", category: "extraction",
    description: "Web scraping and data automation.", logoPath: "/logos/apify.svg",
    websiteUrl: "https://apify.com/", associatedProjects: [], displayOrder: 24 },

  { id: "bright-data", name: "Bright Data", category: "extraction",
    description: "Web data collection infrastructure.", logoPath: "/logos/bright-data.png",
    websiteUrl: "https://brightdata.com/", associatedProjects: [], displayOrder: 25 },

  { id: "theirstack", name: "TheirStack", category: "signals",
    description: "Job posting and technology signals.", logoPath: "/logos/theirstack.png",
    websiteUrl: "https://theirstack.com/", associatedProjects: [], displayOrder: 26 },

  { id: "builtwith", name: "BuiltWith", category: "signals",
    description: "Technographic intelligence.", logoPath: "/logos/builtwith.png",
    websiteUrl: "https://builtwith.com/", associatedProjects: [], displayOrder: 27 },

  { id: "ocean", name: "Ocean.io", category: "signals",
    description: "AI-powered lookalike company discovery.", logoPath: "/logos/ocean.svg",
    websiteUrl: "https://www.ocean.io/", associatedProjects: [], displayOrder: 28 },

  { id: "lemlist", name: "Lemlist", category: "outbound",
    description: "Multichannel outbound campaigns.", logoPath: "/logos/lemlist.png",
    websiteUrl: "https://lemlist.com/", associatedProjects: [], displayOrder: 29 },

  { id: "getsales", name: "GetSales.io", category: "outbound",
    description: "Sales engagement and outreach automation.", logoPath: "/logos/getsales.svg",
    websiteUrl: "https://getsales.io/", associatedProjects: [], displayOrder: 30 },

  { id: "instantly", name: "Instantly", category: "outbound",
    description: "Cold email campaigns, inbox management and email deliverability.", logoPath: "/logos/instantly.png",
    websiteUrl: "https://instantly.ai/", associatedProjects: [], displayOrder: 31 },

  { id: "smartlead", name: "Smartlead", category: "outbound",
    description: "Cold email automation, mailbox management and outbound campaign infrastructure.", logoPath: "/logos/smartlead.png",
    websiteUrl: "https://smartlead.ai/", associatedProjects: [], displayOrder: 32 },

  { id: "pinecone", name: "Pinecone", category: "infrastructure",
    description: "Vector database, semantic search and AI retrieval.", logoPath: "/logos/pinecone.svg",
    websiteUrl: "https://pinecone.io/", associatedProjects: [], displayOrder: 33 },

  { id: "supabase", name: "Supabase", category: "infrastructure",
    description: "PostgreSQL database, backend infrastructure, authentication, storage and vector search.", logoPath: "/logos/supabase.svg",
    websiteUrl: "https://supabase.com/", associatedProjects: [], displayOrder: 34 },
] as const satisfies readonly Technology[];

type TechnologyBadge = { name: string; logoPath?: string };
const projectTechnologies = {
  claygent: { name: "Claygent (Clay capability)" },
  "openai-api": { name: "OpenAI API", logoPath: "/logos/openai-api.svg" },
  python: { name: "Python", logoPath: "/logos/python.png" },
  skrapp: { name: "Skrapp.io", logoPath: "/logos/skrapp.png" },
  sqlite: { name: "SQLite", logoPath: "/logos/sqlite.svg" },
  pandas: { name: "Pandas", logoPath: "/logos/pandas.svg" },
  streamlit: { name: "Streamlit", logoPath: "/logos/streamlit.svg" },
  plotly: { name: "Plotly", logoPath: "/logos/plotly.png" },
  "google-sheets": { name: "Google Sheets", logoPath: "/logos/google-sheets.png" },
  csv: { name: "CSV" },
  "lemlist-export": { name: "Lemlist-compatible exports", logoPath: "/logos/lemlist.png" },
} satisfies Record<string, TechnologyBadge>;

type HomepageTechnologyId = (typeof technologies)[number]["id"];
const experienceTechnologies = {
  heyreach: { name: "HeyReach" },
  claude: { name: "Claude" },
  airtable: { name: "Airtable", logoPath: "/logos/airtable.png" },
  typeform: { name: "Typeform" },
  zapier: { name: "Zapier", logoPath: "/logos/zapier.png" },
  odoo: { name: "Odoo" },
  hubspot: { name: "HubSpot" },
  zoho: { name: "Zoho" },
  zoominfo: { name: "ZoomInfo" },
  "power-bi": { name: "Power BI" },
  tableau: { name: "Tableau" },
  asana: { name: "Asana" },
} satisfies Record<string, TechnologyBadge>;

export type TechnologyId = HomepageTechnologyId | keyof typeof projectTechnologies | keyof typeof experienceTechnologies;

const homepageBadges = Object.fromEntries(
  technologies.map(({ id, name, logoPath }) => [id, { name, logoPath }]),
) as Record<HomepageTechnologyId, TechnologyBadge>;

export const technologyRegistry: Record<TechnologyId, TechnologyBadge> = {
  ...homepageBadges,
  ...projectTechnologies,
  ...experienceTechnologies,
  codex: { ...homepageBadges.codex, name: "OpenAI Codex" },
};
