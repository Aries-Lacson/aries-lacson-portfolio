import { BrainCircuit, Server, Search, Database, Network, CloudCog } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/layout/Reveal";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { expertiseCategories, type ExpertiseIcon } from "@/data/portfolio";

const iconMap: Record<ExpertiseIcon, LucideIcon> = {
  ai: BrainCircuit,
  backend: Server,
  search: Search,
  data: Database,
  distributed: Network,
  cloud: CloudCog,
};

export function Expertise() {
  return (
    <Section
      id="expertise"
      eyebrow="Expertise"
      title="Where I focus"
      description="Core areas of depth, distilled from a decade of backend and AI systems work."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {expertiseCategories.map((category, index) => {
          const Icon = iconMap[category.icon];
          const isWide = index === 0 || index === expertiseCategories.length - 1;

          return (
            <Reveal
              key={category.title}
              delay={(index % 3) * 0.08}
              className={isWide ? "lg:col-span-2" : undefined}
            >
              <Card className="relative h-full overflow-hidden">
                <Icon
                  aria-hidden="true"
                  strokeWidth={1}
                  className="pointer-events-none absolute -right-4 -top-4 h-28 w-28 rotate-6 text-accent/[0.06]"
                />

                <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white/[0.03] text-accent">
                  <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="relative mt-5 text-lg font-semibold text-foreground">
                  {category.title}
                </h3>
                <p className="relative mt-2 max-w-md text-sm leading-relaxed text-muted">
                  {category.description}
                </p>
                <div className="relative mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
