import { after, NextResponse, type NextRequest } from "next/server";
import { inquirySchema } from "@/lib/validation/inquiry";
import { createPublicClient } from "@/lib/supabase/public";
import { clientIp, hashIp } from "@/lib/security/ip";
import { sendInquiryEmails } from "@/lib/email/send";

const MIN_FILL_TIME_MS = 3000; // humans don't fill this form in under 3 seconds
const MAX_BODY_BYTES = 32 * 1024;

const json = (status: number, body: Record<string, unknown>) => NextResponse.json(body, { status });

export async function POST(request: NextRequest) {
  // 1. Basic request hygiene
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return json(415, { ok: false, error: "Unsupported content type." });
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.nextUrl.host) {
    return json(403, { ok: false, error: "Cross-site submissions are not allowed." });
  }
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json(413, { ok: false, error: "That message is too long." });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: "Invalid request." });
  }

  // 2. Server-side validation (never trust the browser)
  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    // Honeypot filled → pretend success so bots learn nothing
    if (fieldErrors.website) return json(200, { ok: true });
    return json(422, { ok: false, error: "Please check the highlighted fields.", fieldErrors });
  }
  const data = parsed.data;

  // 3. Spam heuristics
  if (Date.now() - data.started_at < MIN_FILL_TIME_MS) return json(200, { ok: true });
  const linkCount = (data.description.match(/https?:\/\//g) ?? []).length;
  if (linkCount > 3) return json(422, { ok: false, error: "Please remove some links from your description." });

  // 4. Persist through the rate-limited, duplicate-safe database function
  const supabase = createPublicClient();
  const secret = process.env.INQUIRY_SERVER_SECRET;
  if (!supabase || !secret) {
    console.error("[inquiries] Supabase or INQUIRY_SERVER_SECRET is not configured.");
    return json(503, { ok: false, error: "Our contact form is temporarily unavailable. Please try again later." });
  }

  const reference = data.reference_url && !/^https?:\/\//i.test(data.reference_url) ? `https://${data.reference_url}` : data.reference_url;
  const { data: result, error } = await supabase.rpc("submit_inquiry", {
    p_secret: secret,
    p_full_name: data.full_name,
    p_email: data.email,
    p_company_name: data.company_name ?? "",
    p_project_type: data.project_type,
    p_description: data.description,
    p_estimated_budget: data.estimated_budget,
    p_preferred_timeline: data.preferred_timeline,
    p_reference_url: reference ?? "",
    p_additional_information: data.additional_information ?? "",
    p_ip_hash: hashIp(clientIp(request.headers)),
  });

  if (error) {
    console.error("[inquiries] submit_inquiry failed:", error.message);
    return json(500, { ok: false, error: "We couldn't send your inquiry right now. Please try again in a moment." });
  }

  const outcome = result as { status: "created" | "duplicate" | "rate_limited"; id?: string };
  if (outcome.status === "rate_limited") {
    return json(429, { ok: false, error: "You've sent a few inquiries in a short time. Please wait a little and try again." });
  }
  if (outcome.status === "duplicate") {
    return json(200, { ok: true, duplicate: true });
  }

  // 5. Send emails after the response is returned
  const id = outcome.id!;
  after(async () => {
    const status = await sendInquiryEmails({ id, ...data, reference_url: reference });
    const { error: markError } = await supabase.rpc("mark_inquiry_email", { p_secret: secret, p_id: id, p_status: status });
    if (markError) console.error("[inquiries] could not record email status:", markError.message);
  });

  return json(201, { ok: true });
}
