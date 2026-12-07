import { showDrafts } from "./articles";

// Case studies must be real and client-approved. Never invent clients, quotes,
// numbers or results. Every metric needs a baseline and a source the client has
// agreed to share, and `approvedInWriting` must be true before `draft` is
// flipped to false. The only entry below is a clearly marked template.

export type CaseStudyMetric = {
  label: string;
  baseline: string;
  after: string;
  /** How it was measured and over what period. */
  method: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  /** 40-60 words. */
  summary: string;
  clinicDescription: string;
  specialty: string;
  challenge: string[];
  whatWeDid: string[];
  metrics: CaseStudyMetric[];
  approvedInWriting: boolean;
  draft: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "template",
    title: "[TEMPLATE] How [a specialty clinic] cut [a measured outcome]",
    metaTitle: "[TEMPLATE] Case study title",
    description:
      "[TEMPLATE] One sentence on the clinic type, the queue, and the measured outcome.",
    summary:
      "[TEMPLATE] Forty to sixty words that can be quoted alone: the clinic type and size, the single queue worked, what changed, and the measured result with its baseline and period. Use only facts the client has approved in writing, and no numbers that were not measured.",
    clinicDescription:
      "[TEMPLATE] Anonymised unless the client approved naming: specialty, number of sites, EHR.",
    specialty: "[TEMPLATE] Specialty",
    challenge: [
      "[TEMPLATE] The queue, how it was run before, and what it cost in hours or days, with the baseline source.",
    ],
    whatWeDid: [
      "[TEMPLATE] The scope of the sprint, the systems it worked inside, and where people signed off.",
    ],
    metrics: [
      {
        label: "[TEMPLATE] Metric name",
        baseline: "[baseline]",
        after: "[result]",
        method: "[how it was measured, and over what period]",
      },
    ],
    approvedInWriting: false,
    draft: true,
  },
];

export const builtCaseStudies = caseStudies.filter(
  (c) => showDrafts || (!c.draft && c.approvedInWriting),
);
export const publishedCaseStudies = caseStudies.filter(
  (c) => !c.draft && c.approvedInWriting,
);

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return builtCaseStudies.find((c) => c.slug === slug);
}
