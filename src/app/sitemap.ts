import type { MetadataRoute } from "next";
import { insights, services } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const paths = ["", "/about", "/services", "/industries", "/process", "/insights", "/contact", "/privacy", "/terms"];
  return [
    ...paths.map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: "monthly" as const, priority: path === "" ? 1 : .7 })),
    ...services.map((service) => ({ url: `${siteUrl}/services/${service.slug}`, changeFrequency: "monthly" as const, priority: .6 })),
    ...insights.map((article) => ({ url: `${siteUrl}/insights/${article.slug}`, changeFrequency: "monthly" as const, priority: .5 })),
  ];
}