import { TechStackItem } from "@/components/tech-stack-item";
import { technologies, technologyCategories, type Technology } from "@/lib/technologies";

export function TechnologyTags({ technologies: tools, legacyTools = [] }: {
  technologies: readonly Technology[];
  legacyTools?: readonly string[];
}) {
  const names = new Set(tools.map(({ name }) => name.toLowerCase()));
  const otherTools = [...new Set(legacyTools.map((tool) => tool.trim()).filter(Boolean))]
    .filter((tool) => !names.has(tool.toLowerCase()));

  return (tools.length > 0 || otherTools.length > 0) && (
    <ul className="tech-tools" aria-label="Technologies">
      {tools.map((tool) => <TechStackItem key={tool.id} tool={tool} />)}
      {otherTools.map((name) => <li className="tech-pill" key={name}>{name}</li>)}
    </ul>
  );
}

function TechStackCategory({ title, tools }: { title: string; tools: readonly Technology[] }) {
  return (
    <section className="tech-category" aria-label={title}>
      <h3>{title}</h3>
      <TechnologyTags technologies={tools} />
    </section>
  );
}

export function TechStack() {
  const categories = technologyCategories.map(({ id, title }) => ({
    id,
    title,
    tools: technologies.filter(({ category }) => category === id)
      .sort((a, b) => a.displayOrder - b.displayOrder),
  })).filter(({ tools }) => tools.length > 0);
  const toolCount = categories.reduce((total, { tools }) => total + tools.length, 0);

  return (
    <section className="section shell" id="tech-stack" aria-labelledby="stack-title" tabIndex={-1}>
      <div className="tech-stack">
        <header className="tech-stack-header">
          <div>
            <h2 id="stack-title">My GTM Engineering Stack</h2>
            <p>The technologies behind my prospecting, enrichment, automation and intelligent revenue systems.</p>
          </div>
          <p className="tech-count">{toolCount} technologies · {categories.length} categories</p>
        </header>
        <div className="tech-categories">
          {categories.map(({ id, title, tools }) => <TechStackCategory key={id} title={title} tools={tools} />)}
        </div>
      </div>
    </section>
  );
}
