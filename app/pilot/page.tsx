import Link from "next/link";

import { ContentSection, Prose } from "@/components/site/content-blocks";
import { CtaBlock } from "@/components/site/cta-block";
import { FaqList } from "@/components/site/faq-list";
import { PageHero } from "@/components/site/page-hero";
import { PageShell, sectionClass } from "@/components/site/page-shell";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/marketing/section-heading";
import { JsonLd } from "@/components/seo/json-ld";
import { offerSteps } from "@/lib/content";
import { pilotFaqs } from "@/lib/faq";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Prior Auth Workflow Audit and Pilot | Uniintel",
  description:
    "Start with a free 45-minute discovery, then a paid pilot that baselines hours and failure points on one queue, then a fixed-scope 4–6 week sprint.",
  path: "/pilot",
});

export default function Page() {
  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${SITE_URL}/pilot#service`,
          name: "Prior-auth & referral throughput audit",
          serviceType: "Prior authorization workflow audit",
          url: `${SITE_URL}/pilot`,
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: "US",
          audience: {
            "@type": "Audience",
            audienceType: "Specialty and multi-site ambulatory clinics",
          },
        }}
      />
      <PageHero
        trail={[{ name: "Pilot", href: "/pilot" }]}
        eyebrow="Pilot"
        title="Discovery, then a pilot audit, then one fixed-scope sprint"
        summary="The Uniintel pilot starts with a free 45-minute workflow discovery on one prior-auth or referral queue. If the queue is real, a paid pilot or throughput audit baselines hours and failure points and produces a first sprint plan, followed by a fixed-scope 4 to 6 week sprint on that queue."
      />

      <section className={sectionClass}>
        <div className="grid gap-5 md:grid-cols-3">
          {offerSteps.map((step, index) => (
            <div
              key={step.title}
              className="flex flex-col rounded-[1.75rem] border border-line bg-panel p-6"
            >
              <p className="text-sm font-semibold tracking-[0.28em] text-mist">
                {String(index + 1).padStart(2, "0")}
              </p>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-mist">
                {step.detail}
              </p>
              <h2 className="mt-3 text-xl font-semibold text-foreground">
                {step.title}
              </h2>
              <p className="mt-4 text-base leading-7 text-mist sm:text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <ContentSection
        eyebrow="What you get"
        title="A baseline, the failure points, and a sprint plan"
      >
        <Prose
          paragraphs={[
            "From the audit you get a clear picture of where capacity is leaking in one queue, a baseline for the metrics we track (hours per auth, days-to-decision, staff touches, % referrals scheduled, time-to-schedule, and leakage), and a plan for the first sprint.",
            "The sprint then wires one queue into your existing tools with human checkpoints, with clear acceptance criteria and staff touching only exceptions.",
          ]}
        />
      </ContentSection>

      <ContentSection
        eyebrow="Try it first"
        title="Send us one stuck packet or referral and we'll map where it broke"
      >
        <Prose
          paragraphs={[
            "Describe one prior-auth packet or referral that got stuck: the service or referral type, the payer or referring office, and where it stalled. We will reply with where we think it broke and what we would check first.",
            "Send a description only. Please do not send patient names, dates of birth, member IDs, or any other patient information (PHI), by the form or by email.",
          ]}
        />
        <div className="mt-6">
          <Button asChild size="lg">
            <Link
              href={`/contact?note=${encodeURIComponent("Stuck packet or referral (description only, no patient information): ")}#discovery-form`}
            >
              Describe a stuck packet or referral
            </Link>
          </Button>
        </div>
      </ContentSection>

      <section className={sectionClass}>
        <SectionHeading eyebrow="FAQ" title="Questions about the pilot" />
        <FaqList faqs={pilotFaqs} path="/pilot" />
      </section>

      <CtaBlock />
    </PageShell>
  );
}
