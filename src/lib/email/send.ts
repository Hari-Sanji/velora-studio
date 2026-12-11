import "server-only";
import { Resend } from "resend";
import { escapeHtml, escapeMultiline } from "@/lib/security/escape";
import { projectTypeLabel, SITE_URL } from "@/config/site";
import { formatDate } from "@/lib/utils";

type InquiryEmailData = {
  id: string;
  full_name: string;
  email: string;
  company_name?: string | null;
  project_type: string;
  description: string;
  estimated_budget?: string | null;
  preferred_timeline?: string | null;
  reference_url?: string | null;
  additional_information?: string | null;
};

export const emailConfigured = () => Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);

/**
 * Sends the internal notification (and the client acknowledgement when enabled)
 * using the published Resend templates. Never throws — returns the outcome.
 */
export async function sendInquiryEmails(inq: InquiryEmailData): Promise<"sent" | "failed" | "skipped"> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.warn("[email] RESEND_API_KEY or CONTACT_TO_EMAIL missing — skipping notification email.");
    return "skipped";
  }
  const resend = new Resend(apiKey);
  const from = process.env.RESEND_FROM_EMAIL || "VÉLORA <onboarding@resend.dev>";
  const dash = (v?: string | null) => (v && v.trim() ? escapeHtml(v.trim()) : "—");

  const { data, error } = await resend.emails.send(
    {
      from,
      to: [to],
      replyTo: inq.email,
      // plain-text subject (no HTML), so set it here instead of via escaped template variables
      subject: `New inquiry: ${projectTypeLabel(inq.project_type)} from ${inq.full_name}`.replace(/[\r\n]+/g, " ").slice(0, 180),
      template: {
        id: process.env.RESEND_TEMPLATE_NEW_INQUIRY || "velora-new-inquiry",
        variables: {
          CLIENT_NAME: escapeHtml(inq.full_name),
          CLIENT_EMAIL: escapeHtml(inq.email),
          COMPANY_NAME: dash(inq.company_name),
          PROJECT_TYPE: escapeHtml(projectTypeLabel(inq.project_type)),
          BUDGET: dash(inq.estimated_budget),
          TIMELINE: dash(inq.preferred_timeline),
          REFERENCE_URL: dash(inq.reference_url),
          DESCRIPTION: escapeMultiline(inq.description),
          ADDITIONAL_INFO: inq.additional_information ? escapeMultiline(inq.additional_information) : "—",
          SUBMITTED_AT: formatDate(new Date().toISOString(), { dateStyle: "medium", timeStyle: "short" }) + " IST",
          ADMIN_URL: `${SITE_URL}/admin/inquiries/${inq.id}`,
        },
      },
      tags: [{ name: "category", value: "new_inquiry" }],
    },
    { idempotencyKey: `new-inquiry/${inq.id}` },
  );
  if (error) {
    console.error("[email] notification failed:", error.message);
    return "failed";
  }
  console.info("[email] notification sent:", data?.id);

  if (process.env.SEND_CLIENT_ACKNOWLEDGEMENT === "true") {
    const ack = await resend.emails.send(
      {
        from,
        to: [inq.email],
        replyTo: to,
        template: {
          id: process.env.RESEND_TEMPLATE_INQUIRY_RECEIVED || "velora-inquiry-received",
          variables: {
            CLIENT_NAME: escapeHtml(inq.full_name.split(" ")[0] || inq.full_name),
            PROJECT_TYPE: escapeHtml(projectTypeLabel(inq.project_type).toLowerCase()),
            SITE_URL,
          },
        },
        tags: [{ name: "category", value: "inquiry_ack" }],
      },
      { idempotencyKey: `inquiry-ack/${inq.id}` },
    );
    if (ack.error) console.error("[email] acknowledgement failed:", ack.error.message);
    else console.info("[email] acknowledgement sent:", ack.data?.id);
  }
  return "sent";
}
