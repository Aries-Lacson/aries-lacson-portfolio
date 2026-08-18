# Aries Lacson Portfolio

Personal portfolio for Aries Lacson, a Senior AI / LLM Backend Engineer. A single-page,
dark technical site built to showcase production RAG, backend, and search/recommendation
work for engineering leaders, technical recruiters, and companies evaluating senior
AI and backend expertise.

## Technologies

- [Next.js](https://nextjs.org) (App Router)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Motion](https://motion.dev) (`motion/react`)
- [Lucide React](https://lucide.dev)

## Features

- Responsive one-page portfolio (hero, about, expertise, selected work, experience,
  certifications, contact)
- Accessible navigation with a keyboard-trapped, focus-managed mobile drawer
- Cursor-responsive desktop effects (background glow, hero graph parallax) that stay
  off on touch devices
- Full `prefers-reduced-motion` support throughout
- Portfolio content sourced from a single typed data file (`src/data/portfolio.ts`)
- Case studies and a career timeline written from verified, source-accurate content

## Local setup

```bash
npm install
npm run dev     # start the local dev server at http://localhost:3000
npm run lint    # run ESLint
npm run build   # production build
```

## Project structure

```
src/
  app/                    Next.js App Router entry points, metadata, generated icons/OG image
  components/
    layout/                Nav, Footer, Section wrapper, scroll-reveal, background effects
    sections/               Hero, About, Expertise, Selected Work, Experience, etc.
    ui/                      Reusable primitives (Button, Card, Badge, SpotlightCard, ...)
  data/
    portfolio.ts             Typed source of truth for all portfolio content
```

## Deployment

Intended for deployment on [Vercel](https://vercel.com).

## Contact

GitHub: [github.com/Aries-Lacson](https://github.com/Aries-Lacson)
