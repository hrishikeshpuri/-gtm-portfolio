export const technologyCategories = [
  { key: "data", title: "Data and enrichment" },
  { key: "development", title: "AI and development" },
  { key: "automation", title: "Automation" },
  { key: "outbound", title: "Outbound infrastructure" },
  { key: "reporting", title: "CRM and reporting" },
] as const;

export type TechnologyGroups = Partial<Record<(typeof technologyCategories)[number]["key"], string[]>>;

export const portfolio = {
  name: "Hrishikesh Puri",
  brand: "HP.",
  title: "GTM Engineer",
  location: "Germany",
  email: "hrishikeshpuri.de@gmail.com",
  phone: "+4915258714088",
  linkedin: "https://www.linkedin.com/in/hrishikeshpuri/",
  github: "https://github.com/hrishikeshpuri",
  profile: { src: "/images/profile.png", alt: "Professional portrait of Hrishikesh Puri", width: 909, height: 1056 },
  cv: "/documents/Hrishikesh-Puri-CV.pdf",
  headline: "Engineering the systems behind scalable growth.",
  description: "Building intelligent revenue infrastructure through AI, automation, data enrichment and outbound engineering.",
  seoDescription: "GTM Engineer based in Germany, focused on AI automation, data enrichment, outbound engineering and scalable revenue infrastructure.",
  about: [
    "I focus on engineering intelligent go-to-market systems that connect data, automation and AI.",
    "My approach combines API integrations, prospect intelligence, data enrichment and workflow automation to build scalable revenue infrastructure.",
    "I am interested in solving complex GTM challenges through modular systems, reliable data pipelines and measurable engineering outcomes.",
  ],
  technologyGroups: {} as TechnologyGroups,
  tools: [] as string[],
};

export function webUrl(value: string) {
  try {
    const url = new URL(value);
    if (["http:", "https:"].includes(url.protocol) && !url.username && !url.password) return url.href;
  } catch {
    return undefined;
  }
}

export function emailLink(value: string) {
  return /^[^\s@?#%]+@[^\s@?#%]+\.[^\s@?#%]+$/.test(value)
    ? `mailto:${encodeURIComponent(value).replace("%40", "@")}`
    : undefined;
}
