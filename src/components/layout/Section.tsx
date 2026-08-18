import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = "",
}: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-20 py-24 lg:py-32 ${className}`}>
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        {(eyebrow || title || description) && (
          <div className="mb-12 max-w-2xl md:mb-16">
            {eyebrow && (
              <p className="mb-3 font-mono text-sm tracking-wide text-accent">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 leading-relaxed text-muted">{description}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
