import "server-only";
import { redirect } from "next/navigation";
import { createSessionClient } from "./server";

export type AdminContext = {
  supabase: Awaited<ReturnType<typeof createSessionClient>>;
  user: { id: string; email?: string };
};

/** Returns the signed-in admin, or null. Verified against the Auth server. */
export async function getAdmin(): Promise<AdminContext | null> {
  const supabase = await createSessionClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;
  const { data: row } = await supabase.from("admin_users").select("role").eq("user_id", data.user.id).maybeSingle();
  if (!row) return null;
  return { supabase, user: { id: data.user.id, email: data.user.email } };
}

/** Use at the top of every admin Server Action / page. */
export async function requireAdmin(): Promise<AdminContext> {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
