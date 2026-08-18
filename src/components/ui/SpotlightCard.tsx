"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

const MAX_TILT_DEG = 1;

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
}

export function SpotlightCard({ children, className = "", ...rest }: SpotlightCardProps) {
  const ref = useRef<HTMLElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el || event.pointerType !== "mouse") return;

    const rect = el.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    const nx = px / rect.width - 0.5;
    const ny = py / rect.height - 0.5;

    el.style.setProperty("--spot-x", `${px}px`);
    el.style.setProperty("--spot-y", `${py}px`);
    el.style.setProperty("--tilt-x", `${(-ny * MAX_TILT_DEG).toFixed(2)}deg`);
    el.style.setProperty("--tilt-y", `${(nx * MAX_TILT_DEG).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <article
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`spotlight-card relative overflow-hidden rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur-sm md:p-8 ${className}`}
      {...rest}
    >
      {children}
    </article>
  );
}
