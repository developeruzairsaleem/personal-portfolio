import type { MetadataRoute } from "next";

const SITE = "https://uzairsaleem.dev";

// One public page. The resume is reachable by link but kept out of search (robots.ts).
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
