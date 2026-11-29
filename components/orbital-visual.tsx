import { memo, type Ref } from "react";
import { motion } from "framer-motion";
import { workflowStages, type WorkflowStage } from "@/lib/workflow";


const center = 300;

function polar(angle: number, radius: number) {
  // Match SVG attributes across server and browser trig implementations.
  return {
    x: Number((center + Math.sin(angle) * radius).toFixed(3)),
    y: Number((center - Math.cos(angle) * radius).toFixed(3)),
  };
}

export const orbitPoints = workflowStages.map((_, index) => {
  const angle = -index * 2 * Math.PI / workflowStages.length;
  return { angle, ...polar(angle, 201) };
});

type OrbitPoint = (typeof orbitPoints)[number];
type OrbitalLayer = "core" | "connection" | "data" | "dial";

export const OrbitalRing = memo(function OrbitalRing({ layer }: { layer: OrbitalLayer }) {
  if (layer === "core") {
    return (
      <g className="orbital-core">
        <circle cx={center} cy={center} r="108" />
        <circle cx={center} cy={center} r="118" strokeDasharray="1 5" />
        {orbitPoints.map(({ angle }) => {
          const { x, y } = polar(angle, 108);
          return <circle key={angle} cx={x} cy={y} r="2.7" className="orbital-terminal" />;
        })}
      </g>
    );
  }

  if (layer === "connection") {
    return (
      <g className="orbital-connectionRing">
        <circle cx={center} cy={center} r="163" strokeDasharray="2 5" />
        <circle cx={center} cy={center} r="201" />
        <circle cx={center} cy={center} r="207" strokeDasharray="1 7" />
      </g>
    );
  }

  return (
    <svg viewBox="0 0 600 600" fill="none" aria-hidden="true"
      className={`orbital-track ${layer === "data" ? "orbital-dataOrbit" : "orbital-dial"}`}>
      {layer === "data" ? (
        <>
          <circle cx={center} cy={center} r="229" className="orbital-orbitBase" />
          <circle cx={center} cy={center} r="229" pathLength="100" strokeDasharray="8 19 3 20 11 19 2 18" className="orbital-orbitArc" />
          {[0.1, 1.8, 3.2, 4.5, 5.7].map((angle) => {
            const { x, y } = polar(angle, 229);
            return <circle key={angle} cx={x} cy={y} r={angle === 1.8 ? 4 : 2.5} className="orbital-orbitParticle" />;
          })}
        </>
      ) : (
        <>
          <circle cx={center} cy={center} r="247" className="orbital-orbitBase" />
          <circle cx={center} cy={center} r="269" pathLength="100" strokeDasharray="16 9 7 18 16 9 7 18" className="orbital-orbitBase" />
          {Array.from({ length: 120 }, (_, index) => {
            const angle = index * Math.PI / 60;
            const major = index % 5 === 0;
            const start = polar(angle, major ? 250 : 255);
            const end = polar(angle, 262);
            return <line key={index} x1={start.x} y1={start.y} x2={end.x} y2={end.y} className={major ? "orbital-tickMajor" : "orbital-tick"} />;
          })}
        </>
      )}
    </svg>
  );
});

export function AnimatedConnection({ point, active }: { point: OrbitPoint; active: boolean }) {
  const inner = polar(point.angle, 98);
  const midpoint = polar(point.angle, 163);
  const path = `M ${point.x} ${point.y} L ${inner.x} ${inner.y}`;
  return (
    <g className="orbital-connection" data-active={active}>
      <path d={path} className="orbital-spoke" />
      <path d={path} pathLength="100" className="orbital-signal" />
      <path d={path} pathLength="100" className="orbital-signalParticles" />
      <circle cx={midpoint.x} cy={midpoint.y} r="4" className="orbital-junction" />
      <circle cx={inner.x} cy={inner.y} r="3.5" className="orbital-junction" />
    </g>
  );
}

export function WorkflowNode({
  stage, point, panelId, active, selected, animated, buttonRef, onPreview, onLeave, onSelect,
}: {
  stage: WorkflowStage;
  point: OrbitPoint;
  panelId: string;
  active: boolean;
  selected: boolean;
  animated: boolean;
  buttonRef: Ref<HTMLButtonElement>;
  onPreview: () => void;
  onLeave: () => void;
  onSelect: () => void;
}) {
  const Icon = stage.icon;
  return (
    <div className="orbital-nodeAnchor" style={{ left: `${point.x / 6}%`, top: `${point.y / 6}%`, zIndex: active ? 2 : 1 }}>
      <motion.button
        ref={buttonRef} type="button" className="orbital-node"
        aria-label={`Stage ${stage.stageNumber}, ${stage.name}`}
        aria-pressed={selected} aria-controls={panelId} data-active={active}
        initial={false}
        animate={{
          x: active ? Math.sin(point.angle) * 5 : 0,
          y: active ? -Math.cos(point.angle) * 5 : 0,
          scale: active ? 1.045 : 1,
        }}
        transition={{ duration: animated ? 0.25 : 0 }}
        onPointerEnter={(event) => { if (event.pointerType === "mouse") onPreview(); }}
        onPointerLeave={(event) => { if (event.pointerType === "mouse") onLeave(); }}
        onClick={onSelect}
      >
        <span className="orbital-nodeIcon"><Icon size={16} strokeWidth={1.6} aria-hidden="true" /></span>
        <span className="orbital-nodeText"><span>{stage.stageNumber}</span><strong>{stage.name}</strong></span>
      </motion.button>
    </div>
  );
}
