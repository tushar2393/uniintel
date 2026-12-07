import type { ReactNode } from "react";

import { SectionHeading } from "@/components/marketing/section-heading";
import { JsonLd } from "@/components/seo/json-ld";
import { Prose } from "@/components/site/content-blocks";
import { CtaBlock } from "@/components/site/cta-block";
import { FaqList } from "@/components/site/faq-list";
import { PageHero } from "@/components/site/page-hero";
import { PageShell, sectionClass } from "@/components/site/page-shell";
import type { Tool } from "@/lib/tools";
import { SITE_URL } from "@/lib/site-config";

export function ToolPage({
  tool,
  children,
}: {
  tool: Tool;
  children: ReactNode;
}) {
  const path = `/tools/${tool.slug}`;
  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "@id": `${SITE_URL}${path}#tool`,
          name: tool.navLabel,
          url: `${SITE_URL}${path}`,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          description: tool.metaDescription,
          publisher: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <PageHero
        trail={[
          { name: "Tools", href: "/tools" },
          { name: tool.navLabel, href: path },
        ]}
        eyebrow="Free tool"
        title={tool.h1}
        summary={tool.summary}
      />
      <section className={`${sectionClass} !pt-0 lg:!pt-0`}>{children}</section>
      <section className={sectionClass}>
        <SectionHeading eyebrow="Method" title={tool.methodTitle} />
        <Prose paragraphs={tool.method} />
      </section>
      <section className={sectionClass}>
        <SectionHeading eyebrow="FAQ" title="Questions about this calculator" />
        <FaqList faqs={tool.faqs} path={path} />
      </section>
      <CtaBlock />
    </PageShell>
  );
}
