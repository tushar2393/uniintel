"use client";

import { useId, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { captureAttribution, trackEvent } from "@/lib/analytics";
import { CONTACT_EMAIL, FORM_ENDPOINT, FORM_ENTRIES } from "@/lib/site-config";

const ATTRIBUTION_KEYS = [
  "source_page",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "referrer",
] as const;

/** Sends the visitor's email plus a short note through the same endpoint as the discovery form. */
export function EmailCapture({
  label,
  buttonLabel,
  subject,
  note,
  workflow,
  method,
}: {
  label: string;
  buttonLabel: string;
  subject: string;
  note: string;
  workflow: "Prior-auth packet prep" | "Referral chase";
  method: string;
}) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">(
    "idle",
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");

    const attribution = captureAttribution();
    const fields: Record<string, string> = {
      fullName: "Website visitor",
      workEmail: trimmed,
      clinic: "Not provided",
      role: "Other",
      numberOfSites: "",
      workflowInterest: workflow,
      note,
      ...attribution,
    };

    if (!FORM_ENDPOINT) {
      const body = [
        note,
        "",
        `Email: ${trimmed}`,
        ...ATTRIBUTION_KEYS.filter((key) => attribution[key]).map(
          (key) => `${key}: ${attribution[key]}`,
        ),
      ].join("\n");
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("sent");
      trackEvent("form_submit", { method });
      return;
    }

    setStatus("sending");
    const payload = new URLSearchParams();
    Object.entries(fields).forEach(([key, value]) => {
      payload.append(FORM_ENTRIES[key] || key, value);
    });
    try {
      await fetch(FORM_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        body: payload,
      });
      setStatus("sent");
      window.dispatchEvent(
        new CustomEvent("lead_submitted", { detail: { method } }),
      );
      trackEvent("form_submit", { method });
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className="text-base text-foreground sm:text-sm">
        Thanks. Tushar will follow up at the email you gave.
      </p>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-2">
      <label
        htmlFor={id}
        className="block text-base font-medium text-foreground sm:text-sm"
      >
        {label} <span className="text-mist">(optional)</span>
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id={id}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="min-h-11 w-full rounded-xl border border-line bg-panel px-3.5 py-2.5 text-base text-foreground outline-none transition-colors placeholder:text-mist/70 focus:border-foreground/30 focus:ring-2 focus:ring-foreground/15 sm:max-w-xs lg:min-h-0 lg:text-sm"
          placeholder="you@clinic.com"
        />
        <Button
          type="submit"
          variant="secondary"
          disabled={status === "sending"}
          className="w-full sm:w-auto"
        >
          {status === "sending" ? "Sending…" : buttonLabel}
        </Button>
      </div>
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-base text-accent-2 sm:text-sm"
        >
          {error}
        </p>
      ) : null}
      {status === "failed" ? (
        <p role="alert" className="text-base text-accent-2 sm:text-sm">
          Something went wrong. Please try again or email {CONTACT_EMAIL}.
        </p>
      ) : null}
    </form>
  );
}
