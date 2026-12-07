import { BRAND_ICONS as I, type BrandIcon } from "./brand-icons";

// Which logo goes with which skill line from resume-data.ts. A skill with no
// logo of its own (RAG, function calling, ...) gets the small green mark.
const LOGOS: [RegExp, BrandIcon][] = [
  [/^LLM integration/, I.claude],
  [/^LangChain$/, I.langchain],
  [/^LangGraph$/, I.langgraph],
  [/^MCP servers$/, I.mcp],
  [/^TypeScript$/, I.typescript],
  [/^JavaScript$/, I.javascript],
  [/^Python$/, I.python],
  [/^React$/, I.react],
  [/^Next\.js$/, I.nextjs],
  [/^Node\.js$/, I.nodejs],
  [/^Express$/, I.express],
  [/^FastAPI$/, I.fastapi],
  [/^Socket\.IO$/, I.socketio],
  [/^Redis/, I.redis],
  [/^PostgreSQL$/, I.postgresql],
  [/^Prisma$/, I.prisma],
  [/^Supabase$/, I.supabase],
  [/^BigQuery$/, I.bigquery],
  [/^Google Cloud/, I.googlecloud],
  [/^Stripe$/, I.stripe],
  [/^n8n$/, I.n8n],
  [/^Docker$/, I.docker],
  [/GitHub Actions/, I.githubactions],
  [/^Vitest$/, I.vitest],
  [/^pytest$/, I.pytest],
  [/^QuickBooks/, I.quickbooks],
];

/** Relative luminance of a "RRGGBB" colour, 0 (black) to 1 (white). */
function luminance(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export const Asterisk = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
    <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" />
  </svg>
);

export function SkillIcon({ name }: { name: string }) {
  const icon = LOGOS.find(([test]) => test.test(name))?.[1];
  if (!icon) {
    return (
      <span className="skill-dot">
        <Asterisk />
      </span>
    );
  }
  // A logo in its brand colour, except where that colour would vanish into
  // the page: near-black logos on the dark theme, near-white on the light one.
  const l = luminance(icon.hex);
  const tone = l < 0.12 ? " is-dark" : l > 0.7 ? " is-light" : "";
  return (
    <svg className={`skill-ico${tone}`} viewBox="0 0 24 24" fill="currentColor" style={{ color: `#${icon.hex}` }} aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}
