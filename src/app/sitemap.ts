import type { MetadataRoute } from "next";

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://www.derivativegenius.com";

// Public marketing routes only — operator/portal/auth surfaces stay out.
const routes: Array<{ path: string; priority: number }> = [
  { path: "/", priority: 1 },
  { path: "/free-audit", priority: 0.9 },
  { path: "/proof", priority: 0.8 },
  { path: "/services", priority: 0.9 },
  { path: "/solutions", priority: 0.8 },
  { path: "/book", priority: 0.8 },
  { path: "/reels", priority: 0.8 },
  { path: "/about", priority: 0.7 },
  { path: "/contact", priority: 0.7 },
  { path: "/blog", priority: 0.7 },
  { path: "/articles", priority: 0.6 },
  { path: "/podcasts", priority: 0.6 },
  { path: "/portfolio", priority: 0.6 },
  { path: "/demos", priority: 0.5 },
  { path: "/links", priority: 0.5 },
  { path: "/free-audit-hvac", priority: 0.6 },
  { path: "/free-audit-dentists", priority: 0.6 },
  { path: "/free-audit-pest-control", priority: 0.6 },
  { path: "/privacy-policy", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority,
  }));
}
