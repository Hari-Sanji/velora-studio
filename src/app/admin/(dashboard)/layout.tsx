import { Suspense } from "react";
import { requireAdmin } from "@/lib/supabase/auth";
import { AdminSidebar } from "@/components/admin/sidebar";

async function AdminShell({ children }: { children: React.ReactNode }) {
  const { supabase, user } = await requireAdmin();
  const { count } = await supabase.from("inquiries").select("id", { count: "exact", head: true }).eq("status", "new");
  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <AdminSidebar email={user.email} newCount={count ?? 0} />
      <main className="min-w-0 flex-1 px-5 py-8 md:px-10 md:py-12">{children}</main>
    </div>
  );
}

function ShellSkeleton() {
  return (
    <div className="flex min-h-dvh">
      <div className="hidden w-64 border-r border-line bg-ink-2/60 lg:block" />
      <div className="flex-1 space-y-4 p-10" aria-busy="true" aria-label="Loading">
        <div className="h-9 w-56 animate-pulse rounded-lg bg-white/5" />
        <div className="grid gap-4 md:grid-cols-3">
          {[0, 1, 2].map((i) => <div key={i} className="h-28 animate-pulse rounded-2xl bg-white/5" />)}
        </div>
      </div>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<ShellSkeleton />}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
