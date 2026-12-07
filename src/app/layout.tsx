import type { Metadata, Viewport } from "next";
import { Anton, Roboto_Flex } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

// Display type: the big title, role names, project names, buttons.
const display = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// Text. A variable font, so the thin statement and the bold figures are one file.
const text = Roboto_Flex({
  variable: "--font-roboto-flex",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://uzairsaleem.dev";
const TITLE = "Uzair Saleem · Full Stack AI Engineer";
const DESCRIPTION =
  "Full stack AI engineer with 4 years of experience shipping AI agents, automation, SaaS products and payment systems, in teams and directly with clients. Based in Islamabad, working US hours.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s · Uzair Saleem" },
  description: DESCRIPTION,
  applicationName: "Uzair Saleem · Portfolio",
  authors: [{ name: "Uzair Saleem", url: SITE_URL }],
  creator: "Uzair Saleem",
  publisher: "Uzair Saleem",
  keywords: [
    "Full Stack AI Engineer", "applied AI engineer", "LLM integration", "AI agents", "Claude API",
    "TypeScript", "React", "Next.js", "Node.js", "Python", "PostgreSQL", "Stripe integration",
    "QuickBooks Desktop integration", "billing systems", "Indiecator", "Diffed.gg", "Uzair Saleem",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", locale: "en_US", url: SITE_URL,
    siteName: "Uzair Saleem", title: TITLE, description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image", title: TITLE, description: DESCRIPTION,
    creator: "@uzairsaleemdev",
  },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#212121",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

// Runs before the page paints, so a visitor who chose the light mode never
// sees a dark flash. Dark is the default.
const THEME_SCRIPT = `(function(){var t="dark";try{if(localStorage.getItem("theme")==="light")t="light"}catch(e){}document.documentElement.dataset.theme=t})()`;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Uzair Saleem",
  jobTitle: "Full Stack AI Engineer",
  description:
    "Full stack AI engineer with 4 years of experience shipping AI agents, automation, SaaS products and payment systems.",
  url: SITE_URL,
  image: `${SITE_URL}/images/uzair-portrait-blazer.jpg`,
  email: "uzair@uzairsaleem.dev",
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
  sameAs: [
    "https://github.com/developeruzairsaleem",
    "https://www.linkedin.com/in/uzair-saleem-5a399825a/",
  ],
  knowsAbout: [
    "LLM integration", "AI agents", "Claude API", "TypeScript", "React", "Next.js", "Node.js", "Python",
    "FastAPI", "PostgreSQL", "Stripe", "QuickBooks Desktop integrations", "Billing systems", "SaaS analytics",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body className={`${display.variable} ${text.variable} antialiased`}>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
