import type { NextConfig } from "next";
import { indexable } from "./src/config/publication.js";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/submission/", destination: "/submissions/", permanent: false },
    ];
  },
  async headers() {
    const robotsHeader = { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" };
    const privateHeaders = [
      robotsHeader,
      { key: "Cache-Control", value: "private, no-store, max-age=0" },
    ];
    return [
      ...(!indexable ? [{ source: "/:path*", headers: [robotsHeader] }] : []),
      { source: "/submissions/:path*", headers: privateHeaders },
      { source: "/api/:path*", headers: privateHeaders },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
