// Uzair's bullet rules as tests. Source: "resume/bullet-rules.md" in his notes
// folder (2026-12-01). If one of these fails, the wording broke a rule he set.

import {
  HEADLINE,
  SUMMARY,
  EXPERIENCE,
  PROJECTS,
  SKILLS,
} from "../app/resume/resume-data";

const plain = (s: string) => s.replace(/\*\*/g, "");

const experienceBullets = EXPERIENCE.flatMap((job) =>
  job.bullets.map((b) => ({ where: `${job.company} (${job.role})`, text: plain(b) }))
);
const projectBullets = PROJECTS.flatMap((p) =>
  p.bullets.map((b) => ({ where: p.name, text: plain(b) }))
);
const allBullets = [...experienceBullets, ...projectBullets];

// Text he approved and asked to keep word for word (2026-12-01 and 2026-12-02).
const LOCKED_ROCKET = [
  "Shipped a B2B fuel distributor's delivery and billing system, handling ~3,000 invoices a month across 100+ sites.",
  "Automated invoice posting to QuickBooks Desktop, with 0 amount differences across 1,500+ invoices a month.",
  "Built daily fuel pricing across 16 federal and state tax rules, emailing each customer's prices through AWS SES.",
  "Built supplier invoice processing from PDF and email, accurate to the cent on 500+ invoices a month.",
  "Cut the Next.js deliveries page payload by 87%, from 8.3 MB to 1.1 MB.",
  "Launched Indiecator, a Stripe revenue analytics SaaS, in 4 months, reaching ~30 connected SaaS businesses.",
];
const LOCKED_APIFINY = [
  "Built a commerce agent that lets shoppers describe what they want in plain language and returns matching products from a catalog of 10,000+, on Google Cloud Vertex AI and BigQuery.",
  "Cut the agent's latency by 30% by moving it from a separate VM server to Cloud Run.",
  "Automated lead follow-up with an n8n workflow sending about 5,000 emails a month.",
  "Built an n8n outreach workflow that sends a personalized Instagram message to each creator on an uploaded list of about 10,000.",
];
const LOCKED_PROJECTS: Record<string, string[]> = {
  "Crypto AML Investigator": [
    "Trained a GraphSAGE GNN and tree models to flag illicit Bitcoin activity on Elliptic++ (203k transactions, 822k wallets).",
    "Built a Claude API agent in Python that confirms before changing data, passing a 31-case eval with 21/21 on tool selection.",
  ],
  "Invoicing and billing system · built at RocketDevs": [
    "Designed the platform in Next.js and PostgreSQL with 70 data models, integrating QuickBooks Desktop and the Samsara API.",
    "Set up CI/CD with GitHub Actions on AWS, running 90 automated test files before deploys, with automatic rollback.",
  ],
};
// Second bullets he called right; the first bullets of these two were reworded on 2026-12-02.
const LOCKED_SECOND_BULLET: Record<string, string> = {
  Indiecator: "Created MRR, ARR, churn and cash-flow dashboards in Next.js, reporting in 30 currencies at daily ECB rates.",
  "Diffed.gg": "Implemented Stripe checkout, order chat on Socket.IO and the admin panel, deployed on Vercel.",
};

const NUMBER = /\d|\b(two|three|four|five|six|seven|eight|nine|ten)\b/i;
const TECH =
  /Ant Design|QuickBooks|Stripe|AWS|n8n|Cloud Run|Vertex AI|BigQuery|Next\.js|React|Supabase|PostgreSQL|Prisma|GitHub Actions|Docker|Socket\.IO|Claude|FastAPI|GraphSAGE|PyTorch|FFmpeg|Excel|MP4|SaaS|API|Samsara|Python|Node\.js/;

describe("Resume bullet rules", () => {
  test("headline is the agreed title", () => {
    expect(HEADLINE).toBe("Full Stack AI Engineer");
  });

  test("summary is short and does not frame him as working alone", () => {
    expect(SUMMARY.length).toBeLessThanOrEqual(270);
    expect(SUMMARY).not.toMatch(/\b(sole|solo|alone)\b/i);
  });

  test("the four experience entries carry the fact sheet's companies, titles and dates", () => {
    expect(EXPERIENCE.map((j) => [j.company, j.role, j.dates])).toEqual([
      ["RocketDevs", "Full Stack Engineer", "Sep 2025 – Present"],
      ["Design & Desktop", "Software Engineer", "Feb 2025 – Aug 2025"],
      ["Apifiny", "Full Stack Developer", "Mar 2023 – Jan 2025"],
      ["Apifiny", "Intern", "Jan 2023 – Feb 2023"],
    ]);
  });

  test("RocketDevs and Design & Desktop link to their websites", () => {
    expect(EXPERIENCE[0].href).toBe("https://rocketdevs.com");
    expect(EXPERIENCE[1].href).toBe("https://www.design-desktop.com/");
  });

  test("locked text is unchanged", () => {
    expect(EXPERIENCE[0].bullets.map(plain)).toEqual(LOCKED_ROCKET);
    expect(EXPERIENCE[2].bullets.map(plain)).toEqual(LOCKED_APIFINY);
    for (const [name, bullets] of Object.entries(LOCKED_PROJECTS)) {
      const project = PROJECTS.find((p) => p.name === name);
      expect(project?.bullets.map(plain)).toEqual(bullets);
    }
    for (const [name, bullet] of Object.entries(LOCKED_SECOND_BULLET)) {
      const project = PROJECTS.find((p) => p.name === name);
      expect(plain(project?.bullets[1] ?? "")).toBe(bullet);
    }
  });

  test("the Design & Desktop lines he dictated on 2026-12-02 are unchanged", () => {
    const dd = EXPERIENCE[1].bullets.map(plain);
    expect(dd[0]).toBe(
      "Engineered an automated video export pipeline using FFmpeg for Hatcut, an AI reel editor whose user-generated videos have reached 111M+ views."
    );
    expect(dd[1]).toBe(
      "Built an Excel price-list importer using Next.js, Supabase, and Ant Design for Fabbrika, a B2B quotation tool, automating manual width and height pricing calculations for parts."
    );
  });

  test("numbers he gave are marked bold", () => {
    const all = [...EXPERIENCE.flatMap((j) => j.bullets), ...PROJECTS.flatMap((p) => p.bullets)];
    const bold = (b: string) => b.split("**").filter((_, i) => i % 2 === 1).join(" ");
    for (const n of ["~3,000", "100+", "1,500+", "500+", "87%", "~30", "111M+", "180+", "10,000+", "30%", "5,000", "10,000", "203k", "21/21", "70", "90", "5 years", "30 currencies"]) {
      expect(all.some((b) => bold(b).includes(n))).toBe(true);
    }
    for (const b of all) expect((b.match(/\*\*/g) ?? []).length % 2).toBe(0);
  });

  test("Diffed.gg and the experience entries carry no team-size or lone-wolf label he removed", () => {
    const diffed = PROJECTS.find((p) => p.name === "Diffed.gg");
    expect(plain(diffed?.bullets[0] ?? "")).toBe(
      "Built and shipped a production gaming-services marketplace in Next.js and PostgreSQL, supporting live customer orders, checkout flows, and order fulfillment."
    );
    expect(PROJECTS.find((p) => p.name === "Crypto AML Investigator")?.bullets).toHaveLength(2);
  });

  test("skills follow his edits", () => {
    const ai = SKILLS.find((g) => g.label === "AI")?.items ?? [];
    expect(ai).toContain("human-in-the-loop workflows");
    expect(ai.join(" ")).not.toMatch(/human confirmation/i);
    const tools = SKILLS.find((g) => g.label === "Tools and testing")?.items ?? [];
    expect(tools[tools.length - 1]).toBe("QuickBooks Desktop");
  });

  test.each(allBullets)("opens with an action verb: $text", ({ text }) => {
    const first = text.split(" ")[0];
    expect(first).toMatch(/^(Built|Rebuilt|Cut|Ran|Set|Wrote|Led|[A-Z][a-z]+ed)$/);
  });

  test.each(allBullets)("has no story, mechanics or lone-wolf wording: $text", ({ text }) => {
    expect(text).not.toMatch(/\b(sole|solo|alone|single-handed(ly)?)\b/i);
    expect(text).not.toMatch(/first commit|after the client|client's request|as little as|routing only/i);
    expect(text).not.toMatch(/\b(spearheaded|leveraged|robust|seamless|passionate|responsible for|cutting-edge)\b/i);
    expect(text).not.toMatch(/—/);
    expect(text).not.toMatch(/:/);
  });

  test.each(allBullets)("carries a number or names a technology: $text", ({ text }) => {
    expect(NUMBER.test(text) || TECH.test(text)).toBe(true);
  });

  test("every RocketDevs bullet carries a number", () => {
    for (const b of EXPERIENCE[0].bullets) expect(plain(b)).toMatch(/\d/);
  });

  test("bullets fit one printed line, apart from the two he accepted at two lines", () => {
    // About 127 characters fit on one line of the printed page.
    // The last three are lines he dictated word for word on 2026-12-02.
    const TWO_LINES = [
      LOCKED_APIFINY[0],
      "Engineered an automated video export pipeline using FFmpeg for Hatcut",
      "Built an Excel price-list importer using Next.js, Supabase, and Ant Design for Fabbrika",
      "Built and shipped a production gaming-services marketplace",
    ];
    for (const { text } of allBullets) {
      if (TWO_LINES.some((t) => text.startsWith(t))) {
        expect(text.length).toBeLessThanOrEqual(185);
        continue;
      }
      expect(text.length).toBeLessThanOrEqual(127);
    }
  });

  test("no verb opens more than two bullets in one entry", () => {
    const groups = [
      ...EXPERIENCE.map((j) => j.bullets),
      ...PROJECTS.map((p) => p.bullets),
    ];
    for (const bullets of groups) {
      const counts = new Map<string, number>();
      for (const b of bullets) {
        const verb = plain(b).split(" ")[0];
        counts.set(verb, (counts.get(verb) ?? 0) + 1);
      }
      for (const [verb, n] of counts) expect(`${verb}:${n <= 2}`).toBe(`${verb}:true`);
    }
  });

  test("each project has two or three bullets", () => {
    for (const p of PROJECTS) {
      expect(p.bullets.length).toBeGreaterThanOrEqual(2);
      expect(p.bullets.length).toBeLessThanOrEqual(3);
    }
  });
});
