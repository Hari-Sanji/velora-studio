import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { requireAdmin } from "@/lib/supabase/auth";
import { PageTitle } from "@/components/admin/ui";
import { ProjectForm } from "@/components/admin/project-form";

export const metadata = { title: "New project" };

export default async function NewProject() {
  await requireAdmin();
  return (
    <>
      <Link href="/admin/projects" className="mb-6 inline-flex items-center gap-2 text-sm text-muted hover:text-fg"><ArrowLeft className="size-4" aria-hidden="true" /> All projects</Link>
      <PageTitle title="New project" description="Saved as a draft until you publish it." />
      <ProjectForm />
    </>
  );
}
