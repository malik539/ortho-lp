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

/**
 * Real reviews from Ortho Marketing's Google Business profile, copied word for
 * word. Keep them verbatim: edited or invented reviews break Meta's ad policies
 * and FTC endorsement rules.
 */
export const googleReviews = [
  {
    name: "Garen Utudjian",
    text: "We’ve had a wonderful experience working with Ortho Marketing! A special shout out to Ben Y., our Account Manager, for his outstanding support, professionalism, and dedication. Ben is always helpful, responsive, and full of great ideas. He takes the time to understand our practice’s needs and genuinely cares about helping Eagle Rock Orthodontics grow. We truly appreciate his communication, guidance, and continued support. It’s been a pleasure working with him and the entire Ortho Marketing team. Highly recommend them to any orthodontic practice looking to grow.",
  },
  {
    name: "Ashley Smith",
    text: "Working with Ortho Marketing has been great for our practice! Exam numbers have really picked up at both of our practices since we started working together. They are professional, affordable, and effective. Highly recommended!",
  },
  {
    name: "Dr. Darcy Wakefield",
    text: "I have been working with Ortho Marketing for a year. I wanted to get my practice marketing and website to a more professional level and they have done that and more. John has been so awesome to work with and is a key member of my dental team. He brings new ideas and changes that have brought lots of new patients to the practice. They have a great team that is in constant communication with my practice and takes so much off my plate. I love that they are a family owned and run business too. I highly recommend them!!",
  },
  {
    name: "Diamond Dental Spa",
    text: "Ortho marketing has been amazing for us! They really are on top of all of your concerns and don’t sugar coat anything for you. They are very straightforward and responsive. Jeremy has been helping me from day one and has been great to work with. Its very hard to find a marketing company that does not lie and just tell you to spend more and more money on adspend to get results. They really maximize your money.",
  },
  {
    name: "Dr. Scott Schwartz",
    text: "I’ve been using Ortho Marketing since I bought my business 4 years ago. They have been helpful the whole time and are always doing their best to try and grow my dental practice. Dean, Jeremy, Conor and Cameron are all awesome! I highly recommend them.",
  },
  {
    name: "Eli Halabi DMD",
    text: "We had excellent experience with Ortho Marketing building our website for our Brooklyn office. Dean takes his work very seriously, and always delivers on what he promises. Ortho Marketing recently built us another website for our Ocean, NJ practice, and things are going very well. Todd who is in charge of our account is always approachable and always has great ideas on how to market the practices better and get more online visibility in a crowded market. Highly recommend this group!",
  },
  {
    name: "Barry Aleo",
    text: "I recently had the opportunity to collaborate with Dean Steinman and the Ortho Marketing team on a joint video shoot project, and I was thoroughly impressed. Dean’s professionalism, attention to detail, and sincere dedication to showcasing both his clients and their patients in the best possible light truly stood out. I was also highly impressed by the comprehensive marketing solutions Ortho Marketing provides and the tangible results they consistently deliver. I highly recommend working with them!",
  },
  {
    name: "Tom Lien",
    text: "My experience with Dean and Cassie has been very positive. They helped design a gorgeous website for my offices and implementation was well organized and efficiently managed. Cassie has consistently followed-up to make sure all of our account needs are covered and provides monthly reports on what’s working and what’s not. I am very pleased with the service that they have provided and would recommend them to anyone looking for an awesome marketing team!",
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
