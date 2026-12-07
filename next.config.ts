import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pages that are gone still land somewhere useful: links in past emails,
  // applications and search results keep working.
  async redirects() {
    return [
      // The old fuel-sales pages.
      { source: "/demo", destination: "/#projects", permanent: true },
      { source: "/fuel", destination: "/", permanent: true },
      { source: "/fuel/demo", destination: "/#projects", permanent: true },
      // Case studies and writing are off the site for now and may come back,
      // so these are temporary.
      { source: "/work/:path*", destination: "/#projects", permanent: false },
      { source: "/case-studies/:path*", destination: "/#projects", permanent: false },
      { source: "/blog/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
