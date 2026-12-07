import type { Faq } from "@/lib/services";

export type Specialty = {
  slug: string;
  name: string;
  /** Used in sentences: "prior authorization for ___ practices". */
  practiceLabel: string;
  metaTitle: string;
  metaDescription: string;
  /** 40-60 words; must read sensibly if quoted alone. */
  summary: string;
  /**
   * TODO: verify — general examples only. Whether an item needs prior
   * authorization depends on the payer and plan, so every list is hedged in the
   * copy and points to the payer's own policy pages. Have a specialty clinic
   * operator confirm these before launch.
   */
  procedures: string[];
  referralSources: string[];
  faqs: Faq[];
};

export const payerPolicyLinks = [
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
] as const;

function specialtyFaqs(name: string, label: string, extra: Faq[]): Faq[] {
  return [
    ...extra,
    {
      question: `How does Uniintel help ${label} practices with prior authorization?`,
      answer: `Uniintel pulls the chart elements for the auth type, assembles the packet against the payer's rules, stages it for portal or fax, and chases status. Your ${name.toLowerCase()} staff touch only the exceptions, and a person signs off before any clinical submission.`,
    },
    {
      question: "Do we need to change our EHR?",
      answer:
        "No. Uniintel works inside the EHR, payer portals, fax, and email you already run. It adds drafting, assembly, and chase on top of them rather than replacing anything.",
    },
    {
      question: "Where do we start?",
      answer:
        "With a free 45-minute workflow discovery on one prior-auth or referral queue. If the queue is real, a paid pilot or throughput audit baselines hours and failure points, then a fixed-scope 4 to 6 week sprint follows.",
    },
  ];
}

export const specialties: Specialty[] = [
  {
    slug: "orthopedics",
    name: "Orthopedics",
    practiceLabel: "orthopedic",
    metaTitle: "Prior Authorization for Orthopedic Practices | Uniintel",
    metaDescription:
      "How Uniintel preps prior-auth packets and chases referrals for orthopedic practices, inside your existing EHR, portals and fax, with human sign-off.",
    summary:
      "Uniintel helps orthopedic and multi-site musculoskeletal practices cut prior-auth packet prep and referral chase. It assembles packets against payer rules, stages them for portal or fax, and chases status and missing referral information inside your existing EHR. Staff handle exceptions, and a person signs off before any clinical submission.",
    procedures: [
      "Advanced imaging such as MRI",
      "Joint replacement and other surgical procedures",
      "Arthroscopy and spine procedures",
      "Injectable therapies",
      "Bracing and durable medical equipment",
      "Extended physical therapy",
    ],
    referralSources: [
      "Primary care offices",
      "Urgent care and emergency departments",
      "Physical therapists",
      "Other specialists",
    ],
    faqs: specialtyFaqs("Orthopedics", "orthopedic", [
      {
        question: "Which orthopedic services often need prior authorization?",
        answer:
          "Commonly cited examples include advanced imaging such as MRI, joint replacement and other surgery, spine procedures, injectables, bracing, and extended physical therapy. Requirements differ by payer and plan, so check each payer's own policy pages before relying on any list.",
      },
      {
        question: "Where do orthopedic referrals usually come from?",
        answer:
          "Typically primary care offices, urgent care and emergency departments, physical therapists, and other specialists, often by fax, PDF, or email. Incomplete referrals are where referral chase burns the most front-office time.",
      },
    ]),
  },
  {
    slug: "gastroenterology",
    name: "Gastroenterology",
    practiceLabel: "gastroenterology",
    metaTitle: "Prior Authorization for GI Practices | Uniintel",
    metaDescription:
      "How Uniintel preps prior-auth packets and chases referrals for gastroenterology practices, inside your existing EHR, portals and fax, with human sign-off.",
    summary:
      "Uniintel helps gastroenterology and multi-site GI practices cut prior-auth packet prep and referral chase. It assembles packets against payer rules, stages them for portal or fax, and chases status and missing referral information inside your existing EHR. Staff handle exceptions, and a person signs off before any clinical submission.",
    procedures: [
      "Endoscopy and colonoscopy in some situations",
      "Capsule endoscopy",
      "Advanced imaging",
      "Biologic and other specialty drug therapies",
      "Infusion visits",
    ],
    referralSources: [
      "Primary care offices",
      "Other specialists",
      "Hospitals and emergency departments",
    ],
    faqs: specialtyFaqs("Gastroenterology", "gastroenterology", [
      {
        question:
          "Which gastroenterology services often need prior authorization?",
        answer:
          "Commonly cited examples include some endoscopy and colonoscopy cases, capsule endoscopy, advanced imaging, and specialty drug therapies such as biologics. Requirements differ by payer and plan, so check each payer's own policy pages before relying on any list.",
      },
      {
        question: "Where do GI referrals usually come from?",
        answer:
          "Typically primary care offices, other specialists, and hospitals, often by fax, PDF, or email. When referrals arrive incomplete, chasing missing information is what slows scheduling.",
      },
    ]),
  },
  {
    slug: "cardiology",
    name: "Cardiology",
    practiceLabel: "cardiology",
    metaTitle: "Prior Authorization for Cardiology Practices | Uniintel",
    metaDescription:
      "How Uniintel preps prior-auth packets and chases referrals for cardiology practices, inside your existing EHR, portals and fax, with human sign-off.",
    summary:
      "Uniintel helps cardiology and multi-site cardiovascular practices cut prior-auth packet prep and referral chase. It assembles packets against payer rules, stages them for portal or fax, and chases status and missing referral information inside your existing EHR. Staff handle exceptions, and a person signs off before any clinical submission.",
    procedures: [
      "Advanced cardiac imaging such as nuclear stress tests, cardiac CT, and cardiac MRI",
      "Cardiac catheterization and other procedures",
      "Device implants",
      "Specialty drug therapies",
    ],
    referralSources: [
      "Primary care offices",
      "Emergency departments and hospitals",
      "Other specialists",
    ],
    faqs: specialtyFaqs("Cardiology", "cardiology", [
      {
        question: "Which cardiology services often need prior authorization?",
        answer:
          "Commonly cited examples include advanced cardiac imaging, catheterization and other procedures, device implants, and some specialty drugs. Requirements differ by payer and plan, so check each payer's own policy pages before relying on any list.",
      },
      {
        question: "Where do cardiology referrals usually come from?",
        answer:
          "Typically primary care offices, emergency departments and hospitals, and other specialists, often by fax, PDF, or email. Missing clinical information on the referral is a common reason scheduling stalls.",
      },
    ]),
  },
  {
    slug: "imaging-radiology",
    name: "Imaging and radiology",
    practiceLabel: "imaging and radiology",
    metaTitle: "Prior Authorization for Imaging Practices | Uniintel",
    metaDescription:
      "How Uniintel preps prior-auth packets and chases orders for imaging and radiology practices, inside your existing EHR, portals and fax, with sign-off.",
    summary:
      "Uniintel helps imaging and radiology practices cut prior-auth packet prep and referral chase. It assembles packets against payer rules, stages them for portal or fax, and chases status and missing order information inside your existing systems. Staff handle exceptions, and a person signs off before any clinical submission.",
    procedures: [
      "MRI",
      "CT",
      "PET and other advanced imaging",
      "Orders that need additional clinical documentation",
    ],
    referralSources: [
      "Primary care offices",
      "Specialist practices",
      "Hospitals and emergency departments",
    ],
    faqs: specialtyFaqs("Imaging and radiology", "imaging and radiology", [
      {
        question: "Which imaging services often need prior authorization?",
        answer:
          "Commonly cited examples include MRI, CT, and PET. Some payers route advanced imaging through separate review programs. Requirements differ by payer and plan, so check each payer's own policy pages before relying on any list.",
      },
      {
        question: "Where do imaging orders usually come from?",
        answer:
          "Typically primary care offices, specialist practices, and hospitals, often by fax, PDF, or email. Orders that arrive without the needed clinical information are a common source of scheduling delay.",
      },
    ]),
  },
];

export function getSpecialty(slug: string): Specialty | undefined {
  return specialties.find((s) => s.slug === slug);
}
