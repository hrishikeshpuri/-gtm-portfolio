import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Bot, Cable, Database, Download, Focus, GitBranch, Layers3, MapPin, TrendingUp, Workflow as WorkflowIcon } from "lucide-react";
import { ContactLink } from "@/components/contact-link";
import { BrandLogo } from "@/components/brand-logo";
import { Navigation } from "@/components/navigation";
import { TechStack } from "@/components/technology-stack";
import { Reveal } from "@/components/reveal";
import { emailLink, portfolio, webUrl } from "@/lib/portfolio";
import { absoluteUrl, publicAsset } from "@/lib/site";

const OrbitalGTMEngine = dynamic(() => import("@/components/orbital-gtm-engine").then((module) => module.OrbitalGTMEngine));

const capabilities = [
  {
    title: "GTM Engineering",
    description: "Architect signal-driven revenue engines that transform fragmented data into intelligent targeting, dynamic segmentation and scalable outbound execution.",
    tags: ["ICP Scoring", "Market Segmentation", "Revenue Intelligence"],
    icon: Focus,
  },
  {
    title: "AI & LLM Orchestration",
    description: "Engineer context-aware AI workflows powered by structured outputs, evidence-backed research, prompt engineering and intelligent decision logic.",
    tags: ["LLM Integration", "AI Agents", "Structured Outputs"],
    icon: Bot,
  },
  {
    title: "Data Enrichment & Intelligence",
    description: "Build multi-provider enrichment waterfalls that maximize data coverage, improve accuracy and optimize API consumption.",
    tags: ["Enrichment Waterfalls", "Data Verification", "Cost Optimization"],
    icon: Database,
  },
  {
    title: "API Integration & Orchestration",
    description: "Connect fragmented technology ecosystems through resilient API integrations, intelligent provider routing and automated failure recovery.",
    tags: ["REST APIs", "Webhooks", "Rate Limiting", "Fallback Logic"],
    icon: Cable,
  },
  {
    title: "Outbound Infrastructure",
    description: "Design signal-triggered outbound engines that combine weighted ICP scoring, dynamic persona selection and contextual AI personalization.",
    tags: ["Buying Signals", "Persona Mapping", "Campaign Logic"],
    icon: WorkflowIcon,
  },
  {
    title: "Workflow Automation",
    description: "Translate complex business logic into event-driven automation systems with conditional branching, intelligent routing and fault-tolerant execution.",
    tags: ["Event-Driven Architecture", "Conditional Logic", "Orchestration"],
    icon: GitBranch,
  },
  {
    title: "Revenue Operations",
    description: "Connect account intelligence, qualification frameworks and lifecycle logic to build a more intelligent revenue operating system.",
    tags: ["Pipeline Intelligence", "Lead Routing", "Lifecycle Management"],
    icon: TrendingUp,
  },
  {
    title: "Data Engineering",
    description: "Transform raw, fragmented datasets into structured intelligence through validated pipelines, entity resolution and traceable data transformations.",
    tags: ["Data Pipelines", "Schema Validation", "Deduplication"],
    icon: Layers3,
  },
];

export default function Home() {
  const linkedin = webUrl(portfolio.linkedin);
  const github = webUrl(portfolio.github);
  const profile = publicAsset(portfolio.profile.src);
  const cv = publicAsset(portfolio.cv);
  const url = absoluteUrl("/");
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolio.name,
    jobTitle: portfolio.title,
    description: portfolio.seoDescription,
    url,
    email: portfolio.email,
    telephone: portfolio.phone,
    address: { "@type": "PostalAddress", addressCountry: "DE" },
    sameAs: [linkedin, github].filter(Boolean),
    image: profile ? absoluteUrl(profile) : undefined,
  };
  const email = emailLink(portfolio.email);
  const phone = `tel:${portfolio.phone.replace(/[\s().-]/g, "")}`;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <a href="#main" className="skip-link">Skip to content</a>
      <Navigation name={portfolio.name} title={portfolio.title} />
      <main id="main" tabIndex={-1}>
        <section className="hero" id="home" aria-labelledby="hero-title" tabIndex={-1}>
          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow"><span className="indicator" /> {portfolio.title} <span className="eyebrow-divider">|</span> Revenue Automation</p>
              <p className="hero-name">{portfolio.name}</p>
              <h1 id="hero-title">{portfolio.headline}</h1>
              <p className="hero-description">{portfolio.description}</p>
              <div className="actions">
                {cv && <a href={cv} download className="button button-primary"><Download size={17} aria-hidden="true" /> Download CV</a>}
                <a href="#contact" className={`button ${cv ? "button-secondary" : "button-primary"}`}>Get in touch</a>
                {(linkedin || github) && <div className="hero-socials" role="group" aria-label="Social profiles">
                  <ContactLink channel="linkedin" href={linkedin} />
                  <ContactLink channel="github" href={github} />
                </div>}
              </div>
              <Link className="project-cta hero-project-link" href="/projects">Explore Projects <span aria-hidden="true">↗</span></Link>
            </div>
            {profile ? (
              <figure className="hero-portrait">
                <Image src={profile} alt={portfolio.profile.alt} width={portfolio.profile.width} height={portfolio.profile.height} sizes="(max-width: 520px) 90vw, 470px" preload />
              </figure>
            ) : <OrbitalGTMEngine />}
          </div>
        </section>
        <section className="section shell about" id="about" aria-labelledby="about-title" tabIndex={-1}>
          <div><p className="eyebrow">About</p><h2 id="about-title">Building revenue infrastructure.</h2></div>
          <div className="about-copy">
            {portfolio.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {cv && <a href={cv} download className="button button-secondary about-download"><Download size={17} aria-hidden="true" /> Download CV</a>}
          </div>
        </section>
        <section className="section shell" id="expertise" aria-labelledby="capabilities-title" tabIndex={-1}>
          <p className="eyebrow">CORE EXPERTISE</p>
          <h2 id="capabilities-title">Beyond automation. Engineered intelligence.</h2>
          <p className="capabilities-intro">Building the systems that connect data, intelligence and revenue execution.</p>
          <div className="capabilities-grid">
            {capabilities.map(({ title, description, tags, icon: Icon }, index) => (
              <Reveal key={title} delay={(index % 4) * 0.055}>
                <article className="card capability">
                  <span className="capability-icon" aria-hidden="true"><Icon size={21} /></span>
                  <h3><span className="capability-number">{String(index + 1).padStart(2, "0")}.</span> {title}</h3>
                  <p>{description}</p>
                  <ul className="capability-tags" aria-label="Tags" role="list">
                    {tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
        <TechStack />
        {profile && <div className="shell section"><OrbitalGTMEngine /></div>}
        <section className="shell section contact-section" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
          <div className="contact">
            <h2 id="contact-title">Let&apos;s engineer growth together.</h2>
            <address>
              <ul className="contact-links">
                <li><ContactLink channel="email" href={email} text={portfolio.email} /></li>
                <li><ContactLink channel="phone" href={phone} text={portfolio.phone} /></li>
                {linkedin && <li><ContactLink channel="linkedin" href={linkedin} text="LinkedIn" /></li>}
                {github && <li><ContactLink channel="github" href={github} text="GitHub" /></li>}
                <li className="contact-location"><MapPin size={16} aria-hidden="true" />{portfolio.location}</li>
              </ul>
            </address>
          </div>
        </section>
      </main>
      <footer className="shell footer">
        <Link href="#home" className="brand footer-brand" aria-label={`${portfolio.name}, home`}>
          <BrandLogo size={32} />
          <span>{portfolio.name}</span>
        </Link>
        <div className="footer-actions">
          <ContactLink channel="email" href={email} />
          <a href="#home">Back to top</a>
        </div>
      </footer>
    </>
  );
}
