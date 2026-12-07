import { JsonLd } from "@/components/seo/json-ld";
import { RelatedLinks } from "@/components/site/content-blocks";
import { CtaBlock } from "@/components/site/cta-block";
import { PageHero } from "@/components/site/page-hero";
import { PageShell, sectionClass } from "@/components/site/page-shell";
import { dataHandlingFaqs, dataHandlingSections } from "@/lib/data-handling";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "How Uniintel Handles Data and Human Sign-off",
  description:
    "Human sign-off before clinical submissions, work inside your existing systems, and how patient information is handled. No certification claims.",
  path: "/how-we-handle-data",
});

export default function Page() {
  const path = "/how-we-handle-data";
  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${SITE_URL}${path}#faq`,
          mainEntity: dataHandlingFaqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <PageHero
        trail={[{ name: "How we handle data", href: path }]}
        eyebrow="Trust"
        title="How Uniintel handles data, access and sign-off"
        summary="Uniintel works inside the systems a clinic already runs, and a person signs off before any clinical submission or patient-facing message. Patient information is not requested on this website. This page describes working practice, and it makes no certification or compliance claims. Ask about specific requirements on the discovery call."
      />
      <section className={`${sectionClass} !pt-0 lg:!pt-0`}>
        <div className="max-w-3xl">
          {dataHandlingSections.map((section) => (
            <section key={section.h2} className="border-t border-line py-10">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                {section.h2}
              </h2>
              <p className="mt-4 text-lg leading-8 text-foreground">
                {section.answer}
              </p>
              {section.points.length > 0 ? (
                <ul className="mt-5 list-disc space-y-2 pl-6 text-base leading-7 text-mist">
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
          <div className="border-t border-line pt-2">
            <RelatedLinks
              links={[
                { label: "Privacy notice", href: "/privacy" },
                { label: "How it works", href: "/how-it-works" },
              ]}
            />
          </div>
        </div>
      </section>
      <CtaBlock />
    </PageShell>
  );
}
