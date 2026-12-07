import type { Faq } from "@/lib/services";

export const CHECKLIST_PDF = "/prior-auth-packet-checklist.pdf";

// TODO: verify. A prior-authorization coordinator should confirm this generic
// list before it is promoted. It is also the source for the PDF in /public.
export const packetChecklistItems = [
  "Patient demographics and insurance member ID",
  "Ordering and rendering provider details, including NPI",
  "Service or drug requested, with procedure or drug code",
  "Diagnosis codes",
  "Recent clinical notes that support medical necessity",
  "Documentation of prior treatments tried, where the payer asks for it",
  "Relevant imaging or lab results",
  "A letter of medical necessity or payer-specific form, if required",
] as const;

export const packetPreSubmitSteps = [
  "Match the packet to the payer's current policy for this service.",
  "Check that every required document is attached and current.",
  "Confirm codes and provider details are consistent across the packet.",
  "Have a person sign off before the clinical submission.",
] as const;

export type Tool = {
  slug: string;
  navLabel: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** 40-60 words; must read sensibly if quoted alone. */
  summary: string;
  methodTitle: string;
  method: string[];
  faqs: Faq[];
};

export const priorAuthCalculator: Tool = {
  slug: "prior-auth-cost-calculator",
  navLabel: "Prior authorization cost calculator",
  h1: "Prior authorization cost calculator for specialty clinics",
  metaTitle: "Prior Authorization Cost Calculator | Uniintel",
  metaDescription:
    "Estimate the staff hours and annual cost your clinic spends on prior authorization, and the hours a given reduction could free up.",
  summary:
    "This calculator estimates the staff hours and annual cost your clinic spends on prior authorization, using your own numbers. Enter authorizations per week, minutes per authorization, rework rate, hourly staff cost, and sites. It then shows hours you could recover at a reduction you choose. It runs in your browser.",
  methodTitle: "How the prior authorization cost calculator works",
  method: [
    "Total authorizations per week is the number you enter per site multiplied by the number of sites. Each authorization takes the minutes you enter. An authorization that needs rework is assumed to take one extra pass of the same length, so effective minutes per authorization equal your minutes multiplied by one plus the rework rate.",
    "Staff hours per month are weekly authorizations multiplied by 52, divided by 12, multiplied by effective minutes, divided by 60. Annual cost is those monthly hours multiplied by 12 and by your loaded hourly staff cost. Loaded means wages plus benefits and overhead, so use the figure your finance team uses.",
    "Hours recoverable are monthly hours multiplied by the reduction percentage. The default of 30% is an assumption we picked for illustration. It is not a benchmark and not a promised result, so change it to a figure you can defend. Nothing you type leaves your browser unless you choose to email yourself the breakdown.",
  ],
  faqs: [
    {
      question: "Where do the numbers come from?",
      answer:
        "Every number comes from you. The calculator has no built-in averages, benchmarks, or industry statistics. The only preset is the 30% reduction, which is labelled as an assumption you can change. For reliable inputs, time a sample of recent authorizations in your own queue.",
    },
    {
      question: "Why is rework counted as an extra pass?",
      answer:
        "Rework such as a pend, a missing document, or a resubmission usually means someone handles the same authorization again. Counting one extra pass of the same length is a simple, transparent assumption. If your reworked authorizations take longer or shorter, adjust the average minutes to match.",
    },
    {
      question: "Is the 30% reduction a promise?",
      answer:
        "No. It is an adjustable assumption for illustration. Uniintel baselines hours and failure points on one queue before any claim about improvement, and the first sprint plan is built from that baseline. Set the reduction to whatever you want to test, including zero.",
    },
    {
      question: "Is my data stored or sent anywhere?",
      answer:
        "The calculation runs in your browser and nothing is sent unless you press the email button or the book-a-call link. If you do, we receive only the email address and the summary of results. Please never enter patient information anywhere on this site.",
    },
  ],
};

export const referralLeakageCalculator: Tool = {
  slug: "referral-leakage-calculator",
  navLabel: "Referral leakage calculator",
  h1: "Referral leakage calculator for specialty clinics",
  metaTitle: "Referral Leakage Calculator | Uniintel",
  metaDescription:
    "Estimate how many inbound referrals never get scheduled each month and the revenue range at stake, using your own volume and revenue figures.",
  summary:
    "This calculator estimates how many inbound referrals never get scheduled each month and the revenue range that could be at stake, using your own figures. Enter monthly referrals, the percent you schedule, and average downstream revenue per scheduled patient. You choose how much of the gap you think is recoverable.",
  methodTitle: "How the referral leakage calculator works",
  method: [
    "Unscheduled referrals per month are inbound referrals multiplied by the share you do not schedule, which is one minus your scheduled percentage. Those are the referrals that arrived but never turned into an appointment, whatever the reason.",
    "Not every unscheduled referral can be recovered, because some patients choose another provider or no longer need care. You pick a low and a high share you consider recoverable. The revenue range is unscheduled referrals multiplied by each share and by your average downstream revenue per scheduled patient.",
    "The default shares of 10% and 30% are illustrative assumptions, not benchmarks, and the revenue figure is entirely yours. The result is a way to size the question, not a forecast. Nothing you type leaves your browser unless you choose to email yourself the breakdown.",
  ],
  faqs: [
    {
      question: "What counts as referral leakage here?",
      answer:
        "Here it means an inbound referral that never becomes a scheduled appointment with your clinic. That includes referrals that stall for missing information or unanswered calls, and patients who go elsewhere. The calculator does not try to separate the causes, which you can learn by reviewing a sample.",
    },
    {
      question: "Where do the percentages and revenue come from?",
      answer:
        "Your scheduled percentage, referral volume, and revenue per scheduled patient come from you. The two recoverable shares are adjustable illustrative assumptions, not industry benchmarks. We do not cite external leakage statistics here because we have not verified a primary source for one.",
    },
    {
      question: "What should I use for downstream revenue?",
      answer:
        "Use the average revenue your clinic collects from a newly referred patient over the period you care about, for example the first year. Use a figure your finance team trusts, and keep it consistent between runs so results are comparable.",
    },
    {
      question: "Is my data stored or sent anywhere?",
      answer:
        "The calculation runs in your browser and nothing is sent unless you press the email button or the book-a-call link. If you do, we receive only the email address and the summary of results. Please never enter patient information anywhere on this site.",
    },
  ],
};

export const tools: Tool[] = [priorAuthCalculator, referralLeakageCalculator];
