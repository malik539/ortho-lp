"use client";

import { useEffect, useId, useRef, useState } from "react";
import { adBudgets, practiceTypes } from "@/lib/content";
import { site } from "@/lib/site";
import { getAttribution, identify, newEventId, track } from "@/lib/tracking";
import { ArrowLeft, ArrowRight, Check } from "./icons";

type Fields = {
  practiceType: string;
  monthlyAdSpend: string;
  fullName: string;
  practiceName: string;
  email: string;
  phone: string;
};

type FieldErrors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = {
  practiceType: "",
  monthlyAdSpend: "",
  fullName: "",
  practiceName: "",
  email: "",
  phone: "",
};

const QUESTION_STEPS = 3;

function validate(fields: Fields): FieldErrors {
  const errors: FieldErrors = {};
  if (fields.fullName.trim().length < 2) errors.fullName = "Enter your name.";
  if (fields.practiceName.trim().length < 2) errors.practiceName = "Enter your practice name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim()))
    errors.email = "Enter a valid email address.";
  if (fields.phone.replace(/\D/g, "").length < 10)
    errors.phone = "Enter a 10-digit phone number.";
  return errors;
}

function calendarSrc(fields: Fields): string {
  if (!site.calendarUrl) return "";
  try {
    const url = new URL(site.calendarUrl);
    const [first, ...rest] = fields.fullName.trim().split(/\s+/);
    // Prefill for Calendly (name/email) and GHL-style calendars (first_name/last_name/phone).
    url.searchParams.set("name", fields.fullName.trim());
    url.searchParams.set("first_name", first ?? "");
    url.searchParams.set("last_name", rest.join(" "));
    url.searchParams.set("email", fields.email.trim());
    url.searchParams.set("phone", fields.phone.trim());
    return url.toString();
  } catch {
    return site.calendarUrl;
  }
}

/**
 * Three-step strategy-call form. The first two steps are single taps, so the
 * visitor has already committed by the time contact details are asked for.
 *
 * @param location where this instance sits on the page; sent with every event.
 */
export function LeadForm({ location }: { location: string }) {
  const [step, setStep] = useState(0);
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");
  const [honeypot, setHoneypot] = useState("");

  const started = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const id = useId();

  // Move focus with the step so keyboard and screen-reader users follow along,
  // but never on first render (the hero form must not steal focus on load).
  useEffect(() => {
    if (moved.current) headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  // Calendly announces a completed booking to the parent page.
  useEffect(() => {
    if (step !== QUESTION_STEPS || !site.calendarUrl) return;
    const onMessage = (event: MessageEvent) => {
      if (!/^https:\/\/([a-z0-9-]+\.)*calendly\.com$/.test(event.origin)) return;
      if (event.data?.event === "calendly.event_scheduled") {
        track("Schedule", { form_location: location });
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [step, location]);

  const goTo = (next: number) => {
    moved.current = true;
    setStep(next);
  };

  const choose = (key: "practiceType" | "monthlyAdSpend", value: string) => {
    if (!started.current) {
      started.current = true;
      track("FormStart", { form_location: location });
    }
    setFields((current) => ({ ...current, [key]: value }));
    track("FormStep", { form_location: location, step: step + 1, [key]: value });
    goTo(step + 1);
  };

  const update = (key: keyof Fields) => (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setFields((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(fields);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(`${id}-${firstInvalid}`)?.focus();
      return;
    }

    setStatus("sending");
    const eventId = newEventId();
    try {
      // The static preview has no server; walk through the flow without sending anything.
      if (!site.staticPreview) {
        const response = await fetch("/api/lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...fields,
            company_website: honeypot,
            formLocation: location,
            eventId,
            attribution: getAttribution(),
          }),
        });
        if (!response.ok) throw new Error(`lead endpoint responded ${response.status}`);
      }

      const [firstName, ...rest] = fields.fullName.trim().split(/\s+/);
      identify(site.metaPixelId, {
        email: fields.email,
        phone: fields.phone,
        firstName: firstName ?? "",
        lastName: rest.join(" "),
      });
      track(
        "Lead",
        {
          form_location: location,
          practice_type: fields.practiceType,
          monthly_ad_spend: fields.monthlyAdSpend,
        },
        eventId,
      );
      setStatus("idle");
      goTo(QUESTION_STEPS);
    } catch {
      setStatus("failed");
    }
  };

  const firstName = fields.fullName.trim().split(/\s+/)[0];

  if (step === QUESTION_STEPS) {
    const src = calendarSrc(fields);
    return (
      <div aria-live="polite">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-win text-white">
            <Check className="size-4" />
          </span>
          <div>
            <h3
              ref={headingRef}
              tabIndex={-1}
              className="text-lg leading-tight font-bold outline-none sm:text-xl"
            >
              {src ? `Last step, ${firstName} — pick a time.` : `Got it, ${firstName}.`}
            </h3>
            <p className="mt-1 text-[0.9375rem] text-muted">
              {src
                ? "Choose a slot below to lock in your strategy call."
                : "We’ll reach out shortly to schedule your strategy call. Have your current CPA handy."}
            </p>
          </div>
        </div>
        {src && (
          <iframe
            src={src}
            title="Choose a time for your strategy call"
            className="mt-5 h-[620px] w-full rounded-xl border border-line"
          />
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between text-[0.8125rem] font-medium text-muted">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            className="-ml-1 inline-flex min-h-8 cursor-pointer items-center gap-1 rounded px-1 hover:text-ink"
          >
            <ArrowLeft className="size-3.5" />
            Back
          </button>
        ) : (
          <span>3 quick questions</span>
        )}
        <span aria-hidden>
          {step + 1} / {QUESTION_STEPS}
        </span>
      </div>
      <div
        className="mt-2 h-1 overflow-hidden rounded-full bg-line"
        role="progressbar"
        aria-label="Form progress"
        aria-valuemin={1}
        aria-valuemax={QUESTION_STEPS}
        aria-valuenow={step + 1}
      >
        <div
          className="h-full rounded-full bg-brand transition-[width] duration-500 ease-out"
          style={{ width: `${((step + 1) / QUESTION_STEPS) * 100}%` }}
        />
      </div>

      {step === 0 && (
        <fieldset className="mt-5">
          <legend className="contents">
            <h3
              ref={headingRef}
              tabIndex={-1}
              className="text-lg leading-tight font-bold outline-none sm:text-xl"
            >
              What kind of practice do you run?
            </h3>
          </legend>
          <div className="mt-4 grid gap-2.5">
            {practiceTypes.map((option) => (
              <OptionButton
                key={option.id}
                label={option.label}
                selected={fields.practiceType === option.id}
                onClick={() => choose("practiceType", option.id)}
              />
            ))}
          </div>
        </fieldset>
      )}

      {step === 1 && (
        <fieldset className="mt-5">
          <legend className="contents">
            <h3
              ref={headingRef}
              tabIndex={-1}
              className="text-lg leading-tight font-bold outline-none sm:text-xl"
            >
              What’s your monthly ad budget?
            </h3>
          </legend>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            {adBudgets.map((option, index) => (
              <OptionButton
                key={option.id}
                label={option.label}
                selected={fields.monthlyAdSpend === option.id}
                onClick={() => choose("monthlyAdSpend", option.id)}
                compact
                className={index === adBudgets.length - 1 ? "col-span-2" : ""}
              />
            ))}
          </div>
        </fieldset>
      )}

      {step === 2 && (
        <form onSubmit={submit} noValidate className="mt-5">
          <h3
            ref={headingRef}
            tabIndex={-1}
            className="text-lg leading-tight font-bold outline-none sm:text-xl"
          >
            Where should we reach you?
          </h3>
          <div className="mt-4 grid gap-3">
            <Field
              id={`${id}-fullName`}
              label="Your name"
              autoComplete="name"
              value={fields.fullName}
              onChange={update("fullName")}
              error={errors.fullName}
            />
            <Field
              id={`${id}-practiceName`}
              label="Practice name"
              autoComplete="organization"
              value={fields.practiceName}
              onChange={update("practiceName")}
              error={errors.practiceName}
            />
            <Field
              id={`${id}-email`}
              label="Work email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={fields.email}
              onChange={update("email")}
              error={errors.email}
            />
            <Field
              id={`${id}-phone`}
              label="Mobile phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={fields.phone}
              onChange={update("phone")}
              error={errors.phone}
            />
            {/* Honeypot: hidden from people, tempting for bots. */}
            <input
              type="text"
              name="company_website"
              value={honeypot}
              onChange={(event) => setHoneypot(event.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="absolute -left-[9999px] size-px opacity-0"
            />
          </div>

          <button type="submit" disabled={status === "sending"} className="btn-cta mt-4 w-full">
            {status === "sending"
              ? "Sending…"
              : site.calendarUrl
                ? "See available times"
                : "Request my strategy call"}
            {status !== "sending" && <ArrowRight />}
          </button>

          {status === "failed" && (
            <p role="alert" className="mt-3 text-sm font-medium text-leak">
              That didn’t go through. Check your connection and try again.
            </p>
          )}

          <p className="mt-3 text-xs leading-relaxed text-muted">
            By submitting, you agree we may contact you about your request.{" "}
            <a href={site.privacyUrl} target="_blank" rel="noopener" className="underline">
              Privacy policy
            </a>
            .
          </p>
        </form>
      )}
    </div>
  );
}

function OptionButton({
  label,
  selected,
  onClick,
  compact = false,
  className = "",
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
  /** Centered label with no arrow, for options that sit side by side. */
  compact?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`group flex min-h-13 cursor-pointer items-center gap-2 rounded-xl border font-semibold transition-[border-color,background-color,box-shadow,transform] duration-200 active:scale-[0.985] ${
        compact ? "justify-center px-2 text-center text-[0.9375rem]" : "justify-between px-4 text-left text-base"
      } ${
        selected
          ? "border-brand bg-brand-soft text-brand shadow-[0_0_0_3px_var(--color-brand-soft)]"
          : "border-[#c9ced8] bg-white shadow-[0_1px_2px_rgb(11_16_32/0.05)] hover:border-brand hover:bg-brand-soft hover:shadow-[0_0_0_3px_var(--color-brand-soft)]"
      } ${className}`}
    >
      {label}
      {!compact && (
        <ArrowRight className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
      )}
    </button>
  );
}

function Field({
  id,
  label,
  error,
  ...input
}: {
  id: string;
  label: string;
  error?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className="field"
        {...input}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-leak">
          {error}
        </p>
      )}
    </div>
  );
}
