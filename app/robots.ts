import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site-config";

export const dynamic = "force-static";

// Crawler policy (Content-Signal, AI and training bots) is managed in
// Cloudflare (Bot Preference Sync), which prepends its own block. Keep this
// file free of Content-Signal and per-bot rules so the two never contradict.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
