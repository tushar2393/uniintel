export type Faq = { question: string; answer: string };

export type Service = {
  slug: "prior-authorization" | "referral-management" | "inbox-triage";
  navLabel: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** 40-60 words; must read sensibly if quoted alone. */
  summary: string;
  serviceType: string;
  problemTitle: string;
  problem: string[];
  flowTitle: string;
  flow: string[];
  stays: string;
  metrics: string[];
  faqs: Faq[];
  secondaryCta: { label: string; href: string };
  related: { label: string; href: string }[];
};

export const staysTheSame =
  "Your EHR, payer portals, fax, and email stay exactly where they are. Uniintel adds drafting, assembly, chase, and triage on top of them. It is not a rip-and-replace, and it is not another platform for your staff to learn.";

export const services: Service[] = [
  {
    slug: "prior-authorization",
    navLabel: "Prior authorization",
    h1: "Prior-authorization packet prep and status chase for specialty clinics",
    metaTitle: "Prior Authorization Automation for Specialty Clinics",
    metaDescription:
      "Uniintel preps prior-auth packets and chases status inside your EHR, payer portals, fax and email. Staff touch only exceptions; a person signs off.",
    summary:
      "Uniintel prepares prior-authorization packets and chases payer status for specialty and multi-site ambulatory clinics. It pulls chart elements, assembles the packet against payer rules, and stages it for portal or fax, working inside the EHR you already run. Staff handle exceptions only, and a person signs off before any clinical submission.",
    serviceType: "Prior authorization workflow automation",
    problemTitle: "Prior-auth packets eat hours",
    problem: [
      "Chart pulls, packet assembly, portal uploads, and status chase land on the same few people. Hours per auth climb while days-to-decision stretch.",
      "Specialty clinics don't lose throughput because they lack skilled people. They lose it because repetitive chase work keeps staff off exceptions and patients.",
    ],
    flowTitle: "How prior-auth packet prep works",
    flow: [
      "Pull chart elements for the auth type",
      "Assemble the packet against payer rules",
      "Stage for portal or fax",
      "Chase status; escalate only exceptions",
      "Human sign-off before clinical submit",
    ],
    stays: staysTheSame,
    metrics: ["Hours per auth", "Days-to-decision", "Staff touches per auth"],
    faqs: [
      {
        question: "What does prior-auth packet prep involve?",
        answer:
          "It is the repetitive work around each authorization: pulling the right chart elements for the auth type, assembling the packet against the payer's rules, and staging it for the portal or fax. After submission it includes chasing status and escalating only the cases that need a person.",
      },
      {
        question: "Does Uniintel submit prior authorizations on its own?",
        answer:
          "No. AI assembles, drafts, and chases, but a person signs off before any clinical prior-auth submission. Staff only touch the exceptions, so review time goes to the cases that need judgment.",
      },
      {
        question: "Which systems does it work with?",
        answer:
          "It works inside the EHR, payer portals, fax, and email your clinic already runs. There is no new platform to adopt and no rip-and-replace. We map how work moves through those tools first, then add drafting, assembly, and chase on top.",
      },
      {
        question: "Which metrics do you track?",
        answer:
          "Hours per auth, days-to-decision, and staff touches per auth. These are goal metrics that we baseline with your team at the start of a sprint and track from there. They are not published results.",
      },
      {
        question: "How do we get started?",
        answer:
          "Start with a free 45-minute workflow discovery on one prior-auth queue. If the queue is real, a paid pilot or throughput audit baselines hours and failure points, then a fixed-scope 4 to 6 week sprint wires the first automation into your existing tools.",
      },
      {
        question: "Does Uniintel handle credentialing or payer enrollment?",
        answer:
          "No. Uniintel focuses on prior-auth packet prep and status chase, referral chase, and later inbox triage for specialty and multi-site ambulatory clinics. Credentialing and payer enrollment are out of scope.",
      },
    ],
    secondaryCta: {
      label: "See how a pilot works",
      href: "/pilot",
    },
    related: [
      { label: "Referral management", href: "/referral-management" },
      { label: "How it works", href: "/how-it-works" },
      { label: "Pilot and throughput audit", href: "/pilot" },
    ],
  },
  {
    slug: "referral-management",
    navLabel: "Referral management",
    h1: "Referral chase and closed-loop referrals for specialty clinics",
    metaTitle: "Referral Management for Specialty Clinics | Uniintel",
    metaDescription:
      "Uniintel chases missing referral info, reaches patients, gets them scheduled and closes the loop with the referring office, inside your existing tools.",
    summary:
      "Uniintel handles referral chase for specialty and multi-site ambulatory clinics. It takes inbound fax, PDF, and email referrals, flags missing information, chases the referring office and the patient, gets the patient on the schedule, and closes the loop with the referrer. It works inside your existing EHR and tools, with people on the exceptions.",
    serviceType: "Referral management",
    problemTitle: "Referrals stall and leak",
    problem: [
      "Inbound fax, PDF, and email referrals sit incomplete. Missing-info chase and patient outreach compete with the schedule, and leakage follows.",
      "When staff spend their day sorting and chasing, referrals that should become scheduled visits slip away before anyone notices.",
    ],
    flowTitle: "How referral chase works",
    flow: [
      "Ingest fax, PDF, and email referrals",
      "Flag missing demographics and clinical info",
      "Chase referring office and patient",
      "Get on the schedule",
      "Close the loop with the referrer",
    ],
    stays: staysTheSame,
    metrics: ["% referrals scheduled", "Time-to-schedule", "Referral leakage"],
    faqs: [
      {
        question: "What is referral chase?",
        answer:
          "It is the follow-up work that turns an inbound referral into a scheduled visit: spotting missing demographic or clinical information, chasing the referring office, reaching the patient, getting them on the schedule, and telling the referrer when the loop is closed.",
      },
      {
        question: "Which referral channels does it cover?",
        answer:
          "Inbound fax, PDF, and email referrals, which is where most incomplete referrals sit. Uniintel ingests them, flags what is missing, and works inside the EHR and tools your front office already uses.",
      },
      {
        question: "Do people stay involved?",
        answer:
          "Yes. AI drafts and chases, and a person signs off before anything patient-facing goes out. Your staff step in on the exceptions rather than sorting every referral by hand.",
      },
      {
        question: "Which metrics do you track?",
        answer:
          "Percent of referrals scheduled, time-to-schedule, and referral leakage. They are goals that we baseline with your team in a sprint, not published results.",
      },
      {
        question: "How do we get started?",
        answer:
          "Begin with a free 45-minute workflow discovery on one referral queue. If it is a fit, a paid pilot or throughput audit baselines hours and failure points, followed by a fixed-scope 4 to 6 week sprint on that queue.",
      },
    ],
    secondaryCta: { label: "See how a pilot works", href: "/pilot" },
    related: [
      { label: "Prior authorization", href: "/prior-authorization" },
      { label: "Inbox triage", href: "/inbox-triage" },
      { label: "How it works", href: "/how-it-works" },
    ],
  },
  {
    slug: "inbox-triage",
    navLabel: "Inbox triage",
    h1: "Portal, email, and In Basket triage for specialty clinics",
    metaTitle: "Clinic Inbox and Fax Triage Automation | Uniintel",
    metaDescription:
      "Uniintel routes, drafts and prioritizes portal, email and In Basket messages so staff see what needs a human first. Expands after a prior-auth win.",
    summary:
      "Uniintel triages portal messages, email, and In Basket items for specialty and multi-site ambulatory clinics. It classifies what comes in, prioritizes what needs a person today, drafts routine replies for review, and routes the rest to the right queue. It is an expansion after a prior-auth or referral win, not where we start.",
    serviceType: "Clinic inbox triage",
    problemTitle: "Inbox noise crowds the day",
    problem: [
      "Portal messages, In Basket, and email mix routine noise with real work. Front office and RCM spend staff touches sorting instead of closing queues.",
      "Triage is a good second step once a prior-auth or referral queue is running, because the same people and tools are involved.",
    ],
    flowTitle: "How inbox triage works",
    flow: [
      "Classify inbound portal / email / In Basket",
      "Prioritize what needs a person today",
      "Draft routine replies for review",
      "Route the rest to the right queue",
    ],
    stays: staysTheSame,
    metrics: [
      "Messages triaged / day",
      "Time-to-first-response",
      "Exception rate",
    ],
    faqs: [
      {
        question: "What does inbox triage cover?",
        answer:
          "Portal messages, email, and In Basket items. Uniintel classifies each one, prioritizes what needs a person today, drafts routine replies for review, and routes everything else to the right queue so staff see the important work first.",
      },
      {
        question: "Why is inbox triage not where Uniintel starts?",
        answer:
          "We lead with prior-auth packet prep and referral chase because they burn the most capacity and have clear metrics. Inbox triage expands from there, once a first queue has shown a win and the team trusts the workflow.",
      },
      {
        question: "Are replies sent automatically?",
        answer:
          "No. Routine replies are drafted for review, and a person signs off before anything patient-facing goes out.",
      },
      {
        question: "Which metrics do you track?",
        answer:
          "Messages triaged per day, time-to-first-response, and exception rate. These are goals we baseline with your team, not published results.",
      },
      {
        question: "How do we get started?",
        answer:
          "Start with a free 45-minute workflow discovery. Most clinics begin with one prior-auth or referral queue, and inbox triage follows after the first win.",
      },
    ],
    secondaryCta: { label: "See how a pilot works", href: "/pilot" },
    related: [
      { label: "Prior authorization", href: "/prior-authorization" },
      { label: "Referral management", href: "/referral-management" },
      { label: "How it works", href: "/how-it-works" },
    ],
  },
];

export function getService(slug: string): Service {
  const service = services.find((s) => s.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
}
