import type { Metadata } from "next";

import { SITE_NAME } from "@/lib/site-config";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
};

/** Titles must stay <= 60 characters and descriptions <= 155 (checked by `npm run verify:seo`). */
export function pageMetadata({
  title,
  description,
  path,
  noindex,
}: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.png"],
    },
  };
}
