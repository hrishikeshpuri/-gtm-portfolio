"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Bot, Braces, Database, Radar, Search, Send, Sparkles, UsersRound, Workflow } from "lucide-react";
import { TechnologyRow } from "./tech-stack-item";
import type { Technology, TechnologyCategory } from "@/lib/technologies";

const categoryDetails = {
  "ai-engineering": { icon: Bot, description: "Develop, research and orchestrate GTM workflows with AI coding agents." },
  automation: { icon: Workflow, description: "Connect data sources and automate repeatable steps across the GTM workflow." },
  prospecting: { icon: UsersRound, description: "Find relevant accounts and the people who make buying decisions." },
  enrichment: { icon: Sparkles, description: "Complete company and contact records, validate email addresses and fill gaps with enrichment waterfalls." },
  research: { icon: Search, description: "Find web evidence to support account research and personalized outreach." },
  extraction: { icon: Braces, description: "Turn websites into structured data for research and enrichment." },
  signals: { icon: Radar, description: "Use hiring, technology and company patterns to identify accounts worth prioritizing." },
  outbound: { icon: Send, description: "Prepare, sequence and manage outbound outreach across channels." },
  infrastructure: { icon: Database, description: "Store GTM data and retrieve relevant context for AI workflows." },
};

type Category = { id: TechnologyCategory; title: string; tools: readonly Technology[] };

function TechnologyCategoryCard({ category, selected, id, panelId, select, onKeyDown }: {
  category: Category;
  selected: boolean;
  id: string;
  panelId: string;
  select: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
}) {
  const Icon = categoryDetails[category.id].icon;
  const reducedMotion = useReducedMotion();
  return (
    <motion.button type="button" role="tab" className="tech-matrix-card" id={id}
      aria-selected={selected} aria-controls={panelId} tabIndex={selected ? 0 : -1}
      onClick={select} onKeyDown={onKeyDown}
      whileHover={reducedMotion ? undefined : { y: -3 }} transition={{ duration: 0.18 }}>
      <span className="tech-matrix-card-top">
        <Icon size={17} aria-hidden="true" />
        <span className="tech-matrix-card-count" aria-label={`${category.tools.length} technologies`}>{String(category.tools.length).padStart(2, "0")}</span>
      </span>
      <span className="tech-matrix-card-title">{category.title}</span>
      <span className="tech-matrix-previews" aria-hidden="true">
        {category.tools.slice(0, 4).map((tool) => (
          <Image key={tool.id} src={tool.logoPath} alt="" width={16} height={16} unoptimized />
        ))}
      </span>
    </motion.button>
  );
}

function TechnologyDetailPanel({ category, id, tabId }: { category: Category; id: string; tabId: string }) {
  const { icon: Icon, description } = categoryDetails[category.id];
  const reducedMotion = useReducedMotion();
  return (
    <section className="tech-matrix-panel" role="tabpanel" id={id} aria-labelledby={tabId}>
      <motion.div key={category.id} initial={reducedMotion ? false : { opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.2 }}>
        <header className="tech-matrix-panel-header">
          <span className="tech-matrix-panel-icon"><Icon size={20} aria-hidden="true" /></span>
          <div><h3>{category.title}</h3><p>{description}</p></div>
        </header>
        <ul className="tech-matrix-rows" aria-label="Technologies">
          {category.tools.map((tool, index) => <TechnologyRow key={tool.id} tool={tool} index={index} />)}
        </ul>
      </motion.div>
    </section>
  );
}

export function TechnologyMatrix({ categories }: { categories: readonly Category[] }) {
  const [selected, setSelected] = useState(0);
  const matrix = useRef<HTMLDivElement>(null);
  const uid = useId();
  const panelId = `${uid}-panel`;
  const tabId = (index: number) => `${uid}-category-${index}`;

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const grid = matrix.current;
    if (!grid) return;
    const columns = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
    const last = categories.length - 1;
    let next = index;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % categories.length; break;
      case "ArrowLeft": next = (index + last) % categories.length; break;
      case "ArrowDown": next = Math.min(index + columns, last); break;
      case "ArrowUp": next = Math.max(index - columns, 0); break;
      case "Home": next = 0; break;
      case "End": next = last; break;
      default: return;
    }
    event.preventDefault();
    setSelected(next);
    grid.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  }

  if (!categories.length) return null;

  return (
    <>
      <div className="tech-matrix-grid" ref={matrix} role="tablist" aria-label="Technology categories">
        {categories.map((category, index) => (
          <TechnologyCategoryCard key={category.id} category={category} selected={index === selected}
            id={tabId(index)} panelId={panelId} select={() => setSelected(index)}
            onKeyDown={(event) => move(event, index)} />
        ))}
      </div>
      <TechnologyDetailPanel category={categories[selected]} id={panelId} tabId={tabId(selected)} />
    </>
  );
}
