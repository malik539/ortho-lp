"use client";

import { useState, type CSSProperties } from "react";
import { CTA_LABEL } from "@/lib/content";
import { setLeadContext, trackOnce } from "@/lib/tracking";
import { useBooking } from "./booking";
import { ArrowRight } from "./icons";

const TARGET_CPA = 100;
const SPEND = { min: 1000, max: 30000, step: 500, initial: 6000 };
const CPA = { min: 60, max: 400, step: 5, initial: 220 };

const usd = (value: number) => `$${value.toLocaleString("en-US")}`;
const fill = (value: number, range: { min: number; max: number }) =>
  ({ "--fill": `${((value - range.min) / (range.max - range.min)) * 100}%` }) as CSSProperties;

/**
 * "Same budget, different cost per patient." Pure arithmetic on the visitor's
 * own numbers (spend ÷ CPA), compared against the $100 target the page leads with.
 * Whatever they enter travels with the lead so the call starts from their numbers.
 */
export function CpaCalculator() {
  const { open } = useBooking();
  const [spend, setSpend] = useState(SPEND.initial);
  const [cpa, setCpa] = useState(CPA.initial);

  const now = Math.round(spend / cpa);
  const atTarget = Math.round(spend / TARGET_CPA);
  const extra = atTarget - now;
  const overTarget = cpa > TARGET_CPA;
  const scale = Math.max(now, atTarget, 1);

  const touched = (nextSpend: number, nextCpa: number) => {
    trackOnce("CalculatorUse");
    setLeadContext({ calc_monthly_spend: nextSpend, calc_current_cpa: nextCpa });
  };

  return (
    <div className="grid overflow-hidden rounded-3xl bg-white shadow-lift outline outline-1 outline-ink/5 lg:grid-cols-2">
      <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
        <Slider
          id="calc-spend"
          label="Monthly ad spend"
          display={usd(spend)}
          value={spend}
          range={SPEND}
          onChange={(value) => {
            setSpend(value);
            touched(value, cpa);
          }}
        />
        <div className="mt-7">
          <Slider
            id="calc-cpa"
            label="Your current new-patient CPA"
            display={usd(cpa)}
            value={cpa}
            range={CPA}
            onChange={(value) => {
              setCpa(value);
              touched(spend, value);
            }}
          />
        </div>
        <p className="mt-6 text-sm text-muted">
          Not sure of your CPA? Divide last month’s ad spend by the new patients it brought in.
        </p>
      </div>

      <div className="dark-bg relative overflow-hidden p-6 text-white sm:p-8 lg:p-10">
        <p className="text-sm font-semibold text-white/70">
          New patients a month from {usd(spend)}
        </p>

        <div className="mt-5 grid gap-4" role="img" aria-label={`At your ${usd(cpa)} CPA: ${now} new patients a month. At a ${usd(TARGET_CPA)} CPA: ${atTarget}.`}>
          <ResultBar
            label={`At your ${usd(cpa)} CPA`}
            value={now}
            width={(now / scale) * 100}
            className="bg-white/40"
          />
          <ResultBar
            label={`At our ${usd(TARGET_CPA)} target CPA*`}
            value={atTarget}
            width={(atTarget / scale) * 100}
            className="bg-[#7d88ff]"
          />
        </div>

        <div className="mt-7 border-t border-white/15 pt-6" aria-live="polite">
          {overTarget ? (
            <>
              <p className="font-display text-5xl leading-none font-extrabold tracking-tight sm:text-6xl">
                +{extra}
              </p>
              <p className="mt-2 text-lg font-semibold">
                more new patients a month, same budget
              </p>
            </>
          ) : (
            <>
              <p className="font-display text-3xl leading-tight font-extrabold tracking-tight">
                You’re already at our target.
              </p>
              <p className="mt-2 text-white/75">
                On the call we’d look at scale, show rate and cost per start instead.
              </p>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => open("calculator")}
          className="btn-cta mt-7 w-full"
        >
          {overTarget ? `Diagnose my ${usd(cpa)} CPA` : CTA_LABEL}
          <ArrowRight />
        </button>
        <p className="mt-4 text-xs leading-relaxed text-white/50">
          * Simple arithmetic at our target CPA, not a forecast. Client-supplied benchmark; CPA
          varies by market, offer and follow-up.
        </p>
      </div>
    </div>
  );
}

function Slider({
  id,
  label,
  display,
  value,
  range,
  onChange,
}: {
  id: string;
  label: string;
  display: string;
  value: number;
  range: { min: number; max: number; step: number };
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <label htmlFor={id} className="text-[0.9375rem] font-semibold text-ink-soft">
          {label}
        </label>
        <output
          htmlFor={id}
          className="font-display text-3xl leading-none font-extrabold tracking-tight text-brand sm:text-4xl"
        >
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={range.min}
        max={range.max}
        step={range.step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-valuetext={display}
        style={fill(value, range)}
        className="slider mt-2"
      />
      <div className="flex justify-between text-xs font-medium text-muted">
        <span>${range.min.toLocaleString("en-US")}</span>
        <span>${range.max.toLocaleString("en-US")}{range.max === SPEND.max ? "+" : ""}</span>
      </div>
    </div>
  );
}

function ResultBar({
  label,
  value,
  width,
  className,
}: {
  label: string;
  value: number;
  width: number;
  className: string;
}) {
  return (
    <div>
      <p className="mb-1.5 text-sm text-white/75">{label}</p>
      <div className="flex items-center gap-3">
        {/* Keeps a sliver visible so a small value still reads as a bar. */}
        <span className={`bar ${className}`} style={{ width: `max(${width * 0.82}%, 6px)` }} />
        <span className="font-display text-2xl leading-none font-bold tracking-tight">{value}</span>
      </div>
    </div>
  );
}
