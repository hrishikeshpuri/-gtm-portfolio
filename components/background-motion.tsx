"use client";

import { animate, motion, useReducedMotion, useScroll } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useId, useRef, useState, type ReactNode } from "react";
import { cefrLevels, type CefrLevel } from "@/lib/education";

export function Timeline({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 75%"] });

  return (
    <ol ref={ref} className="career-timeline">
      <li className="career-track" aria-hidden="true">
        <motion.span style={{ scaleY: scrollYProgress }} />
      </li>
      {children}
    </ol>
  );
}

export function TimelineEntry({ children }: { children: ReactNode }) {
  const [seen, setSeen] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <motion.li className="career-entry" data-seen={seen}
      initial={false}
      whileInView={reducedMotion ? undefined : { opacity: [0.72, 1], y: [12, 0] }}
      onViewportEnter={() => setSeen(true)}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.42, ease: "easeOut" }}
    >
      <span className="career-node" aria-hidden="true" />
      {children}
    </motion.li>
  );
}

export function AchievementCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const reducedMotion = useReducedMotion();
  const digits = useRef<HTMLSpanElement>(null);
  const played = useRef(false);

  return (
    <>
      <span className="sr-only">{value}{suffix}</span>
      <motion.span aria-hidden="true" viewport={{ once: true }} onViewportEnter={() => {
        const node = digits.current;
        if (played.current || reducedMotion || !node) return;
        played.current = true;
        animate(0, value, { duration: 0.65, ease: "easeOut", onUpdate: (current) => {
          node.textContent = String(Math.round(current));
        } });
      }}>
        <span ref={digits}>{value}</span>{suffix}
      </motion.span>
    </>
  );
}

export function ContributionPanel({ children, company }: { children: ReactNode; company: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="career-contribution" data-open={open}>
      <button type="button" aria-expanded={open} aria-controls={id}
        aria-label={`Explore contribution at ${company}`} onClick={() => setOpen(!open)}>
        {open ? <Minus size={17} aria-hidden="true" /> : <Plus size={17} aria-hidden="true" />}
        Explore contribution
      </button>
      <div className="career-contribution-panel" id={id} aria-hidden={!open}>
        <div><p>{children}</p></div>
      </div>
    </div>
  );
}

export function LanguageProficiencyRing({ level }: { level: CefrLevel }) {
  const reducedMotion = useReducedMotion();
  const circumference = 2 * Math.PI * 33;
  const offset = circumference * (1 - (cefrLevels.indexOf(level) + 1) / cefrLevels.length);

  return (
    <span className="language-ring" aria-hidden="true">
      <svg viewBox="0 0 76 76" fill="none">
        <circle cx="38" cy="38" r="33" className="language-ring-track" />
        <motion.circle cx="38" cy="38" r="33" strokeDasharray={circumference}
          strokeDashoffset={offset} className="language-ring-value"
          initial={false}
          whileInView={reducedMotion ? undefined : { strokeDashoffset: [circumference, offset] }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        />
      </svg>
      <strong>{level}</strong>
    </span>
  );
}
