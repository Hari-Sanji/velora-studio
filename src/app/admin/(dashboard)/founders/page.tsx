import { requireAdmin } from "@/lib/supabase/auth";
import { PageTitle } from "@/components/admin/ui";
import { FounderForm } from "@/components/admin/founder-form";
import type { Founder } from "@/types";

export const metadata = { title: "Founders" };

export default async function FoundersAdmin() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("profiles").select("*").order("display_order");
  const founders = (data ?? []) as Founder[];
  return (
    <>
      <PageTitle title="Founders" description="Profiles shown on the homepage and About page. Only add information you're happy to publish." />
      <div className="space-y-6">
        {founders.map((f) => <FounderForm key={`${f.id}-${f.full_name}`} founder={f} />)}
        <details className="group rounded-2xl border border-dashed border-line">
          <summary className="cursor-pointer list-none p-5 text-sm text-muted hover:text-fg [&::-webkit-details-marker]:hidden">+ Add another team profile</summary>
          <div className="px-1 pb-1"><FounderForm /></div>
        </details>
      </div>
    </>
  );
}
