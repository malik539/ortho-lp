/**
 * All page copy in one place. Numbers and claims are carried over from the
 * original landing page; keep the disclaimers in sync if you change them.
 */

export const CTA_LABEL = "Book a quick strategy call";

export const stats = [
  { value: "90+", label: "practices managed" },
  { value: "20+", label: "years in ortho & dental" },
  { value: "<$100*", label: "target patient CPA" },
];

/**
 * The journey of one lead. `fix` is what the same step looks like once the
 * whole system is managed; the diagram lets visitors flip between the two.
 */
export const leakSteps = [
  { title: "Ad click", note: "A parent taps your ad." },
  { title: "Form submitted", note: "Name and phone come in." },
  {
    title: "Slow follow-up",
    note: "Hours pass before the front desk sees it.",
    fix: { title: "Instant follow-up", note: "SMS and email go out within 30 seconds." },
  },
  {
    title: "Missed call",
    note: "The desk calls back between in-office patients.",
    fix: { title: "Live call", note: "Our team dials the lead within 2 minutes." },
  },
  {
    title: "No-show",
    note: "The lead cools off and books a competitor.",
    fix: { title: "Booked & reminded", note: "Straight into your schedule, with reminders." },
  },
  {
    title: "“Bad leads”",
    note: "The agency blames quality. You blame the agency.",
    fix: { title: "Booked patients", note: "Show rates and starts feed back into the ads." },
    end: true,
  },
];

/** The first three stages are where a typical agency stops; the rest happen after the click. */
export const pipeline = [
  { title: "Paid ads", detail: "High-intent parents, teens and adults looking for braces, aligners and dental care in your area.", note: "Meta & Google", metric: "<$100", metricLabel: "target CPA", afterClick: false },
  { title: "Creative & offer", detail: "Video hooks, doctor reels, before/after ads and consultation offers that stop the scroll.", note: "Video hooks, doctor reels", metric: ">2.5%", metricLabel: "scroll-stop CTR", afterClick: false },
  { title: "Landing pages", detail: "Mobile-first, fast, distraction-free pages built for one action: booking a consultation.", note: "Built for one action", metric: ">18%", metricLabel: "conversion rate", afterClick: false },
  { title: "SmileHub CRM", detail: "Our lead-automation CRM, synced with your practice management software and pipeline.", note: "Synced to your pipeline", metric: "Instant", metricLabel: "lead sync", afterClick: true },
  { title: "Immediate follow-up", detail: "Automated SMS and email inside 2 minutes, before a lead looks at another practice.", note: "SMS + email", metric: "<120s", metricLabel: "response time", afterClick: true },
  { title: "Live call center", detail: "Our in-house, dental-trained team calls new leads, qualifies them and handles objections live.", note: "Dental-trained agents", metric: "35–50%", metricLabel: "booking rate", afterClick: true },
  { title: "Appointment booked", detail: "Consultations confirmed and slotted into your schedule, with automated reminders.", note: "Into your schedule", metric: ">80%", metricLabel: "show-up rate", afterClick: true },
  { title: "Reporting", detail: "Show rates and patient starts tracked back into the ad platforms to bring CPA down.", note: "Starts fed back to the ads", metric: "Per start", metricLabel: "cost tracked", afterClick: true },
];

export const callCenterPoints = [
  "Trained in dental & orthodontic terminology and objections",
  "SMS, email and phone follow-up so no lead slips away",
  "Works with SmileHub and your practice management system",
];

export const finalTrust = ["No sales pressure", "Actionable funnel audit", "90+ practice benchmark"];

export const comparison = [
  {
    label: "What gets measured",
    them: "Clicks and cost per lead",
    us: "Cost per booked show and patient start",
  },
  {
    label: "Speed-to-lead",
    them: "Email to the front desk, called next day",
    us: "Instant SMS + live call in under 2 minutes",
  },
  {
    label: "Lead quality",
    them: "Open forms anyone can fill",
    us: "Intent filters, insurance checks, geo-targeting",
  },
  {
    label: "Accountability",
    them: "“We sent 50 leads. Not our fault they didn’t show.”",
    us: "Ad spend tied back to chair revenue",
  },
  {
    label: "Target CPA",
    them: "$150 – $350+",
    us: "Under $100*",
  },
];

export const caseStudies = [
  {
    practice: "Multi-location orthodontic practice",
    region: "Southeast",
    before: "$240+",
    after: "$86",
    outcome: "+42 starts / month",
    change: "Rebuilt cold Meta ads and speed-to-lead follow-up",
  },
  {
    practice: "High-volume pediatric & dental clinic",
    region: "Midwest metro",
    before: "$185+",
    after: "$64",
    outcome: "85% show rate",
    change: "Replaced the agency and added the live call center",
  },
  {
    practice: "Boutique orthodontic specialist",
    region: "Northeast",
    before: "$310+",
    after: "$92",
    outcome: "3.4x marketing ROI",
    change: "Invisalign & clear aligner acquisition funnel",
  },
];

export const testimonials = [
  {
    quote:
      "Ortho Marketing transformed our acquisition. Our front desk doesn’t have to chase cold internet leads anymore.",
    result: "+35 Invisalign starts / mo",
    who: "Orthodontic practice partner",
    where: "Multi-location practice · Dallas, TX",
  },
  {
    quote:
      "Dean and his team diagnosed our ad account in 15 minutes and fixed what our previous agency struggled with for 6 months.",
    result: "$74 average new patient CPA",
    who: "Pediatric & dental specialist",
    where: "Premier Dental Group · Atlanta, GA",
  },
  {
    quote:
      "The live call center is the game changer. Leads are booked on our calendar before they even close their browser.",
    result: "88% consultation show rate",
    who: "Boutique practice founder",
    where: "Orthodontic Center · Denver, CO",
  },
];

export const callSteps = [
  {
    title: "Show us your numbers",
    note: "Ad spend, rough CPA, your market.",
  },
  {
    title: "We diagnose the funnel",
    note: "Creative, landing page, speed-to-lead or phones — we find where it breaks.",
  },
  {
    title: "You get a clear next step",
    note: "What we’d change first, and whether working together makes sense.",
  },
];

export const faqs = [
  {
    q: "Do you only manage paid ads?",
    a: "No. We run the whole acquisition system: creative, dedicated landing pages, SmileHub CRM, automated speed-to-lead follow-up and our in-house booking call center.",
  },
  {
    q: "Do you only work with orthodontists and dentists?",
    a: "Yes, exclusively. Over 20+ years we’ve built benchmarks for braces, clear aligners, pediatric dentistry, implants and general-practice patient acquisition.",
  },
  {
    q: "Can you work with our existing website?",
    a: "Yes. Paid traffic goes to dedicated landing pages hosted separately, so your main site is untouched. We can also add tracking and forms to your current site if you prefer.",
  },
  {
    q: "What happens right after a lead comes in?",
    a: "An SMS and email go out within 30 seconds. Our in-house, dental-trained call team then dials the lead within 2 minutes to qualify them and schedule the consultation.",
  },
  {
    q: "Can your team book straight into our schedule?",
    a: "Yes. Our agents sync with your calendar or practice management software and book qualified appointments without loading up your front desk.",
  },
  {
    q: "What if I don’t know my current CPA?",
    a: "That’s fine. Bring your monthly ad spend and agency fee. On the call we’ll work out your true cost per lead and what your practice should realistically expect.",
  },
];

export const practiceTypes = [
  { id: "orthodontist", label: "Orthodontic" },
  { id: "dentist", label: "Dental" },
  { id: "both", label: "Both" },
] as const;

export const adBudgets = [
  { id: "under_3k", label: "Under $3,000" },
  { id: "3k_to_7k", label: "$3,000 – $7,500" },
  { id: "7k_to_15k", label: "$7,500 – $15,000" },
  { id: "over_15k", label: "$15,000+" },
  { id: "not_sure", label: "Not sure yet" },
] as const;
