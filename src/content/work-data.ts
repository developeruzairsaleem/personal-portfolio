// Not shown on the site at the moment (2026-12-06: one clean page first, case
// studies later). Kept so the text is ready when they come back.
// The four case studies: the home page "drawings on file" grid and /work/[slug].
// Every fact here comes from career-fact-sheet.md (sections 4 and 5) or from
// resume-data.ts. Plain sentences, checkable numbers, no em dashes.

export type WorkLink = { label: string; href: string };

/** One box in the "how it works" drawing, and the sentence printed beside it. */
export type FlowStep = {
  label: string;
  /** Second line inside the box. */
  note?: string;
  /** Small accent label above the box. */
  callout?: string;
  /** Filled box, for the step the drawing turns on. */
  solid?: boolean;
  text: string;
};

export type Work = {
  slug: string;
  title: string;
  /** Small label on the grid cell and above the page title. */
  label: string;
  /** One line on the home page grid. */
  cardLine: string;
  /** One-line summary under the page title. */
  summary: string;
  /** Four figures, shown as a strip under the summary. */
  figures: [string, string][];
  /** What the system does, part by part. */
  does: { part: string; text: string }[];
  /** "billing" reuses the home page system drawing; "flow" draws the steps in a row. */
  drawing: "billing" | "flow";
  /** Read out in place of the drawing. */
  flowLabel: string;
  flow: FlowStep[];
  hard: { title: string; problem: string; handled: string };
  /** Who the work was done with. */
  people: string;
  links: WorkLink[];
  writing?: WorkLink;
};

export const WORK: Work[] = [
  {
    slug: "satraj",
    title: "Invoicing and billing system",
    label: "Billing · in production",
    cardLine: "Delivery to cash for a US fuel distributor.",
    summary:
      "A B2B invoicing and billing platform for a US fuel distributor. It takes in deliveries, prices them, invoices them and posts the invoices to QuickBooks Desktop.",
    figures: [
      ["100+", "customer sites"],
      ["About 3,000", "invoices a month"],
      ["16", "fuel-tax rules in daily pricing"],
      ["90", "test files"],
    ],
    does: [
      {
        part: "Delivery intake",
        text: "DTN ticket files and Samsara documents come in through a Postgres-backed job queue. Each delivery is matched to a customer site by truck GPS, and unclear stops are held for office review.",
      },
      {
        part: "Pricing",
        text: "Daily prices are built from terminal cost, freight, margin and 16 federal, New Jersey and Pennsylvania fuel-tax rules, tested against the client's tax sheet. After office review, each customer gets a price email through AWS SES.",
      },
      {
        part: "Invoicing",
        text: "Invoices post to QuickBooks Desktop over the Web Connector, with one invoice line per tax type. Payment status is pulled back from QuickBooks every 15 minutes and checked line by line against billed amounts.",
      },
      {
        part: "Supplier costs",
        text: "Supplier invoices arrive as PDFs and by email and go through admin review with a field-level audit log. Margin runs on confirmed supplier costs, a change that was in place 30 days after the client asked. The tests require 84 sample invoices to reconcile to the cent.",
      },
      {
        part: "Release process",
        text: "90 test files cover unit tests and integration tests against a Docker Postgres. The client checks changes on a staging site first. Deploys wait for passing tests and roll back on a failed health check. The system runs on AWS Lightsail.",
      },
    ],
    drawing: "billing",
    flowLabel:
      "System drawing: delivery tickets and truck GPS feed a job queue, deliveries are matched to a site, priced with 16 fuel-tax rules, invoiced, posted to QuickBooks Desktop, and payment status is pulled back every 15 minutes.",
    flow: [
      {
        label: "Job queue",
        text: "DTN ticket files and Samsara documents enter a Postgres-backed job queue.",
      },
      {
        label: "Match to site",
        text: "Each delivery is matched to a customer site by truck GPS. Unclear stops are held for office review.",
      },
      {
        label: "Daily pricing",
        text: "The price comes from terminal cost, freight, margin and 16 fuel-tax rules.",
      },
      {
        label: "Invoice",
        text: "The invoice carries one line per tax type.",
      },
      {
        label: "QuickBooks Desktop",
        text: "Each invoice goes out as a qbXML job with a unique key. A verify query runs before any retried invoice.",
      },
      {
        label: "Payment status",
        text: "Payment status comes back from QuickBooks every 15 minutes and is checked line by line against billed amounts.",
      },
    ],
    hard: {
      title: "Posting to QuickBooks Desktop without billing twice",
      problem:
        "QuickBooks Desktop is reached over the Web Connector, and a posting job can be retried. A retry that adds the same invoice again would bill a customer twice.",
      handled:
        "I wrote the SOAP endpoint without a SOAP library and put a qbXML job queue behind it. Every job has a unique key, and a verify query runs against QuickBooks before any retried invoice. Invoices have been posting to QuickBooks Desktop in production since June 2026, 32 days after the integration's first commit.",
    },
    people:
      "I own this system end to end, at RocketDevs. Requirements come directly from the client's operations contact in recorded calls, and one request was committed two days after the call. The client's office of 6 users reviews prices and unclear stops in the system.",
    links: [{ label: "satraj.inc", href: "https://satraj.inc" }],
  },
  {
    slug: "indiecator",
    title: "Indiecator",
    label: "SaaS · Stripe",
    cardLine: "Revenue analytics for about 30 SaaS businesses.",
    summary:
      "A Stripe revenue analytics SaaS. A business connects its Stripe account and gets MRR, ARR, churn and cash-flow dashboards.",
    figures: [
      ["About 30", "SaaS businesses connected"],
      ["18", "webhook event types"],
      ["30", "display currencies"],
      ["4", "months from empty repository to dashboards"],
    ],
    does: [
      {
        part: "Onboarding",
        text: "A business joins through Stripe Connect onboarding, and a backfill reads the full history of each connected account.",
      },
      {
        part: "Staying current",
        text: "Signature-verified webhooks cover 18 event types. A webhook receipt table skips events already processed, and the daily catch-up uses sync cursors with a 72-hour overlap.",
      },
      {
        part: "Dashboards",
        text: "MRR, ARR, churn and cash-flow dashboards, with reporting in 30 display currencies at daily ECB reference rates.",
      },
      {
        part: "Access",
        text: "Supabase token checks with local JWKS verification, and ownership checks on projects, integrations and customers.",
      },
    ],
    drawing: "flow",
    flowLabel:
      "Flow drawing: a business connects through Stripe Connect, a backfill reads its full history, signature-verified webhooks for 18 event types and a daily catch-up keep it current, MRR history is rebuilt from paid invoices into one movement ledger, and dashboards report in 30 currencies.",
    flow: [
      {
        label: "Connect",
        note: "Stripe Connect",
        text: "A business connects its Stripe account through Stripe Connect onboarding.",
      },
      {
        label: "Backfill",
        note: "full history",
        text: "A backfill reads the full history of the connected account.",
      },
      {
        label: "Webhooks",
        note: "signature-verified",
        callout: "18 event types",
        text: "Signature-verified webhooks arrive for 18 event types. A receipt table skips events already processed.",
      },
      {
        label: "Daily catch-up",
        note: "72-hour overlap",
        text: "A daily catch-up runs on sync cursors with a 72-hour overlap.",
      },
      {
        label: "Movement ledger",
        note: "from paid invoices",
        solid: true,
        text: "MRR history is rebuilt from paid invoices into one movement ledger.",
      },
      {
        label: "Dashboards",
        note: "MRR, ARR, churn",
        callout: "30 currencies",
        text: "Dashboards show MRR, ARR, churn and cash flow in 30 display currencies at daily ECB reference rates.",
      },
    ],
    hard: {
      title: "Revenue history older than Stripe's Events API keeps",
      problem:
        "Stripe's Events API keeps roughly 30 days of events. The MRR history on the dashboards had to reach further back than that.",
      handled:
        "I rebuilt MRR history from paid invoices into one movement ledger, so the history reaches past the roughly 30 days the Events API keeps.",
    },
    people:
      "I built Indiecator at RocketDevs from the first commit in November 2025 and owned it end to end until March 2026. A team has continued on the same codebase since.",
    links: [
      { label: "indiecator.com", href: "https://indiecator.com" },
      { label: "Code on GitHub", href: "https://github.com/developeruzairsaleem/indiecator" },
    ],
    writing: {
      label: "Read the write-up of the event-history problem",
      href: "/blog/show-2-years-revenue-stripe-keeps-3-months",
    },
  },
  {
    slug: "aml",
    title: "Crypto AML Investigator",
    label: "AI agent · Compliance",
    cardLine: "An assistant that asks before it changes data.",
    summary:
      "A compliance platform designed for a Bitcoin exchange, with a Claude API assistant that changes data only after the signed-in user confirms.",
    figures: [
      ["33", "router modules in the FastAPI service"],
      ["20", "job handlers"],
      ["95", "Postgres migrations"],
      ["3", "top factors explained for each risk score"],
    ],
    does: [
      {
        part: "Service",
        text: "A FastAPI service with 33 router modules and 20 job handlers.",
      },
      {
        part: "Database",
        text: "Supabase Postgres in 95 migrations, with row-level security.",
      },
      {
        part: "Risk scores",
        text: "Risk models are served with a TreeSHAP explanation of each score's top three factors.",
      },
      {
        part: "Assistant",
        text: "A Claude API assistant acts through fixed tools as the signed-in user and changes data only after they confirm.",
      },
      {
        part: "Build process",
        text: "The platform was built as tickets for Claude Code agents, behind lint, test, coverage and API-contract gates.",
      },
    ],
    drawing: "flow",
    flowLabel:
      "Flow drawing: a signed-in user asks the assistant for help, the Claude API assistant works through fixed tools as that user, it asks the user to confirm before it changes data, and data is changed only after they confirm.",
    flow: [
      {
        label: "User asks",
        note: "signed in",
        text: "A signed-in user asks the assistant to do a piece of an analyst's legwork.",
      },
      {
        label: "Claude API assistant",
        note: "fixed tools",
        solid: true,
        text: "The assistant acts through fixed tools, as the signed-in user.",
      },
      {
        label: "Confirm",
        note: "user decides",
        callout: "asks first",
        text: "Before it changes data, the assistant asks the user to confirm.",
      },
      {
        label: "Data changed",
        note: "after a yes",
        text: "Data is changed only after the user confirms.",
      },
    ],
    hard: {
      title: "An assistant that acts, but does not change data unasked",
      problem:
        "The assistant does an analyst's legwork inside a compliance platform. It must not change data unless a person has agreed to the change.",
      handled:
        "The assistant acts through fixed tools as the signed-in user, and it changes data only after that user confirms.",
    },
    people:
      "I designed and built this platform end to end. The build ran as tickets for Claude Code agents, behind lint, test, coverage and API-contract gates.",
    links: [{ label: "Live site", href: "https://crypto-aml-investigator.vercel.app" }],
  },
  {
    slug: "diffed",
    title: "Diffed.gg",
    label: "Marketplace · Payments",
    cardLine: "Checkout, live order chat and an admin panel.",
    summary: "A gaming-services marketplace built for a client. It took real orders.",
    figures: [
      ["19", "GitHub issues from client feedback in a day"],
      ["17", "pull requests merged"],
      ["2", "ways to pay at checkout, card or wallet"],
    ],
    does: [
      {
        part: "Checkout",
        text: "Card or wallet checkout. The order is created only after the server confirms the Stripe PaymentIntent succeeded.",
      },
      {
        part: "Orders",
        text: "A choice among the providers who applied, and chat on the order.",
      },
      {
        part: "Chat",
        text: "Order chat runs in real time on Socket.IO.",
      },
      {
        part: "Sign-in and admin",
        text: "Session sign-in with route middleware, and an admin panel. Deployed on Vercel.",
      },
    ],
    drawing: "flow",
    flowLabel:
      "Flow drawing: the customer checks out by card or wallet, the server confirms the Stripe PaymentIntent succeeded, the order is created, the customer chooses among the providers who applied, and chat runs on the order in real time.",
    flow: [
      {
        label: "Checkout",
        note: "card or wallet",
        text: "The customer checks out by card or wallet.",
      },
      {
        label: "Server check",
        note: "Stripe PaymentIntent",
        callout: "before the order",
        solid: true,
        text: "The server confirms that the Stripe PaymentIntent succeeded.",
      },
      {
        label: "Order created",
        note: "after success",
        text: "The order is created only after that confirmation.",
      },
      {
        label: "Choose a provider",
        note: "from those who applied",
        text: "The customer chooses among the providers who applied.",
      },
      {
        label: "Order chat",
        note: "Socket.IO",
        text: "Chat on the order runs in real time on Socket.IO.",
      },
    ],
    hard: {
      title: "An order exists only after the payment is confirmed",
      problem: "A marketplace order should not exist until the payment behind it has gone through.",
      handled:
        "The order is created only after the server confirms that the Stripe PaymentIntent succeeded.",
    },
    people:
      "I ran the client meetings and built the marketplace. I turned client feedback into 19 GitHub issues in a day and merged 17 pull requests.",
    links: [{ label: "Code on GitHub", href: "https://github.com/developeruzairsaleem/diffedgg" }],
  },
];

export function getWork(slug: string): Work | undefined {
  return WORK.find((w) => w.slug === slug);
}
