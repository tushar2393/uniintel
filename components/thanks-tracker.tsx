"use client";

import { useEffect } from "react";

import { trackEvent } from "@/lib/analytics";

/** Fires the GA4 conversion event. Mark `generate_lead` as a key event in GA4. */
export function ThanksTracker() {
  useEffect(() => {
    trackEvent("generate_lead");
  }, []);
  return null;
}
