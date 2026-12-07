import { notFound } from "next/navigation";

import { PageHero } from "@/components/site/page-hero";
import { PageShell, sectionClass } from "@/components/site/page-shell";
import { CtaBlock } from "@/components/site/cta-block";
import { builtCaseStudies, getCaseStudy } from "@/lib/case-studies";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return builtCaseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  return pageMetadata({
    title: study.metaTitle,
    description: study.description,
    path: `/case-studies/${slug}`,
    noindex: study.draft,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const path = `/case-studies/${slug}`;

  return (
    <PageShell>
      <PageHero
        trail={[
          { name: "Case studies", href: "/case-studies" },
          { name: study.title, href: path },
        ]}
        eyebrow={study.specialty}
        title={study.title}
        summary={study.summary}
      >
        {study.draft ? (
          <p className="rounded-2xl border border-dashed border-foreground/40 bg-panel-strong p-4 text-sm text-foreground">
            Template, not a real case study. Replace every bracketed field with
            facts the client approved in writing before publishing.
          </p>
        ) : null}
      </PageHero>

      <section className={`${sectionClass} !pt-0 lg:!pt-0`}>
        <div className="max-w-3xl space-y-10">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Who was the clinic and what was the problem?
            </h2>
            <p className="mt-4 text-base leading-8 text-mist sm:text-lg">
              {study.clinicDescription}
            </p>
            {study.challenge.map((p) => (
              <p
                key={p}
                className="mt-4 text-base leading-8 text-mist sm:text-lg"
              >
                {p}
              </p>
            ))}
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              What did Uniintel do?
            </h2>
            {study.whatWeDid.map((p) => (
              <p
                key={p}
                className="mt-4 text-base leading-8 text-mist sm:text-lg"
              >
                {p}
              </p>
            ))}
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              What changed, and how was it measured?
            </h2>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-panel">
              <table className="w-full min-w-[32rem] border-collapse text-left text-base sm:text-sm">
                <thead>
                  <tr className="border-b border-line bg-panel-strong">
                    {["Metric", "Baseline", "After", "How it was measured"].map(
                      (h) => (
                        <th
                          key={h}
                          scope="col"
                          className="px-4 py-3 font-semibold text-foreground"
                        >
                          {h}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {study.metrics.map((m) => (
                    <tr
                      key={m.label}
                      className="border-b border-line last:border-0"
                    >
                      <td className="px-4 py-3 align-top text-foreground">
                        {m.label}
                      </td>
                      <td className="px-4 py-3 align-top text-mist">
                        {m.baseline}
                      </td>
                      <td className="px-4 py-3 align-top text-mist">
                        {m.after}
                      </td>
                      <td className="px-4 py-3 align-top text-mist">
                        {m.method}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      <CtaBlock />
    </PageShell>
  );
}
