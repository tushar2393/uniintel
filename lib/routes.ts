import { publishedArticles } from "@/lib/articles";
import { publishedCaseStudies } from "@/lib/case-studies";
import { services } from "@/lib/services";
import { specialties } from "@/lib/specialties";
import { tools } from "@/lib/tools";

/** Every indexable path. Keep in sync with pages that are not `noindex`. */
export function indexablePaths(): string[] {
  return [
    "/",
    ...services.map((s) => `/${s.slug}`),
    "/how-it-works",
    "/pilot",
    "/tools",
    ...tools.map((t) => `/tools/${t.slug}`),
    "/tools/prior-auth-packet-checklist",
    "/about",
    "/specialties",
    ...specialties.map((s) => `/specialties/${s.slug}`),
    ...(publishedArticles.length > 0 ? ["/resources"] : []),
    ...publishedArticles.map((a) => `/resources/${a.slug}`),
    ...(publishedCaseStudies.length > 0
      ? [
          "/case-studies",
          ...publishedCaseStudies.map((c) => `/case-studies/${c.slug}`),
        ]
      : []),
    "/contact",
    "/how-we-handle-data",
    "/privacy",
  ];
}
