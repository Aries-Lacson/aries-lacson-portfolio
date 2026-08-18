export interface NavLink {
  label: string;
  href: string;
}

export interface Person {
  name: string;
  title: string;
  intro: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
}

export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

export type ExpertiseIcon =
  | "ai"
  | "backend"
  | "search"
  | "data"
  | "distributed"
  | "cloud";

export interface ExpertiseCategory {
  icon: ExpertiseIcon;
  title: string;
  description: string;
  skills: string[];
}

export interface WorkCase {
  title: string;
  problem: string;
  approach: string;
  outcome: string;
  technologies: string[];
  diagram: [string, string, string];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface Certification {
  name: string;
  issuer: string;
}

export const person: Person = {
  name: "Aries Lacson",
  title: "Senior AI / LLM Backend Engineer",
  intro:
    "I build reliable RAG platforms, recommendation systems, and production backend services that turn AI capabilities into measurable business outcomes.",
  location: "Philippines",
  email: "lacsonaries542@gmail.com",
  github: "https://github.com/Aries-Lacson",
  linkedin: "https://www.linkedin.com/in/aries-lacson-78b179415",
};

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const impactMetrics: ImpactMetric[] = [
  {
    value: "10+",
    label: "Years of engineering experience",
    context: "Across backend, distributed systems, and AI/LLM platforms.",
  },
  {
    value: "35%",
    label: "Reduction in manual analyst review",
    context:
      "Achieved by automating retrieval and validation workflows on a production AI platform.",
  },
  {
    value: "26%",
    label: "Reduction in average LLM cost",
    context:
      "Delivered through prompt, retrieval, and model-routing optimization.",
  },
  {
    value: "90%+",
    label: "High-risk regressions caught before release",
    context:
      "Through structured validation and observability built into the release pipeline.",
  },
];

export const about = {
  paragraphs: [
    "Aries combines deep backend engineering in Java Spring Boot and Python with hands-on production experience building retrieval-augmented generation (RAG) systems, semantic retrieval, recommendation engines, structured output validation, observability, and distributed systems that operate reliably at scale.",
    "Before backend engineering, he worked as an architectural designer — a background that still shapes how he approaches software today: structured systems thinking, careful visual and information architecture, and disciplined documentation of complex designs.",
  ],
};

export const expertiseCategories: ExpertiseCategory[] = [
  {
    icon: "ai",
    title: "AI & LLM Systems",
    description:
      "Designing and operating retrieval-augmented generation pipelines and LLM-powered services in production.",
    skills: [
      "RAG pipelines",
      "Prompt & context engineering",
      "Semantic retrieval",
      "Model routing & cost optimization",
      "Structured output validation",
    ],
  },
  {
    icon: "backend",
    title: "Backend Architecture",
    description:
      "Building resilient backend services and APIs with Java Spring Boot and Python.",
    skills: [
      "Java Spring Boot",
      "Python services",
      "REST & event-driven APIs",
      "Domain-driven design",
      "Service reliability",
    ],
  },
  {
    icon: "search",
    title: "Search & Recommendation",
    description:
      "Building discovery and ranking systems that surface relevant results at scale.",
    skills: [
      "Recommendation engines",
      "Semantic & hybrid search",
      "Ranking & relevance tuning",
      "Personalization",
    ],
  },
  {
    icon: "data",
    title: "Data & Vector Infrastructure",
    description:
      "Designing data pipelines and vector infrastructure that keep retrieval accurate and fast.",
    skills: [
      "Vector databases",
      "Embedding pipelines",
      "ETL & data pipelines",
      "Knowledge graphs",
    ],
  },
  {
    icon: "distributed",
    title: "Distributed Systems",
    description:
      "Architecting systems that stay correct and available under real-world scale and failure.",
    skills: [
      "Microservices",
      "Event streaming",
      "Caching & consistency",
      "Fault tolerance",
    ],
  },
  {
    icon: "cloud",
    title: "Cloud, DevOps & Reliability",
    description:
      "Operating cloud infrastructure with observability and reliability as first-class concerns.",
    skills: [
      "AWS & Azure",
      "CI/CD pipelines",
      "Observability & monitoring",
      "Infrastructure as code",
    ],
  },
];

export const workCases: WorkCase[] = [
  {
    title: "AI Knowledge Graph and RAG Enrichment Platform",
    problem:
      "Large volumes of crawled web content required substantial analyst review before becoming trusted, reusable structured knowledge.",
    approach:
      "Built RAG enrichment services using metadata-aware chunking, hybrid retrieval, reranking, source grounding, embeddings, and structured JSON validation.",
    outcome:
      "Reduced manual analyst review by 35% and improved extraction consistency by 18% across selected high-volume datasets.",
    technologies: [
      "Python",
      "FastAPI",
      "LangChain",
      "LlamaIndex",
      "PostgreSQL",
      "Redis",
      "Vector Search",
    ],
    diagram: ["Document", "Retrieval", "Structured Record"],
  },
  {
    title: "Recommendation and Ecommerce Discovery Backend",
    problem:
      "Catalog discovery produced excessive zero-result searches and slow response paths across high-traffic ecommerce journeys.",
    approach:
      "Rebuilt search, filtering, ranking, caching, chatbot, and recommendation workflows using Node.js, TypeScript, Python, PostgreSQL, Redis, and React.",
    outcome:
      "Increased product findability by 17%, reduced zero-result searches by 21%, and reduced average response time by 25%.",
    technologies: [
      "Node.js",
      "TypeScript",
      "Python",
      "PostgreSQL",
      "Redis",
      "React",
      "Recommendation Systems",
    ],
    diagram: ["Query", "Ranking", "Product"],
  },
  {
    title: "Java Microservice Platform for Finance and Telecom",
    problem:
      "Manual cross-system data handoffs and slow reporting workflows reduced operational data freshness and responsiveness.",
    approach:
      "Developed event-driven Spring Boot services with REST APIs, PostgreSQL, Redis, messaging, RBAC, audit logging, retries, and idempotent processing.",
    outcome:
      "Reduced manual data handoff by 40%, brought important reports from several minutes to under 20 seconds, and reduced repeat production issues by 38%.",
    technologies: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Redis",
      "REST APIs",
      "Event-Driven Architecture",
      "RBAC",
    ],
    diagram: ["Event", "Service", "Data Store"],
  },
  {
    title: "Retail POS Analytics and Operations Platform",
    problem:
      "Retail teams relied on manual reconciliation and difficult-to-maintain modules across inventory, sales, transactions, and reporting.",
    approach:
      "Modernized Java and SQL modules into clearer service, repository, and validation layers, with administrative dashboards and REST integrations.",
    outcome:
      "Reduced manual reconciliation effort by 30% and post-release fixes by 24% in frequently updated components.",
    technologies: ["Java", "SQL", "JavaScript", "REST APIs", "POS Systems", "Reporting"],
    diagram: ["POS", "Reporting", "Operational Insight"],
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Senior AI / LLM Backend Engineer",
    company: "Diffbot",
    period: "Jun 2022 — Mar 2026",
    highlights: [
      "Architected production RAG enrichment services for crawled web content (Python, FastAPI, LangChain, LlamaIndex, vector search) with hybrid retrieval and structured validation — reducing manual analyst review by 35%.",
      "Built retry-safe async LLM workers with caching and token-efficient context preparation, cutting average LLM cost per record by 26% and p95 latency by 22%, backed by golden-dataset evaluation that caught 90%+ of high-risk regressions before release.",
    ],
  },
  {
    role: "Senior Backend & AI Systems Engineer",
    company: "Iflexion",
    period: "Sep 2020 — May 2022",
    highlights: [
      "Rebuilt ecommerce search, catalog discovery, and recommendation modules (Node.js, TypeScript, Python, PostgreSQL, Redis, React) — increasing product findability by 17% and cutting zero-result searches by 21% and response time by 25%.",
      "Integrated NLP-assisted chatbot and recommendation flows that deflected 28% of repetitive product inquiries from support, while mentoring three engineers through code reviews, debugging, and design reviews.",
    ],
  },
  {
    role: "Java Backend Engineer",
    company: "Software Mind",
    period: "Jun 2017 — Jul 2020",
    highlights: [
      "Built event-driven Java Spring Boot microservices and synchronization services for finance, telecom, and enterprise platforms, reducing manual data handoff by 40% and cutting report-generation time from minutes to under 20 seconds.",
      "Hardened authentication, authorization, RBAC, and audit logging, and added retry handling, idempotent processing, and structured logging and alerts — reducing repeat production issues by 38%.",
    ],
  },
  {
    role: "Full Stack Java Developer",
    company: "Exist Software Labs",
    period: "Aug 2014 — Apr 2017",
    highlights: [
      "Modernized Java-based retail and POS modules — inventory, sales, branch operations, transaction processing, and reporting — reducing manual reconciliation effort by 30%.",
      "Refactored legacy Java and SQL into clear service, repository, and validation layers, and built admin dashboards and reporting interfaces, cutting post-release fixes by 24% in frequently updated components.",
    ],
  },
  {
    role: "Architectural Designer",
    company: "SP Moderna",
    period: "Oct 2010 — May 2014",
    highlights: [
      "Produced architectural drawings and documentation — floor plans, elevations, and 3D visualizations in AutoCAD — while coordinating across architects, engineers, and construction teams, building an early foundation in systems thinking, visual structure, and documentation discipline.",
    ],
  },
];

export const certifications: Certification[] = [
  {
    name: "Microsoft Certified: Azure AI Engineer Associate",
    issuer: "Microsoft",
  },
  { name: "AWS Certified AI Practitioner", issuer: "AWS" },
  { name: "MongoDB Associate Developer", issuer: "MongoDB" },
];

export const contact = {
  invite:
    "Open to discussing AI platforms, backend systems, or senior engineering roles. Email is the fastest way to reach me.",
};
