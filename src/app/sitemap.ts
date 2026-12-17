import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-12-17";
  const pages = [
    { path: "/", changeFrequency: "daily", priority: 1.0 },
    { path: "/results/", changeFrequency: "monthly", priority: 0.8 },
    { path: "/about/", changeFrequency: "monthly", priority: 0.8 },
    { path: "/contact/", changeFrequency: "monthly", priority: 0.9 },
    { path: "/maths-tuition-kharadi/", changeFrequency: "weekly", priority: 0.9 },
    { path: "/cbse-maths-tuition/", changeFrequency: "weekly", priority: 0.9 },
    { path: "/icse-maths-tuition/", changeFrequency: "weekly", priority: 0.9 },
    { path: "/class-7-maths-tuition/", changeFrequency: "weekly", priority: 0.9 },
    { path: "/class-8-maths-tuition/", changeFrequency: "weekly", priority: 0.9 },
    { path: "/class-9-maths-tuition/", changeFrequency: "weekly", priority: 0.9 },
    { path: "/class-10-maths-tuition/", changeFrequency: "weekly", priority: 0.9 },
    { path: "/class-11-maths-tuition/", changeFrequency: "weekly", priority: 0.9 },
    { path: "/class-12-maths-tuition/", changeFrequency: "weekly", priority: 0.9 },
  ] as const;

  return pages.map(({ path, changeFrequency, priority }) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
  }));
}
