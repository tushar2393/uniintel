import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site-config";

export const dynamic = "force-static";

// Evaluated at build time, so every deploy refreshes <lastmod>.
const lastModified = new Date();

const paths = ["/", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${SITE_URL}${path === "/" ? "/" : path}`,
    lastModified,
  }));
}
