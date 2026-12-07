import Link from "next/link";

import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { CtaBlock } from "@/components/site/cta-block";
import { PageShell } from "@/components/site/page-shell";
import type { Article, Block } from "@/lib/articles";
import { SITE_URL } from "@/lib/site-config";

function VerifyFlag({ note, draft }: { note?: string; draft: boolean }) {
  if (!note || !draft) return null;
  return (
    <p className="mt-3 rounded-xl border border-dashed border-foreground/30 bg-panel-strong px-3 py-2 text-sm text-foreground">
      TODO: verify. {note}
    </p>
  );
}

function BlockView({ block, draft }: { block: Block; draft: boolean }) {
  switch (block.type) {
    case "p":
      return (
        <div>
          <p className="text-base leading-7 text-mist">{block.text}</p>
          <VerifyFlag note={block.verify} draft={draft} />
        </div>
      );
    case "ul":
      return (
        <div>
          <ul className="list-disc space-y-2 pl-6 text-base leading-7 text-mist">
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <VerifyFlag note={block.verify} draft={draft} />
        </div>
      );
    case "ol":
      return (
        <div>
          <ol className="list-decimal space-y-2 pl-6 text-base leading-7 text-mist">
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <VerifyFlag note={block.verify} draft={draft} />
        </div>
      );
    case "table":
      return (
        <div>
          <div className="overflow-x-auto rounded-2xl border border-line bg-panel">
            <table className="w-full min-w-[32rem] border-collapse text-left text-base sm:text-sm">
              {block.caption ? (
                <caption className="px-4 py-3 text-left text-sm font-semibold text-foreground">
                  {block.caption}
                </caption>
              ) : null}
              <thead>
                <tr className="border-b border-line bg-panel-strong">
                  {block.head.map((cell, i) => (
                    <th
                      key={`${cell}-${i}`}
                      scope="col"
                      className="px-4 py-3 font-semibold text-foreground"
                    >
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr
                    key={row.join("|")}
                    className="border-b border-line last:border-0"
                  >
                    {row.map((cell, i) => (
                      <td
                        key={`${cell}-${i}`}
                        className="px-4 py-3 align-top text-mist"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <VerifyFlag note={block.verify} draft={draft} />
        </div>
      );
  }
}

export function ArticlePage({ article }: { article: Article }) {
  const path = `/resources/${article.slug}`;
  const modified = new Date(article.dateModified).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          "@id": `${SITE_URL}${path}#article`,
          headline: article.title,
          description: article.description,
          datePublished: article.datePublished,
          dateModified: article.dateModified,
          author: { "@id": `${SITE_URL}/#founder` },
          publisher: { "@id": `${SITE_URL}/#organization` },
          mainEntityOfPage: `${SITE_URL}${path}`,
        }}
      />
      <article>
        <header className="mx-auto max-w-6xl px-4 pb-8 pt-6 sm:px-6">
          <Breadcrumbs
            trail={[
              { name: "Resources", href: "/resources" },
              { name: article.title, href: path },
            ]}
          />
          {article.draft ? (
            <div className="mt-6 max-w-3xl rounded-2xl border border-dashed border-foreground/40 bg-panel-strong p-4 text-sm text-foreground">
              <p className="font-semibold">
                Draft, not reviewed. Do not publish.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {article.todos.map((todo) => (
                  <li key={todo}>{todo}</li>
                ))}
              </ul>
            </div>
          ) : null}
          <div className="mt-6 max-w-3xl space-y-4">
            <h1 className="text-balance text-4xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">
              {article.title}
            </h1>
            <p className="text-base text-mist sm:text-sm">
              By{" "}
              <Link className="text-foreground underline" href="/about">
                Tushar Khandelwal
              </Link>
              {" · "}Last updated{" "}
              <time dateTime={article.dateModified}>{modified}</time>
            </p>
            <p className="text-lg leading-8 text-mist">{article.intro}</p>
          </div>
        </header>

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            {article.sections.map((section) => (
              <section key={section.h2} className="border-t border-line py-10">
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                  {section.h2}
                </h2>
                <p
                  data-answer
                  className="mt-4 text-lg leading-8 text-foreground"
                >
                  {section.answer}
                </p>
                <div className="mt-6 space-y-6">
                  {section.blocks.map((block, i) => (
                    <BlockView key={i} block={block} draft={article.draft} />
                  ))}
                </div>
              </section>
            ))}

            {article.sources.length > 0 ? (
              <section className="border-t border-line py-10">
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                  Sources
                </h2>
                <ul className="mt-4 space-y-1">
                  {article.sources.map((source) => (
                    <li key={source.href}>
                      <a
                        href={source.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center text-base text-foreground underline underline-offset-4 sm:text-sm lg:min-h-0"
                      >
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section className="border-t border-line py-10">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                Related
              </h2>
              <nav
                aria-label="Related pages"
                className="mt-4 flex flex-wrap gap-3"
              >
                {[article.service, article.specialty].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex min-h-11 items-center rounded-full border border-line bg-panel px-4 text-base font-medium text-foreground transition-colors hover:bg-panel-strong sm:text-sm"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </section>
          </div>
        </div>
      </article>
      <CtaBlock title={article.cta.text} />
    </PageShell>
  );
}
