import type { Faq } from "@/lib/services";

// OWNER / LEGAL REVIEW REQUIRED before this page is relied on. It describes
// working practice only. It deliberately makes no HIPAA, SOC 2, BAA or any
// other certification or compliance claim, and none should be added unless
// Tushar confirms it in writing.

export const dataHandlingSections: {
  h2: string;
  answer: string;
  points: string[];
}[] = [
  {
    h2: "Does a person review the work before it goes out?",
    answer:
      "Yes. A person signs off before any clinical submission or any patient-facing message goes out. Uniintel drafts, assembles, chases and triages, and your staff or a named reviewer approve the result. The design goal is that people only touch exceptions, not that the work runs unattended.",
    points: [
      "Prior-auth packets are prepared for review, then submitted after sign-off.",
      "Patient-facing messages are drafted for approval, not sent automatically.",
      "Exceptions and unclear cases are routed to a person.",
    ],
  },
  {
    h2: "Whose systems does the work happen in?",
    answer:
      "The work happens inside the tools your clinic already runs: your EHR, payer portals, fax, and email. Uniintel adds drafting, assembly, chase and triage on top of them. It is not a rip-and-replace, and it is not another platform your staff have to learn or log in to.",
    points: [
      "Access is scoped to the one queue being worked.",
      "Which systems and accounts are involved is agreed in writing before work starts.",
    ],
  },
  {
    h2: "What about patient information (PHI)?",
    answer:
      "Please do not send patient information anywhere on this website or by email. The discovery call does not need it. If a pilot would involve patient information, how it is handled is discussed and agreed in writing before any work begins, and not by default.",
    points: [
      "The contact form, calculators and checklist ask for no patient information.",
      "Describe stuck cases without names, dates of birth, member IDs or other identifiers.",
    ],
  },
  {
    h2: "Which certifications does Uniintel claim?",
    answer:
      "This page does not claim any certification, attestation or compliance status. If your organization requires a specific one, or a particular agreement, ask on the discovery call and Tushar will answer directly and put anything agreed in writing.",
    points: [],
  },
];

export const dataHandlingFaqs: Faq[] = dataHandlingSections.map((s) => ({
  question: s.h2,
  answer: s.answer,
}));
