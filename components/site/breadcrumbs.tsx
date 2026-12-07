import Link from "next/link";

import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/lib/site-config";

export type Crumb = { name: string; href: string };

export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const all = [{ name: "Home", href: "/" }, ...trail];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.name,
            item: `${SITE_URL}${crumb.href}`,
          })),
        }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-mist">
        <ol className="flex flex-wrap items-center gap-x-2">
          {all.map((crumb, index) => {
            const last = index === all.length - 1;
            return (
              <li key={crumb.href} className="flex items-center gap-x-2">
                {last ? (
                  <span aria-current="page" className="text-foreground">
                    {crumb.name}
                  </span>
                ) : (
                  <Link
                    href={crumb.href}
                    className="inline-flex min-h-11 items-center hover:text-foreground lg:min-h-0"
                  >
                    {crumb.name}
                  </Link>
                )}
                {last ? null : <span aria-hidden="true">/</span>}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
