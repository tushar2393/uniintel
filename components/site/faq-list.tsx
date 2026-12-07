import { ChevronDown } from "lucide-react";

import { JsonLd } from "@/components/seo/json-ld";
import type { Faq } from "@/lib/services";
import { SITE_URL } from "@/lib/site-config";

export function FaqList({
  faqs,
  path,
}: {
  faqs: readonly Faq[];
  /** Page path the FAQ lives on, used for the FAQPage @id (e.g. "/" or "/pilot"). */
  path: string;
}) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${SITE_URL}${path}#faq`,
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <div className="mt-10 max-w-3xl space-y-3">
        {faqs.map((item, index) => (
          <details
            key={item.question}
            open={index === 0}
            className="group rounded-[1.5rem] border border-line bg-panel"
          >
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-[1.5rem] px-5 py-4 text-base font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/25 [&::-webkit-details-marker]:hidden">
              <h3 className="text-base font-semibold">{item.question}</h3>
              <ChevronDown className="h-5 w-5 shrink-0 text-mist transition-transform group-open:rotate-180" />
            </summary>
            <p className="px-5 pb-5 text-base leading-7 text-mist sm:text-sm">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </>
  );
}
