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
  unscheduled: number;
  lowShare: number;
  highShare: number;
  monthlyLow: number;
  monthlyHigh: number;
  annualLow: number;
  annualHigh: number;
  note: string;
};

export function ReferralLeakageCalculator() {
  const [referrals, setReferrals] = useState("");
  const [scheduled, setScheduled] = useState("");
  const [revenue, setRevenue] = useState("");
  const [low, setLow] = useState("10");
  const [high, setHigh] = useState("30");
  const [result, setResult] = useState<Result | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const v = {
      referrals: parse(referrals),
      scheduled: parse(scheduled),
      revenue: parse(revenue),
      low: parse(low),
      high: parse(high),
    };
    if (Object.values(v).some(Number.isNaN)) return;

    const lowShare = Math.min(v.low, v.high);
    const highShare = Math.max(v.low, v.high);
    const unscheduled = v.referrals * (1 - v.scheduled / 100);
    const monthlyLow = unscheduled * (lowShare / 100) * v.revenue;
    const monthlyHigh = unscheduled * (highShare / 100) * v.revenue;

    const note = [
      "Referral leakage calculator (my own inputs, not patient data):",
      `${formatWhole(v.referrals)} inbound referrals/month, ${formatOneDecimal(v.scheduled)}% scheduled.`,
      `About ${formatWhole(unscheduled)} unscheduled referrals/month.`,
      `If ${formatOneDecimal(lowShare)}% to ${formatOneDecimal(highShare)}% were recoverable (my assumption): ${formatMoney(monthlyLow * 12)} to ${formatMoney(monthlyHigh * 12)} per year at stake.`,
    ].join(" ");

    setResult({
      unscheduled,
      lowShare,
      highShare,
      monthlyLow,
      monthlyHigh,
      annualLow: monthlyLow * 12,
      annualHigh: monthlyHigh * 12,
      note,
    });
    trackEvent("calculator_complete", { calculator: "referral_leakage" });
  }

  return (
    <div className="mt-10 grid max-w-3xl gap-6">
      <form onSubmit={handleSubmit} className={formCardClass}>
        <div className="grid gap-5 sm:grid-cols-2">
          <NumberField
            label="Inbound referrals per month"
            value={referrals}
            onChange={setReferrals}
            placeholder="e.g. 400"
          />
          <NumberField
            label="Share scheduled (%)"
            value={scheduled}
            onChange={setScheduled}
            max={100}
            placeholder="e.g. 70"
          />
          <NumberField
            label="Average downstream revenue per scheduled patient"
            hint="Your own figure, over the period you care about."
            value={revenue}
            onChange={setRevenue}
          />
          <div className="grid grid-cols-2 gap-3">
            <NumberField
              label="Recoverable, low (%)"
              value={low}
              onChange={setLow}
              max={100}
            />
            <NumberField
              label="Recoverable, high (%)"
              value={high}
              onChange={setHigh}
              max={100}
            />
          </div>
        </div>
        <p className="text-base text-mist sm:text-sm">
          The recoverable shares are illustrative assumptions, not benchmarks.
          Change them to figures you can defend.
        </p>
        <Button type="submit" size="lg" className="w-full sm:w-auto">
          Calculate
        </Button>
      </form>

      {result ? (
        <ResultsCard note={result.note}>
          <dl>
            <ResultRow
              label="Unscheduled referrals per month"
              value={formatWhole(result.unscheduled)}
            />
            <ResultRow
              label={`Revenue at stake per month if ${formatOneDecimal(result.lowShare)}% to ${formatOneDecimal(result.highShare)}% were recovered`}
              value={`${formatMoney(result.monthlyLow)} to ${formatMoney(result.monthlyHigh)}`}
            />
            <ResultRow
              label="Revenue at stake per year, same assumption"
              value={`${formatMoney(result.annualLow)} to ${formatMoney(result.annualHigh)}`}
            />
          </dl>
          <div className="mt-6">
            <EmailCapture
              label="Email me this breakdown"
              buttonLabel="Send me this breakdown"
              subject="Send me my referral leakage breakdown"
              note={result.note}
              workflow="Referral chase"
              method="calculator_email_referral"
            />
          </div>
        </ResultsCard>
      ) : null}
    </div>
  );
}
