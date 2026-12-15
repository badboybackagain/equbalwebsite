import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { indexable } from "@/config/publication.js";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable) return [];
  const routes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/results/", priority: 0.95, changeFrequency: "monthly" as const },
    { path: "/about/", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/contact/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/maths-tuition-kharadi/", priority: 0.95, changeFrequency: "monthly" as const },
    { path: "/cbse-maths-tuition/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/icse-maths-tuition/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/maharashtra-board-maths-tuition/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/class-7-maths-tuition/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/class-8-maths-tuition/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/class-9-maths-tuition/", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/class-10-maths-tuition/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/class-11-maths-tuition/", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/class-12-maths-tuition/", priority: 0.9, changeFrequency: "monthly" as const },
  ];

  const lastModified = new Date("2026-12-15T00:00:00.000Z");

  return routes.map((r) => ({
    url: absoluteUrl(r.path),
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
