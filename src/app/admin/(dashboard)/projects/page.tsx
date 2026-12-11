import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { requireAdmin } from "@/lib/supabase/auth";
import { AdminCard, Notice, PageTitle } from "@/components/admin/ui";
import { ProjectToggles } from "@/components/admin/project-row-actions";
import { categoryLabel } from "@/config/site";
import { formatDate } from "@/lib/utils";
import type { Project } from "@/types";

export const metadata = { title: "Projects" };

export default async function ProjectsAdmin({ searchParams }: PageProps<"/admin/projects">) {
  const { supabase } = await requireAdmin();
  const sp = await searchParams;
  let q = supabase.from("projects").select("id,title,slug,subtitle,category,cover_image,published,featured,is_concept,display_order,updated_at").order("display_order").order("created_at", { ascending: false });
  if (sp.filter === "draft") q = q.eq("published", false);
  const { data, error } = await q;
  const projects = (data ?? []) as Project[];

  return (
    <>
      <PageTitle
        title="Projects"
        description="Manage the portfolio shown on the Work page and homepage."
        actions={
          <Link href="/admin/projects/new" className="inline-flex h-10 items-center gap-2 rounded-full bg-fg px-4 text-sm font-medium text-ink hover:bg-accent-3">
            <Plus className="size-4" aria-hidden="true" /> New project
          </Link>
        }
      />
      {sp.deleted && <div className="mb-6"><Notice>Project deleted.</Notice></div>}
      {error && <Notice tone="error">Couldn&apos;t load projects.</Notice>}
      <div className="mb-4 flex gap-2 text-sm">
        <Link href="/admin/projects" className={`rounded-full px-3 py-1.5 ${sp.filter !== "draft" ? "bg-white/10 text-fg" : "text-muted hover:text-fg"}`}>All</Link>
        <Link href="/admin/projects?filter=draft" className={`rounded-full px-3 py-1.5 ${sp.filter === "draft" ? "bg-white/10 text-fg" : "text-muted hover:text-fg"}`}>Drafts</Link>
      </div>
      {projects.length === 0 ? (
        <AdminCard className="p-12 text-center text-muted">No projects here yet. <Link href="/admin/projects/new" className="text-accent-3 hover:underline">Create one</Link>.</AdminCard>
      ) : (
        <ul className="space-y-3">
          {projects.map((p) => (
            <li key={p.id}>
              <AdminCard className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-lg bg-ink sm:w-36">
                  {p.cover_image ? <Image src={p.cover_image} alt="" fill sizes="144px" className="object-cover" /> : <div className="grid h-full place-items-center text-xs text-subtle">No cover</div>}
                </div>
                <div className="min-w-0 flex-1">
                  <Link href={`/admin/projects/${p.id}`} className="font-display text-lg font-medium hover:text-accent-3">{p.title}</Link>
                  <p className="truncate text-sm text-muted">{p.subtitle || "—"} · {categoryLabel(p.category)}{p.is_concept ? " · Concept" : ""}</p>
                  <p className="mt-1 text-xs text-subtle">Order {p.display_order} · Updated {formatDate(p.updated_at)}</p>
                </div>
                <ProjectToggles id={p.id} published={p.published} featured={p.featured} />
                <Link href={`/admin/projects/${p.id}`} className="inline-flex h-9 items-center rounded-full border border-line px-4 text-sm hover:border-accent-2">Edit</Link>
              </AdminCard>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
