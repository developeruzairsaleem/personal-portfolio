// Single source of truth for the resume. Rendered to /resume (HTML), to
// public/uzair-saleem-resume.pdf via scripts/generate-resume.mjs, and to
// public/uzair-saleem-resume.docx via scripts/generate-resume-docx.mts.
// The home page reads EXPERIENCE, PROJECTS and SKILLS from here too. Edit here only.
// Content comes from career-fact-sheet.md. Resume version 10, 2026-12-02.

export type ContactItem = { label: string; href?: string };

export type Experience = {
  company: string;
  href?: string;
  role: string;
  location: string;
  dates: string;
  bullets: string[];
};

export type Project = {
  name: string;
  /** Left out when the repository is private. */
  link?: { label: string; href: string };
  bullets: string[];
};

export type SkillGroup = { label: string; items: string[] };

export type Education = {
  degree: string;
  school: string;
  location: string;
};

export const NAME = "Uzair Saleem";

export const HEADLINE = "Full Stack AI Engineer";

export const CONTACT: ContactItem[] = [
  { label: "Islamabad, PK (works US hours)" },
  { label: "uzair@uzairsaleem.dev", href: "mailto:uzair@uzairsaleem.dev" },
  { label: "uzairsaleem.dev", href: "https://uzairsaleem.dev" },
  { label: "linkedin.com/in/uzair-saleem-5a399825a", href: "https://www.linkedin.com/in/uzair-saleem-5a399825a/" },
  { label: "github.com/developeruzairsaleem", href: "https://github.com/developeruzairsaleem" },
  { label: "WhatsApp +92 310 5187872", href: "https://wa.me/923105187872" },
];

export const SUMMARY =
  "Full stack AI engineer with 4 years of experience shipping AI agents, automation, SaaS products and payment systems, in teams and directly with clients. Works in TypeScript, React, Next.js, Node.js, Python and PostgreSQL.";

// Bullets can mark a key result as **bold**.
// Wording rules: see src/__tests__/resume-rules.test.ts.
export const EXPERIENCE: Experience[] = [
  {
    company: "RocketDevs",
    href: "https://rocketdevs.com",
    role: "Full Stack Engineer",
    location: "Remote (US)",
    dates: "Sep 2025 – Present",
    bullets: [
      "Shipped a B2B fuel distributor's delivery and billing system, handling **~3,000 invoices a month across 100+ sites**.",
      "Automated invoice posting to QuickBooks Desktop, with **0 amount differences across 1,500+ invoices a month**.",
      "Built daily fuel pricing across **16 federal and state tax rules**, emailing each customer's prices through AWS SES.",
      "Built supplier invoice processing from PDF and email, **accurate to the cent on 500+ invoices a month**.",
      "Cut the Next.js deliveries page payload by **87%, from 8.3 MB to 1.1 MB**.",
      "Launched Indiecator, a Stripe revenue analytics SaaS, in 4 months, reaching **~30 connected SaaS businesses**.",
    ],
  },
  {
    company: "Design & Desktop",
    href: "https://www.design-desktop.com/",
    role: "Software Engineer",
    location: "Remote (Germany)",
    dates: "Feb 2025 – Aug 2025",
    bullets: [
      "Engineered an automated video export pipeline using FFmpeg for Hatcut, an AI reel editor whose user-generated videos have reached **111M+ views**.",
      "Built an Excel price-list importer using Next.js, Supabase, and Ant Design for Fabbrika, a B2B quotation tool, automating manual width and height pricing calculations for parts.",
      "Rebuilt buyer-seller messaging with email alerts for Werhatware, a B2B machinery marketplace with **180+ categories**, on Next.js.",
    ],
  },
  {
    company: "Apifiny",
    href: "https://www.linkedin.com/company/apifinytech/",
    role: "Full Stack Developer",
    location: "Onsite, Islamabad",
    dates: "Mar 2023 – Jan 2025",
    bullets: [
      "Built a commerce agent that lets shoppers describe what they want in plain language and returns matching products from a catalog of **10,000+**, on Google Cloud Vertex AI and BigQuery.",
      "Cut the agent's latency by **30%** by moving it from a separate VM server to Cloud Run.",
      "Automated lead follow-up with an n8n workflow sending about **5,000 emails a month**.",
      "Built an n8n outreach workflow that sends a personalized Instagram message to each creator on an uploaded list of about **10,000**.",
    ],
  },
  {
    company: "Apifiny",
    role: "Intern",
    location: "Onsite, Islamabad",
    dates: "Jan 2023 – Feb 2023",
    bullets: ["Collaborated with senior engineers on multiple Next.js projects, delivering UI components and building REST APIs."],
  },
];

export const PROJECTS: Project[] = [
  {
    name: "Crypto AML Investigator",
    link: { label: "crypto-aml-investigator.vercel.app", href: "https://crypto-aml-investigator.vercel.app" },
    bullets: [
      "Trained a GraphSAGE GNN and tree models to flag illicit Bitcoin activity on Elliptic++ (**203k transactions, 822k wallets**).",
      "Built a Claude API agent in Python that confirms before changing data, passing a 31-case eval with **21/21 on tool selection**.",
    ],
  },
  {
    name: "Invoicing and billing system · built at RocketDevs",
    link: { label: "satraj.inc", href: "https://satraj.inc" },
    bullets: [
      "Designed the platform in Next.js and PostgreSQL with **70 data models**, integrating QuickBooks Desktop and the Samsara API.",
      "Set up CI/CD with GitHub Actions on AWS, running **90 automated test files** before deploys, with automatic rollback.",
    ],
  },
  {
    name: "Indiecator",
    link: { label: "indiecator.com", href: "https://indiecator.com" },
    bullets: [
      "Built Stripe Connect onboarding that imports **up to 5 years of billing history** for connected SaaS businesses.",
      "Created MRR, ARR, churn and cash-flow dashboards in Next.js, reporting in **30 currencies** at daily ECB rates.",
    ],
  },
  {
    name: "Diffed.gg",
    link: { label: "github.com/developeruzairsaleem/diffedgg", href: "https://github.com/developeruzairsaleem/diffedgg" },
    bullets: [
      "Built and shipped a production gaming-services marketplace in Next.js and PostgreSQL, supporting live customer orders, checkout flows, and order fulfillment.",
      "Implemented Stripe checkout, order chat on Socket.IO and the admin panel, deployed on Vercel.",
    ],
  },
];

export const SKILLS: SkillGroup[] = [
  { label: "AI", items: ["LLM integration (Claude API tool use, OpenAI, Gemini)", "human-in-the-loop workflows", "function calling", "RAG", "embeddings", "vector databases (pgvector, Pinecone, Chroma)", "LangChain", "LangGraph", "LLM evals", "MCP servers", "fine-tuning", "speech and image APIs"] },
  { label: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL"] },
  { label: "Web", items: ["React", "Next.js", "Node.js", "Express", "FastAPI", "REST APIs", "Socket.IO", "Redis and job queues"] },
  { label: "Data and cloud", items: ["PostgreSQL", "Prisma", "Supabase", "BigQuery", "AWS (S3, SES, Lambda, Bedrock)", "Google Cloud (Cloud Run, Vertex AI)"] },
  { label: "Tools and testing", items: ["Stripe", "n8n", "Docker", "CI/CD (GitHub Actions)", "Playwright", "Vitest", "pytest", "QuickBooks Desktop"] },
];

export const EDUCATION: Education = {
  degree: "BS Artificial Intelligence (BSAI)",
  school: "SZABIST University",
  location: "Islamabad",
};
