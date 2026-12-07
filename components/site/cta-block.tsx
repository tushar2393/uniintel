import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CHECKLIST_PDF } from "@/lib/tools";

export function CtaBlock({
  title = "Bring one prior-auth or referral queue. We'll map where capacity is leaking.",
  secondary,
}: {
  title?: string;
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-20">
      <div className="rounded-[2rem] border border-line bg-panel p-6 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent-2">
          Next step
        </p>
        <h2 className="mt-4 max-w-2xl text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-mist sm:text-lg">
          A free 45-minute workflow discovery for specialty and multi-site
          ambulatory clinics. Please don&apos;t include patient information.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button asChild size="lg">
            <Link href="/contact">
              Book a discovery call
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          {secondary ? (
            <Button asChild size="lg" variant="secondary">
              <Link href={secondary.href}>{secondary.label}</Link>
            </Button>
          ) : null}
          <Button asChild size="lg" variant="secondary">
            <a href={CHECKLIST_PDF} download>
              <Download className="h-4 w-4" />
              Get the prior auth packet checklist
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
