import { ExternalLink, Mail } from "lucide-react";

import { JsonLd } from "@/components/seo/json-ld";
import {
  CheckList,
  ContentSection,
  Prose,
  RelatedLinks,
} from "@/components/site/content-blocks";
import { CtaBlock } from "@/components/site/cta-block";
import { PageHero } from "@/components/site/page-hero";
import { PageShell, sectionClass } from "@/components/site/page-shell";
import { pageMetadata } from "@/lib/seo";
import {
  CONTACT_EMAIL,
  FOUNDER_PHOTO,
  LINKEDIN_URL,
  SITE_URL,
} from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "About Uniintel and Founder Tushar Khandelwal",
  description:
    "Uniintel is founded by Tushar Khandelwal, a product manager who built AI agents for the healthcare back office. What Uniintel does and who it is not for.",
  path: "/about",
});

export default function Page() {
  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          mainEntity: { "@id": `${SITE_URL}/#founder` },
        }}
      />
      <PageHero
        trail={[{ name: "About", href: "/about" }]}
        eyebrow="About"
        title="About Uniintel and its founder"
        summary="Uniintel helps specialty and multi-site ambulatory clinics reclaim capacity from prior-auth packet prep, referral chase, and inbox triage. It is founded by Tushar Khandelwal, a product manager who has built AI agents for the healthcare back office, and it deliberately works on one queue at a time inside the tools a clinic already runs."
      />

      <section className={sectionClass}>
        <div className="max-w-3xl rounded-[1.75rem] border border-line bg-panel p-6 sm:p-8">
          {FOUNDER_PHOTO ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={FOUNDER_PHOTO}
              alt="Tushar Khandelwal"
              width={96}
              height={96}
              className="mb-5 h-24 w-24 rounded-full border border-line object-cover"
            />
          ) : (
            <div
              aria-hidden="true"
              className="mb-5 flex h-24 w-24 items-center justify-center rounded-full border border-line bg-panel-strong text-2xl font-semibold text-mist"
            >
              TK
            </div>
          )}
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-mist">
            Founder
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-foreground">
            Tushar Khandelwal
          </h2>
          <p className="mt-1 text-base text-mist sm:text-sm">
            Founder, Uniintel
          </p>
          {/* OWNER: draft bio from the facts supplied by Tushar. Approve or edit, add a photo, and decide what to disclose. */}
          <p className="mt-4 text-base leading-8 text-mist sm:text-lg">
            Tushar is a product manager who built AI agents for the healthcare
            back office at Assured and worked on Innovaccer&apos;s data
            platform. He built care products at Thirty Madison in New York, and
            earlier worked at MathWorks in Boston, helping scale products from 0
            to 1 and 1 to 10.
          </p>
          <div className="mt-4 flex flex-col text-base sm:flex-row sm:flex-wrap sm:gap-4 sm:text-sm">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-foreground hover:text-mist lg:min-h-0"
            >
              <ExternalLink className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex min-h-11 items-center gap-2 text-foreground hover:text-mist lg:min-h-0"
            >
              <Mail className="h-4 w-4" />
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </section>

      <ContentSection
        eyebrow="Why Uniintel exists"
        title="Specialty clinics lose capacity to chase work, not to a lack of skilled people"
      >
        <Prose
          paragraphs={[
            "Prior-auth packets, incomplete referrals, and inbox noise keep staff on repetitive chase work instead of exceptions and patients. Uniintel maps those workflows and wires AI into the EHR, portals, fax, and email a clinic already runs, so staff only touch exceptions.",
          ]}
        />
      </ContentSection>

      <ContentSection
        eyebrow="What Uniintel does"
        title="Three queues, one at a time"
      >
        <CheckList
          items={[
            "Prior-auth packet prep and status chase (primary)",
            "Referral chase (co-lead)",
            "Inbox triage (an expansion after a prior-auth or referral win)",
            "Human sign-off before any clinical submission or patient-facing message",
          ]}
        />
      </ContentSection>

      <ContentSection
        eyebrow="Who this is not for"
        title="What Uniintel does not do"
      >
        <CheckList
          items={[
            "Telehealth brands",
            "Hospital enterprise platforms",
            "Credentialing or payer enrollment",
            "Generic “AI for any ops team” projects",
          ]}
        />
        <RelatedLinks
          links={[
            { label: "How it works", href: "/how-it-works" },
            { label: "How a pilot works", href: "/pilot" },
            { label: "How we handle data", href: "/how-we-handle-data" },
          ]}
        />
      </ContentSection>

      <CtaBlock />
    </PageShell>
  );
}
