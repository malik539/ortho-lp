import Image, { type StaticImageData } from "next/image";
import {
  CalendarCheck,
  ClipboardCheck,
  Hourglass,
  MessageSquareText,
  MousePointerClick,
  PhoneCall,
  PhoneMissed,
  Quote,
  ShieldCheck,
  TrendingDown,
  UserX,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties } from "react";
import logo from "@/assets/ortho-logo.png";
import logoOnDark from "@/assets/ortho-logo-dark.png";
import bernstein from "@/assets/clients/bernstein.webp";
import dahar from "@/assets/clients/dahar.webp";
import farrow from "@/assets/clients/farrow.webp";
import holt from "@/assets/clients/holt.webp";
import kangaroo from "@/assets/clients/kangaroo-smiles.webp";
import markovitz from "@/assets/clients/markovitz.webp";
import plaza from "@/assets/clients/plaza.png";
import redmond from "@/assets/clients/redmond.webp";
import southFlorida from "@/assets/clients/south-florida.webp";
import wisdomTooth from "@/assets/clients/wisdom-tooth.webp";
import wowSmiles from "@/assets/clients/wow-smiles.webp";
import zaidi from "@/assets/clients/zaidi.webp";
import {
  callCenterPoints,
  callSteps,
  caseStudies,
  comparison,
  faqs,
  finalTrust,
  leakSteps,
  pipeline,
  stats,
  testimonials,
} from "@/lib/content";
import { site } from "@/lib/site";
import { CtaButton } from "./booking";
import { FounderVideo } from "./founder-video";
import { Check, Cross, Plus } from "./icons";
import { LeadForm } from "./lead-form";
import { Count } from "./scroll-effects";

const clients: { src: StaticImageData; name: string }[] = [
  { src: holt, name: "Holt Orthodontics" },
  { src: farrow, name: "Farrow Orthodontics" },
  { src: kangaroo, name: "Kangaroo Smiles Pediatric Dentistry & Orthodontics" },
  { src: bernstein, name: "Bernstein Orthodontics" },
  { src: dahar, name: "Dahar Orthodontics" },
  { src: markovitz, name: "Markovitz Orthodontics" },
  { src: plaza, name: "Plaza Dentistry" },
  { src: redmond, name: "Redmond Family Smiles" },
  { src: southFlorida, name: "South Florida Dental Center" },
  { src: wisdomTooth, name: "Wisdom Tooth Central" },
  { src: wowSmiles, name: "WOW Smiles" },
  { src: zaidi, name: "Zaidi Orthodontics" },
];

const leakIcons: LucideIcon[] = [
  MousePointerClick,
  ClipboardCheck,
  Hourglass,
  PhoneMissed,
  UserX,
  TrendingDown,
];

const two = (n: number) => String(n + 1).padStart(2, "0");

/** Stagger helper: sets the delay used by `.enter`, `[data-reveal]` and `.draw`. */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function Header() {
  return (
    <header
      data-header
      className="relative top-0 z-30 border-b border-transparent transition-[background-color,border-color,box-shadow] duration-300 data-scrolled:border-line data-scrolled:bg-white/85 data-scrolled:shadow-[0_8px_30px_-18px_rgb(11_16_32/0.35)] data-scrolled:backdrop-blur-md lg:sticky"
    >
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Image src={logo} alt="Ortho Marketing" priority className="h-7 w-auto" />
        <nav aria-label="On this page" className="hidden items-center gap-7 lg:flex">
          {[
            ["How it works", "#how"],
            ["Results", "#results"],
            ["FAQ", "#faq"],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-[0.9375rem] font-medium text-ink-soft transition-colors hover:text-brand"
            >
              {label}
            </a>
          ))}
          <CtaButton
            location="header"
            label="Book a call"
            className="!min-h-10 !rounded-xl !px-4 !py-2 !text-[0.9375rem]"
          />
        </nav>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section className="hero-bg relative -mt-16 overflow-hidden pt-16">
      <div aria-hidden className="grid-lines" />
      <div className="wrap relative grid gap-x-14 gap-y-7 pt-6 pb-14 lg:grid-cols-[minmax(0,1fr)_27rem] lg:pt-16 lg:pb-24">
        <div className="lg:self-end">
          <p className="enter eyebrow">For orthodontists &amp; dentists</p>
          <h1
            className="enter mt-3 text-[clamp(2.25rem,1.1rem+5.4vw,4.625rem)] font-extrabold leading-[0.98]"
            style={delay(60)}
          >
            If your new patient CPA is over{" "}
            <span className="whitespace-nowrap">
              <span className="relative inline-block -rotate-2 rounded-[0.2em] bg-brand px-[0.16em] pb-[0.03em] text-white shadow-[0_14px_32px_-12px_rgb(28_43_248/0.7)]">
                $100
              </span>
              ,
            </span>{" "}
            we should talk.
          </h1>
          <p
            className="enter mt-4 max-w-[34rem] text-[1.0625rem] leading-relaxed text-ink-soft lg:mt-6 lg:text-xl"
            style={delay(140)}
          >
            We turn paid traffic into booked patients: ads, follow-up, live call center and
            scheduling, run by one team.
          </p>
        </div>

        <div className="enter relative lg:row-span-2 lg:self-center" style={delay(220)}>
          {/* Soft halo so the form reads as the brightest thing on the page. */}
          <div
            aria-hidden
            className="absolute -inset-6 -z-10 rounded-[3rem] bg-brand/20 blur-3xl max-lg:hidden"
          />
          <div
            id="book"
            data-cta-anchor
            className="scroll-mt-24 overflow-hidden rounded-3xl bg-white shadow-lift outline outline-1 outline-ink/5"
          >
            <div className="relative flex items-center gap-3.5 overflow-hidden bg-ink px-5 py-4 text-white sm:px-7 sm:py-5">
              <div
                aria-hidden
                className="absolute -top-16 -right-10 size-44 rounded-full bg-brand/60 blur-3xl"
              />
              <span className="relative grid size-11 shrink-0 place-items-center rounded-xl bg-cta text-cta-ink">
                <CalendarCheck className="size-5.5" strokeWidth={2.25} />
              </span>
              <div className="relative">
                <h2 className="text-xl leading-tight font-bold sm:text-[1.375rem]">
                  Book a quick strategy call
                </h2>
                <p className="mt-0.5 text-sm text-white/70 max-sm:hidden">
                  Bring your current CPA. We’ll show you what we’d look at first.
                </p>
              </div>
            </div>
            <div className="p-5 sm:p-7">
              <LeadForm location="hero" />
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 border-t border-line pt-4 text-[0.8125rem] font-medium text-muted">
                {["No sales pressure", "For practice owners only"].map((item) => (
                  <li key={item} className="flex items-center gap-1.5">
                    <ShieldCheck className="size-4 text-win" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <FloatingChip
            icon={PhoneCall}
            label="Every lead called in"
            value="Under 2 minutes"
            className="-top-11 -left-14"
          />
          <FloatingChip
            icon={CalendarCheck}
            label="Consultations"
            value="Booked for you"
            className="-right-10 -bottom-11 [animation-delay:-3.5s]"
          />
        </div>

        <div className="enter lg:self-start" style={delay(300)}>
          <FounderVideo />
          <dl className="grid grid-cols-3 divide-x divide-line rounded-2xl bg-white/75 py-4 shadow-card outline outline-1 outline-ink/5 backdrop-blur [&:not(:first-child)]:mt-6">
            {stats.map((stat) => (
              <div key={stat.label} className="px-3.5 sm:px-6">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-display text-[1.625rem] leading-none font-bold tracking-tight sm:text-[2rem]">
                    {stat.value}
                  </span>
                  <span className="mt-1.5 block text-[0.8125rem] leading-snug text-muted sm:text-sm">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-muted">
            * Client-supplied benchmark. CPA varies by market, offer and follow-up.
          </p>
        </div>
      </div>
    </section>
  );
}

/** Decorative proof chip that hovers beside the hero form on wide screens. */
function FloatingChip({
  icon: Icon,
  label,
  value,
  className,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  className: string;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute hidden animate-float items-center gap-3 rounded-2xl bg-white py-2.5 pr-4 pl-2.5 shadow-[0_18px_40px_-16px_rgb(11_16_32/0.4)] outline outline-1 outline-ink/5 xl:flex ${className}`}
    >
      <span className="grid size-10 place-items-center rounded-xl bg-win-soft text-win">
        <Icon className="size-5" />
      </span>
      <span className="leading-tight">
        <span className="block text-xs font-medium text-muted">{label}</span>
        <span className="block font-display text-[0.9375rem] font-bold">{value}</span>
      </span>
    </div>
  );
}

export function Logos() {
  return (
    <section aria-label="Client practices" className="border-y border-line bg-white py-9 lg:py-11">
      <p className="wrap text-center text-sm font-semibold text-muted">
        Trusted by 90+ orthodontic &amp; dental practices across the country
      </p>
      <div className="group mt-7 overflow-x-auto [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)] [scrollbar-width:none] motion-safe:overflow-hidden">
        <ul className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]">
          {[...clients, ...clients].map((client, index) => {
            const duplicate = index >= clients.length;
            return (
              <li
                key={index}
                aria-hidden={duplicate || undefined}
                className="flex justify-center px-6 lg:px-9"
              >
                <Image
                  src={client.src}
                  alt={duplicate ? "" : client.name}
                  // Tiny files; eager so none pop in blank as the strip scrolls.
                  loading="eager"
                  className="h-11 w-32 object-contain opacity-80 brightness-[0.8] contrast-125 grayscale transition duration-300 hover:opacity-100 hover:brightness-100 hover:contrast-100 hover:grayscale-0"
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Problem() {
  return (
    <section className="py-16 lg:py-28">
      <div className="wrap">
        <div data-reveal className="max-w-[46rem]">
          <p className="eyebrow">Where the budget leaks</p>
          <h2 className="h2 mt-4">
            Getting leads isn’t enough.{" "}
            <span className="text-muted">The whole system has to work.</span>
          </h2>
          <p className="mt-5 text-lg text-ink-soft">
            Most practices think their ads are failing. The real breakdown happens between the
            click and the front desk.
          </p>
        </div>

        <div
          data-reveal
          className="relative mt-10 overflow-hidden rounded-3xl bg-paper outline outline-1 outline-ink/5 lg:mt-14"
        >
          <ol className="grid p-6 sm:p-8 lg:grid-cols-6 lg:p-10">
            {leakSteps.map((step, index) => {
              const Icon = leakIcons[index];
              const last = index === leakSteps.length - 1;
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
                      className={`draw absolute top-12 left-[1.4375rem] h-[calc(100%-3rem)] w-0.5 rounded lg:top-[1.4375rem] lg:left-12 lg:h-0.5 lg:w-[calc(100%-3rem)] ${
                        step.leak || leakSteps[index + 1].leak ? "bg-leak/35" : "bg-[#c9ced8]"
                      }`}
                    />
                  )}
                  <span
                    className={`relative grid size-12 place-items-center rounded-2xl ${
                      step.leak
                        ? "bg-leak text-white shadow-[0_10px_24px_-10px_rgb(207_47_29/0.8)]"
                        : step.end
                          ? "bg-ink text-white"
                          : "bg-white text-ink shadow-card outline outline-1 outline-ink/5"
                    }`}
                  >
                    <Icon className="size-5.5" strokeWidth={2} />
                  </span>
                  <div className="lg:mt-5">
                    <p className="flex items-center gap-2 text-[0.8125rem] font-semibold text-muted">
                      {two(index)}
                      {step.leak && (
                        <span className="rounded-md bg-leak-soft px-1.5 py-0.5 text-[0.6875rem] font-bold tracking-wider text-leak uppercase">
                          Leak
                        </span>
                      )}
                    </p>
                    <h3 className="mt-1 text-lg leading-snug font-bold">{step.title}</h3>
                    <p className="mt-1 text-[0.9375rem] leading-snug text-muted">{step.note}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="flex items-center gap-3 border-t border-ink/5 bg-white px-6 py-5 font-display text-lg leading-snug font-bold tracking-tight sm:px-8 lg:px-10 lg:text-xl">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-white">
              <Check className="size-4" />
            </span>
            We bridge the gap between ad clicks and booked chairs.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Pipeline() {
  const before = pipeline.filter((stage) => !stage.afterClick);
  const after = pipeline.filter((stage) => stage.afterClick);

  return (
    <section id="how" className="scroll-mt-16 bg-paper py-16 lg:py-28">
      <div className="wrap">
        <div data-reveal className="mx-auto max-w-[46rem] text-center">
          <p className="eyebrow">What we run</p>
          <h2 className="h2 mt-4">
            We don’t just run your ads. We run what happens after the click.
          </h2>
          <p className="mt-5 text-lg text-ink-soft">
            Eight stages, one team accountable for all of them.
          </p>
        </div>

        <div className="mt-12 lg:mt-16">
          <p data-reveal className="mb-3 text-sm font-semibold text-muted">
            Where most agencies stop
          </p>
          <ol className="grid gap-2.5 lg:grid-cols-3 lg:gap-3">
            {before.map((stage, index) => (
              <StageCard key={stage.title} stage={stage} number={index} order={index} />
            ))}
          </ol>

          <div
            data-reveal
            className="relative mt-4 overflow-hidden rounded-3xl bg-brand p-3 shadow-[0_30px_70px_-30px_rgb(28_43_248/0.7)] sm:p-4"
          >
            <div
              aria-hidden
              className="absolute -top-24 right-0 size-80 rounded-full bg-white/20 blur-3xl"
            />
            <p className="relative mb-3 flex items-center gap-2 px-1 pt-1 text-sm font-semibold text-white">
              <span className="grid size-6 place-items-center rounded-full bg-white text-brand">
                <MousePointerClick className="size-3.5" strokeWidth={2.5} />
              </span>
              After the click: where we keep going
            </p>
            <ol start={before.length + 1} className="relative grid gap-2.5 lg:grid-cols-5 lg:gap-3">
              {after.map((stage, index) => (
                <StageCard
                  key={stage.title}
                  stage={stage}
                  number={before.length + index}
                  order={index}
                  onBrand
                />
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            Figures are the targets we manage each stage to. Results vary by market.
          </p>
          <CtaButton location="pipeline" className="max-lg:hidden" />
        </div>
      </div>
    </section>
  );
}

function StageCard({
  stage,
  number,
  order,
  onBrand = false,
}: {
  stage: (typeof pipeline)[number];
  number: number;
  /** Position within its row, for the reveal stagger. */
  order: number;
  onBrand?: boolean;
}) {
  return (
    <li
      data-reveal
      style={delay(order * 90)}
      className={`flex items-center justify-between gap-4 rounded-2xl px-4 py-3.5 sm:p-5 lg:block lg:p-6 ${
        onBrand
          ? "bg-white/[0.12] text-white outline outline-1 outline-white/20 backdrop-blur-sm"
          : "card"
      }`}
    >
      <div>
        <p
          className={`text-[0.8125rem] font-semibold ${onBrand ? "text-white/65" : "text-muted"}`}
        >
          {two(number)}
        </p>
        <h3 className="mt-0.5 text-lg leading-snug font-bold">{stage.title}</h3>
        <p className={`text-[0.9375rem] leading-snug ${onBrand ? "text-white/75" : "text-muted"}`}>
          {stage.note}
        </p>
      </div>
      <p
        className={`shrink-0 text-right lg:mt-6 lg:border-t lg:pt-4 lg:text-left ${
          onBrand ? "lg:border-white/20" : "lg:border-line"
        }`}
      >
        <span
          className={`block font-display text-2xl leading-none font-bold tracking-tight whitespace-nowrap lg:text-[1.75rem] ${
            onBrand ? "" : "text-brand"
          }`}
        >
          {stage.metric}
        </span>
        <span
          className={`mt-1 block text-[0.8125rem] font-medium ${onBrand ? "text-white/70" : "text-muted"}`}
        >
          {stage.metricLabel}
        </span>
      </p>
    </li>
  );
}

export function SpeedToLead() {
  return (
    <section className="dark-bg relative overflow-hidden py-16 text-white lg:py-28">
      <div aria-hidden className="grid-lines grid-lines-dark" />
      <div className="wrap relative grid gap-14 lg:grid-cols-[1fr_24rem] lg:items-center lg:gap-20">
        <div data-reveal>
          <p className="eyebrow !text-brand-on-dark">Live call center</p>
          <h2 className="h2 mt-4">And when the lead comes in? We handle that too.</h2>
          <p className="mt-5 text-lg text-white/75">
            Your front desk shouldn’t have to become your marketing department. Our in-house,
            dental-trained team calls every lead and books the consultation for you.
          </p>
          <ul className="mt-7 grid gap-3 max-lg:hidden">
            {callCenterPoints.map((point) => (
              <li key={point} className="flex gap-3 text-white/90">
                <span className="mt-0.5 grid size-5.5 shrink-0 place-items-center rounded-full bg-white/15">
                  <Check className="size-3.5" />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <CtaButton location="speed_to_lead" className="mt-9 max-lg:hidden" />
        </div>

        {/* Illustrated lead journey: each step lands in sequence as the phone scrolls into view. */}
        <div data-reveal="scale" className="relative mx-auto w-full max-w-[22rem]">
          <div
            aria-hidden
            className="absolute -inset-8 -z-10 rounded-full bg-brand/40 blur-3xl"
          />
          <div className="rounded-[2.5rem] bg-white/10 p-2.5 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] outline outline-1 outline-white/20 backdrop-blur">
            <div className="rounded-[2rem] bg-[#0d1330] p-4 pb-5">
              <div className="mb-4 flex items-center justify-between px-1 text-xs font-semibold text-white/60">
                <span>Speed-to-lead</span>
                <span className="flex items-center gap-1.5 text-emerald-300">
                  <span className="size-2 animate-ping-soft rounded-full bg-emerald-400" />
                  Live
                </span>
              </div>
              <ol className="grid gap-3">
                <JourneyStep time="0:00" order={0} icon={ClipboardCheck} title="New lead captured">
                  Form submitted on your landing page
                </JourneyStep>
                <JourneyStep time="0:30" order={1} icon={MessageSquareText} title="Instant SMS sent">
                  “Thanks for reaching out! We’ll call you in the next couple of minutes.”
                </JourneyStep>
                <JourneyStep
                  time="< 2:00"
                  order={2}
                  icon={PhoneCall}
                  title="Live call from our team"
                  tone="call"
                >
                  Intent &amp; insurance check
                </JourneyStep>
                <JourneyStep
                  time="Done"
                  order={3}
                  icon={CalendarCheck}
                  title="Consultation booked"
                  tone="booked"
                >
                  Synced to your schedule
                </JourneyStep>
              </ol>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-white/45">Illustrative lead journey</p>
        </div>
      </div>
    </section>
  );
}

function JourneyStep({
  time,
  order,
  icon: Icon,
  title,
  tone = "default",
  children,
}: {
  time: string;
  order: number;
  icon: LucideIcon;
  title: string;
  tone?: "default" | "call" | "booked";
  children: React.ReactNode;
}) {
  const booked = tone === "booked";
  return (
    <li
      data-reveal="left"
      style={delay(350 + order * 480)}
      className={`flex gap-3 rounded-2xl p-3 ${
        booked ? "bg-white text-ink" : "bg-white/[0.08] outline outline-1 outline-white/10"
      }`}
    >
      <span
        className={`grid size-9 shrink-0 place-items-center rounded-xl ${
          booked
            ? "bg-cta text-cta-ink"
            : tone === "call"
              ? "bg-emerald-400/20 text-emerald-300"
              : "bg-white/10 text-white"
        }`}
      >
        <Icon className="size-4.5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-2">
          <span className="text-[0.9375rem] leading-tight font-semibold">{title}</span>
          <span
            className={`shrink-0 text-xs font-semibold ${booked ? "text-win" : "text-brand-on-dark"}`}
          >
            {time}
          </span>
        </span>
        <span
          className={`mt-0.5 block text-[0.8125rem] leading-snug ${booked ? "text-muted" : "text-white/60"}`}
        >
          {children}
        </span>
      </span>
    </li>
  );
}

export function Comparison() {
  return (
    <section className="py-16 lg:py-28">
      <div className="wrap">
        <div data-reveal className="mx-auto max-w-[46rem] text-center">
          <p className="eyebrow">The difference</p>
          <h2 className="h2 mt-4">Most agencies guess. We run paid acquisition like a science.</h2>
          <p className="mt-5 text-lg text-ink-soft">
            A $20 lead means nothing if your front desk can’t reach them or they never show up.
          </p>
        </div>

        <div data-reveal className="relative mt-12 lg:mt-16">
          {/* Raised brand panel behind our column, like the featured plan in a pricing table. */}
          <div
            aria-hidden
            className="absolute -inset-y-3 right-0 hidden w-[38%] rounded-3xl bg-brand shadow-[0_30px_70px_-28px_rgb(28_43_248/0.75)] md:block"
          />
          <div className="relative overflow-hidden rounded-3xl bg-white shadow-card outline outline-1 outline-ink/5 md:overflow-visible md:bg-transparent md:shadow-none md:outline-0">
            <div
              aria-hidden
              className="hidden grid-cols-[13rem_1fr_38%] text-sm font-semibold md:grid"
            >
              <span />
              <span className="px-6 pb-4 text-muted">Typical agency</span>
              <span className="px-7 pb-4 font-display text-base font-bold tracking-tight text-white">
                Ortho Marketing
              </span>
            </div>
            {comparison.map((row) => (
              <div
                key={row.label}
                className="grid border-t border-line first:border-t-0 md:grid-cols-[13rem_1fr_38%] md:border-t-0"
              >
                <h3 className="px-5 pt-5 font-sans text-[0.8125rem] font-semibold tracking-wider text-muted uppercase md:self-stretch md:border-t md:border-line md:px-0 md:py-5 md:text-[0.9375rem] md:tracking-normal md:text-ink md:normal-case">
                  {row.label}
                </h3>
                <p className="flex gap-2.5 px-5 pt-2.5 text-muted md:border-t md:border-line md:px-6 md:py-5">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-leak-soft text-leak">
                    <Cross className="size-3" />
                  </span>
                  <span>
                    <span className="sr-only">Typical agency: </span>
                    {row.them}
                  </span>
                </p>
                <p className="flex gap-2.5 px-5 pt-2 pb-5 font-semibold md:border-t md:border-white/20 md:px-7 md:py-5 md:text-white">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand text-white md:bg-white md:text-brand">
                    <Check className="size-3" />
                  </span>
                  <span>
                    <span className="sr-only">Ortho Marketing: </span>
                    {row.us}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-6 text-xs text-muted">
          * Practice benchmark. Individual costs depend on territory and market competition.
        </p>
      </div>
    </section>
  );
}

export function Results() {
  return (
    <section id="results" className="scroll-mt-16 bg-paper py-16 lg:py-28">
      <div className="wrap">
        <div data-reveal className="mx-auto max-w-[46rem] text-center">
          <p className="eyebrow">Results</p>
          <h2 className="h2 mt-4">The numbers should tell the story.</h2>
        </div>

        <ul className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {caseStudies.map((study, index) => (
            <li
              key={study.practice}
              data-reveal
              style={delay(index * 110)}
              className="card card-hover p-5 lg:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-muted">New patient CPA</p>
                <p className="rounded-full bg-win-soft px-3 py-1 text-sm font-semibold text-win">
                  {study.outcome}
                </p>
              </div>
              <p className="mt-3 font-display text-[3.25rem] leading-none font-extrabold tracking-tight lg:mt-4 lg:text-7xl">
                <Count value={study.after} from={Number.parseInt(study.before.slice(1), 10)} />
              </p>
              <p className="mt-3 flex items-center gap-2 text-[0.9375rem] text-muted">
                <span className="grid size-6 place-items-center rounded-full bg-win-soft text-win">
                  <TrendingDown className="size-3.5" strokeWidth={2.5} />
                </span>
                <span>
                  down from{" "}
                  <span className="font-semibold text-ink line-through decoration-leak/70">
                    {study.before}
                  </span>{" "}
                  (previous agency)
                </span>
              </p>
              <h3 className="mt-4 border-t border-line pt-4 font-sans text-base leading-snug font-semibold tracking-normal lg:mt-6 lg:pt-5">
                {study.practice}
                <span className="font-normal text-muted"> · {study.region}</span>
              </h3>
              <p className="mt-1 text-[0.9375rem] leading-snug text-muted">{study.change}</p>
            </li>
          ))}
        </ul>

        {/* Swipeable on phones, three across on desktop. */}
        <ul
          data-reveal
          className="-mx-5 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 [scrollbar-width:none] lg:mx-0 lg:mt-5 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {testimonials.map((item) => (
            <li
              key={item.result}
              className="card card-hover flex w-[86%] shrink-0 snap-center flex-col p-6 lg:w-auto lg:p-7"
            >
              <Quote className="size-7 fill-brand-soft text-brand" />
              <blockquote className="mt-4 text-lg leading-snug font-medium">
                “{item.quote}”
              </blockquote>
              <div className="mt-auto pt-6">
                <p className="inline-block rounded-full bg-brand-soft px-3 py-1 text-sm font-semibold text-brand">
                  {item.result}
                </p>
                <p className="mt-3 text-sm font-semibold">{item.who}</p>
                <p className="text-sm text-muted">{item.where}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[36rem] text-xs text-muted">
            Results vary with geography, market saturation, offer and speed-to-lead. Case studies
            are based on client-supplied data.
          </p>
          <CtaButton
            location="results"
            label="See how your numbers compare"
            className="max-lg:hidden"
          />
        </div>
      </div>
    </section>
  );
}

export function StrategyCall() {
  return (
    <section className="py-16 lg:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_27rem] lg:items-center lg:gap-20">
        <div>
          <div data-reveal>
            <p className="eyebrow">The call</p>
            <h2 className="h2 mt-4">What happens on your strategy call?</h2>
            <p className="mt-5 text-lg text-ink-soft">
              No 45-slide pitch. We go straight to your numbers.
            </p>
          </div>
          <ol className="mt-9 grid gap-3">
            {callSteps.map((step, index) => (
              <li
                key={step.title}
                data-reveal
                style={delay(index * 110)}
                className="card card-hover grid grid-cols-[3rem_1fr] items-center gap-x-4 p-4 sm:p-5"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-brand font-display text-xl font-bold text-white shadow-[0_10px_24px_-10px_rgb(28_43_248/0.8)]">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg leading-snug font-bold sm:text-xl">{step.title}</h3>
                  <p className="mt-0.5 text-[0.9375rem] text-muted sm:text-base">{step.note}</p>
                </div>
              </li>
            ))}
          </ol>
          <CtaButton location="strategy_call" className="mt-9 max-lg:hidden" />
        </div>

        <figure
          data-reveal="right"
          className="dark-bg relative overflow-hidden rounded-3xl p-7 text-white shadow-[0_40px_80px_-36px_rgb(11_16_32/0.7)] lg:p-9"
        >
          <Quote className="size-9 fill-cta text-cta" />
          <blockquote className="mt-5 font-display text-2xl leading-[1.15] font-bold tracking-tight lg:text-[1.875rem]">
            “Send me your CPA and I’ll tell you exactly what’s wrong with your ads.”
          </blockquote>
          <figcaption className="mt-7 flex items-center gap-3.5 border-t border-white/15 pt-6">
            <span
              aria-hidden
              className="grid size-12 shrink-0 place-items-center rounded-full bg-white font-display text-lg font-bold text-brand"
            >
              DS
            </span>
            <span>
              <span className="block font-semibold">Dean Steinman</span>
              <span className="block text-sm text-white/65">
                Founder &amp; President, Ortho Marketing
              </span>
            </span>
          </figcaption>
          <dl className="mt-6 grid grid-cols-2 gap-3">
            {[
              ["20+", "years in ortho & dental marketing"],
              ["90+", "practices managed across the U.S."],
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl bg-white/[0.08] p-4 outline outline-1 outline-white/10">
                <dt className="sr-only">{label}</dt>
                <dd>
                  <span className="block font-display text-3xl leading-none font-bold">
                    <Count value={value} />
                  </span>
                  <span className="mt-1.5 block text-[0.8125rem] leading-snug text-white/65">
                    {label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </figure>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 bg-paper py-16 lg:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[22rem_1fr] lg:gap-20">
        <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">FAQ</p>
          <h2 className="h2 mt-4">Questions, answered.</h2>
          <div className="card mt-8 p-6 max-lg:hidden">
            <p className="font-display text-xl leading-snug font-bold tracking-tight">
              Have a different question?
            </p>
            <p className="mt-1.5 text-[0.9375rem] text-muted">
              Bring it to the call. We’ll answer it with your numbers in front of us.
            </p>
            <CtaButton location="faq" label="Book a call" className="mt-5 w-full" />
          </div>
        </div>
        <div className="grid gap-3">
          {faqs.map((faq, index) => (
            <details
              key={faq.q}
              data-reveal
              style={delay(index * 70)}
              className="card group open:outline-brand/40"
            >
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[1.0625rem] leading-snug font-semibold sm:px-6 sm:text-lg">
                {faq.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-paper text-ink-soft transition-[transform,background-color,color] duration-300 group-open:rotate-45 group-open:bg-brand group-open:text-white">
                  <Plus className="size-4.5" />
                </span>
              </summary>
              <p className="max-w-[42rem] px-5 pb-5 text-ink-soft sm:px-6">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="dark-bg relative overflow-hidden pt-20 text-white lg:pt-28">
      <div aria-hidden className="grid-lines grid-lines-dark" />
      <div data-reveal className="wrap relative text-center">
        <h2 className="mx-auto max-w-[48rem] text-[clamp(2.125rem,1.2rem+3.8vw,3.875rem)] leading-[1.02] font-extrabold">
          Still paying too much for new patient leads?{" "}
          <span className="text-brand-on-dark">Let’s find out why.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-[34rem] text-lg text-white/75">
          Bring your numbers. We’ll show you where the funnel leaks and what we’d fix first.
        </p>
        <div data-cta-anchor className="mt-9">
          <CtaButton location="final" className="w-full !min-h-15 sm:w-auto sm:!px-9 sm:!text-lg" />
        </div>
        <ul className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-white/70">
          {finalTrust.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-emerald-300" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <Footer />
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative pt-20 pb-28 text-white/55 lg:pb-12">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-8">
          <Image src={logoOnDark} alt="Ortho Marketing" className="h-6 w-auto" />
          <p className="text-sm">
            © Ortho Marketing ·{" "}
            <a href={site.privacyUrl} target="_blank" rel="noopener" className="underline">
              Privacy policy
            </a>
          </p>
        </div>
        <p className="mt-6 max-w-[58rem] text-xs leading-relaxed">
          Results and CPA benchmarks on this page are client-supplied and reflect past performance.
          Acquisition costs, lead volume and booking rates vary with market, demographics, offer
          and follow-up. Ortho Marketing does not guarantee specific revenue outcomes. This page is
          not endorsed by or affiliated with Meta Platforms, Inc. or Google LLC.
        </p>
      </div>
    </footer>
  );
}
