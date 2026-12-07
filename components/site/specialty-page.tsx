import { ExternalLink } from "lucide-react";

import { JsonLd } from "@/components/seo/json-ld";
import {
  CheckList,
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
import { getService, staysTheSame } from "@/lib/services";
import { SITE_URL } from "@/lib/site-config";
import { payerPolicyLinks, type Specialty } from "@/lib/specialties";

export function SpecialtyPage({ specialty }: { specialty: Specialty }) {
  const path = `/specialties/${specialty.slug}`;
  const priorAuth = getService("prior-authorization");

  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${SITE_URL}${path}#service`,
          name: `Prior authorization and referral workflow automation for ${specialty.practiceLabel} practices`,
          serviceType: priorAuth.serviceType,
          url: `${SITE_URL}${path}`,
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: "US",
          audience: {
            "@type": "Audience",
            audienceType: `${specialty.name} practices`,
          },
        }}
      />
      <PageHero
        trail={[
          { name: "Specialties", href: "/specialties" },
          { name: specialty.name, href: path },
        ]}
        eyebrow="Specialty"
        title={`Prior authorization and referral chase for ${specialty.practiceLabel} practices`}
        summary={specialty.summary}
      />

      <ContentSection
        eyebrow="The problem"
        title={`Where ${specialty.practiceLabel} front-office capacity goes`}
      >
        <Prose
          paragraphs={[
            "Chart pulls, packet assembly, portal uploads, and status chase land on the same few people, and hours per auth climb while days-to-decision stretch. Inbound referrals sit incomplete while missing-info chase and patient outreach compete with the schedule.",
          ]}
        />
      </ContentSection>

      <ContentSection
        eyebrow="Prior-auth-heavy services"
        title={`${specialty.name} services that often need prior authorization`}
        description="These are general examples, not a rule list. Whether a service needs prior authorization depends on the payer and the plan, so check each payer's own policy pages."
      >
        <CheckList items={specialty.procedures} />
        <div className="mt-8 max-w-3xl">
          <p className="text-base font-semibold text-foreground sm:text-sm">
            Payer policy pages
          </p>
          <ul className="mt-3 space-y-1">
            {payerPolicyLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-base text-foreground underline underline-offset-4 sm:text-sm lg:min-h-0"
                >
                  {link.label}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </ContentSection>

      <ContentSection
        eyebrow="Referrals"
        title={`Where ${specialty.practiceLabel} referrals typically come from`}
      >
        <Pills items={specialty.referralSources} />
      </ContentSection>

      <ContentSection
        eyebrow="How it works"
        title="How prior-auth packet prep works"
      >
        <StepList steps={priorAuth.flow} />
      </ContentSection>

      <ContentSection
        eyebrow="What stays the same"
        title="Your existing EHR, portals, fax, and email"
      >
        <Prose paragraphs={[staysTheSame]} />
      </ContentSection>

      <ContentSection
        eyebrow="Metrics"
        title="Goal metrics we baseline in the sprint"
        description="These are goals that we baseline with your team and track during a sprint. They are not published results."
      >
        <Pills
          items={[
            ...priorAuth.metrics,
            "% referrals scheduled",
            "Time-to-schedule",
            "Referral leakage",
          ]}
        />
      </ContentSection>

      <section className={sectionClass}>
        <SectionHeading
          eyebrow="FAQ"
          title={`Questions from ${specialty.practiceLabel} practices`}
        />
        <FaqList faqs={specialty.faqs} path={path} />
        <RelatedLinks
          links={[
            { label: "Prior authorization", href: "/prior-authorization" },
            { label: "Referral management", href: "/referral-management" },
            { label: "All specialties", href: "/specialties" },
          ]}
        />
      </section>

      <CtaBlock
        secondary={{ label: "See how a pilot works", href: "/pilot" }}
      />
    </PageShell>
  );
}
