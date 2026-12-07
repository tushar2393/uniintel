export const workflowSteps = [
  {
    number: "01",
    title: "Map the queue that burns capacity",
    description:
      "We sit with practice admins, office managers, and RCM/ops leads to map prior-auth, referral, or inbox work — hours, failure points, and handoffs across EHR, portals, fax, and email.",
  },
  {
    number: "02",
    title: "Design AI inside the stack you already run",
    description:
      "No new platform. We wire drafting, assembly, chase, and triage into existing EHR, payer portals, fax, and email — with human checkpoints where clinical or patient risk matters.",
  },
  {
    number: "03",
    title: "Ship one fixed-scope sprint",
    description:
      "A 4–6 week sprint on one queue (PA or referrals). Baseline metrics, clear acceptance criteria, and staff only touching exceptions.",
  },
  {
    number: "04",
    title: "Measure and expand",
    description:
      "Track hours per auth, days-to-decision, % referrals scheduled, leakage, and staff touches. Expand to the next queue only after the first win holds.",
  },
] as const;

export const offerSteps = [
  {
    title: "45-minute workflow discovery",
    detail: "Free · discovery call",
    description:
      "Walk one prior-auth or referral queue end-to-end. Leave with a clear picture of where capacity is leaking.",
  },
  {
    title: "Paid pilot / throughput audit",
    detail: "Pilot engagement",
    description:
      "Pilot engagement — baseline hours, failure points, and a first sprint plan for one specialty-clinic queue.",
  },
  {
    title: "Fixed-scope 4–6 week sprint",
    detail: "PA or referrals",
    description:
      "One queue — prior-auth packet prep or referral chase — wired into your existing tools with human checkpoints.",
  },
] as const;
