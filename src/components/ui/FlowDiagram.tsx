import { ArrowRight } from "lucide-react";

export function FlowDiagram({ steps }: { steps: readonly [string, string, string] }) {
  return (
    <div
      className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-muted-2"
      aria-hidden="true"
    >
      {steps.map((step, index) => (
        <span key={step} className="flex items-center gap-1.5">
          <span className="rounded border border-border bg-white/[0.02] px-2 py-1">
            {step}
          </span>
          {index < steps.length - 1 && <ArrowRight size={12} className="text-accent/60" />}
        </span>
      ))}
    </div>
  );
}
