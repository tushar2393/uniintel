import { DiscoveryForm } from "@/components/marketing/discovery-form";
import { PageHero } from "@/components/site/page-hero";
import { PageShell, sectionClass } from "@/components/site/page-shell";
import { pageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Book a Discovery Call | Uniintel",
  description:
    "Book a free 45-minute workflow discovery for specialty and multi-site ambulatory clinics. Bring one prior-auth or referral queue.",
  path: "/contact",
});

export default function Page() {
  return (
    <PageShell>
      <PageHero
        trail={[{ name: "Contact", href: "/contact" }]}
        eyebrow="Contact"
        title="Book a discovery call"
        summary="Bring one prior-auth or referral queue to a free 45-minute workflow discovery and we will map where capacity is leaking. If it is a fit, the next step is a paid pilot or throughput audit, then a fixed-scope 4 to 6 week sprint."
      />
      <section className={`${sectionClass} max-w-3xl`}>
        <DiscoveryForm />
        <p className="mt-6 text-base text-mist sm:text-sm">Prefer email?</p>
        <a
          className="inline-flex min-h-11 items-center text-foreground underline"
          href={`mailto:${CONTACT_EMAIL}`}
        >
          {CONTACT_EMAIL}
        </a>
      </section>
    </PageShell>
  );
}
