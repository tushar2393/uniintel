import type { MetadataRoute } from "next";

import { indexablePaths } from "@/lib/routes";
import { SITE_URL } from "@/lib/site-config";

export const dynamic = "force-static";

// Evaluated at build time, so every deploy refreshes <lastmod>.
const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePaths().map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
  }));
}
