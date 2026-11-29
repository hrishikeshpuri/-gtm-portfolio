"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import type { Technology } from "@/lib/technologies";

export function TechStackItem({ tool }: { tool: Technology }) {
  const tooltipId = useId();
  const item = useRef<HTMLLIElement>(null);
  const input = useRef("");
  const [tooltip, setTooltip] = useState<"hover" | "focus" | "touch" | null>(null);
  const [offset, setOffset] = useState(0);

  function showTooltip(trigger: typeof tooltip) {
    const bounds = item.current?.getBoundingClientRect();
    if (bounds) {
      const width = Math.min(236, document.documentElement.clientWidth - 24);
      const left = Math.max(12, Math.min(bounds.left, document.documentElement.clientWidth - width - 12));
      setOffset(left - bounds.left);
    }
    setTooltip(trigger);
  }

  useEffect(() => {
    if (!tooltip) return;
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !item.current?.contains(event.target)) setTooltip(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") setTooltip(null);
    }
    function resize() {
      setTooltip(null);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    window.addEventListener("resize", resize);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("resize", resize);
    };
  }, [tooltip]);

  return (
    <li ref={item} className="tech-item"
      onPointerEnter={(event) => { if (event.pointerType === "mouse") showTooltip("hover"); }}
      onPointerLeave={() => setTooltip((current) => current === "hover" ? null : current)}>
      <a className="tech-pill" href={tool.websiteUrl} target="_blank" rel="noopener noreferrer"
        aria-describedby={tooltipId}
        onPointerDown={(event) => { input.current = event.pointerType; }}
        onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) showTooltip("focus"); }}
        onBlur={() => setTooltip(null)}
        onClick={(event) => {
          if (event.detail && input.current === "touch" && tooltip !== "touch") {
            event.preventDefault();
            showTooltip("touch");
          } else {
            setTooltip(null);
          }
        }}>
        <Image className="tech-logo" src={tool.logoPath} alt="" width={20} height={20} unoptimized />
        {tool.name}
      </a>
      <span className="tech-tooltip" id={tooltipId} role="tooltip" hidden={!tooltip} style={{ left: offset }}>
        <span>{tool.description}</span>
      </span>
    </li>
  );
}
