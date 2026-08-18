import { Reveal } from "@/components/layout/Reveal";
import { impactMetrics } from "@/data/portfolio";

export function ImpactStrip() {
  return (
    <section aria-label="Impact highlights" className="relative border-y border-border bg-surface/30">
      <div className="mx-auto max-w-6xl px-6 py-14 md:px-8">
        <Reveal>
          <p className="mb-10 text-center font-mono text-xs uppercase tracking-widest text-muted-2">
            Outcomes from professional engagements — not universal guarantees
          </p>
        </Reveal>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {impactMetrics.map((metric, index) => (
            <Reveal key={metric.label} delay={index * 0.08}>
              <div className="text-center md:text-left">
                <p className="bg-gradient-to-r from-accent to-accent-blue bg-clip-text text-3xl font-semibold text-transparent md:text-4xl">
                  {metric.value}
                </p>
                <p className="mt-2 text-sm font-medium text-foreground">{metric.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-2">{metric.context}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
