import { Download } from "lucide-react";

import { SectionHeading } from "@/components/marketing/section-heading";
import {
  CheckList,
  ContentSection,
  StepList,
} from "@/components/site/content-blocks";
import { CtaBlock } from "@/components/site/cta-block";
import { PageHero } from "@/components/site/page-hero";
import { PageShell, sectionClass } from "@/components/site/page-shell";
import { EmailCapture } from "@/components/tools/email-capture";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/seo";
import {
  CHECKLIST_PDF,
  packetChecklistItems,
  packetPreSubmitSteps,
} from "@/lib/tools";

export const metadata = pageMetadata({
  title: "Prior Authorization Packet Checklist (PDF) | Uniintel",
  description:
    "A free generic checklist of what a prior authorization packet usually contains, with a pre-submit review. Confirm it against each payer's policy.",
  path: "/tools/prior-auth-packet-checklist",
});

export default function Page() {
  return (
    <PageShell>
      <PageHero
        trail={[
          { name: "Tools", href: "/tools" },
          {
            name: "Prior auth packet checklist",
            href: "/tools/prior-auth-packet-checklist",
          },
        ]}
        eyebrow="Free checklist"
        title="Prior authorization packet checklist for specialty clinics"
        summary="Most prior authorization packets draw on the same building blocks: patient and insurance details, provider details, the service and its codes, diagnosis, and clinical documentation. This generic checklist covers them and adds a short pre-submit review. It is a starting point, so always confirm it against the payer's own policy."
      />

      <section className={`${sectionClass} !pt-0 lg:!pt-0`}>
        <div className="max-w-3xl space-y-6">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <a href={CHECKLIST_PDF} download>
              <Download className="h-4 w-4" />
              Download the checklist (PDF)
            </a>
          </Button>
          <p className="text-base text-mist sm:text-sm">
            No email needed. If you would like a note when the checklist is
            updated, leave an address below.
          </p>
          <EmailCapture
            label="Email me when this checklist is updated"
            buttonLabel="Keep me posted"
            subject="Checklist update requests"
            note="Prior-auth packet checklist: keep me posted on updates."
            workflow="Prior-auth packet prep"
            method="checklist_email"
          />
        </div>
      </section>

      <ContentSection
        eyebrow="Checklist"
        title="What goes into a prior authorization packet?"
      >
        <CheckList items={packetChecklistItems} />
      </ContentSection>

      <section className={sectionClass}>
        <SectionHeading
          eyebrow="Before you submit"
          title="How can a clinic catch gaps before submitting?"
        />
        <StepList steps={packetPreSubmitSteps} />
      </section>

      <CtaBlock />
    </PageShell>
  );
}
