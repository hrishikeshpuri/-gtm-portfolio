import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { technologies, type Technology } from "@/lib/technologies";
import { workflowStages, type WorkflowStage } from "@/lib/workflow";


const toolsById = new Map<string, Technology>(technologies.map((tool) => [tool.id, tool]));
const total = String(workflowStages.length).padStart(2, "0");

function TechnologyPill({ tool }: { tool: Technology }) {
  const [logoFailed, setLogoFailed] = useState(false);
  return (
    <li className="orbital-tool">
      {tool.logoPath && !logoFailed && (
        <Image src={tool.logoPath} alt="" width={16} height={16} unoptimized onError={() => setLogoFailed(true)} />
      )}
      {tool.name}
    </li>
  );
}

export function WorkflowDetailPanel({ id, stage, animated, announce }: {
  id: string; stage: WorkflowStage; animated: boolean; announce: boolean;
}) {
  return (
    <div id={id} className="orbital-detail">
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announce ? `Stage ${stage.stageNumber} of ${total}. ${stage.name}. ${stage.description}` : ""}
      </p>
      <motion.div
        key={stage.id}
        initial={animated ? { opacity: 0, y: 5 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: animated ? 0.24 : 0 }}
      >
        <p className="orbital-counter">{stage.stageNumber} <span>/ {total}</span></p>
        <h3>{stage.name}</h3>
        <p className="orbital-description">{stage.description}</p>
        <h4>Key capabilities</h4>
        <ul className="orbital-capabilities">
          {stage.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
        </ul>
        <h4>Example technologies</h4>
        <ul className="orbital-tools">
          {stage.technologyIds.map((id) => {
            const tool = toolsById.get(id);
            return tool ? <TechnologyPill key={id} tool={tool} /> : null;
          })}
        </ul>
      </motion.div>
    </div>
  );
}

export function WorkflowControls({
  mode, reduced, advancing, stageId, onPrevious, onNext, onAdvance, onToggle, onResume,
}: {
  mode: "auto" | "manual" | "paused";
  reduced: boolean;
  advancing: boolean;
  stageId: string;
  onPrevious: () => void;
  onNext: () => void;
  onAdvance: () => void;
  onToggle: () => void;
  onResume: () => void;
}) {
  const paused = mode === "paused";
  return (
    <div className="orbital-controls" role="group" aria-label="Workflow controls">
      <button type="button" onClick={onPrevious} aria-label="Previous stage"><ArrowLeft size={16} /></button>
      <button type="button" onClick={onNext} aria-label="Next stage"><ArrowRight size={16} /></button>
      {!reduced && (
        <button type="button" className="orbital-play" onClick={onToggle} aria-label={paused ? "Play animation" : "Pause animation"}>
          {paused ? <Play size={15} /> : <Pause size={15} />}
          <span>{paused ? "Play" : "Pause"}</span>
        </button>
      )}
      {!reduced && mode === "manual" && (
        <button type="button" className="orbital-resume" onClick={onResume}>Resume cycle</button>
      )}
      {!reduced && mode === "auto" && (
        <svg className="orbital-progress" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="10" />
          <circle key={stageId} cx="14" cy="14" r="10" pathLength="100" className="orbital-countdown"
            data-running={advancing} onAnimationEnd={onAdvance} />
        </svg>
      )}
    </div>
  );
}
