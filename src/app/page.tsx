import { BookingProvider } from "@/components/booking";
import {
  Calculator,
  Comparison,
  Faq,
  FinalCta,
  Header,
  Hero,
  Logos,
  Pipeline,
  Problem,
  Results,
  SpeedToLead,
  StrategyCall,
} from "@/components/sections";
import { ScrollEffects } from "@/components/scroll-effects";
import { StickyCta } from "@/components/sticky-cta";
import { site } from "@/lib/site";

export default function Page() {
  // Evaluated at build time: redeploy after adding the env var and this disappears.
  const leadCaptureConnected = Boolean(process.env.LEAD_WEBHOOK_URL);

  return (
    <BookingProvider>
      {site.staticPreview ? (
        <p
          role="alert"
          className="bg-[#fff3c4] px-4 py-2 text-center text-sm font-medium text-[#5c4400]"
        >
          Design preview: the form works as a demo here and does not send leads. Don’t run ads
          to this URL.
        </p>
      ) : (
        !leadCaptureConnected && (
          <p
            role="alert"
            className="bg-[#fff3c4] px-4 py-2 text-center text-sm font-medium text-[#5c4400]"
          >
            Setup: lead capture isn’t connected, so form submissions are not delivered anywhere.
            Set <code className="font-mono">LEAD_WEBHOOK_URL</code> before sending traffic.
          </p>
        )
      )}
      <Header />
      <main className="overflow-x-clip">
        <Hero />
        <Logos />
        <Calculator />
        <Problem />
        <Pipeline />
        <SpeedToLead />
        <Comparison />
        <Results />
        <StrategyCall />
        <Faq />
        <FinalCta />
      </main>
      <StickyCta />
      {/* Last on purpose: starts scroll effects only after everything above has hydrated. */}
      <ScrollEffects />
    </BookingProvider>
  );
}
