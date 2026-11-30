# Ortho Marketing — paid-traffic landing page

Single-page lead-gen site for Meta ads: one goal (book a strategy call), a three-step form above the fold, and server-side lead delivery.

## Run it

```bash
npm install
npm run dev
```

Production build: `npm run build && npm start`. Deploys to Vercel with no extra config.

## Preview on GitHub Pages

`.github/workflows/pages.yml` publishes a static design preview on every push. It needs **Settings → Pages → Source: GitHub Actions**. The form is a demo there and sends nothing, because Pages cannot run `/api/lead` — run ads only to the Vercel (or other Node) deployment.

## Before sending traffic

Set these in the host's environment variables (template in `.env.example`), then redeploy:

| Variable | Why |
| --- | --- |
| `LEAD_WEBHOOK_URL` | **Required.** Where leads are delivered (CRM / GHL / Zapier webhook). Until it is set the page shows a yellow setup banner and leads are only written to the server log. |
| `NEXT_PUBLIC_META_PIXEL_ID` | Loads the Meta Pixel. |
| `META_CAPI_ACCESS_TOKEN` | Sends each `Lead` through the Conversions API too, deduplicated with the pixel by event ID. |
| `NEXT_PUBLIC_CALENDAR_URL` | Shows your booking calendar as the last step of the form. |

Optional: `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_FOUNDER_VIDEO_URL`, `NEXT_PUBLIC_FOUNDER_VIDEO_POSTER`, `NEXT_PUBLIC_FOUNDER_PHOTO_URL`, `NEXT_PUBLIC_GOOGLE_REVIEWS_URL`, `NEXT_PUBLIC_PRIVACY_URL`, `META_CAPI_TEST_EVENT_CODE`, `META_GRAPH_VERSION`.

## Events

Every event goes to the GTM `dataLayer` and to the pixel.

| Event | Fires when | Meta type |
| --- | --- | --- |
| `PageView` | Page loads | standard |
| `CTAClick` | Any "Book a call" button opens the dialog (`cta_location`) | custom |
| `FormStart` | First answer tapped | custom |
| `FormStep` | Each answered step (`step`, answer) | custom |
| `Lead` | Lead accepted by the server (also sent via CAPI) | standard — optimise campaigns for this |
| `Schedule` | Calendly reports a completed booking | standard |
| `VideoPlay` | Founder video started | custom |
| `CalculatorUse` | First slider move in the CPA calculator | custom |
| `PipelineExplore` | First stage picked in the pipeline explorer | custom |
| `LeakDiagramToggle` | First switch of the before/after diagram | custom |
| `LeadJourneyReplay` | First replay of the phone walkthrough | custom |

## Lead payload

`POST LEAD_WEBHOOK_URL` receives JSON: `firstName`, `lastName`, `fullName`, `practiceName`, `email`, `phone`, `practiceType` (`orthodontist` / `dentist` / `both`), `monthlyAdSpend`, `formLocation`, `eventId`, `submittedAt`, plus whatever ad attribution was on the landing URL (`utm_*`, `fbclid`, `gclid`, `campaign_id`, `adset_id`, `ad_id`, `placement`), `fbp`, `fbc`, `landing_url`, `referrer`, `page_url`. If the visitor used the calculator, `calc_monthly_spend` and `calc_current_cpa` carry the numbers they entered.

Suggested Meta URL parameters:

```
utm_source=facebook&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&campaign_id={{campaign.id}}&adset_id={{adset.id}}&ad_id={{ad.id}}&placement={{placement}}
```

## Motion

- Sections ease in the first time they scroll into view (`data-reveal`), numbers count up (`<Count>`), and connector lines draw themselves. All of it is driven from `src/components/scroll-effects.tsx`.
- Desktop gets inertia scrolling (Lenis). Phones keep native scrolling.
- Nothing depends on it: with reduced-motion, no JavaScript, or blocked scripts, the page renders fully visible.

## Where things live

- `src/lib/content.ts` — all copy, stats, case studies, FAQs, form options
- `src/lib/site.ts` — env-driven settings
- `src/components/sections.tsx` — page sections, top to bottom
- `src/components/lead-form.tsx` — the form
- `src/components/cpa-calculator.tsx`, `pipeline-explorer.tsx`, `leak-diagram.tsx`, `lead-journey.tsx` — the interactive sections
- `src/components/scroll-effects.tsx` — scroll reveals, counters, smooth scrolling
- `src/app/globals.css` — design tokens, surfaces, button and motion styles
- `src/app/api/lead/route.ts` — validation, webhook delivery, Conversions API
