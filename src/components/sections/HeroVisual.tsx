"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

const MAX_PARALLAX = 8;

function CornerBracket({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`absolute h-6 w-6 text-accent/50 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M2 8V2h6" />
    </svg>
  );
}

const nodes = [
  { x: 80, y: 100, label: "RAG" },
  { x: 320, y: 90, label: "VECTOR DB" },
  { x: 70, y: 290, label: "API" },
  { x: 330, y: 300, label: "CACHE" },
  { x: 200, y: 60, label: "LLM" },
];

const pulsePaths = [
  { path: "M200,200 L320,90", duration: "3.4s", begin: "0s" },
  { path: "M200,200 L70,290", duration: "4s", begin: "1.4s" },
];

export function HeroVisual() {
  const shouldReduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 120, damping: 22, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 120, damping: 22, mass: 0.4 });

  useEffect(() => {
    if (shouldReduceMotion) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;

    const handleMove = (event: PointerEvent) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      rawX.set(nx * MAX_PARALLAX);
      rawY.set(ny * MAX_PARALLAX);
    };

    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, [shouldReduceMotion, rawX, rawY]);

  return (
    <div className="relative aspect-square w-full max-w-md select-none">
      <div className="absolute inset-0 rounded-3xl border border-border bg-surface/40 backdrop-blur-sm" />
      <div className="absolute inset-4 rounded-2xl border border-border/60" />

      <CornerBracket className="left-2 top-2" />
      <CornerBracket className="right-2 top-2 rotate-90" />
      <CornerBracket className="bottom-2 right-2 rotate-180" />
      <CornerBracket className="bottom-2 left-2 -rotate-90" />

      <svg viewBox="0 0 400 400" className="relative h-full w-full p-10" fill="none" aria-hidden="true">
        <motion.g style={{ x: springX, y: springY }}>
          <g stroke="var(--accent)" strokeOpacity="0.35" strokeWidth="1">
            {nodes.map((node) => (
              <line key={node.label} x1={200} y1={200} x2={node.x} y2={node.y} className="animate-dash" />
            ))}
          </g>

          {pulsePaths.map((pulse) => (
            <circle key={pulse.path} r={2.5} fill="var(--accent)" className="graph-pulse">
              <animateMotion
                path={pulse.path}
                dur={pulse.duration}
                begin={pulse.begin}
                repeatCount="indefinite"
                calcMode="linear"
              />
            </circle>
          ))}

          <circle cx={200} cy={200} r={14} fill="var(--accent)" className="animate-pulse-soft" />

          {nodes.map((node) => (
            <g key={node.label} className="node-group">
              <circle cx={node.x} cy={node.y} r={18} fill="transparent" />
              <circle cx={node.x} cy={node.y} r={6} fill="var(--accent-strong)" className="node-dot" />
            </g>
          ))}
        </motion.g>
      </svg>

      <span className="absolute left-8 top-8 font-mono text-[11px] tracking-wide text-muted">
        RETRIEVAL_GRAPH
      </span>
      <span className="absolute bottom-8 right-8 font-mono text-[11px] tracking-wide text-accent">
        RAG · SEARCH · BACKEND
      </span>
    </div>
  );
}
