"use client";

import { useRouter } from "next/navigation";
import {
  useId,
  useMemo,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type ReactNode,
} from "react";

import {
  captureAttribution,
  trackEvent,
  type Attribution,
} from "@/lib/analytics";

import { Button } from "@/components/ui/button";
import {
  BOOKING_URL,
  CONTACT_EMAIL,
  FORM_ENDPOINT,
  FORM_ENTRIES,
} from "@/lib/site-config";
import { cn } from "@/lib/utils";

const ROLE_OPTIONS = [
  "Practice admin",
  "Office manager",
  "RCM / ops lead",
  "Physician / clinical lead",
  "Other",
] as const;

const WORKFLOW_OPTIONS = [
  "Prior-auth packet prep",
  "Referral chase",
  "Inbox triage",
  "Not sure yet",
] as const;

const SITE_OPTIONS = ["1", "2–3", "4–10", "11+"] as const;

type FormState = {
  fullName: string;
  workEmail: string;
  clinic: string;
  role: string;
  numberOfSites: string;
  workflowInterest: string;
  note: string;
};

const emptyForm: FormState = {
  fullName: "",
  workEmail: "",
  clinic: "",
  role: "",
  numberOfSites: "",
  workflowInterest: "",
  note: "",
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

function validate(values: FormState): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Full name is required.";
  }
  if (!values.workEmail.trim()) {
    errors.workEmail = "Work email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.workEmail.trim())) {
    errors.workEmail = "Enter a valid work email.";
  }
  if (!values.clinic.trim()) {
    errors.clinic = "Clinic / organization is required.";
  }
  if (!values.role) {
    errors.role = "Select a role.";
  }
  if (!values.workflowInterest) {
    errors.workflowInterest = "Select a primary workflow interest.";
  }

  return errors;
}

const emptyAttribution: Attribution = {
  source_page: "",
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_term: "",
  utm_content: "",
  referrer: "",
};

const subscribeToNothing = () => () => {};

function readNotePrefill(): string {
  const note = new URLSearchParams(window.location.search).get("note") ?? "";
  return note.slice(0, 1000);
}

const ATTRIBUTION_KEYS = [
  "source_page",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "referrer",
] as const;

function buildMailto(values: FormState, attribution: Attribution): string {
  const subject = `Discovery call — ${values.clinic.trim()}`;
  const lines = [
    "Discovery call request",
    "",
    `Full name: ${values.fullName.trim()}`,
    `Work email: ${values.workEmail.trim()}`,
    `Clinic / organization: ${values.clinic.trim()}`,
    `Role: ${values.role}`,
    `Number of sites: ${values.numberOfSites.trim() || "—"}`,
    `Primary workflow interest: ${values.workflowInterest}`,
    `Brief note: ${values.note.trim() || "—"}`,
  ];

  const sourceLines = ATTRIBUTION_KEYS.filter((key) => attribution[key]).map(
    (key) => `${key}: ${attribution[key]}`,
  );
  if (sourceLines.length > 0) lines.push("", ...sourceLines);

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

function buildPayload(
  values: FormState,
  attribution: Attribution,
): URLSearchParams {
  const payload = new URLSearchParams();
  (Object.keys(values) as (keyof FormState)[]).forEach((key) => {
    payload.append(FORM_ENTRIES[key] || key, values[key].trim());
  });
  ATTRIBUTION_KEYS.forEach((key) => {
    payload.append(FORM_ENTRIES[key] || key, attribution[key]);
  });
  return payload;
}

function trackLead(method: "endpoint" | "mailto", values: FormState) {
  window.dispatchEvent(
    new CustomEvent("lead_submitted", { detail: { method } }),
  );
  trackEvent("form_submit", {
    method,
    workflow_interest: values.workflowInterest,
    role: values.role,
  });
}

const inputClass =
  "mt-2 min-h-11 w-full rounded-xl border border-line bg-panel px-3.5 py-2.5 text-base text-foreground lg:min-h-0 lg:text-sm outline-none transition-colors placeholder:text-mist/70 focus:border-foreground/30 focus:ring-2 focus:ring-foreground/15";

const labelClass = "block text-base font-medium text-foreground sm:text-sm";

export function DiscoveryForm({ className }: { className?: string }) {
  const formId = useId();
  const router = useRouter();
  const [formValues, setValues] = useState<FormState>(emptyForm);
  const [noteEdited, setNoteEdited] = useState(false);
  const notePrefill = useSyncExternalStore(
    subscribeToNothing,
    readNotePrefill,
    () => "",
  );
  const values = useMemo<FormState>(
    () => (noteEdited ? formValues : { ...formValues, note: notePrefill }),
    [formValues, noteEdited, notePrefill],
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendError, setSendError] = useState(false);
  const attributionJson = useSyncExternalStore(
    subscribeToNothing,
    () => JSON.stringify(captureAttribution()),
    () => "",
  );
  const attribution = useMemo<Attribution>(
    () => ({
      ...emptyAttribution,
      ...(attributionJson ? JSON.parse(attributionJson) : {}),
    }),
    [attributionJson],
  );

  function fieldId(name: keyof FormState) {
    return `${formId}-${name}`;
  }

  function errorId(name: keyof FormState) {
    return `${formId}-${name}-error`;
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    if (key === "note") setNoteEdited(true);
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      const firstKey = Object.keys(nextErrors)[0] as keyof FormState;
      const el = document.getElementById(fieldId(firstKey));
      el?.focus();
      return;
    }

    if (FORM_ENDPOINT) {
      setSending(true);
      setSendError(false);
      try {
        // no-cors: the response is opaque, so a resolved fetch counts as sent.
        await fetch(FORM_ENDPOINT, {
          method: "POST",
          mode: "no-cors",
          body: buildPayload(values, attribution),
        });
        setSent(true);
        trackLead("endpoint", values);
        router.push("/thanks");
      } catch {
        setSendError(true);
      } finally {
        setSending(false);
      }
      return;
    }

    window.location.href = buildMailto(values, attribution);
    setSubmitted(true);
    trackLead("mailto", values);
  }

  if (sent) {
    return (
      <div
        id="discovery-form"
        role="status"
        className={cn(
          "space-y-4 rounded-[1.5rem] border border-line bg-panel p-4 shadow-none sm:p-6",
          className,
        )}
      >
        <h3 className="text-xl font-semibold text-foreground">
          Thanks, we&apos;ve got your request.
        </h3>
        <p className="text-base leading-7 text-mist sm:text-sm">
          Tushar will reply to {values.workEmail.trim()} shortly. Please
          don&apos;t send any patient information.
        </p>
        {BOOKING_URL ? <BookingButton /> : null}
      </div>
    );
  }

  return (
    <form
      id="discovery-form"
      noValidate
      onSubmit={handleSubmit}
      className={cn(
        "space-y-5 rounded-[1.5rem] border border-line bg-panel p-4 shadow-none sm:p-6",
        className,
      )}
      aria-describedby={submitted ? `${formId}-success` : undefined}
    >
      {ATTRIBUTION_KEYS.map((key) => (
        <input key={key} type="hidden" name={key} value={attribution[key]} />
      ))}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id={fieldId("fullName")}
          label="Full name"
          required
          error={errors.fullName}
          errorId={errorId("fullName")}
        >
          <input
            id={fieldId("fullName")}
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            className={inputClass}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? errorId("fullName") : undefined}
          />
        </Field>

        <Field
          id={fieldId("workEmail")}
          label="Work email"
          required
          error={errors.workEmail}
          errorId={errorId("workEmail")}
        >
          <input
            id={fieldId("workEmail")}
            name="workEmail"
            type="email"
            autoComplete="email"
            required
            value={values.workEmail}
            onChange={(e) => update("workEmail", e.target.value)}
            className={inputClass}
            aria-invalid={Boolean(errors.workEmail)}
            aria-describedby={
              errors.workEmail ? errorId("workEmail") : undefined
            }
          />
        </Field>
      </div>

      <Field
        id={fieldId("clinic")}
        label="Clinic / organization"
        required
        error={errors.clinic}
        errorId={errorId("clinic")}
      >
        <input
          id={fieldId("clinic")}
          name="clinic"
          type="text"
          autoComplete="organization"
          required
          value={values.clinic}
          onChange={(e) => update("clinic", e.target.value)}
          className={inputClass}
          aria-invalid={Boolean(errors.clinic)}
          aria-describedby={errors.clinic ? errorId("clinic") : undefined}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id={fieldId("role")}
          label="Role"
          required
          error={errors.role}
          errorId={errorId("role")}
        >
          <select
            id={fieldId("role")}
            name="role"
            required
            value={values.role}
            onChange={(e) => update("role", e.target.value)}
            className={cn(inputClass, "appearance-none")}
            aria-invalid={Boolean(errors.role)}
            aria-describedby={errors.role ? errorId("role") : undefined}
          >
            <option value="">Select role</option>
            {ROLE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id={fieldId("numberOfSites")}
          label="Number of sites"
          error={errors.numberOfSites}
          errorId={errorId("numberOfSites")}
        >
          <select
            id={fieldId("numberOfSites")}
            name="numberOfSites"
            value={values.numberOfSites}
            onChange={(e) => update("numberOfSites", e.target.value)}
            className={cn(inputClass, "appearance-none")}
          >
            <option value="">Optional</option>
            {SITE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field
        id={fieldId("workflowInterest")}
        label="Primary workflow interest"
        required
        error={errors.workflowInterest}
        errorId={errorId("workflowInterest")}
      >
        <select
          id={fieldId("workflowInterest")}
          name="workflowInterest"
          required
          value={values.workflowInterest}
          onChange={(e) => update("workflowInterest", e.target.value)}
          className={cn(inputClass, "appearance-none")}
          aria-invalid={Boolean(errors.workflowInterest)}
          aria-describedby={
            errors.workflowInterest ? errorId("workflowInterest") : undefined
          }
        >
          <option value="">Select workflow</option>
          {WORKFLOW_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </Field>

      <Field
        id={fieldId("note")}
        label="Brief note"
        error={errors.note}
        errorId={errorId("note")}
      >
        <textarea
          id={fieldId("note")}
          name="note"
          rows={3}
          value={values.note}
          onChange={(e) => update("note", e.target.value)}
          className={cn(
            inputClass,
            "resize-y min-h-[5.5rem] lg:min-h-[5.5rem]",
          )}
          placeholder="Optional context on the queue you want to discuss"
        />
        <p className="mt-2 text-base text-mist sm:text-sm">
          Please don&apos;t include patient information (PHI).
        </p>
      </Field>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          type="submit"
          size="lg"
          className="w-full sm:w-auto"
          disabled={sending}
        >
          {sending ? "Sending…" : "Book a discovery call"}
        </Button>
        {BOOKING_URL ? <BookingButton variant="secondary" /> : null}
        {submitted ? (
          <p
            id={`${formId}-success`}
            role="status"
            className="text-base text-mist sm:text-sm"
          >
            Opening your email app with the details filled in…
          </p>
        ) : null}
        {sendError ? (
          <p role="alert" className="text-base text-accent-2 sm:text-sm">
            Something went wrong sending that. Please try again or email{" "}
            <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        ) : null}
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  error,
  errorId,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  errorId: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required ? (
          <span className="text-foreground" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="font-normal text-mist"> (optional)</span>
        )}
      </label>
      {children}
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-2 text-base text-accent-2 sm:text-sm"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function BookingButton({
  variant = "default",
}: {
  variant?: "default" | "secondary";
}) {
  return (
    <Button asChild size="lg" variant={variant} className="w-full sm:w-auto">
      <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
        Book a call
      </a>
    </Button>
  );
}
