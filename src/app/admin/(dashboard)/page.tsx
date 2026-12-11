import Link from "next/link";
import { ArrowUpRight, FolderKanban, Inbox } from "lucide-react";
import { requireAdmin } from "@/lib/supabase/auth";
import { AdminCard, PageTitle, StatusBadge } from "@/components/admin/ui";
import { projectTypeLabel } from "@/config/site";
import { formatDate } from "@/lib/utils";
import type { Inquiry } from "@/types";

export const metadata = { title: "Overview" };

type Overview = { total_inquiries: number; new_inquiries: number; in_progress: number; completed: number; published_projects: number; draft_projects: number };

export default async function AdminOverview() {
  const { supabase } = await requireAdmin();
  const [{ data: stats }, { data: recent }] = await Promise.all([
    supabase.rpc("admin_overview"),
    supabase.from("inquiries").select("id,full_name,email,project_type,status,created_at").order("created_at", { ascending: false }).limit(6),
  ]);
  const s = (stats ?? {}) as Partial<Overview>;
  const cards = [
    { label: "Total inquiries", value: s.total_inquiries, href: "/admin/inquiries" },
    { label: "New inquiries", value: s.new_inquiries, href: "/admin/inquiries?status=new", accent: true },
    { label: "In progress", value: s.in_progress, href: "/admin/inquiries?status=active" },
    { label: "Completed", value: s.completed, href: "/admin/inquiries?status=completed" },
    { label: "Published projects", value: s.published_projects, href: "/admin/projects" },
    { label: "Draft projects", value: s.draft_projects, href: "/admin/projects?filter=draft" },
  ];

  return (
    <>
      <PageTitle title="Overview" description="A quick look at inquiries and projects." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="group">
            <AdminCard className={`p-6 transition-colors group-hover:border-accent/40 ${c.accent ? "bg-accent/[0.07]" : ""}`}>
              <p className="text-sm text-muted">{c.label}</p>
              <p className="mt-3 font-display text-4xl font-medium tabular-nums">{c.value ?? 0}</p>
            </AdminCard>
          </Link>
        ))}
      </div>

      <div className="mt-10 grid gap-6 xl:grid-cols-3">
        <AdminCard className="xl:col-span-2">
          <div className="flex items-center justify-between border-b border-line p-5">
            <h2 className="flex items-center gap-2 font-display text-lg font-medium"><Inbox className="size-4 text-accent-3" aria-hidden="true" /> Latest inquiries</h2>
            <Link href="/admin/inquiries" className="text-sm text-muted hover:text-fg">View all →</Link>
          </div>
          {recent?.length ? (
            <ul className="divide-y divide-line">
              {(recent as Pick<Inquiry, "id" | "full_name" | "email" | "project_type" | "status" | "created_at">[]).map((i) => (
                <li key={i.id}>
                  <Link href={`/admin/inquiries/${i.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 p-5 hover:bg-white/[0.02]">
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{i.full_name}</span>
                      <span className="block truncate text-sm text-muted">{projectTypeLabel(i.project_type)} · {i.email}</span>
                    </span>
                    <StatusBadge status={i.status} />
                    <span className="w-28 text-right text-xs text-subtle">{formatDate(i.created_at)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="p-10 text-center text-muted">No inquiries yet. They&apos;ll appear here as soon as someone submits the contact form.</p>
          )}
        </AdminCard>
        <AdminCard className="p-6">
          <h2 className="flex items-center gap-2 font-display text-lg font-medium"><FolderKanban className="size-4 text-accent-3" aria-hidden="true" /> Quick actions</h2>
          <ul className="mt-5 space-y-2 text-sm">
            {[
              ["/admin/projects/new", "Add a new project"],
              ["/admin/founders", "Update founder profiles"],
              ["/admin/settings", "Edit contact details & socials"],
              ["/", "Open the public website"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="flex items-center justify-between rounded-xl border border-line px-4 py-3 hover:border-accent/40" target={href === "/" ? "_blank" : undefined}>
                  {label} <ArrowUpRight className="size-4 text-muted" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </AdminCard>
      </div>
    </>
  );
}
