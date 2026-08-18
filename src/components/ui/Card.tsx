import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur-sm transition-colors duration-200 hover:border-border-strong hover:bg-surface-hover/50 md:p-8 ${className}`}
    >
      {children}
    </div>
  );
}
