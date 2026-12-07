import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Uzair Saleem · Full Stack AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Same ground, green and display type as the site's dark theme.
const GROUND = "#212121";
const TEXT = "#DEDEDE";
const MUTED = "#B5B5B5";
const GREEN = "#00F050";

const STATS = [
  { value: "4", label: "Years of Experience" },
  { value: "~3,000", label: "Invoices Handled a Month" },
  { value: "~30", label: "SaaS Businesses Connected" },
];

export default async function OpengraphImage() {
  const anton = await readFile(join(process.cwd(), "src/app/fonts/Anton-Regular.ttf"));
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          padding: "60px 72px",
          color: TEXT,
          backgroundColor: GROUND,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 30, color: MUTED }}>Uzair Saleem</div>
          <div style={{ display: "flex", flexDirection: "column", fontFamily: "Anton", fontSize: 148, lineHeight: 1, textTransform: "uppercase" }}>
            <div style={{ display: "flex", color: GREEN }}>Full Stack</div>
            <div style={{ display: "flex", marginLeft: 26 }}>AI Engineer</div>
          </div>
          <div style={{ display: "flex", fontSize: 26, color: MUTED }}>uzairsaleem.dev</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "flex-end" }}>
          {STATS.map((s) => (
            <div key={s.label} style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", marginTop: 26 }}>
              <div style={{ display: "flex", fontFamily: "Anton", fontSize: 56, lineHeight: 1, color: GREEN }}>{s.value}</div>
              <div style={{ display: "flex", marginTop: 6, fontSize: 22, color: MUTED }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Anton", data: anton, style: "normal", weight: 400 }] },
  );
}
