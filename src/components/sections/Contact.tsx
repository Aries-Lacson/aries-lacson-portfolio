import { Mail, ArrowUpRight } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/layout/Reveal";
import { Button } from "@/components/ui/Button";
import { person, contact } from "@/data/portfolio";

export function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's talk" description={contact.invite}>
      <Reveal>
        <div className="flex flex-wrap items-center gap-4">
          <Button href={`mailto:${person.email}`} icon={<Mail size={16} />}>
            {person.email}
          </Button>
          <Button href={person.github} variant="secondary" external icon={<ArrowUpRight size={16} />}>
            GitHub
          </Button>
          <Button href={person.linkedin} variant="secondary" external icon={<ArrowUpRight size={16} />}>
            LinkedIn
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
