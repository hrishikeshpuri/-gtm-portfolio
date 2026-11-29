import { technologyCategories, type TechnologyGroups } from "@/lib/portfolio";

export function TechnologyTags({ tools }: { tools: readonly string[] }) {
  const names = [...new Set(tools.map((tool) => tool.trim()).filter(Boolean))];

  return names.length > 0 && (
    <ul className="tool-list" aria-label="Technologies">
      {names.map((tool) => <li key={tool}>{tool}</li>)}
    </ul>
  );
}

export function TechnologyStack({ groups, legacyTools }: { groups: TechnologyGroups; legacyTools: readonly string[] }) {
  const categories = technologyCategories
    .map(({ key, title }) => ({ title, tools: (groups[key] ?? []).filter((tool) => tool.trim()) }))
    .filter(({ tools }) => tools.length);
  const categorized = new Set(categories.flatMap(({ tools }) => tools.map((tool) => tool.trim().toLowerCase())));
  const uncategorized = legacyTools.filter((tool) => tool.trim() && !categorized.has(tool.trim().toLowerCase()));
  if (!categories.length && !uncategorized.length) return null;

  return (
    <section className="card stack-panel shell" aria-labelledby="stack-title">
      <h2 id="stack-title">Technology stack</h2>
      {categories.length > 0 && (
        <div className="stack-groups">
          {categories.map(({ title, tools }) => (
            <div key={title} className="stack-group"><h3>{title}</h3><TechnologyTags tools={tools} /></div>
          ))}
        </div>
      )}
      <TechnologyTags tools={uncategorized} />
    </section>
  );
}
