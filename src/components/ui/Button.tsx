import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  icon?: ReactNode;
  external?: boolean;
  className?: string;
}

const base =
  "group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 [transition-timing-function:var(--ease-signature)]";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-accent to-accent-blue text-background shadow-[0_0_0_1px_rgba(34,211,238,0.25)] hover:shadow-[0_0_36px_-8px_rgba(34,211,238,0.55)] hover:-translate-y-0.5",
  secondary:
    "border border-border-strong bg-white/[0.02] text-foreground hover:bg-white/[0.05] hover:border-accent/40 hover:-translate-y-0.5",
};

export function Button({
  href,
  children,
  variant = "primary",
  icon,
  external = false,
  className = "",
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const isMailLink = href.startsWith("mailto:");

  if (isMailLink) {
    return (
      <a href={href} className={classes}>
        {children}
        {icon}
      </a>
    );
  }

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {icon}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      {icon}
    </Link>
  );
}
