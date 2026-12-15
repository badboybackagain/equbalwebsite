import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/results/",
    "/about/",
    "/contact/",
    "/maths-tuition-kharadi/",
    "/cbse-maths-tuition/",
    "/icse-maths-tuition/",
    "/maharashtra-board-maths-tuition/",
    "/class-7-maths-tuition/",
    "/class-8-maths-tuition/",
    "/class-9-maths-tuition/",
    "/class-10-maths-tuition/",
    "/class-11-maths-tuition/",
    "/class-12-maths-tuition/",
  ];

  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
