import type { ReactNode } from "react";

import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="relative">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}

export const sectionClass = "mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-20";
