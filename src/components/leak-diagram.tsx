"use client";

import {
  CalendarCheck,
  ClipboardCheck,
  Hourglass,
  MessageSquareText,
  MousePointerClick,
  PhoneCall,
  PhoneMissed,
  TrendingDown,
  TrendingUp,
  UserX,
  type LucideIcon,
} from "lucide-react";
import { useState, type CSSProperties } from "react";
import { leakSteps } from "@/lib/content";
import { trackOnce } from "@/lib/tracking";
import { Check, Cross } from "./icons";

const leakIcons: LucideIcon[] = [
  MousePointerClick,
  ClipboardCheck,
  Hourglass,
  PhoneMissed,
  UserX,
  TrendingDown,
];
const fixIcons: LucideIcon[] = [
  MousePointerClick,
  ClipboardCheck,
  MessageSquareText,
  PhoneCall,
  CalendarCheck,
  TrendingUp,
];

const two = (n: number) => String(n + 1).padStart(2, "0");
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

/**
 * One lead's journey, switchable between how it usually goes (three leaks)
 * and how the same steps run when the whole system is managed.
 */
export function LeakDiagram() {
  const [fixed, setFixed] = useState(false);

  const choose = (next: boolean) => {
    setFixed(next);
    trackOnce("LeakDiagramToggle");
  };

  return (
    <div
      data-reveal
      className="relative mt-10 overflow-hidden rounded-3xl bg-paper outline outline-1 outline-ink/5 lg:mt-14"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 pt-6 sm:px-8 lg:px-10 lg:pt-8">
        <p className="text-sm font-semibold text-muted">One lead, two outcomes. Tap to compare:</p>
        <div
          role="group"
          aria-label="Compare outcomes"
          className="grid w-full grid-cols-2 rounded-full bg-white p-1 shadow-card outline outline-1 outline-ink/5 sm:w-auto"
        >
          {[
            { label: "Typical agency", value: false },
            { label: "Ortho Marketing", value: true },
          ].map((option) => (
            <button
              key={option.label}
              type="button"
              aria-pressed={fixed === option.value}
              onClick={() => choose(option.value)}
              className={`min-h-10 cursor-pointer rounded-full px-3 text-sm font-semibold whitespace-nowrap sm:px-5 transition-colors duration-300 ${
                fixed === option.value
                  ? option.value
                    ? "bg-brand text-white shadow-[0_8px_18px_-8px_rgb(28_43_248/0.8)]"
                    : "bg-leak text-white shadow-[0_8px_18px_-8px_rgb(207_47_29/0.8)]"
                  : "text-ink-soft hover:text-ink"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <ol className="grid p-6 sm:p-8 lg:grid-cols-6 lg:p-10 lg:pt-9">
        {leakSteps.map((step, index) => {
          const changed = Boolean(step.fix);
          const shown = fixed && step.fix ? step.fix : step;
          const Icon = (fixed ? fixIcons : leakIcons)[index];
          const last = index === leakSteps.length - 1;
          const nextChanged = Boolean(leakSteps[index + 1]?.fix);
          const tone = !changed ? "plain" : fixed ? "fixed" : step.end ? "end" : "leak";

          return (
            <li
              key={step.title}
              data-reveal
              style={delay(index * 110)}
              className="relative grid grid-cols-[3rem_1fr] gap-x-4 pb-7 last:pb-0 lg:block lg:pr-4 lg:pb-0"
            >
              {/* Connector to the next step: vertical on phones, horizontal on desktop. */}
              {!last && (
                <span
                  aria-hidden
                  className={`draw absolute top-12 left-[1.4375rem] h-[calc(100%-3rem)] w-0.5 rounded transition-colors duration-500 lg:top-[1.4375rem] lg:left-12 lg:h-0.5 lg:w-[calc(100%-3rem)] ${
                    !(changed || nextChanged)
                      ? "bg-[#c9ced8]"
                      : fixed
                        ? "bg-brand/50"
                        : "bg-leak/35"
                  }`}
                />
              )}
              <span
                className={`relative grid size-12 place-items-center rounded-2xl transition-[background-color,color,box-shadow] duration-500 ${
                  {
                    plain: "bg-white text-ink shadow-card outline outline-1 outline-ink/5",
                    leak: "bg-leak text-white shadow-[0_10px_24px_-10px_rgb(207_47_29/0.8)]",
                    end: "bg-ink text-white",
                    fixed: "bg-brand text-white shadow-[0_10px_24px_-10px_rgb(28_43_248/0.8)]",
                  }[tone]
                }`}
              >
                <Icon key={String(fixed)} className="swap size-5.5" strokeWidth={2} />
              </span>
              <div key={String(fixed && changed)} className={`lg:mt-5 ${changed ? "swap" : ""}`}>
                <p className="flex items-center gap-2 text-[0.8125rem] font-semibold text-muted">
                  {two(index)}
                  {changed && !(step.end && !fixed) && (
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[0.6875rem] font-bold tracking-wider uppercase ${
                        fixed ? "bg-brand-soft text-brand" : "bg-leak-soft text-leak"
                      }`}
                    >
                      {fixed ? "Fixed" : "Leak"}
                    </span>
                  )}
                </p>
                <h3 className="mt-1 text-lg leading-snug font-bold">{shown.title}</h3>
                <p className="mt-1 text-[0.9375rem] leading-snug text-muted">{shown.note}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <p
        key={String(fixed)}
        className="swap flex items-center gap-3 border-t border-ink/5 bg-white px-6 py-5 font-display text-lg leading-snug font-bold tracking-tight sm:px-8 lg:px-10 lg:text-xl"
      >
        <span
          className={`grid size-8 shrink-0 place-items-center rounded-full text-white ${fixed ? "bg-brand" : "bg-leak"}`}
        >
          {fixed ? <Check className="size-4" /> : <Cross className="size-4" />}
        </span>
        {fixed
          ? "We bridge the gap between ad clicks and booked chairs."
          : "The budget is spent, and everyone blames the leads."}
      </p>
    </div>
  );
}
