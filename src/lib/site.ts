/**
 * Everything that changes per deployment lives here and is driven by env vars
 * (see .env.example). NEXT_PUBLIC_* values are inlined at build time.
 */
export const site = {
  name: "Ortho Marketing",

  /** True in the GitHub Pages export, where there is no server to receive leads. */
  staticPreview: process.env.NEXT_PUBLIC_STATIC_PREVIEW === "true",

  /** Meta Pixel ID. Leave empty to ship without the pixel. */
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",

  /** Google Tag Manager container (GTM-XXXXXXX). Optional. */
  gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "",

  /**
   * Booking page shown right after the form (Calendly, GHL calendar, etc.).
   * When empty the form ends on a "we'll reach out" confirmation instead.
   */
  calendarUrl: process.env.NEXT_PUBLIC_CALENDAR_URL ?? "",

  /**
   * Founder video for the hero. Either an embeddable player URL
   * (YouTube/Vimeo/Wistia embed) or a direct .mp4. Nothing renders when empty.
   */
  founderVideoUrl: process.env.NEXT_PUBLIC_FOUNDER_VIDEO_URL ?? "",
  founderVideoPoster: process.env.NEXT_PUBLIC_FOUNDER_VIDEO_POSTER ?? "",

  /** Photo of the founder for the quote card. A "DS" monogram shows when empty. */
  founderPhotoUrl: process.env.NEXT_PUBLIC_FOUNDER_PHOTO_URL ?? "",

  /** Link to the Google Business profile's reviews; adds "See all reviews" above the ticker. */
  googleReviewsUrl: process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_URL ?? "",

  privacyUrl:
    process.env.NEXT_PUBLIC_PRIVACY_URL ??
    "https://orthomarketing.com/privacy-policy/",
} as const;
