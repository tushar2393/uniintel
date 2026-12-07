import { JsonLd } from "@/components/seo/json-ld";
import {
  ContentSection,
  Pills,
  Prose,
  RelatedLinks,
  StepList,
} from "@/components/site/content-blocks";
import { CtaBlock } from "@/components/site/cta-block";
import { FaqList } from "@/components/site/faq-list";
import { PageHero } from "@/components/site/page-hero";
import { PageShell, sectionClass } from "@/components/site/page-shell";
import { SectionHeading } from "@/components/marketing/section-heading";
import type { Service } from "@/lib/services";
import { SITE_URL } from "@/lib/site-config";

export function ServicePage({ service }: { service: Service }) {
  const path = `/${service.slug}`;

  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${SITE_URL}${path}#service`,
          name: service.h1,
          serviceType: service.serviceType,
          url: `${SITE_URL}${path}`,
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: "US",
          audience: {
            "@type": "Audience",
            audienceType: "Specialty and multi-site ambulatory clinics",
          },
        }}
      />
      <PageHero
        trail={[{ name: service.navLabel, href: path }]}
        eyebrow="Service"
        title={service.h1}
        summary={service.summary}
      />

      <ContentSection eyebrow="The problem" title={service.problemTitle}>
        <Prose paragraphs={service.problem} />
      </ContentSection>

      <ContentSection eyebrow="How it works" title={service.flowTitle}>
        <StepList steps={service.flow} />
      </ContentSection>

      <ContentSection
        eyebrow="What stays the same"
        title="Your existing EHR, portals, fax, and email"
      >
        <Prose paragraphs={[service.stays]} />
      </ContentSection>

      <ContentSection
        eyebrow="Metrics"
        title="Goal metrics we baseline in the sprint"
        description="These are goals that we baseline with your team and track during a sprint. They are not published results."
      >
        <Pills items={service.metrics} />
      </ContentSection>

      <section className={sectionClass}>
        <SectionHeading eyebrow="FAQ" title="Questions about this service" />
        <FaqList faqs={service.faqs} path={path} />
        <RelatedLinks links={service.related} />
      </section>

      <CtaBlock secondary={service.secondaryCta} />
    </PageShell>
  );
}
