export type Block =
  | { type: "p"; text: string; verify?: string }
  | { type: "ul"; items: string[]; verify?: string }
  | { type: "ol"; items: string[]; verify?: string }
  | {
      type: "table";
      head: string[];
      rows: string[][];
      caption?: string;
      verify?: string;
    };

export type Section = {
  /** Phrased as the question people actually ask. */
  h2: string;
  /** Direct 40-60 word answer shown first, then the detail in `blocks`. */
  answer: string;
  blocks: Block[];
};

export type Source = { label: string; href: string };

export type Article = {
  slug: string;
  title: string;
  /** <= 60 characters, includes the brand. */
  metaTitle: string;
  /** <= 155 characters. */
  description: string;
  datePublished: string;
  dateModified: string;
  /** Draft articles are only built when SHOW_DRAFTS=1 and are never listed or in the sitemap. */
  draft: boolean;
  intro: string;
  sections: Section[];
  sources: Source[];
  /** Links to one service page and one specialty page. */
  service: { label: string; href: string };
  specialty: { label: string; href: string };
  cta: { label: string; href: string; text: string };
  /** Open items for the owner; shown on the draft build only. */
  todos: string[];
};

const CMS_FACT_SHEET = {
  label:
    "CMS: Interoperability and Prior Authorization Final Rule (CMS-0057-F) fact sheet",
  href: "https://www.cms.gov/newsroom/fact-sheets/cms-interoperability-and-prior-authorization-final-rule-cms-0057-f",
};

const AMA_PA = {
  label: "American Medical Association: prior authorization",
  href: "https://www.ama-assn.org/practice-management/prior-authorization",
};

const PAYER_POLICY_SOURCES: Source[] = [
  {
    label: "UnitedHealthcare provider prior authorization",
    href: "https://www.uhcprovider.com/en/prior-auth-advance-notification.html",
  },
  {
    label: "Aetna precertification for health care professionals",
    href: "https://www.aetna.com/health-care-professionals/precertification.html",
  },
  {
    label: "Cigna prior authorization for providers",
    href: "https://www.cigna.com/health-care-providers/coverage-and-claims/prior-authorization",
  },
];

const DRAFT_DATE = "2026-12-07";

export const articles: Article[] = [
  {
    slug: "cms-0057-f-specialty-clinics",
    title: "What does CMS-0057-F mean for specialty clinics?",
    metaTitle: "What CMS-0057-F Means for Specialty Clinics | Uniintel",
    description:
      "A plain-language look at the CMS prior authorization rule (CMS-0057-F), the payers it covers, key dates, and what specialty clinics should check.",
    datePublished: DRAFT_DATE,
    dateModified: DRAFT_DATE,
    draft: true,
    intro:
      "CMS-0057-F is a federal rule aimed at payers, not clinics, but it changes the prior-authorization experience clinics will see. This guide explains it in plain language and links to CMS for every date and requirement.",
    sections: [
      {
        h2: "What is CMS-0057-F?",
        answer:
          "CMS-0057-F is the Centers for Medicare & Medicaid Services Interoperability and Prior Authorization Final Rule. It requires certain payers to make prior authorization faster and more transparent, including shorter decision timeframes, specific denial reasons, public reporting of prior-authorization metrics, and electronic data exchange through standardized APIs.",
        blocks: [
          {
            type: "p",
            text: "The rule is written for impacted payers rather than for providers. Which payers are covered, and which of their products, is defined by CMS, so confirm the scope against the CMS fact sheet before assuming it applies to a given plan.",
            verify:
              "Confirm the list of impacted payers and any exclusions (for example, employer-sponsored commercial plans and drugs) on cms.gov.",
          },
        ],
      },
      {
        h2: "What are the key dates specialty clinics should know?",
        answer:
          "CMS phases the requirements in over several years. Decision timeframes and denial-reason requirements start first, public reporting of prior-authorization metrics follows, and the standardized APIs come later. Treat the dates below as a starting point and confirm each one on the CMS site.",
        blocks: [
          {
            type: "table",
            caption:
              "Key dates (draft, verify each against CMS before publishing)",
            head: ["Date", "What starts", "Source"],
            rows: [
              [
                "2026-01-01",
                "Decision timeframes (72 hours for expedited, 7 calendar days for standard requests) and specific denial reasons for impacted payers",
                "CMS fact sheet",
              ],
              [
                "2026-03-31",
                "First public reporting of prior-authorization metrics by impacted payers",
                "CMS fact sheet",
              ],
              [
                "2027-01-01",
                "Payer APIs, including the Prior Authorization API",
                "CMS fact sheet",
              ],
            ],
            verify:
              "All dates and timeframes in this table are from memory of the final rule. Verify every row on cms.gov before publishing.",
          },
        ],
      },
      {
        h2: "What does it change for a specialty clinic's front office?",
        answer:
          "In the near term, a clinic may see faster payer decisions and clearer denial reasons from covered payers, and better visibility once payers publish metrics. The rule does not remove prior authorization, and clinics still need to assemble complete packets and chase status. The practical work is measuring your own baseline.",
        blocks: [
          {
            type: "ol",
            items: [
              "List the payers you bill most and check, on each payer's own site, whether CMS-0057-F applies to the product.",
              "Baseline your own numbers now: hours per auth, days-to-decision, and staff touches per auth.",
              "Ask each payer when its Prior Authorization API and portal changes will be available to your EHR vendor.",
              "Keep a person in the loop for clinical submissions, whatever the payer's channel.",
            ],
            verify:
              "Confirm that the rule does not eliminate prior authorization and that the guidance above reflects CMS's current FAQs.",
          },
          {
            type: "p",
            text: "This article is general information, not legal or compliance advice.",
          },
        ],
      },
    ],
    sources: [CMS_FACT_SHEET],
    service: { label: "Prior authorization", href: "/prior-authorization" },
    specialty: { label: "Orthopedics", href: "/specialties/orthopedics" },
    cta: {
      label: "Book a discovery call",
      href: "/contact",
      text: "Want a baseline of hours per auth and days-to-decision on one queue? Start with a free 45-minute discovery.",
    },
    todos: [
      "Verify every date, timeframe and payer-scope statement on cms.gov (the date table is from memory).",
      "Decide the real publish date and set datePublished/dateModified.",
    ],
  },
  {
    slug: "prior-authorization-rule-change-tracker",
    title: "Prior authorization rule-change tracker for specialty clinics",
    metaTitle: "Prior Authorization Rule-Change Tracker | Uniintel",
    description:
      "A running log of payer prior-authorization changes: date, payer, what changed, affected specialties and the source link. Updated as changes are verified.",
    datePublished: DRAFT_DATE,
    dateModified: DRAFT_DATE,
    draft: true,
    intro:
      "Payers change prior-authorization requirements often, and the changes are announced on the payer's own site. This page logs verified changes with a source link, so a clinic can check each one against the original.",
    sections: [
      {
        h2: "What prior authorization changes have been announced recently?",
        answer:
          "This tracker lists each verified change with its date, payer, what changed, the specialties affected, and a link to the payer's own announcement. Only entries with a primary source link are added, and you should always check each row against that source before your clinic acts on it.",
        blocks: [
          {
            type: "table",
            caption: "Verified changes (newest first)",
            head: [
              "Date",
              "Payer",
              "What changed",
              "Affected specialties",
              "Source",
            ],
            rows: [
              [
                "2026-01-01",
                "CMS-regulated payers (see rule scope)",
                "Federal decision-timeframe and denial-reason requirements start (see our CMS-0057-F guide)",
                "All",
                "CMS fact sheet",
              ],
            ],
            verify:
              "Add rows only from payer bulletins or CMS pages with a source link. The single row above must be verified against cms.gov. No other entries have been verified yet.",
          },
        ],
      },
      {
        h2: "How do I find a payer's own prior authorization requirements?",
        answer:
          "Use the payer's provider site, not a third-party summary. Each major payer publishes its prior-authorization lists and policy updates for providers, usually with an advance-notice section. Bookmark the pages below and check them before submitting packets for any high-volume services.",
        blocks: [
          {
            type: "ul",
            items: PAYER_POLICY_SOURCES.map((s) => s.label),
            verify:
              "Links returned HTTP 200 on 2026-12-07 but were not read. Confirm each is the right provider-facing page.",
          },
        ],
      },
      {
        h2: "How should a clinic keep track of these changes?",
        answer:
          "Assign one owner, review the payer provider pages on a fixed schedule, and log each change with its effective date and source. Then update the clinic's packet checklist and tell the staff who submit authorizations. A shared log beats relying on individual memory.",
        blocks: [
          {
            type: "ol",
            items: [
              "Name one person responsible for monitoring payer updates.",
              "Review each payer's provider pages on a set schedule.",
              "Record the effective date, the change, and the source link.",
              "Update your prior-auth packet checklist and brief the team.",
            ],
          },
        ],
      },
    ],
    sources: [CMS_FACT_SHEET, ...PAYER_POLICY_SOURCES],
    service: { label: "Prior authorization", href: "/prior-authorization" },
    specialty: { label: "Cardiology", href: "/specialties/cardiology" },
    cta: {
      label: "See how a pilot works",
      href: "/pilot",
      text: "Tracking changes is the easy part. A pilot baselines how long your own authorizations take.",
    },
    todos: [
      "Add verified entries with primary source links; only one CMS row exists and it needs verification.",
      "Set a review cadence and an owner for keeping this page current.",
    ],
  },
  {
    slug: "measure-referral-leakage-specialty-practice",
    title: "How do you measure referral leakage in a specialty practice?",
    metaTitle: "How to Measure Referral Leakage in a Specialty Practice",
    description:
      "A simple formula, the data sources to pull, and a clearly labelled illustrative example for measuring referral leakage in a specialty clinic.",
    datePublished: DRAFT_DATE,
    dateModified: DRAFT_DATE,
    draft: true,
    intro:
      "Referral leakage is easier to fix once it has a number. This guide gives a simple definition, the data you need, and an example that uses made-up figures so you can see the arithmetic.",
    sections: [
      {
        h2: "What is referral leakage?",
        answer:
          "Referral leakage is the share of referrals your clinic receives that never turn into a scheduled visit with you. The patient may go elsewhere, never respond, or the referral may stall on missing information. Counting it requires a consistent definition of received, scheduled, and closed.",
        blocks: [
          {
            type: "p",
            text: "Pick one definition and keep it fixed so the trend means something. A common starting point is: referrals received in a period, minus referrals that were scheduled, as a share of referrals received.",
          },
        ],
      },
      {
        h2: "What is the formula, and what data do I need?",
        answer:
          "Divide unscheduled referrals by referrals received for the same period. You need three counts: referrals received, referrals scheduled, and referrals closed with a reason. Pull them from the EHR referral worklist, the fax and email intake log, and the schedule, and reconcile any referrals that live outside the EHR.",
        blocks: [
          {
            type: "table",
            caption: "Data sources",
            head: ["Count", "Where to find it"],
            rows: [
              [
                "Referrals received",
                "EHR referral worklist plus fax, PDF and email intake logs",
              ],
              [
                "Referrals scheduled",
                "Appointment schedule linked to the referral",
              ],
              [
                "Referrals closed with a reason",
                "Referral notes: declined, duplicate, wrong specialty, patient unreachable",
              ],
            ],
          },
          {
            type: "p",
            text: "Leakage rate = (referrals received - referrals scheduled) / referrals received.",
          },
        ],
      },
      {
        h2: "What does a worked example look like?",
        answer:
          "Here is an illustrative example with made-up numbers. If a clinic received 200 referrals in a month and scheduled 140, then 60 were unscheduled, which is a leakage rate of 30 percent. Then split the 60 by reason to see which causes you can actually fix.",
        blocks: [
          {
            type: "table",
            caption:
              "Illustrative example only. These numbers are made up and are not Uniintel results.",
            head: ["Item", "Illustrative value"],
            rows: [
              ["Referrals received", "200"],
              ["Referrals scheduled", "140"],
              ["Unscheduled referrals", "60"],
              ["Leakage rate", "60 / 200 = 30%"],
            ],
          },
          {
            type: "ol",
            items: [
              "Count referrals received and scheduled for the month.",
              "Compute the leakage rate.",
              "Tag each unscheduled referral with a reason: missing info, patient unreachable, authorization pending, other.",
              "Fix the biggest fixable reason first, then re-measure.",
            ],
          },
        ],
      },
    ],
    sources: [],
    service: { label: "Referral management", href: "/referral-management" },
    specialty: {
      label: "Gastroenterology",
      href: "/specialties/gastroenterology",
    },
    cta: {
      label: "Book a discovery call",
      href: "/contact",
      text: "Bring one referral queue to a free 45-minute discovery and we will map where it leaks.",
    },
    todos: [
      "Decide whether to cite an external definition of referral leakage; none is cited yet and no external numbers are used.",
      "Phase 4 adds the referral-leakage calculator; link it here.",
    ],
  },
  {
    slug: "prior-auth-packet-checklist",
    title: "What do payers ask for in a prior authorization packet?",
    metaTitle: "Prior Authorization Packet Checklist: What Payers Ask For",
    description:
      "A generic prior-authorization packet checklist for specialty clinics, with a reminder to confirm each item against the payer's own policy.",
    datePublished: DRAFT_DATE,
    dateModified: DRAFT_DATE,
    draft: true,
    intro:
      "Every payer has its own requirements, but most packets draw on the same building blocks. Use this as a starting checklist and confirm it against the payer's own policy for the service.",
    sections: [
      {
        h2: "What goes into a prior authorization packet?",
        answer:
          "Most packets combine patient and insurance details, the ordering provider, the service or drug requested with its codes, the diagnosis, and clinical documentation that supports medical necessity. The exact documents differ by payer and service, so treat this list as a starting point and check the payer's policy.",
        blocks: [
          {
            type: "ul",
            items: [
              "Patient demographics and insurance member ID",
              "Ordering and rendering provider details, including NPI",
              "Service or drug requested, with procedure or drug code",
              "Diagnosis codes",
              "Recent clinical notes that support medical necessity",
              "Documentation of prior treatments tried, where the payer asks for it",
              "Relevant imaging or lab results",
              "A letter of medical necessity or payer-specific form, if required",
            ],
            verify:
              "Generic list. Have a prior-authorization coordinator confirm it matches common practice for specialty clinics.",
          },
        ],
      },
      {
        h2: "How do I confirm what a specific payer requires?",
        answer:
          "Open the payer's own provider policy for the exact service and plan, because requirements vary by payer, plan, and service. Note the required documents and the submission channel, then add them to your checklist. Do not rely on a generic list or on another clinic's packet.",
        blocks: [
          {
            type: "ul",
            items: PAYER_POLICY_SOURCES.map((s) => s.label),
            verify:
              "Links returned HTTP 200 on 2026-12-07 but were not read. Confirm each is the right provider-facing page.",
          },
        ],
      },
      {
        h2: "How can a clinic catch gaps before submitting?",
        answer:
          "Check completeness before submission rather than after a pend or denial. A short pre-submit review against the payer's list catches missing notes, codes, and attachments. Where packet assembly is repetitive, that completeness check is a good candidate for AI-assisted preparation with a person signing off.",
        blocks: [
          {
            type: "ol",
            items: [
              "Match the packet to the payer's current policy for this service.",
              "Check that every required document is attached and current.",
              "Confirm codes and provider details are consistent across the packet.",
              "Have a person sign off before the clinical submission.",
            ],
          },
          {
            type: "p",
            text: "A downloadable PDF version of this checklist is planned.",
            verify:
              "Phase 4 adds the PDF download and the checklist_download analytics event; link it here when it exists.",
          },
        ],
      },
    ],
    sources: [AMA_PA, ...PAYER_POLICY_SOURCES],
    service: { label: "Prior authorization", href: "/prior-authorization" },
    specialty: {
      label: "Imaging and radiology",
      href: "/specialties/imaging-radiology",
    },
    cta: {
      label: "Book a discovery call",
      href: "/contact",
      text: "Packet assembly is the repetitive part. Walk one queue end-to-end in a free 45-minute discovery.",
    },
    todos: [
      "Have a PA coordinator confirm the checklist items.",
      "Decide gated vs ungated PDF (default: ungated plus optional email) and link it.",
    ],
  },
  {
    slug: "in-house-vs-outsourced-vs-ai-assisted-prior-auth",
    title:
      "In-house coordinator, outsourced service, or AI-assisted workflow for prior auth?",
    metaTitle: "In-House vs Outsourced vs AI-Assisted Prior Auth",
    description:
      "An honest comparison of in-house, outsourced and AI-assisted prior authorization, including when Uniintel is not the right fit.",
    datePublished: DRAFT_DATE,
    dateModified: DRAFT_DATE,
    draft: true,
    intro:
      "There is no single right answer, and the best choice depends on your volume, your systems, and how much control you want. This comparison is qualitative on purpose, with no cost figures.",
    sections: [
      {
        h2: "How do the three options compare?",
        answer:
          "An in-house coordinator gives you control and context but is limited by one person's capacity. An outsourced service adds capacity but moves work outside your systems. An AI-assisted workflow keeps work in your tools and people on exceptions, but needs setup and a human sign-off step.",
        blocks: [
          {
            type: "table",
            caption: "Qualitative comparison",
            head: [
              "",
              "In-house coordinator",
              "Outsourced PA service",
              "AI-assisted workflow",
            ],
            rows: [
              [
                "Control",
                "High",
                "Lower, depends on the vendor",
                "High, people sign off",
              ],
              [
                "Capacity",
                "Limited by headcount",
                "Scales with the vendor",
                "Scales with the setup",
              ],
              [
                "Where work happens",
                "Your systems",
                "Often the vendor's systems",
                "Your existing systems",
              ],
              [
                "Main risk",
                "Single point of failure",
                "Visibility and handoffs",
                "Setup effort and exceptions",
              ],
            ],
            verify:
              "Qualitative judgments written without sources. Have a clinic operator sanity-check each cell.",
          },
        ],
      },
      {
        h2: "When is an AI-assisted workflow the right fit?",
        answer:
          "It fits specialty clinics with a steady volume of repetitive prior-auth or referral work, an existing EHR and portals they want to keep, and a willingness to keep a person signing off. It works best when one queue can be baselined and improved before expanding to the next.",
        blocks: [
          {
            type: "ul",
            items: [
              "A repeatable queue with measurable hours per auth or days-to-decision",
              "An EHR, portals, fax, and email you intend to keep",
              "A named owner who can sign off on exceptions",
            ],
          },
        ],
      },
      {
        h2: "When is Uniintel not the right fit?",
        answer:
          "Uniintel is not the right fit for telehealth brands, hospital enterprise platforms, or clinics wanting autonomous submission with no human sign-off. It also does not do credentialing or payer enrollment. Very low prior-auth volume may not justify a project, and an in-house coordinator may serve you better.",
        blocks: [
          {
            type: "ul",
            items: [
              "Telehealth brands and hospital enterprise platforms",
              "Credentialing or payer enrollment",
              "Autonomous submission without human sign-off",
              "Very low prior-auth or referral volume",
            ],
          },
        ],
      },
    ],
    sources: [],
    service: { label: "Prior authorization", href: "/prior-authorization" },
    specialty: { label: "Orthopedics", href: "/specialties/orthopedics" },
    cta: {
      label: "See how a pilot works",
      href: "/pilot",
      text: "Not sure which option fits? A pilot baselines your queue so the decision rests on your own numbers.",
    },
    todos: [
      "Operator review of the comparison table; no external sources are cited.",
    ],
  },
  {
    slug: "electronic-vs-portal-vs-fax-prior-auth",
    title:
      "Electronic vs portal vs fax prior auth: what actually happens in a clinic?",
    metaTitle: "Electronic vs Portal vs Fax Prior Authorization",
    description:
      "How electronic, portal and fax prior authorization differ day to day in a specialty clinic, and where each tends to break down.",
    datePublished: DRAFT_DATE,
    dateModified: DRAFT_DATE,
    draft: true,
    intro:
      "Most clinics use more than one channel for prior authorization, depending on the payer and the service. Here is how the three channels differ in practice and where work tends to get stuck.",
    sections: [
      {
        h2: "What are the three ways to submit a prior authorization?",
        answer:
          "Clinics submit prior authorizations electronically from the EHR, through a payer's web portal, or by fax and phone. Which channels are available depends on the payer and the service. Many clinics use all three in the same week, which is why status tracking and packet assembly get repetitive.",
        blocks: [
          {
            type: "table",
            caption: "Channels at a glance",
            head: [
              "Channel",
              "How the request goes out",
              "Where it commonly breaks down",
            ],
            rows: [
              [
                "Electronic (from the EHR)",
                "Request is started and sent inside the EHR",
                "Not every payer or service supports it",
              ],
              [
                "Payer portal",
                "Staff log in and enter or upload the packet",
                "Re-keying and uploads, and checking status payer by payer",
              ],
              [
                "Fax or phone",
                "Packet is faxed or called in",
                "Lost pages, missing confirmations, and manual follow-up",
              ],
            ],
            verify:
              "Qualitative descriptions written without sources; confirm with a prior-auth coordinator. Channel availability varies by payer.",
          },
        ],
      },
      {
        h2: "Where does the time actually go?",
        answer:
          "Most of the time goes to assembling the packet, re-keying it into the channel, and chasing status, not to the clinical decision. Missing information adds rework. Measuring staff touches per auth and days-to-decision shows which channel or payer is costing the most capacity.",
        blocks: [
          {
            type: "ol",
            items: [
              "Pull chart elements for the auth type.",
              "Assemble the packet against the payer's rules.",
              "Send it through the payer's channel.",
              "Chase status until a decision.",
              "Handle exceptions, resubmissions, and appeals.",
            ],
          },
        ],
      },
      {
        h2: "Is this changing?",
        answer:
          "Federal rules are pushing payers toward standardized electronic prior-authorization APIs on a phased timeline. Until those are live for your payers and your EHR vendor, most clinics will keep working across portals and fax. Check the CMS fact sheet for current dates.",
        blocks: [
          {
            type: "p",
            text: "See our guide to CMS-0057-F for the rule's scope and the dates to confirm with CMS.",
            verify:
              "Confirm the API timeline on cms.gov and whether it applies to the payers a specific clinic bills.",
          },
        ],
      },
    ],
    sources: [CMS_FACT_SHEET, AMA_PA],
    service: { label: "Prior authorization", href: "/prior-authorization" },
    specialty: { label: "Cardiology", href: "/specialties/cardiology" },
    cta: {
      label: "Book a discovery call",
      href: "/contact",
      text: "Using all three channels? Bring one queue to a free 45-minute discovery and we will map the handoffs.",
    },
    todos: [
      "Coordinator review of the channel table; verify the API timeline on cms.gov.",
    ],
  },
  {
    slug: "cut-days-to-decision-without-adding-staff",
    title:
      "How can you cut days-to-decision on prior auths without adding staff?",
    metaTitle: "Cut Days-to-Decision on Prior Auths Without More Staff",
    description:
      "A practical sequence for cutting days-to-decision on prior authorizations in a specialty clinic: baseline, find delays, fix completeness.",
    datePublished: DRAFT_DATE,
    dateModified: DRAFT_DATE,
    draft: true,
    intro:
      "Faster decisions usually come from fewer delays inside the clinic, not from working faster. This sequence is general guidance and makes no promise about the size of the improvement.",
    sections: [
      {
        h2: "How do I measure days-to-decision?",
        answer:
          "Days-to-decision is the time from the clinic submitting a prior authorization to receiving the payer's decision. Record the submit date and decision date for every authorization over a few weeks, split by payer and service, and you have a baseline you can improve against.",
        blocks: [
          {
            type: "ul",
            items: [
              "Submit date and decision date for each authorization",
              "Payer, service, and channel used",
              "Whether the request was pended for missing information",
              "Staff touches per authorization",
            ],
          },
        ],
      },
      {
        h2: "Where do the delays hide?",
        answer:
          "Delays tend to sit in four places: time before the packet is submitted, pends caused by missing information, gaps between status checks, and resubmissions after denials. Splitting days-to-decision into these stages shows which one to fix first, usually without changing headcount.",
        blocks: [
          {
            type: "table",
            caption: "Where to look",
            head: ["Stage", "What to check"],
            rows: [
              [
                "Before submission",
                "How long a request waits for chart pulls and packet assembly",
              ],
              [
                "Pends",
                "How often a request is returned for missing information",
              ],
              [
                "Status chase",
                "How long between status checks on open requests",
              ],
              [
                "Denials and resubmissions",
                "How many requests are resubmitted and why",
              ],
            ],
          },
        ],
      },
      {
        h2: "What can a clinic change first?",
        answer:
          "Start with completeness before submission, then make status chase systematic, then route exceptions to the right person. Each step removes rework and waiting without adding staff. Keep a person signing off on clinical submissions, and re-measure days-to-decision after each change.",
        blocks: [
          {
            type: "ol",
            items: [
              "Check packet completeness against the payer's list before submitting.",
              "Check status of open requests on a fixed schedule.",
              "Route exceptions and pends to a named person.",
              "Re-measure days-to-decision and staff touches.",
            ],
          },
        ],
      },
    ],
    sources: [],
    service: { label: "Prior authorization", href: "/prior-authorization" },
    specialty: {
      label: "Gastroenterology",
      href: "/specialties/gastroenterology",
    },
    cta: {
      label: "See how a pilot works",
      href: "/pilot",
      text: "A pilot baselines days-to-decision on one queue and plans the first sprint.",
    },
    todos: [
      "No external sources or numbers are used. Consider linking a primary source on payer turnaround times if one is found.",
      "Phase 4 adds the prior-auth cost calculator; link it here.",
    ],
  },
  {
    slug: "why-specialty-referrals-stall",
    title: "Why do specialty referrals stall, and how do you close the loop?",
    metaTitle: "Why Specialty Referrals Stall and How to Close the Loop",
    description:
      "The common reasons specialty referrals stall and a practical way to close the loop with the referring office and the patient.",
    datePublished: DRAFT_DATE,
    dateModified: DRAFT_DATE,
    draft: true,
    intro:
      "A referral that never reaches the schedule is usually stuck on a handoff, not a decision. This guide lists the usual causes and a simple loop to close them.",
    sections: [
      {
        h2: "Why do specialty referrals stall?",
        answer:
          "Referrals most often stall on missing demographic or clinical information, on intake through fax, PDF, and email that no one owns end to end, on patients who are hard to reach, and on authorizations that must be sorted out before scheduling. Each one is a handoff problem.",
        blocks: [
          {
            type: "ul",
            items: [
              "Missing demographics or clinical information",
              "Referrals arriving by fax, PDF, or email with no single owner",
              "Patients who are hard to reach or do not respond",
              "Prior authorization pending before scheduling",
              "No confirmation back to the referring office",
            ],
          },
        ],
      },
      {
        h2: "How do you close the loop with the referring office?",
        answer:
          "Treat every referral as a case with a status until it ends: scheduled, declined with a reason, or unreachable. Flag missing information early, chase the referring office and the patient, and tell the referrer the outcome. A visible status for every referral is what prevents quiet leakage.",
        blocks: [
          {
            type: "ol",
            items: [
              "Ingest the referral and log it with a status.",
              "Flag missing demographics and clinical information.",
              "Chase the referring office and the patient.",
              "Get the patient on the schedule.",
              "Close the loop with the referrer, including declined or unreachable outcomes.",
            ],
          },
        ],
      },
      {
        h2: "How do you know whether it is working?",
        answer:
          "Track the percentage of referrals scheduled, time-to-schedule, and referral leakage on one queue, using the same definitions each month. Improvement shows up as a higher scheduled share and shorter time to the first appointment. Baseline first, because you cannot judge progress without a starting point.",
        blocks: [
          {
            type: "p",
            text: "See our guide to measuring referral leakage for a simple formula and an illustrative example.",
          },
        ],
      },
    ],
    sources: [],
    service: { label: "Referral management", href: "/referral-management" },
    specialty: { label: "Orthopedics", href: "/specialties/orthopedics" },
    cta: {
      label: "Book a discovery call",
      href: "/contact",
      text: "Bring one referral queue to a free 45-minute discovery and we will map where it stalls.",
    },
    todos: [
      "No external sources or numbers are used; consider linking a primary source on referral leakage once one is verified.",
    ],
  },
];

export const showDrafts = process.env.SHOW_DRAFTS === "1";

/** Articles that are built into the site: all of them in a SHOW_DRAFTS build, otherwise only published ones. */
export const builtArticles = articles.filter((a) => showDrafts || !a.draft);
export const publishedArticles = articles.filter((a) => !a.draft);

export function getArticle(slug: string): Article | undefined {
  return builtArticles.find((a) => a.slug === slug);
}
