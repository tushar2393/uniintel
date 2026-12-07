import type { NextConfig } from "next";

import { builtArticles } from "./lib/articles";

const nextConfig: NextConfig = {
  output: "export",
  // Static export needs at least one param per dynamic route, so the article
  // route file (page.article.tsx) is only picked up when an article is built:
  // a published one, or any draft when building with SHOW_DRAFTS=1.
  pageExtensions: [
    "tsx",
    "ts",
    ...(builtArticles.length > 0 ? ["article.tsx"] : []),
  ],
};

export default nextConfig;
