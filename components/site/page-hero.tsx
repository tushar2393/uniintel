import type { ReactNode } from "react";

import { Breadcrumbs, type Crumb } from "@/components/site/breadcrumbs";

/** H1 + answer-first summary, the top of every inner page. */
export function PageHero({
  trail,
  eyebrow,
  title,
  summary,
  children,
}: {
  trail: Crumb[];
  eyebrow: string;
  title: string;
  summary?: string;
  children?: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-8 pt-6 sm:px-6 lg:pb-12">
      <Breadcrumbs trail={trail} />
      <div className="mt-6 max-w-3xl space-y-5">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent-2">
          {eyebrow}
        </p>
        <h1 className="text-balance text-4xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">
          {title}
        </h1>
        {summary ? (
          <p className="text-pretty text-lg leading-8 text-foreground sm:text-xl">
            {summary}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
