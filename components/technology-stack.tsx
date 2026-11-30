import { TechnologyMatrix } from "@/components/technology-matrix";
import { technologies, technologyCategories } from "@/lib/technologies";

const categories = technologyCategories.map(({ id, title }) => ({
  id,
  title: id === "automation" ? "Workflow Automation" : title,
  tools: technologies.filter(({ category }) => category === id)
    .sort((a, b) => a.displayOrder - b.displayOrder),
})).filter(({ tools }) => tools.length > 0);

const counters = [
  { value: categories.reduce((total, { tools }) => total + tools.length, 0), label: "Technologies" },
  { value: categories.length, label: "Categories" },
  { value: 1, label: "Ecosystem" },
];

export function TechStack() {
  return (
    <section className="section shell" id="tech-stack" aria-labelledby="stack-title" tabIndex={-1}>
      <div className="tech-stack">
        <header className="tech-stack-header">
          <div>
            <p className="eyebrow">The technology behind the systems</p>
            <h2 id="stack-title">My GTM Engineering Stack</h2>
          </div>
          <dl className="tech-matrix-counters">
            {counters.map(({ value, label }) => (
              <div key={label}><dt>{label}</dt><dd>{String(value).padStart(2, "0")}</dd></div>
            ))}
          </dl>
        </header>
        <TechnologyMatrix categories={categories} />
      </div>
    </section>
  );
}
