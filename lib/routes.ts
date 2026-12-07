import { publishedArticles } from "@/lib/articles";
import { services } from "@/lib/services";
import { specialties } from "@/lib/specialties";

/** Every indexable path. Keep in sync with pages that are not `noindex`. */
export function indexablePaths(): string[] {
  return [
    "/",
    ...services.map((s) => `/${s.slug}`),
    "/how-it-works",
    "/pilot",
    "/about",
    "/specialties",
    ...specialties.map((s) => `/specialties/${s.slug}`),
    ...(publishedArticles.length > 0 ? ["/resources"] : []),
    ...publishedArticles.map((a) => `/resources/${a.slug}`),
    "/contact",
    "/privacy",
  ];
}
