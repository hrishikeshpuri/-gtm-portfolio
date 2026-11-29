import { Database, ListFilter, Radar, Send, Sparkles, type LucideIcon } from "lucide-react";
import type { TechnologyId } from "@/lib/technologies";

export type WorkflowStage = {
  id: string;
  stageNumber: string;
  name: string;
  description: string;
  icon: LucideIcon;
  capabilities: readonly string[];
  technologyIds: readonly TechnologyId[];
  displayOrder: number;
};

export const workflowStages = ([
  {
    id: "discover", stageNumber: "01", name: "Discover", icon: Radar, displayOrder: 1,
    description: "Identify accounts that match the target profile and discover relevant decision-makers.",
    capabilities: ["Ideal customer profile targeting", "Account discovery", "Contact identification", "Company and market intelligence"],
    technologyIds: ["apollo", "prospeo", "theirstack"],
  },
  {
    id: "enrich", stageNumber: "02", name: "Enrich", icon: Database, displayOrder: 2,
    description: "Transform incomplete company and contact records into verified, actionable intelligence.",
    capabilities: ["Waterfall data enrichment", "Contact information discovery", "Email verification", "Company data enrichment"],
    technologyIds: ["fullenrich", "bettercontact", "clay"],
  },
  {
    id: "qualify", stageNumber: "03", name: "Qualify", icon: ListFilter, displayOrder: 3,
    description: "Evaluate account relevance, ICP alignment and buying signals to prioritize outreach.",
    capabilities: ["ICP fit assessment", "Account scoring", "Buying signal detection", "Lead prioritization"],
    technologyIds: ["clay", "crustdata", "builtwith"],
  },
  {
    id: "personalize", stageNumber: "04", name: "Personalize", icon: Sparkles, displayOrder: 4,
    description: "Transform account research and contextual intelligence into relevant outreach messaging.",
    capabilities: ["AI-powered research", "Contextual personalization", "Message generation", "Account-specific messaging"],
    technologyIds: ["codex", "claude-code", "exa"],
  },
  {
    id: "activate", stageNumber: "05", name: "Activate", icon: Send, displayOrder: 5,
    description: "Activate qualified and personalized prospects through coordinated outbound campaigns.",
    capabilities: ["Cold email automation", "Multichannel outreach", "Campaign orchestration", "Sequence management"],
    technologyIds: ["instantly", "smartlead", "lemlist"],
  },
] satisfies WorkflowStage[]).sort((first, second) => first.displayOrder - second.displayOrder);
