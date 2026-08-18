import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/layout/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Badge } from "@/components/ui/Badge";
import { FlowDiagram } from "@/components/ui/FlowDiagram";
import { workCases } from "@/data/portfolio";

export function SelectedWork() {
  return (
    <Section
      id="work"
      eyebrow="Selected work"
      title="Case studies"
      description="A closer look at representative engineering work, described at a level appropriate for public sharing."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {workCases.map((item, index) => (
          <Reveal key={item.title} delay={(index % 2) * 0.1}>
            <SpotlightCard
              className="h-full"
              aria-label={`Case study: ${item.title}`}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-balance text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <span className="shrink-0 font-mono text-xs text-muted-2">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="mt-4">
                <FlowDiagram steps={item.diagram} />
              </div>

              <dl className="mt-5 space-y-4">
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wide text-muted-2">
                    Problem
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted">
                    {item.problem}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wide text-muted-2">
                    Approach
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted">
                    {item.approach}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wide text-accent">
                    Outcome
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-foreground">
                    {item.outcome}
                  </dd>
                </div>
              </dl>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.technologies.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
