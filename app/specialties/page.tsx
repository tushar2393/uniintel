import Link from "next/link";

import { PageHero } from "@/components/site/page-hero";
import { PageShell, sectionClass } from "@/components/site/page-shell";
import { CtaBlock } from "@/components/site/cta-block";
import { pageMetadata } from "@/lib/seo";
import { specialties } from "@/lib/specialties";

export const metadata = pageMetadata({
  title: "Specialties: Prior Auth and Referrals | Uniintel",
  description:
    "How Uniintel helps orthopedics, gastroenterology, cardiology and imaging practices cut prior-auth packet prep and referral chase.",
  path: "/specialties",
});

export default function Page() {
  return (
    <PageShell>
      <PageHero
        trail={[{ name: "Specialties", href: "/specialties" }]}
        eyebrow="Specialties"
        title="Prior authorization and referral chase by specialty"
        summary="Uniintel works with specialty and multi-site ambulatory clinics. Pick your specialty to see the services that often need prior authorization, where referrals typically come from, and how packet prep and referral chase run inside your existing EHR, with a person signing off before any clinical submission."
      />
      <section className={sectionClass}>
        <div className="grid gap-5 md:grid-cols-2">
          {specialties.map((specialty) => (
            <Link
              key={specialty.slug}
              href={`/specialties/${specialty.slug}`}
              className="rounded-[1.75rem] border border-line bg-panel p-6 transition-colors hover:bg-panel-strong"
            >
              <h2 className="text-xl font-semibold text-foreground">
                {specialty.name}
              </h2>
              <p className="mt-3 text-base leading-7 text-mist sm:text-sm">
                {specialty.summary}
              </p>
            </Link>
          ))}
        </div>
      </section>
      <CtaBlock />
    </PageShell>
  );
}
