import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail } from "lucide-react";
import { z } from "zod";
import { requireAdmin } from "@/lib/supabase/auth";
import { AdminCard, StatusBadge } from "@/components/admin/ui";
import { DeleteInquiry, DeleteNote, NoteForm, StatusSelect } from "@/components/admin/inquiry-controls";
import { projectTypeLabel } from "@/config/site";
import { formatDate } from "@/lib/utils";
import type { Inquiry, InquiryNote } from "@/types";

export const metadata = { title: "Inquiry" };

export default async function InquiryDetail({ params }: PageProps<"/admin/inquiries/[id]">) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  if (!z.string().uuid().safeParse(id).success) notFound();
  const [{ data: inquiry }, { data: notes }] = await Promise.all([
    supabase.from("inquiries").select("*").eq("id", id).maybeSingle(),
    supabase.from("inquiry_notes").select("*").eq("inquiry_id", id).order("created_at", { ascending: false }),
  ]);
  if (!inquiry) notFound();
  const i = inquiry as Inquiry;
  const rows: [string, string | null][] = [
    ["Email", i.email],
    ["Company", i.company_name],
    ["Project type", projectTypeLabel(i.project_type)],
    ["Estimated budget", i.estimated_budget],
    ["Preferred timeline", i.preferred_timeline],
    ["Reference website", i.reference_url],
    ["Submitted", formatDate(i.created_at, { dateStyle: "medium", timeStyle: "short" })],
    ["Email notification", i.email_status],
  ];

  return (
    <>
      <Link href="/admin/inquiries" className="mb-6 inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
        <ArrowLeft className="size-4" aria-hidden="true" /> All inquiries
      </Link>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-3"><StatusBadge status={i.status} /></div>
          <h1 className="mt-3 font-display text-3xl font-medium tracking-tight md:text-4xl">{i.full_name}</h1>
          <p className="mt-1 text-muted">{projectTypeLabel(i.project_type)}{i.company_name ? ` · ${i.company_name}` : ""}</p>
        </div>
        <a href={`mailto:${i.email}?subject=${encodeURIComponent("Your project inquiry — VÉLORA")}`} className="inline-flex h-10 items-center gap-2 rounded-full bg-fg px-4 text-sm font-medium text-ink hover:bg-accent-3">
          <Mail className="size-4" aria-hidden="true" /> Reply by email
        </a>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <AdminCard className="p-6">
            <h2 className="font-display text-lg font-medium">Project description</h2>
            <p className="mt-4 leading-relaxed whitespace-pre-wrap text-fg/85">{i.description}</p>
            {i.additional_information && (
              <>
                <h3 className="mt-8 font-display text-base font-medium">Additional information</h3>
                <p className="mt-3 leading-relaxed whitespace-pre-wrap text-fg/85">{i.additional_information}</p>
              </>
            )}
          </AdminCard>
          <AdminCard className="p-6">
            <h2 className="font-display text-lg font-medium">Internal notes</h2>
            <div className="mt-4"><NoteForm inquiryId={i.id} /></div>
            {(notes as InquiryNote[] | null)?.length ? (
              <ul className="mt-6 space-y-3">
                {(notes as InquiryNote[]).map((n) => (
                  <li key={n.id} className="rounded-xl border border-line p-4">
                    <div className="flex items-start justify-between gap-4">
                      <p className="whitespace-pre-wrap text-sm leading-relaxed text-fg/85">{n.note}</p>
                      <DeleteNote id={n.id} />
                    </div>
                    <p className="mt-2 text-xs text-subtle">{formatDate(n.created_at, { dateStyle: "medium", timeStyle: "short" })}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 text-sm text-subtle">No notes yet.</p>
            )}
          </AdminCard>
        </div>
        <div className="space-y-6">
          <AdminCard className="p-6"><StatusSelect id={i.id} status={i.status} /></AdminCard>
          <AdminCard className="p-6">
            <h2 className="mb-4 font-display text-lg font-medium">Details</h2>
            <dl className="divide-y divide-line text-sm">
              {rows.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-3">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right break-all text-fg/90">
                    {k === "Reference website" && v ? <a href={v} target="_blank" rel="noopener noreferrer nofollow" className="text-accent-3 hover:underline">{v.replace(/^https?:\/\//, "")}</a> : v || "—"}
                  </dd>
                </div>
              ))}
            </dl>
          </AdminCard>
          <AdminCard className="p-6">
            <h2 className="mb-2 font-display text-lg font-medium">Delete</h2>
            <p className="mb-4 text-sm text-muted">Permanently removes this inquiry and its notes.</p>
            <DeleteInquiry id={i.id} />
          </AdminCard>
        </div>
      </div>
    </>
  );
}
