import type { MetadataRoute } from "next";
import { siteOrigin } from "@/config/publication.js";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/submissions/", "/api/"],
    },
    sitemap: new URL("/sitemap.xml", siteOrigin).href,
  };
}
