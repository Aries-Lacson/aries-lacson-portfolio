import { ArrowRight, MapPin } from "lucide-react";
import { Reveal } from "@/components/layout/Reveal";
import { Button } from "@/components/ui/Button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { HeroVisual } from "./HeroVisual";
import { person } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[90vh] scroll-mt-20 items-center pb-20 pt-28"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 px-6 md:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 font-mono text-xs text-muted">
              <MapPin size={12} className="text-accent" />
              {person.location}
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              {person.name}
            </h1>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-3 font-mono text-lg text-accent md:text-xl">
              {person.title}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-muted">
              {person.intro}
            </p>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button
                href="#work"
                variant="primary"
                icon={
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                }
              >
                View selected work
              </Button>
              <Button href="#contact" variant="secondary">
                Contact me
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.34}>
            <div className="mt-8 flex items-center gap-5">
              <a
                href={person.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="text-muted transition-colors hover:text-foreground"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-muted transition-colors hover:text-foreground"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mx-auto w-full max-w-md lg:max-w-none">
          <HeroVisual />
        </Reveal>
      </div>
    </section>
  );
}
