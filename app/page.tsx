import Image from "next/image";
import dynamic from "next/dynamic";
import { Bot, Cable, Database, Focus, GitBranch, Mail, MapPin, Phone, TrendingUp, Workflow as WorkflowIcon, Layers3, Download } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Projects } from "@/components/projects";
import { TechnologyStack } from "@/components/technology-stack";
import { Reveal } from "@/components/reveal";
import { emailLink, portfolio, webUrl } from "@/lib/portfolio";
import { publishedProjects } from "@/lib/projects";
import { absoluteUrl, publicAsset } from "@/lib/site";

const Workflow = dynamic(() => import("@/components/workflow").then((module) => module.Workflow));

const capabilities = [
  { title: "GTM Engineering", description: "Connect prospecting, qualification and activation into one revenue workflow.", icon: Focus },
  { title: "AI and LLM Automation", description: "Use structured outputs and review steps for research, qualification and personalization.", icon: Bot },
  { title: "Data Enrichment", description: "Fill and verify account and contact fields with reliable fallbacks.", icon: Database },
  { title: "API Integration", description: "Connect systems with clear handling for rate limits, retries and failures.", icon: Cable },
  { title: "Outbound Infrastructure", description: "Design the handoff from targeting and prospect intelligence to campaign activation.", icon: WorkflowIcon },
  { title: "Workflow Automation", description: "Define triggers, ownership and recovery paths for repeatable processes.", icon: GitBranch },
  { title: "Revenue Operations", description: "Make routing rules, lifecycle stages and pipeline data easier to manage.", icon: TrendingUp },
  { title: "Data Engineering", description: "Structure pipelines around validated inputs and traceable transformations.", icon: Layers3 },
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
  const contacts = [
    { label: portfolio.email, href: emailLink(portfolio.email), icon: Mail },
    { label: portfolio.phone, href: `tel:${portfolio.phone}`, icon: Phone },
    { label: "LinkedIn", href: linkedin },
    { label: "GitHub", href: github },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <a href="#main" className="skip-link">Skip to content</a>
      <Navigation brand={portfolio.brand} name={portfolio.name} hasProjects={publishedProjects.length > 0} />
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
              </div>
            </div>
            {profile ? (
              <figure className="hero-portrait">
                <Image src={profile} alt={portfolio.profile.alt} width={portfolio.profile.width} height={portfolio.profile.height} sizes="(max-width: 520px) 90vw, 470px" preload />
              </figure>
            ) : <Workflow />}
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
          <h2 id="capabilities-title">Core expertise.</h2>
          <div className="capabilities-grid">
            {capabilities.map(({ title, description, icon: Icon }, index) => (
              <Reveal key={title} delay={(index % 4) * 0.055}>
                <article className="card capability">
                  <span className="capability-icon"><Icon size={21} aria-hidden="true" /></span>
                  <h3>{title}</h3><p>{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
        <TechnologyStack groups={portfolio.technologyGroups} legacyTools={portfolio.tools} />
        {profile && <div className="shell section workflow-section"><Workflow /></div>}
        <Projects />
        <section className="shell section contact-section" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
          <div className="contact">
            <h2 id="contact-title">Let&apos;s engineer growth together.</h2>
            <address>
              <ul className="contact-links">
                {contacts.map(({ label, href, icon: Icon }) => href && <li key={label}><a href={href}>{Icon && <Icon size={16} aria-hidden="true" />}{label}</a></li>)}
                <li className="contact-location"><MapPin size={16} aria-hidden="true" />{portfolio.location}</li>
              </ul>
            </address>
          </div>
        </section>
      </main>
      <footer className="shell footer"><span>{portfolio.name}</span><a href="#home">Back to top</a></footer>
    </>
  );
}
