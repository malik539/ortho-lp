import Image, { type StaticImageData } from "next/image";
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
  callSteps,
  caseStudies,
  comparison,
  faqs,
  leakSteps,
  pipeline,
  speedToLead,
  stats,
  testimonials,
} from "@/lib/content";
import { site } from "@/lib/site";
import { CtaButton } from "./booking";
import { FounderVideo } from "./founder-video";
import { ArrowRight, Check, Cross, Plus } from "./icons";
import { LeadForm } from "./lead-form";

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

const two = (n: number) => String(n + 1).padStart(2, "0");

export function Header() {
  return (
    <header className="top-0 z-30 border-b border-line bg-paper/90 backdrop-blur lg:sticky">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Image src={logo} alt="Ortho Marketing" priority className="h-7 w-auto" />
        <CtaButton
          location="header"
          label="Book a call"
          className="!min-h-10 !px-4 !py-2 !text-[0.9375rem] max-lg:hidden"
        />
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section className="bg-paper">
      <div className="wrap grid gap-x-14 gap-y-8 pt-7 pb-12 lg:grid-cols-[minmax(0,1fr)_26.5rem] lg:pt-16 lg:pb-20">
        <div className="lg:self-end">
          <p className="eyebrow">For orthodontists &amp; dentists</p>
          <h1 className="mt-3 text-[clamp(2.375rem,1.2rem+5.2vw,4.5rem)] font-extrabold leading-[0.98]">
            If your new patient CPA is over <span className="text-brand">$100</span>, we should
            talk.
          </h1>
          <p className="mt-4 max-w-[34rem] text-[1.0625rem] leading-relaxed text-ink-soft lg:mt-5 lg:text-xl">
            We turn paid traffic into booked patients: ads, follow-up, live call center and
            scheduling, run by one team.
          </p>
        </div>

        <div
          id="book"
          data-cta-anchor
          className="scroll-mt-24 rounded-2xl border border-line bg-white p-5 shadow-[0_18px_40px_-24px_rgb(11_16_32/0.35)] sm:p-7 lg:row-span-2 lg:self-center"
        >
          <h2 className="mb-4 text-2xl font-bold leading-tight sm:mb-1">
            Book a quick strategy call
          </h2>
          <p className="mb-5 text-[0.9375rem] text-muted max-sm:hidden">
            Bring your current CPA. We’ll show you what we’d look at first.
          </p>
          <LeadForm location="hero" />
        </div>

        <div className="lg:self-start">
          <FounderVideo />
          <dl className="grid grid-cols-3 divide-x divide-line border-y border-line py-4 [&:not(:first-child)]:mt-6">
            {stats.map((stat) => (
              <div key={stat.label} className="px-3 first:pl-0 sm:px-5">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-display text-[1.625rem] font-bold leading-none tracking-tight sm:text-3xl">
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

export function Logos() {
  return (
    <section aria-label="Client practices" className="border-b border-line py-8 lg:py-10">
      <p className="wrap text-center text-sm font-medium text-muted">
        Trusted by orthodontic &amp; dental practices across the country
      </p>
      <div className="wrap mt-6 overflow-x-auto [scrollbar-width:none] max-md:!px-0 motion-safe:overflow-hidden">
        <ul className="flex w-max animate-marquee items-center md:grid md:w-full md:animate-none md:grid-cols-6 md:gap-y-7">
          {[...clients, ...clients].map((client, index) => {
            const duplicate = index >= clients.length;
            return (
              <li
                key={index}
                aria-hidden={duplicate || undefined}
                className={`flex justify-center px-5 md:px-3 ${duplicate ? "md:hidden" : ""}`}
              >
                <Image
                  src={client.src}
                  alt={duplicate ? "" : client.name}
                  // Tiny files; eager so none pop in blank as the strip scrolls.
                  loading="eager"
                  className="h-10 w-28 object-contain brightness-[0.8] contrast-125 grayscale"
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
    <section className="py-16 lg:py-24">
      <div className="wrap">
        <div className="max-w-[44rem]">
          <p className="eyebrow">Where the budget leaks</p>
          <h2 className="h2 mt-3">Getting leads isn’t enough. The whole system has to work.</h2>
          <p className="mt-4 text-lg text-ink-soft">
            Most practices think their ads are failing. The real breakdown happens between the
            click and the front desk.
          </p>
        </div>

        <ol className="mt-10 grid lg:mt-14 lg:grid-cols-6">
          {leakSteps.map((step, index) => (
            <li
              key={step.title}
              className="relative grid grid-cols-[1.25rem_1fr] gap-x-4 pb-6 last:pb-0 lg:block lg:pr-5 lg:pb-0"
            >
              {/* Connector: vertical on phones, horizontal on desktop. */}
              {index < leakSteps.length - 1 && (
                <span
                  aria-hidden
                  className={`absolute top-3 left-[0.5625rem] h-full w-0.5 lg:top-[0.5625rem] lg:left-3 lg:h-0.5 lg:w-full ${
                    step.leak || leakSteps[index + 1].leak ? "bg-leak/30" : "bg-line"
                  }`}
                />
              )}
              <span
                aria-hidden
                className={`relative mt-0.5 block size-5 rounded-full border-[5px] bg-white lg:mt-0 ${
                  step.leak ? "border-leak" : step.end ? "border-ink" : "border-[#b9bfcb]"
                }`}
              />
              <div className="lg:mt-4">
                <p className="flex items-center gap-2 text-[0.8125rem] font-semibold tabular-nums text-muted">
                  {two(index)}
                  {step.leak && (
                    <span className="rounded bg-leak-soft px-1.5 py-0.5 text-[0.6875rem] font-bold uppercase tracking-wider text-leak">
                      Leak
                    </span>
                  )}
                </p>
                <h3 className="mt-1 text-lg font-bold leading-snug">{step.title}</h3>
                <p className="mt-1 text-[0.9375rem] leading-snug text-muted">{step.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Pipeline() {
  return (
    <section className="bg-paper py-16 lg:py-24">
      <div className="wrap">
        <div className="max-w-[44rem]">
          <p className="eyebrow">What we run</p>
          <h2 className="h2 mt-3">
            We don’t just run your ads. We run what happens after the click.
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Eight stages, one team accountable for all of them.
          </p>
        </div>

        <ol className="mt-10 grid grid-flow-row border-t border-ink lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-4 lg:gap-x-14">
          {pipeline.map((stage, index) => (
            <li
              key={stage.title}
              className="grid grid-cols-[2rem_1fr_auto] items-baseline gap-x-3 border-b border-line py-4"
            >
              <span className="text-sm font-semibold tabular-nums text-muted">{two(index)}</span>
              <span>
                <span className="block font-display text-lg font-bold leading-snug tracking-tight">
                  {stage.title}
                </span>
                <span className="block text-[0.9375rem] leading-snug text-muted">{stage.note}</span>
              </span>
              <span className="text-right text-sm font-semibold whitespace-nowrap text-brand">
                {stage.target}
              </span>
            </li>
          ))}
        </ol>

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

export function SpeedToLead() {
  return (
    <section className="bg-ink py-16 text-white lg:py-24">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <p className="eyebrow !text-brand-on-dark">Live call center</p>
          <h2 className="h2 mt-3">And when the lead comes in? We handle that too.</h2>
          <p className="mt-4 text-lg text-white/75">
            Your front desk shouldn’t have to become your marketing department. Our in-house,
            dental-trained team calls every lead and books the consultation for you.
          </p>
          <CtaButton location="speed_to_lead" className="mt-8 max-lg:hidden" />
        </div>

        <ol className="relative">
          <span aria-hidden className="absolute top-5 bottom-5 left-[6.625rem] w-px bg-white/20" />
          {speedToLead.map((step, index) => (
            <li
              key={step.title}
              className="relative grid grid-cols-[5.25rem_1.25rem_1fr] items-center gap-x-3 py-3.5"
            >
              <span className="text-right text-sm font-semibold whitespace-nowrap tabular-nums text-brand-on-dark">
                {step.time}
              </span>
              <span
                aria-hidden
                className={`mx-auto size-2.5 rounded-full ring-4 ring-ink ${
                  index === speedToLead.length - 1 ? "bg-cta" : "bg-white"
                }`}
              />
              <span className="font-display text-lg font-semibold leading-snug tracking-tight sm:text-xl">
                {step.title}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Comparison() {
  return (
    <section className="py-16 lg:py-24">
      <div className="wrap">
        <div className="max-w-[44rem]">
          <p className="eyebrow">The difference</p>
          <h2 className="h2 mt-3">Most agencies guess. We run paid acquisition like a science.</h2>
          <p className="mt-4 text-lg text-ink-soft">
            A $20 lead means nothing if your front desk can’t reach them or they never show up.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-line">
          <div
            aria-hidden
            className="hidden grid-cols-[12rem_1fr_1fr] text-sm font-semibold md:grid"
          >
            <span />
            <span className="px-6 py-4 text-muted">Typical agency</span>
            <span className="bg-brand px-6 py-4 text-white">Ortho Marketing</span>
          </div>
          {comparison.map((row) => (
            <div
              key={row.label}
              className="grid border-t border-line first:border-t-0 md:grid-cols-[12rem_1fr_1fr] md:border-t"
            >
              <h3 className="px-5 pt-5 font-sans text-[0.8125rem] font-semibold uppercase tracking-wider text-muted md:self-center md:px-6 md:py-5 md:text-sm md:normal-case md:tracking-normal md:text-ink">
                {row.label}
              </h3>
              <p className="flex gap-2.5 px-5 pt-2.5 text-muted md:px-6 md:py-5">
                <Cross className="mt-0.5 size-4.5 shrink-0 text-leak" />
                <span>
                  <span className="sr-only">Typical agency: </span>
                  {row.them}
                </span>
              </p>
              <p className="flex gap-2.5 px-5 pt-2 pb-5 font-semibold md:bg-brand-soft md:px-6 md:py-5">
                <Check className="mt-0.5 size-4.5 shrink-0 text-brand" />
                <span>
                  <span className="sr-only">Ortho Marketing: </span>
                  {row.us}
                </span>
              </p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted">
          * Practice benchmark. Individual costs depend on territory and market competition.
        </p>
      </div>
    </section>
  );
}

export function Results() {
  return (
    <section className="bg-paper py-16 lg:py-24">
      <div className="wrap">
        <div className="max-w-[44rem]">
          <p className="eyebrow">Results</p>
          <h2 className="h2 mt-3">The numbers should tell the story.</h2>
        </div>

        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <li key={study.practice} className="rounded-2xl border border-line bg-white p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-muted">New patient CPA</p>
                <p className="rounded-md bg-brand-soft px-2.5 py-1 text-sm font-semibold text-brand">
                  {study.outcome}
                </p>
              </div>
              <p className="mt-3 flex items-baseline gap-3 font-display font-bold tracking-tight">
                <span className="text-xl text-muted line-through decoration-leak/60">
                  <span className="sr-only">Before: </span>
                  {study.before}
                </span>
                <ArrowRight className="size-4 shrink-0 self-center text-muted" />
                <span className="text-5xl leading-none sm:text-6xl">
                  <span className="sr-only">After: </span>
                  {study.after}
                </span>
              </p>
              <h3 className="mt-4 border-t border-line pt-4 font-sans text-base font-semibold leading-snug tracking-normal">
                {study.practice}
                <span className="font-normal text-muted"> · {study.region}</span>
              </h3>
              <p className="mt-1 text-[0.9375rem] leading-snug text-muted">{study.change}</p>
            </li>
          ))}
        </ul>

        <ul className="mt-12 grid gap-8 lg:grid-cols-3 lg:gap-10">
          {testimonials.map((item) => (
            <li key={item.result}>
              <figure className="border-l-2 border-brand pl-5">
                <blockquote className="text-lg leading-snug font-medium">“{item.quote}”</blockquote>
                <figcaption className="mt-3 text-sm text-muted">
                  <span className="font-semibold text-ink">{item.who}</span>
                  <br />
                  {item.where}
                  <br />
                  <span className="font-semibold text-brand">{item.result}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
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
    <section className="py-16 lg:py-24">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_26rem] lg:gap-20">
        <div>
          <p className="eyebrow">The call</p>
          <h2 className="h2 mt-3">What happens on your strategy call?</h2>
          <p className="mt-4 text-lg text-ink-soft">
            No 45-slide pitch. We go straight to your numbers.
          </p>
          <ol className="mt-8 grid gap-6">
            {callSteps.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4">
                <span className="grid size-10 place-items-center rounded-full bg-brand-soft font-display text-lg font-bold text-brand">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-xl font-bold leading-snug">{step.title}</h3>
                  <p className="mt-1 text-muted">{step.note}</p>
                </div>
              </li>
            ))}
          </ol>
          <CtaButton location="strategy_call" className="mt-9 max-lg:hidden" />
        </div>

        <figure className="self-start rounded-2xl bg-paper p-7 lg:p-8">
          <blockquote className="font-display text-2xl leading-tight font-bold tracking-tight lg:text-[1.75rem]">
            “Send me your CPA and I’ll tell you exactly what’s wrong with your ads.”
          </blockquote>
          <figcaption className="mt-6 border-t border-line pt-5">
            <p className="font-semibold">Dean Steinman</p>
            <p className="text-sm text-muted">Founder &amp; President, Ortho Marketing</p>
            <p className="mt-3 text-sm text-ink-soft">
              20+ years in orthodontic &amp; dental marketing. 90+ practices managed across the
              United States.
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="bg-paper py-16 lg:py-24">
      <div className="wrap grid gap-8 lg:grid-cols-[20rem_1fr] lg:gap-20">
        <h2 className="h2">Questions, answered.</h2>
        <div className="border-t border-ink">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border-b border-line">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold">
                {faq.q}
                <Plus className="size-5 shrink-0 text-muted transition-transform group-open:rotate-45" />
              </summary>
              <p className="max-w-[42rem] pb-5 text-ink-soft">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="bg-ink pt-16 text-white lg:pt-24">
      <div className="wrap text-center">
        <h2 className="mx-auto max-w-[46rem] text-[clamp(2rem,1.2rem+3.4vw,3.5rem)] font-extrabold leading-[1.02]">
          Still paying too much for new patient leads? Let’s find out why.
        </h2>
        <p className="mx-auto mt-5 max-w-[34rem] text-lg text-white/75">
          Bring your numbers. We’ll show you where the funnel leaks and what we’d fix first.
        </p>
        <div data-cta-anchor className="mt-8">
          <CtaButton location="final" className="w-full sm:w-auto" />
        </div>
        <p className="mt-4 text-sm text-white/60">
          For orthodontic and dental practice owners. No sales pressure.
        </p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink pt-16 pb-28 text-white/55 lg:pb-12">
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
