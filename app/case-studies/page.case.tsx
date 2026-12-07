import Link from "next/link";

import { PageHero } from "@/components/site/page-hero";
import { PageShell, sectionClass } from "@/components/site/page-shell";
import { CtaBlock } from "@/components/site/cta-block";
import { builtCaseStudies, publishedCaseStudies } from "@/lib/case-studies";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Case Studies | Uniintel",
  description:
    "Measured results from specialty clinics that worked with Uniintel, with baselines and methods.",
  path: "/case-studies",
  noindex: publishedCaseStudies.length === 0,
});

export default function Page() {
  return (
    <PageShell>
      <PageHero
        trail={[{ name: "Case studies", href: "/case-studies" }]}
        eyebrow="Case studies"
        title="Measured results from specialty clinics"
        summary="Each case study names the queue, the baseline, what changed, and how the result was measured, using only facts the clinic approved in writing. Metrics are goals to be baselined until a clinic has real results to share, so nothing here is estimated or illustrative."
      />
      <section className={sectionClass}>
        <ul className="grid gap-5 md:grid-cols-2">
          {builtCaseStudies.map((study) => (
            <li key={study.slug}>
              <Link
                href={`/case-studies/${study.slug}`}
                className="block h-full rounded-[1.75rem] border border-line bg-panel p-6 transition-colors hover:bg-panel-strong"
              >
                <h2 className="text-xl font-semibold text-foreground">
                  {study.title}
                </h2>
                <p className="mt-3 text-base leading-7 text-mist sm:text-sm">
                  {study.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBlock />
    </PageShell>
  );
}
