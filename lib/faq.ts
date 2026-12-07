// OWNER REVIEW: the HIPAA/PHI answer deliberately makes no compliance claim
// (no HIPAA, SOC 2 or BAA statements). The founder answer uses the draft bio.
export const faqs: readonly { question: string; answer: string }[] = [
  {
    question: "What prior-auth and referral busywork does Uniintel take on?",
    answer:
      "Uniintel takes on the repetitive chase work around prior-auth packets and inbound referrals. For prior auth that means pulling chart elements, assembling the packet against payer rules, staging it for portal or fax, and chasing status. For referrals it means flagging missing information, chasing the referring office and the patient, getting the patient scheduled, and closing the loop. Your staff only touch the exceptions.",
  },
  {
    question: "Who is Uniintel built for?",
    answer:
      "Uniintel is built for US specialty and multi-site ambulatory clinics, and for the practice admins, office managers, and RCM or ops leads who run their front office. It is not aimed at telehealth brands or hospital enterprise platforms, and it does not do credentialing or payer enrollment.",
  },
  {
    question: "What is the prior-auth & referral throughput audit?",
    answer:
      "It is a paid pilot engagement that baselines the hours and failure points in one prior-auth or referral queue and produces a first sprint plan. It follows a free 45-minute workflow discovery call, and only makes sense if that call shows the queue is real.",
  },
  {
    question: "How does the audit work?",
    answer:
      "We sit with your practice admins, office managers, and RCM or ops leads and map the queue that burns the most capacity: the hours it takes, where it fails, and the handoffs across your EHR, payer portals, fax, and email. From that map we baseline the metrics and plan the first sprint.",
  },
  {
    question: "What do I get at the end of the audit?",
    answer:
      "You get a clear picture of where capacity is leaking in one queue, a baseline for the metrics we track, and a plan for a first fixed-scope sprint. The metrics are hours per auth, days-to-decision, staff touches per auth, percent of referrals scheduled, time-to-schedule, and referral leakage.",
  },
  {
    question: "How long does it take?",
    answer:
      "Discovery is a 45-minute call. A delivery sprint is fixed-scope and runs 4 to 6 weeks on one queue, either prior-auth packet prep or referral chase. We confirm the timing of the audit itself on the discovery call, once we know which queue we are looking at.",
  },
  {
    question: "Do we need to switch EHRs or buy another platform?",
    answer:
      "No. Uniintel works inside the EHR, payer portals, fax, and email you already run. We add drafting, assembly, chase, and triage on top of them. It is not a rip-and-replace.",
  },
  {
    question: "Do people stay in the loop, or does AI submit on its own?",
    answer:
      "People stay in the loop. AI assembles, drafts, and chases, but a person signs off before clinical prior-auth submission and before anything patient-facing goes out.",
  },
  {
    question: "How is HIPAA and patient information handled?",
    answer:
      "Please don't send patient information through this website or on the discovery call, because neither needs it. If you want to understand how PHI would be handled in a pilot, ask Tushar directly on the discovery call, before any work starts.",
  },

  {
    question: "Who is Tushar Khandelwal?",
    answer:
      "Tushar Khandelwal is the founder of Uniintel and a product manager. He built AI agents for the healthcare back office at Assured, worked on Innovaccer's data platform, and built care products at Thirty Madison in New York, after earlier work at MathWorks in Boston. He has helped scale products from 0 to 1 and from 1 to 10.",
  },
];

const pilotQuestions = new Set([
  "What is the prior-auth & referral throughput audit?",
  "How does the audit work?",
  "What do I get at the end of the audit?",
  "How long does it take?",
  "How is HIPAA and patient information handled?",
]);

export const pilotFaqs = faqs.filter((f) => pilotQuestions.has(f.question));
