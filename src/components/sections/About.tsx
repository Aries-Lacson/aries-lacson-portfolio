import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/layout/Reveal";
import { about } from "@/data/portfolio";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Backend rigor, applied to AI systems"
    >
      <div className="grid gap-6 md:grid-cols-2 md:gap-10">
        {about.paragraphs.map((paragraph, index) => (
          <Reveal key={paragraph.slice(0, 32)} delay={index * 0.1}>
            <p className="text-balance leading-relaxed text-muted">{paragraph}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
