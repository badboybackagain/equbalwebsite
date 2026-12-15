import type { MetadataRoute } from "next";
import { siteOrigin } from "@/config/publication.js";

export default function robots(): MetadataRoute.Robots {
  return {
    // Allow crawlers to read the site's noindex directives on public pages.
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/submissions/", "/api/"],
    },
    sitemap: new URL("/sitemap.xml", siteOrigin).href,
  };
}
