"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/layout/Reveal";
import { experience } from "@/data/portfolio";

const NODE_VIEWPORT = { margin: "-45% 0px -45% 0px", once: false } as const;

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });
  const nodeTransition = { duration: shouldReduceMotion ? 0 : 0.4 };

  return (
    <Section id="experience" eyebrow="Experience" title="Career timeline">
      <div ref={containerRef} className="relative pl-8">
        <div className="absolute left-0 top-0 h-full w-px bg-border" aria-hidden="true" />
        <motion.div
          aria-hidden="true"
          className="absolute left-0 top-0 h-full w-px origin-top bg-accent"
          style={{ scaleY: scrollYProgress }}
        />

        {experience.map((item, index) => (
          <Reveal
            key={`${item.company}-${item.period}`}
            delay={index * 0.06}
            className="relative pb-10 last:pb-0"
          >
            <motion.span
              aria-hidden="true"
              className="absolute -left-[42px] top-1 flex h-5 w-5 items-center justify-center rounded-full border bg-background"
              initial={{ borderColor: "#334155" }}
              whileInView={{ borderColor: "#22d3ee" }}
              viewport={NODE_VIEWPORT}
              transition={nodeTransition}
            >
              <motion.span
                className="h-2 w-2 rounded-full"
                initial={{ backgroundColor: "#64748b" }}
                whileInView={{ backgroundColor: "#22d3ee" }}
                viewport={NODE_VIEWPORT}
                transition={nodeTransition}
              />
            </motion.span>

            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
              <h3 className="text-base font-semibold text-foreground">{item.role}</h3>
              <span className="rounded-full border border-border bg-white/[0.02] px-2.5 py-0.5 font-mono text-[11px] text-muted">
                {item.period}
              </span>
            </div>
            <p className="mt-1 text-sm text-accent">{item.company}</p>
            <ul className="mt-3 max-w-2xl space-y-2">
              {item.highlights.map((point) => (
                <li key={point} className="flex gap-2 text-sm leading-relaxed text-muted">
                  <span className="mt-2 h-1 w-1 flex-none rounded-full bg-muted-2" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
