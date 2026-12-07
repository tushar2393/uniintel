import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { PageShell } from "@/components/site/page-shell";
import { pageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Privacy Notice | Uniintel",
  description:
    "What the Uniintel contact form collects, who sees it, and why you should never send patient information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <Breadcrumbs trail={[{ name: "Privacy notice", href: "/privacy" }]} />

        <h1 className="mt-6 text-4xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">
          Privacy notice
        </h1>
        <p className="mt-4 text-base leading-7 text-mist">
          Uniintel is a small company run by Tushar Khandelwal. This page
          explains what this website collects and what happens to it.
        </p>

        <div className="mt-10 space-y-10 text-base leading-7 text-mist">
          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-foreground">
              What the contact form collects
            </h2>
            <p>
              Only what you type into it: your name, work email, clinic or
              organization, role, number of sites, the workflow you are
              interested in, and an optional note. It also records which page
              you were on, any campaign tags in the link you followed (utm_
              parameters), and the site that referred you. We use it to reply to
              you, to prepare for a discovery call, and to see which channels
              bring in enquiries.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-foreground">
              Who sees it
            </h2>
            <p>
              Tushar Khandelwal. Your submission is delivered to him by email or
              recorded in a form tool such as Google Forms, and it is not sold
              or used for advertising.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-foreground">
              No patient information
            </h2>
            <p>
              Please do not include patient information or any other protected
              health information (PHI) in the form or in emails to us. The
              discovery call does not need it.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-foreground">
              Site analytics
            </h2>
            <p>
              We may measure visits and form submissions with Cloudflare Web
              Analytics and Google Analytics. Google Analytics can set cookies
              in your browser. Neither is used to collect patient information.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-foreground">Contact</h2>
            <p>To ask a question or have your information deleted, email:</p>
            <a
              className="inline-flex min-h-11 items-center text-foreground underline"
              href={`mailto:${CONTACT_EMAIL}`}
            >
              {CONTACT_EMAIL}
            </a>
          </section>
        </div>

        {/* OWNER REVIEW: plain-language draft, not legal advice. Have it reviewed
          before relying on it, and update the analytics section to match what is
          actually switched on (see lib/site-config.ts). */}
        <p className="mt-12 text-sm text-mist">Last updated: December 2026</p>
      </div>
    </PageShell>
  );
}
