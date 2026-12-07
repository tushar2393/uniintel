import Link from "next/link";

import { PageHero } from "@/components/site/page-hero";
import { PageShell, sectionClass } from "@/components/site/page-shell";
import { CtaBlock } from "@/components/site/cta-block";
import { pageMetadata } from "@/lib/seo";
import { priorAuthCalculator, referralLeakageCalculator } from "@/lib/tools";

export const metadata = pageMetadata({
  title: "Free Tools for Specialty Clinic Operations | Uniintel",
  description:
    "Free calculators and a checklist for specialty clinics: prior authorization cost, referral leakage, and a prior-auth packet checklist.",
  path: "/tools",
});

const items = [
  {
    href: `/tools/${priorAuthCalculator.slug}`,
    title: priorAuthCalculator.navLabel,
    description: priorAuthCalculator.metaDescription,
  },
  {
    href: `/tools/${referralLeakageCalculator.slug}`,
    title: referralLeakageCalculator.navLabel,
    description: referralLeakageCalculator.metaDescription,
  },
  {
    href: "/tools/prior-auth-packet-checklist",
    title: "Prior authorization packet checklist",
    description:
      "A free generic checklist of what a prior authorization packet usually contains, with a pre-submit review.",
  },
];

export default function Page() {
  return (
    <PageShell>
      <PageHero
        trail={[{ name: "Tools", href: "/tools" }]}
        eyebrow="Tools"
        title="Free tools for specialty clinic operations"
        summary="Two calculators and a checklist for practice admins and ops leads. The calculators run in your browser using your own numbers, with no built-in benchmarks, so you can size prior-auth effort and referral leakage in your clinic before talking to anyone. The checklist is a generic starting point."
      />
      <section className={`${sectionClass} !pt-0 lg:!pt-0`}>
        <ul className="grid gap-5 md:grid-cols-3">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block h-full rounded-[1.75rem] border border-line bg-panel p-6 transition-colors hover:bg-panel-strong"
              >
                <h2 className="text-xl font-semibold text-foreground">
                  {item.title}
                </h2>
                <p className="mt-3 text-base leading-7 text-mist sm:text-sm">
                  {item.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBlock />
    </PageShell>
  );
}
