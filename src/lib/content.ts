/**
 * All page copy in one place. Numbers and claims are carried over from the
 * original landing page; keep the disclaimers in sync if you change them.
 */

export const CTA_LABEL = "Book a quick strategy call";

export const stats = [
  { value: "90+", label: "practices managed" },
  { value: "20+ yrs", label: "ortho & dental only" },
  { value: "<$100*", label: "target patient CPA" },
];

export const leakSteps = [
  { title: "Ad click", note: "A parent taps your ad." },
  { title: "Form submitted", note: "Name and phone come in." },
  {
    title: "Slow follow-up",
    note: "Hours pass before the front desk sees it.",
    leak: true,
  },
  {
    title: "Missed call",
    note: "The desk calls back between in-office patients.",
    leak: true,
  },
  {
    title: "No-show",
    note: "The lead cools off and books a competitor.",
    leak: true,
  },
  {
    title: "“Bad leads”",
    note: "The agency blames quality. You blame the agency.",
    end: true,
  },
];

export const pipeline = [
  { title: "Paid ads", note: "Meta & Google", target: "CPA <$100" },
  { title: "Creative & offer", note: "Video hooks, doctor reels", target: "CTR >2.5%" },
  { title: "Landing pages", note: "Built for one action", target: "Conv. >18%" },
  { title: "SmileHub CRM", note: "Synced to your pipeline", target: "Instant sync" },
  { title: "Immediate follow-up", note: "SMS + email", target: "Under 120s" },
  { title: "Live call center", note: "Dental-trained agents", target: "35–50% booked" },
  { title: "Appointment booked", note: "Straight into your schedule", target: "Show rate >80%" },
  { title: "Reporting", note: "Show rates and starts fed back to the ads", target: "Cost per start" },
];

export const speedToLead = [
  { time: "0:00", title: "Lead captured" },
  { time: "0:30", title: "Instant SMS goes out" },
  { time: "< 2:00", title: "Live call from our dental-trained team" },
  { time: "On the call", title: "Intent & insurance check" },
  { time: "Done", title: "Booked on your schedule" },
];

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
