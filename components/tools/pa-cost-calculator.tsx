"use client";

import { useState, type FormEvent } from "react";

import {
  NumberField,
  ResultRow,
  ResultsCard,
  formCardClass,
  formatMoney,
  formatOneDecimal,
  formatWhole,
  parse,
} from "@/components/tools/calculator-ui";
import { EmailCapture } from "@/components/tools/email-capture";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

type Result = {
  hoursPerMonth: number;
  annualCost: number;
  reduction: number;
  hoursRecoverable: number;
  annualRecoverable: number;
  note: string;
};

export function PaCostCalculator() {
  const [auths, setAuths] = useState("");
  const [minutes, setMinutes] = useState("");
  const [rework, setRework] = useState("");
  const [hourly, setHourly] = useState("");
  const [sites, setSites] = useState("1");
  const [reduction, setReduction] = useState("30");
  const [result, setResult] = useState<Result | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const v = {
      auths: parse(auths),
      minutes: parse(minutes),
      rework: parse(rework),
      hourly: parse(hourly),
      sites: parse(sites),
      reduction: parse(reduction),
    };
    if (Object.values(v).some(Number.isNaN)) return;

    const effectiveMinutes = v.minutes * (1 + v.rework / 100);
    const weekly = v.auths * v.sites;
    const hoursPerMonth = (weekly * 52 * effectiveMinutes) / 12 / 60;
    const annualCost = hoursPerMonth * 12 * v.hourly;
    const hoursRecoverable = hoursPerMonth * (v.reduction / 100);
    const annualRecoverable = hoursRecoverable * 12 * v.hourly;

    const note = [
      "Prior-auth cost calculator (my own inputs, not patient data):",
      `${formatWhole(weekly)} auths/week across ${formatWhole(v.sites)} site(s), ${formatOneDecimal(v.minutes)} min each, ${formatOneDecimal(v.rework)}% rework.`,
      `About ${formatWhole(hoursPerMonth)} staff hours/month, ${formatMoney(annualCost)}/year.`,
      `At an assumed ${formatOneDecimal(v.reduction)}% reduction: about ${formatWhole(hoursRecoverable)} hours/month recoverable.`,
    ].join(" ");

    setResult({
      hoursPerMonth,
      annualCost,
      reduction: v.reduction,
      hoursRecoverable,
      annualRecoverable,
      note,
    });
    trackEvent("calculator_complete", { calculator: "prior_auth_cost" });
  }

  return (
    <div className="mt-10 grid max-w-3xl gap-6">
      <form onSubmit={handleSubmit} className={formCardClass}>
        <div className="grid gap-5 sm:grid-cols-2">
          <NumberField
            label="Authorizations per week, per site"
            value={auths}
            onChange={setAuths}
            placeholder="e.g. 60"
          />
          <NumberField
            label="Number of sites"
            value={sites}
            onChange={setSites}
            step="1"
          />
          <NumberField
            label="Average minutes per authorization"
            value={minutes}
            onChange={setMinutes}
            placeholder="e.g. 25"
          />
          <NumberField
            label="Share needing rework (%)"
            hint="Pends, missing documents, resubmissions."
            value={rework}
            onChange={setRework}
            max={100}
            placeholder="e.g. 20"
          />
          <NumberField
            label="Loaded hourly staff cost"
            hint="Wages plus benefits and overhead."
            value={hourly}
            onChange={setHourly}
          />
          <NumberField
            label="Assumed reduction (%)"
            hint="An assumption for illustration, not a benchmark or a promise."
            value={reduction}
            onChange={setReduction}
            max={100}
          />
        </div>
        <Button type="submit" size="lg" className="w-full sm:w-auto">
          Calculate
        </Button>
      </form>

      {result ? (
        <ResultsCard note={result.note}>
          <dl>
            <ResultRow
              label="Staff hours per month on prior authorization"
              value={formatWhole(result.hoursPerMonth)}
            />
            <ResultRow
              label="Annual staff cost"
              value={formatMoney(result.annualCost)}
            />
            <ResultRow
              label={`Hours recoverable per month at an assumed ${formatOneDecimal(result.reduction)}% reduction`}
              value={formatWhole(result.hoursRecoverable)}
            />
            <ResultRow
              label="Annual cost of those hours"
              value={formatMoney(result.annualRecoverable)}
            />
          </dl>
          <div className="mt-6">
            <EmailCapture
              label="Email me this breakdown"
              buttonLabel="Send me this breakdown"
              subject="Send me my prior-auth cost breakdown"
              note={result.note}
              workflow="Prior-auth packet prep"
              method="calculator_email_prior_auth"
            />
          </div>
        </ResultsCard>
      ) : null}
    </div>
  );
}
