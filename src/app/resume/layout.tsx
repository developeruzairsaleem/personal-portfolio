import { DM_Mono } from "next/font/google";

// The resume page's small toolbar is set in DM Mono; the sheet itself uses
// Latin Modern Roman from public/fonts. Loaded here so the portfolio page
// does not download a font it never shows.
const mono = DM_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export default function ResumeLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className={mono.variable}>{children}</div>;
}
