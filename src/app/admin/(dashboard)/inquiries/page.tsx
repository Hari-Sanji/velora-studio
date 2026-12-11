import Link from "next/link";
import { Search } from "lucide-react";
import { requireAdmin } from "@/lib/supabase/auth";
import { AdminCard, Notice, PageTitle, StatusBadge } from "@/components/admin/ui";
import { INQUIRY_STATUSES, PROJECT_TYPES, projectTypeLabel } from "@/config/site";
import { formatDate } from "@/lib/utils";
import type { Inquiry } from "@/types";

export const metadata = { title: "Inquiries" };

const ACTIVE = ["contacted", "discussion", "proposal_sent", "in_progress"];

export default async function InquiriesPage({ searchParams }: PageProps<"/admin/inquiries">) {
  const { supabase } = await requireAdmin();
  const sp = await searchParams;
  const str = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : "");
  const q = str("q").slice(0, 80);
  const type = str("type");
  const status = str("status");
  const sort = str("sort") === "oldest" ? "oldest" : "newest";

  let query = supabase
    .from("inquiries")
    .select("id,full_name,email,company_name,project_type,status,estimated_budget,created_at")
    .order("created_at", { ascending: sort === "oldest" })
    .limit(200);
  if (q) query = query.ilike("full_name", `%${q.replace(/[%_,]/g, "")}%`);
  if (PROJECT_TYPES.some((t) => t.value === type)) query = query.eq("project_type", type);
  if (status === "active") query = query.in("status", ACTIVE);
  else if (INQUIRY_STATUSES.some((s) => s.value === status)) query = query.eq("status", status);

  const { data, error } = await query;
  const rows = (data ?? []) as Pick<Inquiry, "id" | "full_name" | "email" | "company_name" | "project_type" | "status" | "estimated_budget" | "created_at">[];

  return (
    <>
      <PageTitle title="Inquiries" description="Every project inquiry submitted through the website." />
      {str("deleted") && <div className="mb-6"><Notice>Inquiry deleted.</Notice></div>}
      <form className="mb-6 grid gap-3 md:grid-cols-[1fr_200px_200px_160px_auto]" role="search">
        <label className="relative">
          <span className="sr-only">Search by client name</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-subtle" aria-hidden="true" />
          <input name="q" defaultValue={q} placeholder="Search by client name" className="field pl-11" />
        </label>
        <label>
          <span className="sr-only">Project type</span>
          <select name="type" defaultValue={type} className="field">
            <option value="">All project types</option>
            {PROJECT_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </label>
        <label>
          <span className="sr-only">Status</span>
          <select name="status" defaultValue={status} className="field">
            <option value="">All statuses</option>
            <option value="active">Active (any in progress)</option>
            {INQUIRY_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </label>
        <label>
          <span className="sr-only">Sort</span>
          <select name="sort" defaultValue={sort} className="field">
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </label>
        <div className="flex gap-2">
          <button type="submit" className="h-[50px] rounded-xl bg-fg px-5 text-sm font-medium text-ink hover:bg-accent-3">Apply</button>
          {(q || type || status || sort !== "newest") && <Link href="/admin/inquiries" className="grid h-[50px] place-items-center rounded-xl border border-line px-4 text-sm text-muted hover:text-fg">Clear</Link>}
        </div>
      </form>

      {error && <Notice tone="error">Couldn&apos;t load inquiries.</Notice>}
      <AdminCard className="overflow-hidden">
        {rows.length === 0 ? (
          <p className="p-12 text-center text-muted">{q || type || status ? "No inquiries match these filters." : "No inquiries yet."}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-b border-line text-xs text-subtle uppercase">
                <tr>
                  <th scope="col" className="px-5 py-3 font-medium">Client</th>
                  <th scope="col" className="px-5 py-3 font-medium">Project type</th>
                  <th scope="col" className="px-5 py-3 font-medium">Budget</th>
                  <th scope="col" className="px-5 py-3 font-medium">Status</th>
                  <th scope="col" className="px-5 py-3 text-right font-medium">Submitted</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {rows.map((i) => (
                  <tr key={i.id} className="relative hover:bg-white/[0.02]">
                    <td className="px-5 py-4">
                      <Link href={`/admin/inquiries/${i.id}`} className="font-medium after:absolute after:inset-0">{i.full_name}</Link>
                      <span className="block text-muted">{i.company_name || i.email}</span>
                    </td>
                    <td className="px-5 py-4 text-fg/80">{projectTypeLabel(i.project_type)}</td>
                    <td className="px-5 py-4 text-fg/80">{i.estimated_budget || "—"}</td>
                    <td className="px-5 py-4"><StatusBadge status={i.status} /></td>
                    <td className="px-5 py-4 text-right text-muted">{formatDate(i.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </AdminCard>
      <p className="mt-3 text-xs text-subtle">{rows.length} shown</p>
    </>
  );
}
