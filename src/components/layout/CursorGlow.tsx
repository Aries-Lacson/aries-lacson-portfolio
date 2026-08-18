"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

export function CursorGlow() {
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const springX = useSpring(x, { damping: 34, stiffness: 130, mass: 0.6 });
  const springY = useSpring(y, { damping: 34, stiffness: 130, mass: 0.6 });

  useEffect(() => {
    if (shouldReduceMotion) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;

    const handleMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, [shouldReduceMotion, x, y]);

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-0 -ml-[260px] -mt-[260px] hidden h-[520px] w-[520px] rounded-full opacity-[0.14] mix-blend-screen [@media(hover:hover)_and_(pointer:fine)]:block"
      style={{
        x: springX,
        y: springY,
        background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
      }}
    />
  );
}
