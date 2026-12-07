import { ThanksTracker } from "@/components/thanks-tracker";
import { BookingButton } from "@/components/marketing/discovery-form";
import { RelatedLinks } from "@/components/site/content-blocks";
import { PageShell, sectionClass } from "@/components/site/page-shell";
import { pageMetadata } from "@/lib/seo";
import { BOOKING_URL } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Thanks | Uniintel",
  description: "Thanks for getting in touch with Uniintel.",
  path: "/thanks",
  noindex: true,
});

export default function Page() {
  return (
    <PageShell>
      <ThanksTracker />
      <section className={`${sectionClass} max-w-3xl`}>
        <h1 className="text-balance text-4xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">
          Thanks, we&apos;ve got your request.
        </h1>
        <p className="mt-5 text-lg leading-8 text-mist">
          Tushar will reply to the email you gave shortly. Please don&apos;t
          send any patient information, by email or otherwise.
        </p>
        {BOOKING_URL ? (
          <div className="mt-8">
            <p className="mb-3 text-base text-mist sm:text-sm">
              Want to pick a time now?
            </p>
            <BookingButton />
          </div>
        ) : null}
        <RelatedLinks
          title="While you wait"
          links={[
            { label: "How Uniintel works", href: "/how-it-works" },
            { label: "The pilot", href: "/pilot" },
            { label: "Free tools", href: "/tools" },
          ]}
        />
      </section>
    </PageShell>
  );
}
