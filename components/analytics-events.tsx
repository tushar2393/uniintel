"use client";

import { useEffect } from "react";

import { captureAttribution, trackEvent } from "@/lib/analytics";
import { BOOKING_URL } from "@/lib/site-config";

/** Stores first-touch attribution and reports clicks on "book a call" links. */
export function AnalyticsEvents() {
  useEffect(() => {
    captureAttribution();

    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest("a");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const isBookCall =
        href === "#discovery-form" ||
        (BOOKING_URL !== "" && href === BOOKING_URL);
      if (link.hasAttribute("download") && href.endsWith(".pdf")) {
        trackEvent("checklist_download", { file: href });
      }
      if (isBookCall) {
        trackEvent("cta_click_book_call", {
          link_text: link.textContent?.trim() ?? "",
        });
      }
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
