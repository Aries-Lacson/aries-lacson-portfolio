import { Award } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/layout/Reveal";
import { Card } from "@/components/ui/Card";
import { certifications } from "@/data/portfolio";

export function Certifications() {
  return (
    <Section id="certifications" eyebrow="Certifications" title="Credentials">
      <div className="grid gap-6 sm:grid-cols-3">
        {certifications.map((cert, index) => (
          <Reveal key={cert.name} delay={index * 0.08}>
            <Card className="h-full">
              <Award size={20} strokeWidth={1.75} className="text-accent" aria-hidden="true" />
              <h3 className="mt-4 text-sm font-semibold leading-snug text-foreground">
                {cert.name}
              </h3>
              <p className="mt-2 font-mono text-xs text-muted-2">{cert.issuer}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
