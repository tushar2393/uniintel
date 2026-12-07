import type { Metadata } from "next";
import Link from "next/link";

import { JsonLd } from "@/components/seo/json-ld";
import { CONTACT_EMAIL, SITE_URL } from "@/lib/site-config";

const description =
  "What the Uniintel contact form collects, who sees it, and why you should never send patient information.";

export const metadata: Metadata = {
  title: "Privacy notice | Uniintel",
  description,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy notice | Uniintel",
    description,
    url: "/privacy",
    siteName: "Uniintel",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy notice | Uniintel",
    description,
    images: ["/og.png"],
  },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: `${SITE_URL}/`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Privacy notice",
              item: `${SITE_URL}/privacy`,
            },
          ],
        }}
      />
      <Link
        href="/"
        className="inline-flex min-h-11 items-center text-base text-mist transition-colors hover:text-foreground sm:text-sm"
      >
        ← Back to uniintel.org
      </Link>

      <h1 className="mt-6 text-4xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">
        Privacy notice
      </h1>
      <p className="mt-4 text-base leading-7 text-mist">
        Uniintel is a small company run by Tushar Khandelwal. This page explains
        what this website collects and what happens to it.
      </p>

      <div className="mt-10 space-y-10 text-base leading-7 text-mist">
        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-foreground">
            What the contact form collects
          </h2>
          <p>
            Only what you type into it: your name, work email, clinic or
            organization, role, number of sites, the workflow you are interested
            in, and an optional note. It also records which page you were on,
            any campaign tags in the link you followed (utm_ parameters), and
            the site that referred you. We use it to reply to you, to prepare
            for a discovery call, and to see which channels bring in enquiries.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-foreground">
            Who sees it
          </h2>
          <p>
            Tushar Khandelwal. Your submission is delivered to him by email or
            recorded in a form tool such as Google Forms, and it is not sold or
            used for advertising.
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
            Analytics and Google Analytics. Google Analytics can set cookies in
            your browser. Neither is used to collect patient information.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-foreground">Contact</h2>
          <p>
            To ask a question or have your information deleted, email{" "}
            <a
              className="text-foreground underline"
              href={`mailto:${CONTACT_EMAIL}`}
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </section>
      </div>

      {/* OWNER REVIEW: plain-language draft, not legal advice. Have it reviewed
          before relying on it, and update the analytics section to match what is
          actually switched on (see lib/site-config.ts). */}
      <p className="mt-12 text-sm text-mist">Last updated: December 2026</p>
    </main>
  );
}
