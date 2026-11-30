/**
 * Client-side tracking helpers. Every event goes to the GTM dataLayer and,
 * when the pixel is loaded, to Meta. Safe to call before either has loaded.
 */

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
  }
}

const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "utm_id",
  "fbclid",
  "gclid",
  "campaign_id",
  "adset_id",
  "ad_id",
  "placement",
] as const;

const STORAGE_KEY = "om_attribution";
const META_STANDARD_EVENTS = new Set(["Lead", "Schedule", "Contact", "ViewContent"]);

function readStore(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "{}");
  } catch {
    return {};
  }
}

function readCookie(name: string): string {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : "";
}

/**
 * Reads ad params from the landing URL once and keeps them for the session,
 * so they survive until the form is submitted.
 */
export function captureAttribution(): void {
  const stored = readStore();
  const params = new URLSearchParams(window.location.search);
  let changed = false;

  for (const key of ATTRIBUTION_KEYS) {
    const value = params.get(key);
    if (value && stored[key] !== value) {
      stored[key] = value;
      changed = true;
    }
  }
  if (!stored.landing_url) {
    stored.landing_url = window.location.href;
    stored.referrer = document.referrer;
    changed = true;
  }
  // Remember when the click id arrived so a fallback _fbc carries the right time.
  if (stored.fbclid && !stored.fbclid_at) {
    stored.fbclid_at = String(Date.now());
    changed = true;
  }

  if (changed) {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } catch {
      // Private mode / storage disabled: attribution falls back to the URL only.
    }
  }
}

/** Answers given in on-page tools (e.g. the CPA calculator), sent along with the lead. */
const leadContext: Record<string, string> = {};

export function setLeadContext(values: Record<string, string | number>): void {
  for (const [key, value] of Object.entries(values)) leadContext[key] = String(value);
}

/** Fires a custom engagement event the first time `key` is seen, and never again. */
const seen = new Set<string>();

export function trackOnce(key: string, params: Params = {}): void {
  if (seen.has(key)) return;
  seen.add(key);
  track(key, params);
}

/** Attribution for the lead payload, including Meta's browser ids for CAPI matching. */
export function getAttribution(): Record<string, string> {
  const { fbclid_at: clickTime, ...stored } = readStore();
  const fbp = readCookie("_fbp");
  // The pixel sets _fbc itself; rebuild it from fbclid if the pixel was blocked.
  const fbc =
    readCookie("_fbc") ||
    (stored.fbclid ? `fb.1.${clickTime || Date.now()}.${stored.fbclid}` : "");

  return {
    ...stored,
    ...leadContext,
    ...(fbp ? { fbp } : {}),
    ...(fbc ? { fbc } : {}),
    page_url: window.location.href,
  };
}

export function newEventId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/**
 * @param eventId pass the same id to the server so Meta can deduplicate the
 *                browser event against the Conversions API event.
 */
export function track(event: string, params: Params = {}, eventId?: string): void {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...params, ...(eventId ? { event_id: eventId } : {}) });

  if (typeof window.fbq === "function") {
    const method = META_STANDARD_EVENTS.has(event) ? "track" : "trackCustom";
    window.fbq(method, event, params, eventId ? { eventID: eventId } : undefined);
  }
}

/** Hands the lead's contact details to the pixel for advanced matching (hashed by Meta's script). */
export function identify(
  pixelId: string,
  user: { email: string; phone: string; firstName: string; lastName: string },
): void {
  if (!pixelId || typeof window.fbq !== "function") return;
  window.fbq("init", pixelId, {
    em: user.email.trim().toLowerCase(),
    ph: user.phone.replace(/\D/g, ""),
    fn: user.firstName.trim().toLowerCase(),
    ln: user.lastName.trim().toLowerCase(),
  });
}
