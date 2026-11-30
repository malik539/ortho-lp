"use client";

import {
  BarChart3,
  CalendarCheck,
  Check,
  Heart,
  Mail,
  MessageCircle,
  MessageSquareText,
  MousePointerClick,
  PhoneCall,
  Play,
  RefreshCw,
  Send,
  Smile,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { pipeline } from "@/lib/content";
import { trackOnce } from "@/lib/tracking";

const AUTOPLAY_MS = 4200;
const two = (n: number) => String(n + 1).padStart(2, "0");
const firstAfterClick = pipeline.findIndex((stage) => stage.afterClick);

/**
 * The eight stages as an explorable walkthrough: pick a stage, see what it
 * looks like and the target we manage it to. It plays through on its own
 * while on screen, until the visitor takes over.
 */
export function PipelineExplorer() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const tookOver = useRef(false);

  // Autoplay only while the explorer is actually on screen.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => setAuto(entry.isIntersecting && !tookOver.current),
      { threshold: 0.35 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!auto) return;
    const timer = window.setTimeout(
      () => setActive((current) => (current + 1) % pipeline.length),
      AUTOPLAY_MS,
    );
    return () => window.clearTimeout(timer);
  }, [auto, active]);

  // Keep the active chip in view on phones, without moving the page itself.
  useEffect(() => {
    const rail = railRef.current;
    const tab = rail?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    if (!rail || !tab || rail.scrollWidth <= rail.clientWidth) return;
    rail.scrollTo({
      left: tab.offsetLeft - (rail.clientWidth - tab.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);

  const select = (index: number) => {
    tookOver.current = true;
    setAuto(false);
    setActive(index);
    trackOnce("PipelineExplore");
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + pipeline.length) % pipeline.length;
    select(next);
    railRef.current?.querySelector<HTMLElement>(`[data-index="${next}"]`)?.focus();
  };

  const stage = pipeline[active];
  const Visual = visuals[active];

  return (
    <div
      ref={rootRef}
      data-reveal
      className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-[21rem_1fr] lg:gap-5"
    >
      <div
        ref={railRef}
        role="tablist"
        aria-label="Acquisition stages"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="relative -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:grid lg:gap-1.5 lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {pipeline.map((item, index) => {
          const selected = index === active;
          return (
            <div key={item.title} className="contents">
              {(index === 0 || index === firstAfterClick) && (
                <p
                  className={`hidden text-xs font-bold tracking-wider uppercase lg:block ${
                    index === 0 ? "mb-1 text-muted" : "mt-3 mb-1 text-brand"
                  }`}
                >
                  {index === 0 ? "Where most agencies stop" : "After the click: we keep going"}
                </p>
              )}
              <button
                type="button"
                role="tab"
                id={`stage-tab-${index}`}
                data-index={index}
                aria-selected={selected}
                aria-controls="stage-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => select(index)}
                className={`relative flex shrink-0 cursor-pointer items-center gap-3 overflow-hidden rounded-2xl px-4 py-3 text-left transition-[background-color,color,box-shadow] duration-300 lg:w-full ${
                  selected
                    ? "bg-brand text-white shadow-[0_14px_30px_-14px_rgb(28_43_248/0.9)]"
                    : "bg-white text-ink shadow-card outline outline-1 outline-ink/5 hover:bg-brand-soft"
                }`}
              >
                <span
                  className={`text-[0.8125rem] font-semibold ${selected ? "text-white/70" : "text-muted"}`}
                >
                  {two(index)}
                </span>
                <span className="font-display text-base leading-tight font-bold tracking-tight whitespace-nowrap lg:flex-1 lg:text-[1.0625rem]">
                  {item.title}
                </span>
                <span
                  className={`hidden text-sm font-semibold whitespace-nowrap lg:block ${selected ? "text-white/85" : "text-brand"}`}
                >
                  {item.metric}
                </span>
                {selected && auto && (
                  <span
                    aria-hidden
                    key={active}
                    className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-white/70"
                    style={{ animation: `tab-progress ${AUTOPLAY_MS}ms linear both` }}
                  />
                )}
              </button>
            </div>
          );
        })}
      </div>

      <div
        id="stage-panel"
        role="tabpanel"
        aria-labelledby={`stage-tab-${active}`}
        className="relative grid overflow-hidden rounded-3xl bg-white shadow-lift outline outline-1 outline-ink/5 sm:grid-cols-[1fr_1.15fr]"
      >
        <div key={`copy-${active}`} className="swap flex flex-col p-6 sm:p-8 lg:p-9">
          <p
            className={`self-start rounded-full px-3 py-1 text-xs font-bold tracking-wider uppercase ${
              stage.afterClick ? "bg-brand text-white" : "bg-paper text-muted"
            }`}
          >
            {stage.afterClick ? "After the click" : "Before the click"}
          </p>
          <h3 className="mt-4 text-2xl leading-tight font-bold sm:text-3xl">{stage.title}</h3>
          <p className="mt-2 text-ink-soft">{stage.detail}</p>
          <p className="mt-auto pt-6">
            <span className="block font-display text-4xl leading-none font-extrabold tracking-tight text-brand sm:text-5xl">
              {stage.metric}
            </span>
            <span className="mt-1.5 block text-sm font-medium text-muted">
              {stage.metricLabel}
            </span>
          </p>
        </div>
        <div
          aria-hidden
          className="relative grid min-h-[17rem] place-items-center overflow-hidden bg-paper p-6 sm:min-h-[24rem]"
        >
          <div className="grid-lines" />
          <div key={`visual-${active}`} className="swap relative w-full max-w-[19rem]">
            <Visual />
          </div>
          <p className="absolute right-4 bottom-3 text-[0.6875rem] font-medium text-muted/70">
            Illustration
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Stage illustrations (decorative, hidden from screen readers) ---------- */

const mock = "rounded-2xl bg-white shadow-card outline outline-1 outline-ink/5";
const line = "h-2 rounded-full bg-[#dfe3ea]";

function AdVisual() {
  return (
    <div className={`${mock} overflow-hidden`}>
      <div className="flex items-center gap-2.5 p-3">
        <span className="grid size-8 place-items-center rounded-full bg-brand text-white">
          <Smile className="size-4.5" />
        </span>
        <span className="leading-tight">
          <span className="block text-[0.8125rem] font-semibold">Your practice</span>
          <span className="block text-[0.6875rem] text-muted">Sponsored</span>
        </span>
      </div>
      <div className="relative grid h-32 place-items-center bg-[linear-gradient(135deg,#1c2bf8,#6f7bff)] text-white">
        <Smile className="size-14 opacity-90" strokeWidth={1.5} />
        <span className="absolute bottom-2 left-2 rounded-md bg-ink/55 px-1.5 py-0.5 text-[0.625rem] font-semibold">
          0:15
        </span>
      </div>
      <div className="flex items-center justify-between gap-3 p-3">
        <span className="leading-tight">
          <span className="block text-[0.8125rem] font-semibold">Book your smile consult</span>
          <span className="block text-[0.6875rem] text-muted">Braces &amp; clear aligners</span>
        </span>
        <span className="rounded-lg bg-cta px-2.5 py-1.5 text-[0.6875rem] font-bold text-cta-ink">
          Book now
        </span>
      </div>
      <div className="flex gap-4 border-t border-line px-3 py-2 text-muted">
        <Heart className="size-4" />
        <MessageCircle className="size-4" />
        <Send className="size-4" />
      </div>
    </div>
  );
}

function CreativeVisual() {
  const tiles = [
    { label: "Video hook", rotate: "-rotate-6", bg: "bg-[linear-gradient(160deg,#0b1020,#1c2bf8)]", top: "top-6", left: "left-0" },
    { label: "Doctor reel", rotate: "rotate-0", bg: "bg-[linear-gradient(160deg,#1c2bf8,#8f98ff)]", top: "top-0", left: "left-[5.75rem]" },
    { label: "Before / after", rotate: "rotate-6", bg: "bg-[linear-gradient(160deg,#ff7a1a,#ffb37a)]", top: "top-6", left: "left-[11.5rem]" },
  ];
  return (
    <div className="relative mx-auto h-56 w-[19rem]">
      {tiles.map((tile) => (
        <div
          key={tile.label}
          className={`absolute ${tile.top} ${tile.left} ${tile.rotate} flex h-44 w-28 flex-col justify-between rounded-2xl p-2.5 text-white shadow-[0_18px_30px_-14px_rgb(11_16_32/0.6)] ${tile.bg}`}
        >
          <span className="grid size-8 place-items-center self-end rounded-full bg-white/25 backdrop-blur">
            <Play className="size-3.5 fill-white" />
          </span>
          <span className="text-[0.75rem] leading-tight font-bold">{tile.label}</span>
        </div>
      ))}
    </div>
  );
}

function LandingVisual() {
  return (
    <div className="mx-auto w-44 rounded-[1.75rem] bg-ink p-2 shadow-[0_24px_40px_-18px_rgb(11_16_32/0.7)]">
      <div className="rounded-[1.375rem] bg-white p-3.5">
        <div className="h-2 w-10 rounded-full bg-brand" />
        <div className="mt-4 h-3 w-full rounded-full bg-ink" />
        <div className="mt-1.5 h-3 w-3/4 rounded-full bg-ink" />
        <div className={`${line} mt-3 w-full`} />
        <div className={`${line} mt-1.5 w-2/3`} />
        <div className="mt-4 grid gap-1.5">
          <div className="h-6 rounded-md border border-[#c9ced8]" />
          <div className="h-6 rounded-md border border-[#c9ced8]" />
        </div>
        <div className="mt-2.5 flex h-7 items-center justify-center gap-1 rounded-md bg-cta text-[0.625rem] font-bold text-cta-ink">
          Book my consult <MousePointerClick className="size-3" />
        </div>
        <p className="mt-3 text-center text-[0.5625rem] font-semibold text-muted">
          One page · one action
        </p>
      </div>
    </div>
  );
}

function CrmVisual() {
  const columns = [
    { name: "New", cards: 3, tone: "bg-[#dfe3ea]" },
    { name: "Contacted", cards: 2, tone: "bg-[#c7cdfd]" },
    { name: "Booked", cards: 2, tone: "bg-brand" },
    { name: "Showed", cards: 1, tone: "bg-win" },
  ];
  return (
    <div className={`${mock} p-3`}>
      <p className="mb-2.5 flex items-center gap-1.5 text-[0.75rem] font-bold">
        <RefreshCw className="size-3.5 text-brand" /> SmileHub pipeline
      </p>
      <div className="grid grid-cols-4 gap-1.5">
        {columns.map((column) => (
          <div key={column.name} className="rounded-lg bg-paper p-1.5">
            <p className="mb-1.5 text-[0.5625rem] font-bold text-muted">{column.name}</p>
            <div className="grid gap-1">
              {Array.from({ length: column.cards }, (_, index) => (
                <div key={index} className="rounded-md bg-white p-1.5 shadow-[0_1px_2px_rgb(11_16_32/0.08)]">
                  <div className={`h-1.5 w-5 rounded-full ${column.tone}`} />
                  <div className={`${line} mt-1 !h-1 w-full`} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FollowUpVisual() {
  return (
    <div className="grid gap-2.5">
      <div className={`${mock} flex items-center gap-2.5 p-3`}>
        <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-paper text-ink">
          <MessageSquareText className="size-4" />
        </span>
        <span className="flex-1 text-[0.75rem] leading-tight">
          <span className="block font-semibold">New lead</span>
          <span className="block text-muted">Form submitted</span>
        </span>
        <span className="text-[0.6875rem] font-semibold text-muted">0:00</span>
      </div>
      <div className="ml-8 rounded-2xl rounded-br-md bg-brand p-3 text-[0.8125rem] leading-snug text-white shadow-[0_14px_26px_-14px_rgb(28_43_248/0.9)]">
        Thanks for reaching out! We’ll call you in the next couple of minutes.
        <span className="mt-1 block text-right text-[0.625rem] font-semibold text-white/70">
          SMS · 0:30
        </span>
      </div>
      <div className={`${mock} mr-8 flex items-center gap-2.5 p-3`}>
        <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
          <Mail className="size-4" />
        </span>
        <span className="flex-1">
          <span className={`${line} block w-4/5`} />
          <span className={`${line} mt-1.5 block w-1/2`} />
        </span>
        <span className="text-[0.6875rem] font-semibold text-muted">Email</span>
      </div>
    </div>
  );
}

function CallVisual() {
  const bars = [0.5, 0.9, 0.6, 1, 0.7, 0.4, 0.85, 0.55, 0.95, 0.65, 0.45, 0.8];
  return (
    <div className={`${mock} p-4`}>
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-full bg-win text-white shadow-[0_0_0_6px_var(--color-win-soft)]">
          <PhoneCall className="size-5" />
        </span>
        <span className="leading-tight">
          <span className="block text-sm font-bold">Live call</span>
          <span className="block text-[0.75rem] text-muted">Dental-trained agent</span>
        </span>
      </div>
      <div className="mt-4 flex h-10 items-center justify-center gap-1">
        {bars.map((height, index) => (
          <span
            key={index}
            className="w-1.5 rounded-full bg-brand"
            style={{
              height: `${height * 100}%`,
              animation: `wave 1.1s ease-in-out ${index * 90}ms infinite`,
            }}
          />
        ))}
      </div>
      <ul className="mt-4 grid gap-1.5 text-[0.75rem] font-medium">
        {["Treatment goals", "Insurance", "Objections handled"].map((item) => (
          <li key={item} className="flex items-center gap-2">
            <span className="grid size-4 place-items-center rounded-full bg-win-soft text-win">
              <Check className="size-2.5" strokeWidth={3} />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function CalendarVisual() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  // 1 = existing appointment, 2 = the newly booked consultation.
  const slots = [
    [1, 0, 1, 0, 1],
    [0, 1, 2, 1, 0],
    [1, 0, 0, 1, 1],
    [0, 1, 1, 0, 0],
  ];
  return (
    <div className={`${mock} p-3.5`}>
      <p className="mb-3 flex items-center gap-1.5 text-[0.75rem] font-bold">
        <CalendarCheck className="size-3.5 text-brand" /> Your schedule
      </p>
      <div className="grid grid-cols-5 gap-1.5 text-center">
        {days.map((day) => (
          <span key={day} className="text-[0.625rem] font-semibold text-muted">
            {day}
          </span>
        ))}
        {slots.flat().map((slot, index) =>
          slot === 2 ? (
            <span
              key={index}
              className="grid h-8 place-items-center rounded-md bg-cta text-[0.5rem] leading-none font-bold text-cta-ink shadow-[0_8px_16px_-6px_rgb(255_122_26/0.9)]"
            >
              New consult
            </span>
          ) : (
            <span
              key={index}
              className={`h-8 rounded-md ${slot ? "bg-[#dfe3ea]" : "border border-dashed border-[#d5d9e2]"}`}
            />
          ),
        )}
      </div>
    </div>
  );
}

function ReportVisual() {
  const rows = [
    { label: "Leads", width: "100%", tone: "bg-[#c7cdfd]" },
    { label: "Booked", width: "72%", tone: "bg-[#8f98ff]" },
    { label: "Showed", width: "56%", tone: "bg-[#5360fb]" },
    { label: "Started", width: "38%", tone: "bg-brand" },
  ];
  return (
    <div className={`${mock} p-4`}>
      <p className="mb-3 flex items-center gap-1.5 text-[0.75rem] font-bold">
        <BarChart3 className="size-3.5 text-brand" /> Cost at every step
      </p>
      <div className="grid gap-2">
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[3.25rem_1fr] items-center gap-2">
            <span className="text-[0.6875rem] font-semibold text-muted">{row.label}</span>
            <span className={`bar !h-3.5 ${row.tone}`} style={{ width: row.width }} />
          </div>
        ))}
      </div>
      <p className="mt-3.5 flex items-center gap-1.5 rounded-lg bg-brand-soft px-2.5 py-1.5 text-[0.6875rem] font-semibold text-brand">
        <RefreshCw className="size-3" /> Starts fed back to Meta &amp; Google
      </p>
    </div>
  );
}

const visuals = [
  AdVisual,
  CreativeVisual,
  LandingVisual,
  CrmVisual,
  FollowUpVisual,
  CallVisual,
  CalendarVisual,
  ReportVisual,
];
