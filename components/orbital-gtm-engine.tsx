"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Cpu } from "lucide-react";
import { workflowStages } from "@/lib/workflow";
import { AnimatedConnection, OrbitalRing, orbitPoints, WorkflowNode } from "./orbital-visual";
import { WorkflowControls, WorkflowDetailPanel } from "./workflow-detail-panel";
import "./orbital-gtm-engine.css";

const stageCount = workflowStages.length;

export function OrbitalGTMEngine() {
  const headingId = useId();
  const panelId = useId();
  const gradientId = useId();
  const layout = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const [selected, setSelected] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  const [focusWithin, setFocusWithin] = useState(false);
  const [mode, setMode] = useState<"auto" | "manual" | "paused">("auto");
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setReduced(preference.matches);
    const syncVisibility = () => setTabVisible(!document.hidden);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (layout.current) observer.observe(layout.current);
    syncPreference();
    syncVisibility();
    preference.addEventListener("change", syncPreference);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", syncPreference);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  const active = preview ?? selected;
  const decorativeMotion = visible && tabVisible && !reduced && mode !== "paused";
  const auto = mode === "auto" && !reduced;
  const advancing = auto && decorativeMotion && preview === null && !focusWithin;

  function select(index: number) {
    setSelected(index);
    setPreview(null);
    setMode((current) => current === "paused" ? current : "manual");
  }

  function step(direction: number) {
    select((active + direction + stageCount) % stageCount);
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    const direction = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[event.key];
    if (!direction) return;
    event.preventDefault();
    const next = (active + direction + stageCount) % stageCount;
    select(next);
    buttons.current[next]?.focus({ preventScroll: true });
  }

  return (
    <section className="orbital-section" aria-labelledby={headingId}>
      <header className="orbital-heading">
        <p className="eyebrow">System architecture</p>
        <h2 id={headingId}>The GTM Engine</h2>
        <p>Five interconnected stages. One intelligent revenue orchestration system.</p>
      </header>
      <div ref={layout} className="orbital-layout" data-motion={decorativeMotion}>
        <div className="orbital-instrument">
          <div
            className="orbital-board"
            onKeyDown={navigate}
            onFocus={() => setFocusWithin(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setFocusWithin(false);
            }}
          >
            <svg className="orbital-track" viewBox="0 0 600 600" fill="none" aria-hidden="true">
              <defs>
                <radialGradient id={gradientId}>
                  <stop stopColor="var(--color-panel)" />
                  <stop offset="1" stopColor="var(--surface-rose)" />
                </radialGradient>
              </defs>
              <OrbitalRing layer="connection" />
              <OrbitalRing layer="core" />
              {orbitPoints.map((point, index) => (
                <AnimatedConnection key={workflowStages[index].id} point={point} active={active === index} />
              ))}
              <circle cx="300" cy="300" r="97" fill={`url(#${gradientId})`} className="orbital-hubFace" />
              <circle cx="300" cy="300" r="89" className="orbital-hubBezel" />
              <circle cx="300" cy="300" r="82" className="orbital-hubTicks" />
              <path d="M300 213v8m0 158v8m-87-87h8m158 0h8" className="orbital-hubBezel" />
            </svg>
            <div className="orbital-rotatingLayers" aria-hidden="true">
              <OrbitalRing layer="data" />
              <OrbitalRing layer="dial" />
            </div>
            <div className="orbital-hub" aria-hidden="true">
              <Cpu size={25} strokeWidth={1.35} />
              <strong>GTM ENGINE</strong>
              <span>Orchestration Layer</span>
            </div>
            {workflowStages.map((stage, index) => (
              <WorkflowNode
                key={stage.id}
                stage={stage} point={orbitPoints[index]} panelId={panelId}
                active={active === index} selected={selected === index}
                animated={decorativeMotion}
                buttonRef={(button) => { buttons.current[index] = button; }}
                onPreview={() => setPreview(index)}
                onLeave={() => setPreview(null)}
                onSelect={() => select(index)}
              />
            ))}
          </div>
        </div>
        <div className="orbital-panel">
          <WorkflowDetailPanel id={panelId} stage={workflowStages[active]} animated={decorativeMotion} announce={!advancing && preview === null} />
          <WorkflowControls
            mode={mode} reduced={reduced} advancing={advancing}
            stageId={workflowStages[selected].id}
            onPrevious={() => step(-1)} onNext={() => step(1)}
            onAdvance={() => { if (advancing) setSelected((index) => (index + 1) % stageCount); }}
            onToggle={() => setMode(mode === "paused" ? "auto" : "paused")}
            onResume={() => setMode("auto")}
          />
        </div>
      </div>
    </section>
  );
}
