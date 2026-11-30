import { createHash } from "node:crypto";

/**
 * Receives the strategy-call form.
 *  1. Forwards the lead to LEAD_WEBHOOK_URL (CRM / GHL / Zapier inbound webhook).
 *  2. Sends a deduplicated `Lead` event to the Meta Conversions API when
 *     META_CAPI_ACCESS_TOKEN is set, so ad-blocked browsers still count.
 */

const WEBHOOK_URL = process.env.LEAD_WEBHOOK_URL ?? "";
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";
const CAPI_TOKEN = process.env.META_CAPI_ACCESS_TOKEN ?? "";
const CAPI_TEST_CODE = process.env.META_CAPI_TEST_EVENT_CODE ?? "";
// Unversioned Graph calls resolve to the oldest supported version; pin one here if you prefer.
const GRAPH_VERSION = process.env.META_GRAPH_VERSION ?? "";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PRACTICE_TYPES = new Set(["orthodontist", "dentist", "both"]);
const AD_BUDGETS = new Set(["under_3k", "3k_to_7k", "7k_to_15k", "over_15k", "not_sure", ""]);

const text = (value: unknown, max = 200) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const sha256 = (value: string) => createHash("sha256").update(value).digest("hex");

function splitName(fullName: string) {
  const parts = fullName.split(/\s+/).filter(Boolean);
  return { firstName: parts[0] ?? "", lastName: parts.slice(1).join(" ") };
}

/** Digits only, with the US country code Meta expects for hashing. */
function normalizePhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `1${digits}` : digits;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field. Pretend it worked.
  if (text(body.company_website)) {
    return Response.json({ ok: true });
  }

  const fullName = text(body.fullName, 120);
  const practiceName = text(body.practiceName, 160);
  const email = text(body.email, 200).toLowerCase();
  const phone = text(body.phone, 40);
  const practiceType = text(body.practiceType, 20);
  const monthlyAdSpend = text(body.monthlyAdSpend, 20);
  const eventId = text(body.eventId, 80);

  const invalid: string[] = [];
  if (fullName.length < 2) invalid.push("fullName");
  if (practiceName.length < 2) invalid.push("practiceName");
  if (!EMAIL_RE.test(email)) invalid.push("email");
  if (phone.replace(/\D/g, "").length < 10) invalid.push("phone");
  if (!PRACTICE_TYPES.has(practiceType)) invalid.push("practiceType");
  if (!AD_BUDGETS.has(monthlyAdSpend)) invalid.push("monthlyAdSpend");
  if (invalid.length) {
    return Response.json({ ok: false, error: "invalid_fields", fields: invalid }, { status: 422 });
  }

  const rawAttribution =
    body.attribution && typeof body.attribution === "object"
      ? (body.attribution as Record<string, unknown>)
      : {};
  const attribution: Record<string, string> = {};
  for (const [key, value] of Object.entries(rawAttribution).slice(0, 30)) {
    const clean = text(value, 600);
    if (clean) attribution[text(key, 40)] = clean;
  }

  const { firstName, lastName } = splitName(fullName);
  const lead = {
    firstName,
    lastName,
    fullName,
    practiceName,
    email,
    phone,
    practiceType,
    monthlyAdSpend,
    formLocation: text(body.formLocation, 60),
    eventId,
    submittedAt: new Date().toISOString(),
    ...attribution,
  };

  if (!WEBHOOK_URL) {
    // Not connected yet: let the flow be previewed, but make it obvious in the logs.
    console.warn("[lead] LEAD_WEBHOOK_URL is not set — lead was NOT delivered:", lead);
  } else {
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`webhook responded ${res.status}`);
    } catch (error) {
      // Keep the lead recoverable from the function logs, and let the visitor retry.
      console.error("[lead] webhook delivery failed:", error, lead);
      return Response.json({ ok: false, error: "delivery_failed" }, { status: 502 });
    }
  }

  if (PIXEL_ID && CAPI_TOKEN) {
    await sendMetaLead(request, lead, attribution).catch((error) =>
      console.error("[lead] Meta CAPI failed:", error),
    );
  }

  return Response.json({ ok: true, delivered: Boolean(WEBHOOK_URL) });
}

async function sendMetaLead(
  request: Request,
  lead: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    practiceType: string;
    monthlyAdSpend: string;
    eventId: string;
  },
  attribution: Record<string, string>,
) {
  const userData: Record<string, unknown> = {
    em: [sha256(lead.email)],
    ph: [sha256(normalizePhone(lead.phone))],
    client_user_agent: request.headers.get("user-agent") ?? "",
  };
  if (lead.firstName) userData.fn = [sha256(lead.firstName.toLowerCase())];
  if (lead.lastName) userData.ln = [sha256(lead.lastName.toLowerCase())];
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (ip) userData.client_ip_address = ip;
  if (attribution.fbp) userData.fbp = attribution.fbp;
  if (attribution.fbc) userData.fbc = attribution.fbc;

  const payload: Record<string, unknown> = {
    data: [
      {
        event_name: "Lead",
        event_time: Math.floor(Date.now() / 1000),
        event_id: lead.eventId || undefined,
        action_source: "website",
        event_source_url: attribution.page_url || request.headers.get("referer") || undefined,
        user_data: userData,
        custom_data: {
          practice_type: lead.practiceType,
          monthly_ad_spend: lead.monthlyAdSpend || "not_provided",
        },
      },
    ],
  };
  if (CAPI_TEST_CODE) payload.test_event_code = CAPI_TEST_CODE;

  const base = GRAPH_VERSION
    ? `https://graph.facebook.com/${GRAPH_VERSION}`
    : "https://graph.facebook.com";
  const res = await fetch(`${base}/${PIXEL_ID}/events?access_token=${encodeURIComponent(CAPI_TOKEN)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`Graph API ${res.status}: ${await res.text()}`);
}
