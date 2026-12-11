"use client";
import { useActionState, useState } from "react";
import type { SiteSettings } from "@/types";
import { saveSettings } from "@/app/admin/actions";
import { AdminCard, FieldError, Label, Notice, SubmitButton, Toggle } from "./ui";
import { ImageUpload } from "./image-upload";

function F({ name, label, value, placeholder, type = "text", optional, error }: { name: string; label: string; value?: string; placeholder?: string; type?: string; optional?: boolean; error?: string }) {
  return (
    <div>
      <Label htmlFor={name} optional={optional}>{label}</Label>
      <input id={name} name={name} type={type} defaultValue={value} placeholder={placeholder} className="field" aria-invalid={error ? true : undefined} />
      <FieldError message={error} />
    </div>
  );
}

export function SettingsForm({ settings, missing }: { settings: SiteSettings; missing: string[] }) {
  const [state, action] = useActionState(saveSettings, null);
  const [logo, setLogo] = useState<string | null>(settings.general.logo_url || null);
  const fe = state?.fieldErrors ?? {};

  return (
    <form action={action} className="space-y-6">
      {state?.ok && state.message && <Notice>{state.message} — the public site is updated.</Notice>}
      {state && !state.ok && <Notice tone="error">{state.error}</Notice>}
      {missing.length > 0 && (
        <Notice tone="error">Not set yet: {missing.join(", ")}. Visitors won&apos;t see these until you add them.</Notice>
      )}

      <div className="grid gap-6 xl:grid-cols-2">
        <AdminCard className="space-y-5 p-6">
          <h2 className="font-display text-lg font-medium">Brand</h2>
          <F error={fe.agency_name} name="agency_name" label="Agency name" value={settings.general.agency_name} />
          <F error={fe.short_name} name="short_name" label="Short name" value={settings.general.short_name} />
          <F error={fe.tagline} name="tagline" label="Tagline" value={settings.general.tagline} />
          <div>
            <p className="mb-2 text-sm text-fg/90">Logo <span className="text-xs text-subtle">(optional — used in structured data)</span></p>
            <div className="max-w-xs"><ImageUpload value={logo} onChange={setLogo} folder="brand" label="Logo" aspect="aspect-[3/1]" name="logo_url" /></div>
          </div>
        </AdminCard>

        <AdminCard className="space-y-5 p-6">
          <h2 className="font-display text-lg font-medium">Availability</h2>
          <Toggle name="availability_enabled" defaultChecked={settings.availability.enabled} label="Show availability badge" description="Displayed in the hero and on the contact page" />
          <F error={fe.availability_label} name="availability_label" label="Badge text" value={settings.availability.label} />
          <h2 className="pt-4 font-display text-lg font-medium">Contact</h2>
          <F error={fe.contact_email} name="contact_email" label="Public contact email" type="email" value={settings.contact.email} placeholder="hello@yourdomain.com" optional />
          <F error={fe.contact_whatsapp} name="contact_whatsapp" label="WhatsApp number" value={settings.contact.whatsapp} placeholder="+91 98765 43210" optional />
          <F error={fe.contact_location} name="contact_location" label="Location line" value={settings.contact.location} optional />
        </AdminCard>

        <AdminCard className="space-y-5 p-6">
          <h2 className="font-display text-lg font-medium">Social links</h2>
          <F error={fe.social_instagram} name="social_instagram" label="Instagram" value={settings.social.instagram} placeholder="https://instagram.com/…" optional />
          <F error={fe.social_linkedin} name="social_linkedin" label="LinkedIn" value={settings.social.linkedin} placeholder="https://linkedin.com/company/…" optional />
          <F error={fe.social_github} name="social_github" label="GitHub" value={settings.social.github} placeholder="https://github.com/…" optional />
          <F error={fe.social_x} name="social_x" label="X (Twitter)" value={settings.social.x} placeholder="https://x.com/…" optional />
        </AdminCard>

        <AdminCard className="space-y-5 p-6">
          <h2 className="font-display text-lg font-medium">SEO &amp; footer</h2>
          <F error={fe.seo_title} name="seo_title" label="Default page title" value={settings.seo.title} />
          <div>
            <Label htmlFor="seo_description">Default meta description</Label>
            <textarea id="seo_description" name="seo_description" rows={3} defaultValue={settings.seo.description} className="field resize-y" />
          </div>
          <div>
            <Label htmlFor="footer_description">Footer description</Label>
            <textarea id="footer_description" name="footer_description" rows={3} defaultValue={settings.footer.description} className="field resize-y" />
          </div>
        </AdminCard>

        <AdminCard className="space-y-5 p-6 xl:col-span-2">
          <h2 className="font-display text-lg font-medium">Inquiry form options</h2>
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <Label htmlFor="budget_options">Budget ranges</Label>
              <textarea id="budget_options" name="budget_options" rows={7} defaultValue={settings.inquiry.budget_options.join("\n")} className="field resize-y" />
              <p className="mt-1.5 text-xs text-subtle">One per line. Shown as estimates only — never as fixed prices.</p>
            </div>
            <div>
              <Label htmlFor="timeline_options">Timeline options</Label>
              <textarea id="timeline_options" name="timeline_options" rows={7} defaultValue={settings.inquiry.timeline_options.join("\n")} className="field resize-y" />
              <p className="mt-1.5 text-xs text-subtle">One per line.</p>
            </div>
          </div>
        </AdminCard>
      </div>
      <div className="sticky bottom-4 flex justify-end">
        <SubmitButton className="h-12 px-6 shadow-[0_10px_40px_-10px_rgba(139,92,246,0.7)]">Save settings</SubmitButton>
      </div>
    </form>
  );
}
