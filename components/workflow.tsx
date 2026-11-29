"use client";

import { useState } from "react";
import { Database, Radar, ScanLine, PenLine, Send, Workflow as WorkflowIcon } from "lucide-react";

const stages = [
  { name: "Discover", icon: Radar, detail: "Identify accounts that match the target profile and find the people relevant to the outreach." },
  { name: "Enrich", icon: Database, detail: "Fill missing account and contact fields and verify the details required for outreach." },
  { name: "Qualify", icon: ScanLine, detail: "Apply fit criteria and use structured AI outputs to assess prospects before they enter a campaign." },
  { name: "Personalize", icon: PenLine, detail: "Use verified account context to draft an opening and angle relevant to the recipient." },
  { name: "Activate", icon: Send, detail: "Route approved prospects and their outreach to the appropriate outbound workflow." },
];

export function Workflow() {
  const [selected, setSelected] = useState(0);

  return (
    <figure className="workflow">
      <figcaption><span><WorkflowIcon size={17} aria-hidden="true" /> Outbound workflow</span><span>Architecture diagram</span></figcaption>
      <div className="workflow-body">
        <svg className="workflow-connections" viewBox="0 0 44 250" preserveAspectRatio="none" aria-hidden="true">
          <path className="workflow-rail" d="M12 25V225 M12 25H44 M12 75H44 M12 125H44 M12 175H44 M12 225H44" />
          <path key={selected} className="flow-line" d={`M12 25V${25 + selected * 50}H44`} pathLength="100" />
          {stages.map(({ name }, index) => (
            <circle key={name} data-active={index === selected} cx="12" cy={25 + index * 50} r="4" />
          ))}
        </svg>
        <ol className="workflow-stages" aria-label="Workflow stages">
          {stages.map(({ name, icon: Icon }, index) => (
            <li key={name}>
              <button type="button" aria-pressed={index === selected} aria-controls="workflow-detail" onClick={() => setSelected(index)}>
                <Icon size={17} aria-hidden="true" /> {name}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="workflow-detail" id="workflow-detail" aria-live="polite" aria-atomic="true">
        <strong>{stages[selected].name}</strong>
        <p>{stages[selected].detail}</p>
      </div>
    </figure>
  );
}
