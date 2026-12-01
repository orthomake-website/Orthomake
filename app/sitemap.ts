import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

const routes = [
  { path: "", priority: 1 },
  { path: "/your-journey", priority: 0.9 },
  { path: "/prosthetic-solutions", priority: 0.9 },
  { path: "/about", priority: 0.8 },
  { path: "/faq", priority: 0.8 },
  { path: "/contact", priority: 0.9 },
  { path: "/accessibility", priority: 0.3 },
  { path: "/privacy", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${site.url}${route.path}`,
    changeFrequency: "monthly",
    priority: route.priority,
  }));
}
