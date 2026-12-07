export type ProjectLink = { href: string; label: string; kind?: "live" | "code" }

export type FeaturedProject = {
  slug: string
  title: string
  kicker: string
  summary: string
  decisions: string[]
  image: string
  stack: string[]
  links: ProjectLink[]
  note?: string
}

export type Project = {
  title: string
  kicker: string
  summary: string
  image: string
  stack: string[]
  links: ProjectLink[]
}

export const stats = [
  { value: "80%", label: "less Firebase load", context: "Clupp" },
  { value: "100/100", label: "Lighthouse, all four categories", context: "Eleva Capital" },
  { value: "3,000+", label: "events migrated from Monday", context: "Rumbo" },
  { value: "LATAM", label: "ops dashboards in production", context: "Femsa · Coca-Cola" },
]

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "rumbo",
    title: "Rumbo",
    kicker: "Multi-tenant project management · In production",
    summary:
      "Boards-and-tasks tool built from zero to replace Monday.com for a 5–15 person team. Kanban with drag and drop, assignments, comments and time reports over fifteen months of real history.",
    decisions: [
      "Fractional ranking, so a drag rewrites one row instead of the whole list.",
      "Append-only event log as the single source for every time report: workload, cycle time, stage dwell, due-date compliance.",
      "Monday import keyed by source + external_id, so re-imports never duplicate: 900+ tasks, 3,000+ events.",
      "Monday cron computes exact metrics, the Claude API writes the narrative, Resend delivers the weekly executive summary.",
    ],
    image: "/rumbo.png",
    stack: ["Next.js 16", "TypeScript", "Drizzle", "Postgres", "Supabase", "Claude API", "Resend", "Vercel Cron"],
    links: [{ href: "https://rumbo.edgaropech.dev", label: "Login page" }],
    note: "Access restricted to team members.",
  },
  {
    slug: "atlas",
    title: "Atlas Suite",
    kicker: "Multi-tenant ERP & CMS · Personal product",
    summary:
      "ERP and CMS for freelancers and small businesses: invoicing, PDF generation and a Markdown-driven public website for every organization.",
    decisions: [
      "Per-series consecutive folios with immutable issued documents.",
      "Strict per-organization data isolation with owner, admin and member roles.",
      "Private S3 storage per tenant; public sites rendered from Markdown.",
    ],
    image: "/atlas-suite.png",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "NextAuth.js", "AWS S3", "Stripe"],
    links: [{ href: "https://app.edgaropech.dev", label: "Live app" }],
  },
  {
    slug: "vemio",
    title: "Vemio",
    kicker: "AI-powered SaaS for CPG, retail & supply chain",
    summary:
      "Enterprise analytics platform built from scratch with product owners and prospective clients: demand forecasting, revenue growth management, AI-guided promotions and KPI dashboards.",
    decisions: [
      "LangChain copilot with generative UI that guides users across dashboards instead of answering in a chat box.",
      "Forecasting, price-architecture (RGM) and promotion modules designed around each client's use case.",
      "Codebase conventions, skills and context written so AI agents ship reviewable code.",
    ],
    image: "/vemio.png",
    stack: ["Next.js", "TypeScript", "LangChain", "Generative UI", "Python", "Supabase", "React Native"],
    links: [
      { href: "https://www.vemio.com.mx", label: "Landing" },
      { href: "https://bi-comercial-vemio.vercel.app", label: "V1 mockup" },
      { href: "https://bi-comercial.vemio.com.mx/login", label: "App login" },
    ],
    note: "Production app is restricted; the V1 mockup is public.",
  },
]

export const projects: Project[] = [
  {
    title: "Logistics & Delivery Dashboard",
    kicker: "Grupo Femsa · Coca-Cola",
    summary:
      "Semi-real-time operations dashboard for delivery metrics, fulfillment rates and incident logging across Latin America.",
    image: "/ruta-kof.png",
    stack: ["React", "Phoenix", "Vite", "AWS"],
    links: [{ href: "https://noc.kof.com", label: "Login page" }],
  },
  {
    title: "Insurance Quotation Flow",
    kicker: "Clupp",
    summary:
      "Responsive quotation app for vehicles and gadgets with Stripe payments, acquisition tracking and an 80% cut in database load.",
    image: "/clupp.png",
    stack: ["React", "Firebase", "Stripe", "Express"],
    links: [
      { href: "https://clupp.com.mx", label: "Landing" },
      { href: "https://cotizador-clupp.web.app/", label: "Quotation app" },
    ],
  },
  {
    title: "University Job Board",
    kicker: "UPQROO",
    summary:
      "Full-stack employment board connecting students and alumni with employers, sized for the institution's own servers.",
    image: "/upqroo-bolsa.png",
    stack: ["Next.js", "Prisma", "MySQL", "Apache2"],
    links: [
      { href: "http://redtalento.upqroo.edu.mx", label: "Live" },
      { href: "https://github.com/upqroo-organization/upqroo-bolsa-empleo", label: "Code", kind: "code" },
    ],
  },
]

export const earlierProjects = [
  {
    title: "Where in the world",
    summary: "Country explorer over a public REST API.",
    stack: ["React", "REST"],
    links: [
      { href: "https://nfsedg.github.io/restapi-countrys/", label: "Live" },
      { href: "https://github.com/Nfsedg/restapi-countrys/tree/master", label: "Code", kind: "code" as const },
    ],
  },
  {
    title: "Social Media App",
    summary: "Collaborative app with real-time updates and social features.",
    stack: ["React", "MongoDB", "Express", "Node.js"],
    links: [
      { href: "https://the-new-social-media-app.vercel.app/", label: "Live" },
      { href: "https://github.com/Nfsedg/TheNewSocialMedia-app", label: "Code", kind: "code" as const },
    ],
  },
]

export const capabilities = [
  {
    title: "AI-native products",
    body: "Copilots with generative UI, LLM pipelines where code computes the numbers and the model writes the story, and MCP servers that give agents real tools.",
    tags: ["LangChain", "Claude API", "MCP", "Generative UI"],
  },
  {
    title: "Data products & dashboards",
    body: "Demand forecasting, price architecture, promotions and KPI dashboards for CPG and retail; semi-real-time operations views used across LATAM.",
    tags: ["Forecasting", "RGM", "Recharts", "SQL"],
  },
  {
    title: "Product engineering from zero",
    body: "Discovery with product owners and clients, MVP scope, then multi-tenant SaaS with strict isolation, roles and auditable data.",
    tags: ["Next.js", "Postgres", "Multi-tenant", "Auth"],
  },
  {
    title: "Platform & reliability",
    body: "AWS, Vercel and Cloudflare deployments, incident response on compromised servers, runbooks, Core Web Vitals and structured data.",
    tags: ["AWS", "Cloudflare", "WAF", "SEO"],
  },
]

export const principles = [
  ["context", "Skills, conventions and docs first, so agents and people build the same way."],
  ["review", "Every AI-generated diff is reviewed like a teammate's pull request."],
  ["numbers", "Code computes exact metrics; the model only writes the narrative."],
  ["migrations", "Idempotent by design: source + external_id on everything imported."],
] as const

export const experience = [
  {
    role: "Web Developer",
    company: "Eleva Capital",
    period: "Jul 2026 — Present",
    location: "Remote, MX",
    highlights: [
      "Own the web platform of four real-estate brands: performance, structured data, SEO and uptime.",
      "Led incident response on a compromised production VPS running a cryptominer: containment, cleanup, WAF hardening and the outage runbook now used as standing procedure.",
      "Built a PHP REST bridge that exposes Elementor's layout tree for programmatic editing, with per-post permissions, automatic backups and cache purge.",
      "Automated audits and content operations with ~40 Python scripts over the WordPress REST API.",
      "Shipped an Astro + Cloudflare Workers landing scoring 100/100 in all four Lighthouse categories.",
    ],
    stack: ["PHP", "WordPress", "Python", "Astro", "Cloudflare Workers", "schema.org"],
  },
  {
    role: "Front-End & AI Integration Engineer",
    company: "Exploration & Discovery Technologies · Vemio",
    period: "2024 — Jun 2026",
    location: "Remote, MX",
    highlights: [
      "Designed Next.js and React Native products from scratch alongside product owners and prospective clients.",
      "Integrated LangChain agents with generative UI as a copilot that guides users across analytics dashboards.",
      "Built forecasting, AI-guided promotions and KPI modules for retail and supply-chain analytics.",
      "Set coding standards, documentation and review practices for AI-assisted development.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "React Native", "Python", "LangChain"],
  },
  {
    role: "Front-End Developer",
    company: "Exploration & Discovery Technologies · Grupo Femsa / Coca-Cola",
    period: "2024",
    location: "Remote, MX",
    highlights: [
      "Delivery, incident and semi-real-time tracking dashboards used across Latin America.",
      "Led the Webpack → Vite migration, split the frontend into its own repository and reworked auth and API layers.",
      "Debugged legacy React class components while tracing Elixir/Phoenix services and SQL.",
      "Built cloud MVPs with the architecture team on Cognito, IoT Core, S3, EC2 and Lambda.",
    ],
    stack: ["React", "Phoenix (Elixir)", "Vite", "AWS", "SQL Server"],
  },
  {
    role: "Front-End Developer",
    company: "Clupp",
    period: "2022 — 2023",
    location: "Remote, MX",
    highlights: [
      "Cut Firebase load times and Firestore costs by up to 80% with query and caching rework.",
      "Built the insurance quotation flow with Stripe payments and acquisition tracking.",
      "Automated onboarding by extracting policy data from PDFs with third-party APIs and regex.",
      "Google Maps module to manage outdoor advertising locations.",
    ],
    stack: ["React", "Material UI", "Firebase", "Express", "Stripe", "GCP"],
  },
  {
    role: "Full-Stack Developer Intern",
    company: "Universidad Politécnica de Quintana Roo",
    period: "2024",
    location: "Cancún, MX",
    highlights: [
      "Designed and shipped the university's official job board; chose the stack around institutional infrastructure and configured the Apache2 production server.",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "MySQL", "Apache2"],
  },
]

export const stack = [
  { group: "Product", items: ["React", "Next.js", "TypeScript", "React Native", "Tailwind CSS", "shadcn/ui", "Astro"] },
  { group: "AI", items: ["Claude API", "LangChain", "Generative UI", "MCP servers", "Prompt & context design"] },
  { group: "Data & backend", items: ["PostgreSQL", "Supabase", "Drizzle", "Prisma", "Firebase", "Python", "Elixir / Phoenix", "PHP", "Express"] },
  { group: "Cloud & ops", items: ["AWS", "Vercel", "Cloudflare Workers", "Google Cloud", "Docker", "Sentry", "Git"] },
]

export const socials = {
  email: "contact@edgaropech.dev",
  github: "https://github.com/edgaropechdev",
  linkedin: "https://www.linkedin.com/in/edgaropechdev/",
}
