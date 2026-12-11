import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { z } from "zod";
import { requireAdmin } from "@/lib/supabase/auth";
import { PageTitle } from "@/components/admin/ui";
import { ProjectForm } from "@/components/admin/project-form";
import type { Project } from "@/types";

export const metadata = { title: "Edit project" };

export default async function EditProject({ params, searchParams }: PageProps<"/admin/projects/[id]">) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  const sp = await searchParams;
  if (!z.string().uuid().safeParse(id).success) notFound();
  const { data } = await supabase.from("projects").select("*, project_images(id,project_id,image_url,alt_text,display_order)").eq("id", id).maybeSingle();
  if (!data) notFound();
  const project = data as Project;
  project.project_images = [...(project.project_images ?? [])].sort((a, b) => a.display_order - b.display_order);
  return (
    <>
      <Link href="/admin/projects" className="mb-6 inline-flex items-center gap-2 text-sm text-muted hover:text-fg"><ArrowLeft className="size-4" aria-hidden="true" /> All projects</Link>
      <PageTitle title={project.title} description={project.published ? "Published — changes go live when you save." : "Draft — not visible on the public site."} />
      <ProjectForm key={project.updated_at} project={project} created={sp.created === "1"} />
    </>
  );
}
