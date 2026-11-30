"use client";

import {
  CalendarCheck,
  ClipboardCheck,
  MessageSquareText,
  PhoneCall,
  RotateCcw,
  type LucideIcon,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { trackOnce } from "@/lib/tracking";

type Step = {
  time: string;
  icon: LucideIcon;
  title: string;
  note: string;
  tone?: "call" | "booked";
};

const steps: Step[] = [
  {
    time: "0:00",
    icon: ClipboardCheck,
    title: "New lead captured",
    note: "Form submitted on your landing page",
  },
  {
    time: "0:30",
    icon: MessageSquareText,
    title: "Instant SMS sent",
    note: "“Thanks for reaching out! We’ll call you in the next couple of minutes.”",
  },
  {
    time: "< 2:00",
    icon: PhoneCall,
    title: "Live call from our team",
    note: "Intent & insurance check",
    tone: "call",
  },
  {
    time: "Done",
    icon: CalendarCheck,
    title: "Consultation booked",
    note: "Synced to your schedule",
    tone: "booked",
  },
];

const STEP_MS = 1100;

/**
 * Phone mock that plays one lead's first two minutes: each step lands in turn
 * when the phone scrolls into view, and can be replayed.
 */
export function LeadJourney() {
  // Server-rendered with every step visible, so the phone is never empty without JS.
  const [shown, setShown] = useState(steps.length);
  const [playing, setPlaying] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  const play = useCallback(() => {
    setShown(0);
    setPlaying(true);
  }, []);

  // Start the first time the phone is properly on screen.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;
        started.current = true;
        play();
        observer.disconnect();
      },
      { threshold: 0.45 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, [play]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(
      () => {
        if (shown >= steps.length) setPlaying(false);
        else setShown((current) => current + 1);
      },
      shown === 0 ? 450 : STEP_MS,
    );
    return () => window.clearTimeout(timer);
  }, [playing, shown]);

  const done = shown >= steps.length && !playing;

  return (
    <div ref={rootRef} data-reveal="scale" className="relative mx-auto w-full max-w-[22rem]">
      <div aria-hidden className="absolute -inset-8 -z-10 rounded-full bg-brand/40 blur-3xl" />
      <div className="rounded-[2.5rem] bg-white/10 p-2.5 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] outline outline-1 outline-white/20 backdrop-blur">
        <div className="rounded-[2rem] bg-[#0d1330] p-4 pb-5">
          <div className="mb-3 flex items-center justify-between px-1 text-xs font-semibold text-white/60">
            <span>Speed-to-lead</span>
            <span className="flex items-center gap-1.5 text-emerald-300">
              <span className="size-2 animate-ping-soft rounded-full bg-emerald-400" />
              Live
            </span>
          </div>
          {/* Two-minute window filling up as the steps land. */}
          <div className="mb-4 px-1">
            <div className="h-1 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-emerald-400 transition-[width] duration-1000 ease-linear"
                style={{ width: `${(Math.min(shown, steps.length) / steps.length) * 100}%` }}
              />
            </div>
            <div className="mt-1.5 flex justify-between text-[0.625rem] font-semibold text-white/40">
              <span>0:00</span>
              <span>2:00</span>
            </div>
          </div>
          <ol className="grid min-h-[17.5rem] content-start gap-3">
            {steps.map((step, index) => {
              const visible = index < shown;
              const booked = step.tone === "booked";
              return (
                <li
                  key={step.title}
                  className={`flex gap-3 rounded-2xl p-3 transition-[opacity,transform] duration-500 ease-out ${
                    visible ? "opacity-100" : "translate-y-3 scale-95 opacity-0"
                  } ${booked ? "bg-white text-ink" : "bg-white/[0.08] outline outline-1 outline-white/10"}`}
                >
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-xl ${
                      booked
                        ? "bg-cta text-cta-ink"
                        : step.tone === "call"
                          ? "bg-emerald-400/20 text-emerald-300"
                          : "bg-white/10 text-white"
                    }`}
                  >
                    <step.icon className="size-4.5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="text-[0.9375rem] leading-tight font-semibold">
                        {step.title}
                      </span>
                      <span
                        className={`shrink-0 text-xs font-semibold ${booked ? "text-win" : "text-brand-on-dark"}`}
                      >
                        {step.time}
                      </span>
                    </span>
                    <span
                      className={`mt-0.5 block text-[0.8125rem] leading-snug ${booked ? "text-muted" : "text-white/60"}`}
                    >
                      {step.note}
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-center gap-4 text-xs text-white/45">
        <span>Illustrative lead journey</span>
        <button
          type="button"
          onClick={() => {
            play();
            trackOnce("LeadJourneyReplay");
          }}
          disabled={!done}
          className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full bg-white/10 px-3 font-semibold text-white/80 transition-colors hover:bg-white/20 disabled:cursor-default disabled:opacity-40"
        >
          <RotateCcw className="size-3.5" />
          Replay
        </button>
      </div>
    </div>
  );
}
