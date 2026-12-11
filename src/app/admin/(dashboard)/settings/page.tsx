import { requireAdmin } from "@/lib/supabase/auth";
import { PageTitle } from "@/components/admin/ui";
import { SettingsForm } from "@/components/admin/settings-form";
import { FALLBACK_SETTINGS } from "@/content/fallback";
import type { SiteSettings } from "@/types";

export const metadata = { title: "Site settings" };

export default async function SettingsAdmin() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("site_settings").select("setting_key,setting_value");
  const merged = structuredClone(FALLBACK_SETTINGS) as unknown as Record<string, Record<string, unknown>>;
  for (const row of data ?? []) {
    if (row.setting_key in merged) merged[row.setting_key] = { ...merged[row.setting_key], ...(row.setting_value as Record<string, unknown>) };
  }
  const settings = merged as unknown as SiteSettings;
  const missing = [
    !settings.contact.email && "contact email",
    !settings.contact.whatsapp && "WhatsApp number",
    !settings.social.instagram && "Instagram",
    !settings.social.linkedin && "LinkedIn",
  ].filter(Boolean) as string[];
  return (
    <>
      <PageTitle title="Site settings" description="Brand, contact details, social links and SEO defaults used across the website." />
      <SettingsForm settings={settings} missing={missing} />
    </>
  );
}
