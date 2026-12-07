"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useId, type ReactNode } from "react";

import { Button } from "@/components/ui/button";

export const numberInputClass =
  "mt-2 min-h-11 w-full rounded-xl border border-line bg-panel px-3.5 py-2.5 text-base text-foreground outline-none transition-colors placeholder:text-mist/70 focus:border-foreground/30 focus:ring-2 focus:ring-foreground/15 lg:min-h-0 lg:text-sm";

export function NumberField({
  label,
  hint,
  value,
  onChange,
  placeholder,
  step = "any",
  max,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  step?: string;
  max?: number;
}) {
  const id = useId();
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-base font-medium text-foreground sm:text-sm"
      >
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={0}
        max={max}
        step={step}
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className={numberInputClass}
      />
      {hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-mist">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function ResultRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 border-b border-line py-4 last:border-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      <dt className="text-base text-mist sm:text-sm">{label}</dt>
      <dd className="text-2xl font-semibold tracking-tight text-foreground">
        {value}
      </dd>
    </div>
  );
}

export function ResultsCard({
  children,
  note,
}: {
  children: ReactNode;
  note: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-[1.5rem] border border-line bg-panel p-4 sm:p-6"
    >
      {children}
      <div className="mt-6">
        <Button asChild size="lg" className="w-full sm:w-auto">
          <Link
            href={`/contact?note=${encodeURIComponent(note)}#discovery-form`}
          >
            Book a call with these results
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
        <p className="mt-3 text-base text-mist sm:text-sm">
          The results are added to the note on the form. Please don&apos;t add
          patient information.
        </p>
      </div>
    </div>
  );
}

export const formCardClass =
  "space-y-5 rounded-[1.5rem] border border-line bg-panel p-4 sm:p-6";

export function parse(value: string): number {
  const n = Number(value);
  return value.trim() !== "" && Number.isFinite(n) ? n : NaN;
}

const whole = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const oneDecimal = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });

export const formatWhole = (n: number) => whole.format(Math.round(n));
export const formatOneDecimal = (n: number) => oneDecimal.format(n);
export const formatMoney = (n: number) => `$${whole.format(Math.round(n))}`;
