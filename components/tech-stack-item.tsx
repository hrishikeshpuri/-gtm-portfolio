"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Technology } from "@/lib/technologies";

export function TechnologyRow({ tool, index }: { tool: Technology; index: number }) {
  const tooltipId = useId();
  const reducedMotion = useReducedMotion();
  const [dismissed, setDismissed] = useState(false);

  return (
    <motion.li className="tech-matrix-row" data-tooltip-dismissed={dismissed}
      onPointerLeave={() => setDismissed(false)}
      initial={reducedMotion ? false : { opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.18, delay: reducedMotion ? 0 : index * 0.035 }}>
      <motion.a href={tool.websiteUrl} target="_blank" rel="noopener noreferrer" aria-describedby={tooltipId}
        initial="rest" animate="rest"
        whileHover={reducedMotion ? undefined : "highlight"} whileFocus={reducedMotion ? undefined : "highlight"}
        onBlur={() => setDismissed(false)}
        onKeyDown={(event) => { if (event.key === "Escape") setDismissed(true); }}>
        <Image className="tech-matrix-row-logo" src={tool.logoPath} alt="" width={20} height={20} unoptimized />
        <span>{tool.name}</span>
        <motion.span className="tech-matrix-arrow" aria-hidden="true"
          variants={{ rest: { x: 0, y: 0 }, highlight: { x: 2, y: -2 } }} transition={{ duration: 0.16 }}>
          <ArrowUpRight size={16} />
        </motion.span>
      </motion.a>
      <span className="tech-matrix-tooltip" id={tooltipId} role="tooltip">{tool.description}</span>
    </motion.li>
  );
}
