import {
  CheckList,
  ContentSection,
  Prose,
  RelatedLinks,
} from "@/components/site/content-blocks";
import { CtaBlock } from "@/components/site/cta-block";
import { PageHero } from "@/components/site/page-hero";
import { PageShell, sectionClass } from "@/components/site/page-shell";
import { workflowSteps } from "@/lib/content";
import { staysTheSame } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "How Uniintel Works: Map, Design, Sprint, Measure",
  description:
    "Map the queue, wire AI into your existing EHR and portals, ship one fixed-scope sprint, then measure. Human sign-off before any clinical submission.",
  path: "/how-it-works",
});

export default function Page() {
  return (
    <PageShell>
      <PageHero
        trail={[{ name: "How it works", href: "/how-it-works" }]}
        eyebrow="How it works"
        title="From one painful queue to a dependable sprint outcome"
        summary="Uniintel maps the prior-auth, referral, or inbox queue that burns your capacity, wires AI into the EHR, portals, fax, and email you already run, ships one fixed-scope sprint, then measures the result. People sign off before any clinical submission or patient-facing message."
      />

      <section className={sectionClass}>
        <div className="grid gap-5 md:grid-cols-2">
          {workflowSteps.map((step) => (
            <div
              key={step.number}
              className="rounded-[1.75rem] border border-line bg-panel p-6"
            >
              <p className="text-sm font-semibold tracking-[0.28em] text-mist">
                {step.number}
              </p>
              <h2 className="mt-5 text-xl font-semibold text-foreground">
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
        eyebrow="Human checkpoints"
        title="People sign off where clinical or patient risk matters"
      >
        <CheckList
          items={[
            "AI assembles, drafts, and chases.",
            "A person signs off before clinical prior-auth submission.",
            "A person signs off before anything patient-facing goes out.",
            "Staff only touch the exceptions.",
          ]}
        />
      </ContentSection>

      <ContentSection
        eyebrow="Your stack"
        title="Works inside the tools you already run"
      >
        <Prose paragraphs={[staysTheSame]} />
        <RelatedLinks
          links={[
            { label: "Prior authorization", href: "/prior-authorization" },
            { label: "Referral management", href: "/referral-management" },
            { label: "Inbox triage", href: "/inbox-triage" },
            { label: "How a pilot works", href: "/pilot" },
          ]}
        />
      </ContentSection>

      <CtaBlock secondary={{ label: "See the pilot", href: "/pilot" }} />
    </PageShell>
  );
}
