import { person } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-6 py-10 text-center text-sm text-muted-2 md:flex-row md:justify-between md:px-8 md:text-left">
        <p>
          © {year} {person.name}
        </p>
        <p>Built with Next.js and TypeScript</p>
      </div>
    </footer>
  );
}
