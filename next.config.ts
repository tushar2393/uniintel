import type { NextConfig } from "next";

import { builtArticles } from "./lib/articles";
import { builtCaseStudies } from "./lib/case-studies";

const nextConfig: NextConfig = {
  output: "export",
  // Static export needs at least one param per dynamic route, so the article
  // route file (page.article.tsx) is only picked up when an article is built:
  // a published one, or any draft when building with SHOW_DRAFTS=1. Case
  // studies work the same way (page.case.tsx), so /case-studies does not exist
  // until a real, client-approved case study is published.
  pageExtensions: [
    "tsx",
    "ts",
    ...(builtArticles.length > 0 ? ["article.tsx"] : []),
    ...(builtCaseStudies.length > 0 ? ["case.tsx"] : []),
  ],
};

export default nextConfig;
