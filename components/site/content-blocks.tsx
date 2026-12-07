import type { ReactNode } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import { sectionClass } from "@/components/site/page-shell";
import { SectionHeading } from "@/components/marketing/section-heading";

export function ContentSection({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className={sectionClass}>
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
      />
      {children}
    </section>
  );
}

export function StepList({ steps }: { steps: readonly string[] }) {
  return (
    <ol className="mt-10 max-w-3xl space-y-3">
      {steps.map((step, index) => (
        <li
          key={step}
          className="flex gap-3 rounded-[1.25rem] border border-line bg-panel p-4"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-panel-strong text-xs font-semibold text-foreground">
            {index + 1}
          </span>
          <span className="text-base leading-7 text-mist sm:text-sm">
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}

export function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-8 max-w-3xl space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 text-base leading-7 text-mist sm:text-sm"
        >
          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-foreground" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Pills({ items }: { items: readonly string[] }) {
  return (
    <div className="mt-8 flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-full border border-line bg-panel-strong px-3 py-1.5 text-base text-foreground sm:text-sm"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

export function Prose({ paragraphs }: { paragraphs: readonly string[] }) {
  return (
    <div className="mt-8 max-w-3xl space-y-4">
      {paragraphs.map((p) => (
        <p key={p} className="text-base leading-8 text-mist sm:text-lg">
          {p}
        </p>
      ))}
    </div>
  );
}

export function RelatedLinks({
  title = "Related",
  links,
}: {
  title?: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <nav aria-label={title} className="mt-8 flex flex-wrap gap-3">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="inline-flex min-h-11 items-center rounded-full border border-line bg-panel px-4 text-base font-medium text-foreground transition-colors hover:bg-panel-strong sm:text-sm"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
