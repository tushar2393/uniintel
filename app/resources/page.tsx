import Link from "next/link";

import { RelatedLinks } from "@/components/site/content-blocks";
import { PageHero } from "@/components/site/page-hero";
import { PageShell, sectionClass } from "@/components/site/page-shell";
import { CtaBlock } from "@/components/site/cta-block";
import { publishedArticles } from "@/lib/articles";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Resources for Specialty Clinic Operations | Uniintel",
  description:
    "Plain-language guides on prior authorization and referral operations for specialty clinics, from Uniintel.",
  path: "/resources",
  // Thin until the first articles are published.
  noindex: publishedArticles.length === 0,
});

export default function Page() {
  return (
    <PageShell>
      <PageHero
        trail={[{ name: "Resources", href: "/resources" }]}
        eyebrow="Resources"
        title="Guides on prior authorization and referral operations"
        summary="Plain-language guides for specialty clinic owners and practice managers on prior authorization, referral leakage, and clinic workflow, written by Tushar Khandelwal. Each guide answers one question directly first, cites its sources, and shows when it was last updated, so you can check the facts yourself."
      />
      <section className={sectionClass}>
        {publishedArticles.length === 0 ? (
          <div className="max-w-3xl">
            <p className="text-base leading-8 text-mist sm:text-lg">
              The first guides are being written. In the meantime:
            </p>
            <RelatedLinks
              links={[
                { label: "How Uniintel works", href: "/how-it-works" },
                { label: "Frequently asked questions", href: "/#faq" },
              ]}
            />
          </div>
        ) : (
          <ul className="grid gap-5 md:grid-cols-2">
            {publishedArticles.map((article) => (
              <li key={article.slug}>
                <Link
                  href={`/resources/${article.slug}`}
                  className="block h-full rounded-[1.75rem] border border-line bg-panel p-6 transition-colors hover:bg-panel-strong"
                >
                  <h2 className="text-xl font-semibold text-foreground">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-base leading-7 text-mist sm:text-sm">
                    {article.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
      <CtaBlock />
    </PageShell>
  );
}
